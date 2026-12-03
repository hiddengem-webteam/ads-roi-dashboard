// History check for a month's ROI export (step 4 of Shawal's ROI flow, Dec 2026):
// compares each client's month against its own recent months and against the
// same month last year, and lists what moved outside the normal band.
//
//   npx tsx scripts/check-month-history.mts "November 2026"
//
// Sources: weekly/Monthly ROI data/<Month YYYY> - Client Reporting.json for the
// month and up to three earlier months (the signed-off exports), and the Client
// Performance Tracking workbook (Monthly Data/<YYYY-MM Month>/Client Performance
// Tracking.xlsx) for last year's direct booking revenue on the month's row.
// Writes Monthly Data/<YYYY-MM Month>/history-check.json and prints the flags.

import ExcelJS from 'exceljs';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(import.meta.dirname, '..');
const LABEL = process.argv[2];
if (!LABEL || !/^[A-Z][a-z]+ \d{4}$/.test(LABEL)) { console.error('usage: check-month-history.mts "November 2026"'); process.exit(2); }
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const [mName, yStr] = LABEL.split(' ');
const mIdx = MONTHS.indexOf(mName);
const year = Number(yStr);
const monthDir = path.join(ROOT, 'Monthly Data', `${year}-${String(mIdx + 1).padStart(2, '0')} ${mName}`);
const weeklyDir = path.join(ROOT, 'weekly', 'Monthly ROI data');

interface ExportClient {
  clientName: string; totalDirectBookings: number | null; totalDirectBookingRevenue: number; totalLeads: number | null;
  overallMetaAdSpend: number; directBookingRevenueAttributedToMeta: number; blendedRoas: number | null; avgDirectBookingValue: number | null;
}
function loadExport(label: string): Map<string, ExportClient> | null {
  const p = path.join(weeklyDir, `${label} - Client Reporting.json`);
  if (!fs.existsSync(p)) return null;
  const j = JSON.parse(fs.readFileSync(p, 'utf8')) as { clients: ExportClient[] };
  return new Map(j.clients.map((c) => [c.clientName, c]));
}
const prevLabels: string[] = [];
for (let k = 1; k <= 3; k++) { const d = new Date(Date.UTC(year, mIdx - k, 1)); prevLabels.push(`${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`); }
const cur = loadExport(LABEL);
if (!cur) { console.error(`No export for ${LABEL}`); process.exit(1); }
const prev = prevLabels.map((l) => ({ label: l, data: loadExport(l) })).filter((x) => x.data) as { label: string; data: Map<string, ExportClient> }[];

// last year's direct booking revenue on the month's row of each tracking tab
function cv(v: unknown): unknown { if (v && typeof v === 'object' && !(v instanceof Date)) { const o = v as Record<string, unknown>; if ('result' in o) return cv(o.result); if ('richText' in o) return (o.richText as { text: string }[]).map((t) => t.text).join(''); if ('text' in o) return cv(o.text); if ('error' in o) return null; } return v; }
const fold = (s: string) => s.normalize('NFKD').replace(/[^\x20-\x7e]/g, '').trim().toLowerCase();
const TAB_ALIAS: Record<string, string> = { FLOHOM: 'Flohom', 'Stay With Branch': 'Stay with Branch', 'Gooseberry Lodges': 'Gooseberry Lodges' };
async function lastYear(): Promise<Map<string, number>> {
  const out = new Map<string, number>();
  const p = path.join(monthDir, 'Client Performance Tracking.xlsx');
  if (!fs.existsSync(p)) return out;
  const wb = new ExcelJS.Workbook(); await wb.xlsx.readFile(p);
  for (const ws of wb.worksheets) {
    for (const hr of [1, 2, 3]) {
      const hdr = Array.from(ws.getRow(hr).values as unknown[]).map((x) => fold(String(cv(x) ?? '')));
      const tl = hdr.indexOf('timeline');
      const ly = hdr.findIndex((h) => h.startsWith('ly direct booking rev'));
      if (tl < 0 || ly < 0) continue;
      for (let r = hr + 1; r <= ws.rowCount; r++) {
        const row = Array.from(ws.getRow(r).values as unknown[]);
        const t = cv(row[tl]);
        const isMonth = t instanceof Date ? t.getUTCFullYear() === year && t.getUTCMonth() === mIdx : false;
        if (!isMonth) continue;
        const v = Number(cv(row[ly]));
        if (Number.isFinite(v) && v > 0) out.set(TAB_ALIAS[ws.name] ?? ws.name, v);
      }
      break;
    }
  }
  return out;
}

const ratio = (a: number, b: number) => (b > 0 ? a / b : null);
const mean = (xs: number[]) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : 0);
const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

