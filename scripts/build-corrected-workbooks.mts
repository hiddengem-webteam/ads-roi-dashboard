// Corrected AM workbooks for a month (step 2 of Shawal's ROI flow, Dec 2026):
// one workbook per account manager, saved to "<Monthly Data month>/Corrected/"
// and uploaded by hand / connector to a NEW Drive folder (never over the AMs'
// originals). Each workbook has:
//   • "Summary": the cleaning rules, then one line per client: rows kept and
//     removed, cleaned revenue, the tracking sheet's figure and the HiddenGem AI
//     PMS cross-check
//   • one tab per client with the bookings kept
//   • "Removed rows": every row taken out, with the reason
//
//   npx tsx scripts/build-corrected-workbooks.mts "2026-11 November"
//
// Inputs (written by convert-<month>-xlsx.mts and the PMS cross-check):
// conversion-rows.json, pms-crosscheck.json; tracking-sheet figures from
// src/components/<month>/<month>ReportingSheetData.ts.

import ExcelJS from 'exceljs';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(import.meta.dirname, '..');
const MONTH_DIR = process.argv[2];
if (!MONTH_DIR || !/^\d{4}-\d{2} [A-Z][a-z]+$/.test(MONTH_DIR)) { console.error('usage: build-corrected-workbooks.mts "2026-11 November"'); process.exit(2); }
const SRC = path.join(ROOT, 'Monthly Data', MONTH_DIR);
const OUT = path.join(SRC, 'Corrected');
const monthName = MONTH_DIR.split(' ')[1];
const year = MONTH_DIR.slice(0, 4);

interface Booking { guest: string; email: string; revenue: number; date: string; code: string; discount: number; source: string }
interface Removed { reason: string; guest: string; revenue: number; detail?: string }
interface TabRows { client: string; am: string; tab: string; bookings: Booking[]; removed: Removed[]; notes: string[] }
interface Pms { pmsBookings: number; pmsRevenue: number; verdict: string; note?: string }

const rows: TabRows[] = JSON.parse(fs.readFileSync(path.join(SRC, 'conversion-rows.json'), 'utf8'));
const pms: { clients: Record<string, Pms>; noPmsConnection: string[] } = fs.existsSync(path.join(SRC, 'pms-crosscheck.json'))
  ? JSON.parse(fs.readFileSync(path.join(SRC, 'pms-crosscheck.json'), 'utf8'))
  : { clients: {}, noPmsConnection: [] };

// tracking-sheet figures: parse the month's sheet-data module (no TS import, so the
// script stays independent of the Next path aliases)
const lower = monthName.toLowerCase();
const sheetSrc = fs.readFileSync(path.join(ROOT, 'src', 'components', lower, `${lower}ReportingSheetData.ts`), 'utf8');
const sheet = new Map<string, { revenue: number; leads: number }>();
for (const m of sheetSrc.matchAll(/'([^']+)': \{ directBookingRevenue: ([\d.]+), newLeads: (\d+) \}/g)) sheet.set(m[1], { revenue: Number(m[2]), leads: Number(m[3]) });

const RULES = [
  `Corrected copy of the ${monthName} ${year} AM workbook, made by Claude for the monthly ROI. The AM's original file is unchanged.`,
  'Kept: direct bookings made in the month with revenue. Removed (see "Removed rows"):',
  '  • cancelled, expired and inquiry rows',
  '  • bookings made in another month (all-time or stay-date exports)',
  '  • OTA bookings: Airbnb / Vrbo / Booking.com / Expedia / Agoda by source, or by an OTA relay email',
  '  • $0 rows (owner blocks, comps, unpaid holds)',
  '  • repeated room rows: ResNexus repeats the full reservation total on every room of a multi-room booking',
  '  • rows the HiddenGem AI PMS records as cancelled / inquiry / expired (FLOHOM)',
  'Away2PA, Cabin Collective and Home Base: bookings taken from the HiddenGem AI PMS (the tab missed bookings or listed part-payments); promo codes carried over from the tab.',
  'Promo codes were taken from the code column, discount text, line items or the side tables of package uses.',
  'PMS check: HiddenGem AI booking data for the same month (platform rules). "exact" = same bookings and revenue as the cleaned tab.',
];

