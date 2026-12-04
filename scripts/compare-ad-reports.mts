// Compares two monthly ad-set reports (Ads Manager export or
// pull-month-ad-report.mts output) per ad account: spend, purchases, purchase
// value, leads, link clicks. Use it to check a re-pull for late attribution
// changes before sign-off, or a fresh API pull against an Ads Manager export.
//
//   npx tsx scripts/compare-ad-reports.mts <old.csv> <new.csv> [--all]
//
// Lists only accounts that differ unless --all is given.

import fs from 'fs';
import Papa from 'papaparse';

const [a, b, flag] = process.argv.slice(2);
if (!a || !b) { console.error('usage: compare-ad-reports.mts <old.csv> <new.csv> [--all]'); process.exit(2); }
type Agg = { s: number; p: number; v: number; l: number; c: number };
function load(p: string): Map<string, Agg> {
  const rows = Papa.parse<Record<string, string>>(fs.readFileSync(p, 'utf8').replace(/^﻿/, ''), { header: true, skipEmptyLines: true }).data;
  const m = new Map<string, Agg>();
  for (const r of rows) {
    const k = (r['Account name'] ?? '').trim();
    if (!k) continue;
    const e = m.get(k) ?? { s: 0, p: 0, v: 0, l: 0, c: 0 };
    e.s += Number(r['Amount spent (USD)']) || 0; e.p += Number(r['Purchases']) || 0; e.v += Number(r['Purchases conversion value']) || 0;
    e.l += Number(r['Leads']) || 0; e.c += Number(r['Link clicks']) || 0;
    m.set(k, e);
  }
  return m;
}
const A = load(a), B = load(b);
const f = (e?: Agg) => (e ? `$${e.s.toFixed(2)} purch ${e.p} value ${e.v.toFixed(0)} leads ${e.l} clicks ${e.c}` : '—');
let diffs = 0;
for (const k of [...new Set([...A.keys(), ...B.keys()])].sort()) {
  const x = A.get(k), y = B.get(k);
  const diff = !x || !y || Math.abs(x.s - y.s) > 0.5 || x.p !== y.p || Math.abs(x.v - y.v) > 1 || x.l !== y.l || Math.abs(x.c - y.c) > 2;
  if (diff) diffs++;
  if (diff || flag === '--all') console.log(`${diff ? '*' : ' '} ${k.padEnd(40)} OLD ${f(x).padEnd(56)} NEW ${f(y)}`);
}
console.log(`\n${diffs} of ${new Set([...A.keys(), ...B.keys()]).size} accounts differ`);