async function main() {
  const ly = await lastYear();
  const rows: { client: string; flags: string[]; notes: string[]; nov: Record<string, number | null>; prevAvg: Record<string, number | null>; ly: number | null }[] = [];
  for (const [name, c] of cur!) {
    const hist = prev.map((p) => p.data.get(name)).filter(Boolean) as ExportClient[];
    const flags: string[] = [];
    const notes: string[] = [];
    const rev = c.totalDirectBookingRevenue;
    const last = prev[0]?.data.get(name);
    const lastRev = last?.totalDirectBookingRevenue ?? 0;
    const pRev = mean(hist.map((h) => h.totalDirectBookingRevenue).filter((x) => x > 0));
    const pLeads = mean(hist.map((h) => h.totalLeads ?? 0).filter((x) => x > 0));
    const pAbv = mean(hist.map((h) => h.avgDirectBookingValue ?? 0).filter((x) => x > 0));
    const pRoas = mean(hist.map((h) => h.blendedRoas ?? 0).filter((x) => x > 0));
    const pSpend = mean(hist.map((h) => h.overallMetaAdSpend).filter((x) => x > 0));
    if (!hist.length) notes.push('new: no earlier month to compare');
    // Revenue: flag only when it is out of band against BOTH last month and the
    // same month last year (when LY exists), so the seasonal Nov dip vs the
    // summer peak does not trip it. A swing with no LY to check against is flagged.
    const lyRev = ly.get(name) ?? null;
    const rLast = ratio(rev, lastRev);
    const rLy = lyRev ? ratio(rev, lyRev) : null;
    const outLast = rLast !== null && (rLast > 2.2 || rLast < 0.45);
    // last year must be out of band in the SAME direction as last month
    const outLy = rLy !== null && rLast !== null && ((rLast > 1 && rLy > 2.5) || (rLast < 1 && rLy < 0.4));
    if (outLast && (rLy === null || outLy)) flags.push(`revenue ${fmt(rev)} vs ${fmt(lastRev)} last month (${rLast!.toFixed(2)}x)${rLy !== null ? ` and ${fmt(lyRev!)} same month last year (${rLy.toFixed(2)}x)` : ''}`);
    else if (outLast) notes.push(`revenue ${rLast!.toFixed(2)}x last month, but ${rLy!.toFixed(2)}x same month last year (seasonal)`);
    if (rev === 0 && pRev > 0) flags.push(`no revenue (avg ${fmt(pRev)})`);
    // Average booking value is the best data-quality tell: a sheet total that
    // does not belong to the tab's bookings moves it far from the client's norm.
    const ar = ratio(c.avgDirectBookingValue ?? 0, pAbv);
    if (ar !== null && (c.avgDirectBookingValue ?? 0) > 0 && (ar > 1.8 || ar < 0.5)) flags.push(`avg booking ${fmt(c.avgDirectBookingValue!)} vs ${fmt(pAbv)} usual (${ar.toFixed(2)}x): revenue and booking count may not describe the same bookings`);
    const lrr = ratio(c.totalLeads ?? 0, pLeads);
    if (lrr !== null && (lrr > 3 || lrr < 0.3)) flags.push(`leads ${c.totalLeads ?? 0} vs ${Math.round(pLeads)} avg (${lrr.toFixed(2)}x)`);
    const roasR = ratio(c.blendedRoas ?? 0, pRoas);
    if (roasR !== null && pRoas > 0 && (roasR > 3 || roasR < 0.33)) flags.push(`ROAS ${c.blendedRoas ?? 0}x vs ${pRoas.toFixed(1)}x avg`);
    const sr = ratio(c.overallMetaAdSpend, pSpend);
    if (sr !== null && (sr > 2.5 || sr < 0.3)) notes.push(`spend ${fmt(c.overallMetaAdSpend)} vs ${fmt(pSpend)} avg (${sr.toFixed(2)}x)`);
    if (c.directBookingRevenueAttributedToMeta > 0 && rev > 0 && c.directBookingRevenueAttributedToMeta >= rev) notes.push('attributed revenue capped at 100% of direct revenue');
    rows.push({ client: name, flags, notes, nov: { revenue: rev, leads: c.totalLeads, avgBooking: c.avgDirectBookingValue, roas: c.blendedRoas, spend: c.overallMetaAdSpend }, prevAvg: { revenue: pRev || null, leads: pLeads || null, avgBooking: pAbv || null, roas: pRoas || null, spend: pSpend || null }, ly: lyRev });
  }
  rows.sort((a, b) => b.flags.length - a.flags.length || a.client.localeCompare(b.client));
  fs.writeFileSync(path.join(monthDir, 'history-check.json'), JSON.stringify({ month: LABEL, comparedWith: prev.map((p) => p.label), rows }, null, 2), 'utf8');
  console.log(`${LABEL} vs ${prev.map((p) => p.label).join(', ')} (+ same month last year from the tracking sheet, ${ly.size} tabs)\n`);
  for (const r of rows) if (r.flags.length) console.log(`${r.client}\n  - ${r.flags.join('\n  - ')}${r.notes.length ? `\n  (notes: ${r.notes.join('; ')})` : ''}`);
  console.log(`\n${rows.filter((r) => r.flags.length).length} of ${rows.length} clients flagged`);
}
main().catch((e) => { console.error(e); process.exit(1); });