const money = '#,##0.00';
async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const byAm = new Map<string, TabRows[]>();
  // clients with no AM tab (e.g. The Preserve from the PMS) get no corrected AM workbook
  for (const r of rows) if (!r.am.startsWith('(')) byAm.set(r.am, [...(byAm.get(r.am) ?? []), r]);
  const written: string[] = [];
  for (const [am, tabs] of [...byAm].sort()) {
    const wb = new ExcelJS.Workbook();
    wb.creator = 'Claude (HiddenGem ROI)';
    const sum = wb.addWorksheet('Summary');
    RULES.forEach((t, i) => { sum.getCell(i + 1, 1).value = t; });
    if (i0(sum)) {/* keep lint quiet */}
    const hdrRow = RULES.length + 2;
    const H = ['Client', 'Original tab', 'Bookings kept', 'Revenue kept', 'Rows removed', 'Revenue removed', 'Tracking sheet revenue', 'Kept vs sheet', 'PMS bookings', 'PMS revenue', 'PMS check', 'PMS note', 'Converter notes'];
    sum.getRow(hdrRow).values = H;
    sum.getRow(hdrRow).font = { bold: true };
    let r = hdrRow + 1;
    for (const t of tabs.sort((a, b) => a.client.localeCompare(b.client))) {
      const kept = t.bookings.reduce((s, b) => s + b.revenue, 0);
      const rem = t.removed.reduce((s, b) => s + b.revenue, 0);
      const sh = sheet.get(t.client);
      const p = pms.clients[t.client];
      const noPms = pms.noPmsConnection.includes(t.client);
      sum.getRow(r).values = [
        t.client, t.tab, t.bookings.length, round(kept), t.removed.length, round(rem),
        sh && sh.revenue > 0 ? sh.revenue : '—',
        sh && sh.revenue > 0 ? round(kept - sh.revenue) : '—',
        p ? p.pmsBookings : noPms ? 'no PMS link' : '—', p ? p.pmsRevenue : '—', p ? p.verdict : '', p?.note ?? '', t.notes.join(' | '),
      ];
      for (const c of [4, 6, 7, 8, 10]) sum.getCell(r, c).numFmt = money;
      r++;
    }
    sum.columns.forEach((col, i) => { col.width = [26, 26, 10, 14, 10, 14, 14, 12, 10, 14, 16, 70, 70][i] ?? 12; });

    for (const t of tabs) {
      const name = t.client.replace(/[\\/?*[\]:]/g, '').slice(0, 31);
      const ws = wb.addWorksheet(name);
      ws.getRow(1).values = ['Guest', 'Email', 'Booking date', 'Revenue', 'Promo code', 'Discount', 'Source'];
      ws.getRow(1).font = { bold: true };
      t.bookings.forEach((b, i) => { ws.getRow(i + 2).values = [b.guest, b.email, b.date, b.revenue, b.code, b.discount || null, b.source]; ws.getCell(i + 2, 4).numFmt = money; });
      const tot = t.bookings.length + 3;
      ws.getCell(tot, 1).value = 'Total';
      ws.getCell(tot, 1).font = { bold: true };
      ws.getCell(tot, 4).value = round(t.bookings.reduce((s, b) => s + b.revenue, 0));
      ws.getCell(tot, 4).numFmt = money;
      ws.columns.forEach((col, i) => { col.width = [28, 32, 12, 12, 16, 10, 22][i] ?? 12; });
    }

    const rm = wb.addWorksheet('Removed rows');
    rm.getRow(1).values = ['Client', 'Reason', 'Guest', 'Revenue', 'Detail'];
    rm.getRow(1).font = { bold: true };
    let k = 2;
    for (const t of tabs) for (const d of t.removed) { rm.getRow(k).values = [t.client, d.reason, d.guest, d.revenue || null, d.detail ?? '']; rm.getCell(k, 4).numFmt = money; k++; }
    rm.columns.forEach((col, i) => { col.width = [26, 40, 30, 12, 40][i] ?? 12; });

    const file = path.join(OUT, `${am}'s Clients ${monthName} ${year} - Corrected.xlsx`);
    await wb.xlsx.writeFile(file);
    written.push(`${path.basename(file)}: ${tabs.length} clients, ${tabs.reduce((s, t) => s + t.bookings.length, 0)} bookings kept, ${tabs.reduce((s, t) => s + t.removed.length, 0)} rows removed`);
  }
  console.log(written.join('\n'));
  console.log(`\nWrote ${written.length} workbooks to ${OUT}`);
}
function round(n: number) { return Math.round(n * 100) / 100; }
function i0(_: unknown) { return false; }
main().catch((e) => { console.error(e); process.exit(1); });
