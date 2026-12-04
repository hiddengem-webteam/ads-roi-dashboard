// Reads one month's row from every tab of the Client Performance Tracking
// workbook (export it first: curl -sL ".../1VnojM0GKQV7RpAvqmrU3WsEFCkA9bMqU5uOtNu4NZaY/export?format=xlsx").
// Never read the tabs with a fixed range: "New Leads" sits anywhere from column
// N to AK, and Parker Reserve's header is on row 3.
//
//   npx tsx scripts/read-tracking-month.mts <workbook.xlsx> 2026-11 [--json]
//
// Prints tab -> { rev, leads, notes, label } for tabs with a row for the month.
// The month is matched on the "Timeline" column (Excel dates whose UTC month is
// the row's month); text labels like "Nov 1 - Nov 30" without a year are
// ignored (old tabs carry last year's rows that way).

import ExcelJS from 'exceljs';

const [file, month, flag] = process.argv.slice(2);
if (!file || !/^\d{4}-\d{2}$/.test(month ?? '')) { console.error('usage: read-tracking-month.mts <workbook.xlsx> YYYY-MM [--json]'); process.exit(2); }
const [Y, M] = month.split('-').map(Number);

function cv(v: unknown): unknown {
  if (v && typeof v === 'object' && !(v instanceof Date)) {
    const o = v as Record<string, unknown>;
    if ('result' in o) return cv(o.result);
    if ('richText' in o) return (o.richText as { text: string }[]).map((t) => t.text).join('');
    if ('text' in o) return cv(o.text);
    if ('error' in o) return null;
  }
  return v;
}
const fold = (s: string) => s.normalize('NFKD').replace(/[^\x20-\x7e]/g, '').trim().toLowerCase();

const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(file);
const out: Record<string, { rev: number | null; leads: number | null; notes: string | null; label: string }> = {};
for (const ws of wb.worksheets) {
  for (const hr of [1, 2, 3]) {
    const hdr = Array.from(ws.getRow(hr).values as unknown[]).map((x) => fold(String(cv(x) ?? '')));
    const tl = hdr.indexOf('timeline');
    if (tl < 0) continue;
    const rev = hdr.findIndex((h) => h.startsWith('direct booking revenue'));
    const nl = hdr.findIndex((h) => h === 'new leads');
    const notes = hdr.findIndex((h) => h.startsWith('notes'));
    for (let r = hr + 1; r <= ws.rowCount; r++) {
      const row = Array.from(ws.getRow(r).values as unknown[]);
      const t = cv(row[tl]);
      if (!(t instanceof Date) || t.getUTCFullYear() !== Y || t.getUTCMonth() !== M - 1) continue;
      const n = (i: number) => { if (i < 0) return null; const v = Number(cv(row[i])); return Number.isFinite(v) && String(cv(row[i]) ?? '') !== '' ? v : null; };
      out[ws.name] = { rev: n(rev), leads: n(nl), notes: notes >= 0 ? (String(cv(row[notes]) ?? '').trim() || null) : null, label: t.toISOString().slice(0, 10) };
    }
    break;
  }
}
if (flag === '--json') console.log(JSON.stringify(out, null, 2));
else for (const [k, v] of Object.entries(out).sort()) console.log(`${k.padEnd(30)} rev ${v.rev ?? '—'}  leads ${v.leads ?? '—'}${v.notes ? `  notes: ${v.notes}` : ''}`);
