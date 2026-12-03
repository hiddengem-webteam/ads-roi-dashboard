/**
 * Monthly ad-set report through the Meta Marketing API, in the same columns the
 * Ads Manager "Monthly-Report" export carried (so the month's build script reads
 * it unchanged). Replaces the manual Ads Manager export from November 2026:
 * browser access to Ads Manager is off-limits, the API is not.
 *
 *   npx tsx scripts/pull-month-ad-report.mts 2026-11 [out.csv]
 *
 * Every ad account the HG - ROI Dashboard system user token (META_ACCESS_TOKEN
 * in .env) can read, ad-set level, time_range = the whole month, attribution =
 * each ad set's own setting (use_unified_attribution_setting, as Ads Manager).
 * Purchases = omni_purchase, Leads = lead, Link clicks = link_click.
 * Spend is in the account currency; non-USD accounts are listed on stderr.
 * First data row is the blank-account grand total, like the Ads Manager export.
 * Default output: Monthly Data/<YYYY-MM Month>/Monthly-Report (API).csv
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://graph.facebook.com/v21.0';
const MONTH = process.argv[2];
if (!MONTH || !/^\d{4}-\d{2}$/.test(MONTH)) { console.error('usage: pull-month-ad-report.mts YYYY-MM [out.csv]'); process.exit(2); }
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const [Y, M] = MONTH.split('-').map(Number);
const SINCE = `${MONTH}-01`;
const UNTIL = new Date(Date.UTC(Y, M, 0)).toISOString().slice(0, 10);
const OUT = process.argv[3] ?? path.join(ROOT, 'Monthly Data', `${MONTH} ${MONTHS[M - 1]}`, 'Monthly-Report (API).csv');

for (const file of ['.env.local', '.env']) {
  const p = path.join(ROOT, file);
  if (!fs.existsSync(p)) continue;
  for (const raw of fs.readFileSync(p, 'utf8').split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq < 0) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim().replace(/^"(.*)"$/, '$1');
    if (!(key in process.env)) process.env[key] = val;
  }
}
const TOKEN = process.env.META_ACCESS_TOKEN;
if (!TOKEN) { console.error('META_ACCESS_TOKEN is not set in .env'); process.exit(2); }

async function get(url: string): Promise<any> {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url);
    const body = await res.json() as any;
    if (!body.error) return body;
    // 17/80004 = rate limit: back off and retry a few times
    if (attempt < 4 && [4, 17, 32, 613, 80004].includes(body.error.code)) { await new Promise((r) => setTimeout(r, 15000 * (attempt + 1))); continue; }
    throw new Error(`${body.error.code ?? ''} ${body.error.message}`);
  }
}
async function getAll(url: string): Promise<any[]> {
  const out: any[] = []; let next = url;
  while (next) { const b = await get(next); out.push(...(b.data ?? [])); next = b.paging?.next ?? ''; }
  return out;
}
const act = (list: any[] | undefined, type: string) => Number(list?.find((a) => a.action_type === type)?.value ?? 0);
function csvCell(v: unknown): string {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

async function main() {
  const accounts = await getAll(`${API}/me/adaccounts?fields=account_id,name,currency,account_status&limit=200&access_token=${TOKEN}`);
  console.error(`${accounts.length} ad accounts readable; pulling ${SINCE}..${UNTIL}`);
  const header = ['Account name', 'Campaign name', 'Ad set name', 'Reach', 'Impressions', 'Amount spent (USD)', 'Purchases', 'Purchases conversion value', 'Link clicks', 'Leads', 'Currency', 'Account ID', 'Campaign ID', 'Reporting starts', 'Reporting ends'];
  const rows: unknown[][] = [];
  const tot = { reach: 0, impr: 0, spend: 0, purch: 0, conv: 0, clicks: 0, leads: 0 };
  const errors: string[] = [];
  const nonUsd: string[] = [];
  const timeRange = encodeURIComponent(JSON.stringify({ since: SINCE, until: UNTIL }));
  const fields = 'account_name,campaign_id,campaign_name,adset_name,reach,impressions,spend,actions,action_values';
  for (const a of accounts) {
    let data: any[] = [];
    try {
      data = await getAll(`${API}/act_${a.account_id}/insights?level=adset&time_range=${timeRange}&use_unified_attribution_setting=true&fields=${fields}&limit=500&access_token=${TOKEN}`);
    } catch (e) { errors.push(`${a.name} (${a.account_id}): ${(e as Error).message}`); continue; }
    if (!data.length) continue;
    if (a.currency !== 'USD') nonUsd.push(`${a.name} (${a.currency})`);
    for (const r of data) {
      const spend = Number(r.spend ?? 0);
      const purch = act(r.actions, 'omni_purchase');
      const conv = act(r.action_values, 'omni_purchase');
      const clicks = act(r.actions, 'link_click');
      const leads = act(r.actions, 'lead');
      rows.push([a.name, r.campaign_name, r.adset_name, r.reach, r.impressions, spend, purch || '', conv || '', clicks || '', leads || '', a.currency, a.account_id, r.campaign_id, SINCE, UNTIL]);
      tot.reach += Number(r.reach ?? 0); tot.impr += Number(r.impressions ?? 0); tot.spend += spend;
      tot.purch += purch; tot.conv += conv; tot.clicks += clicks; tot.leads += leads;
    }
  }
  rows.sort((x, y) => String(x[0]).localeCompare(String(y[0])) || String(x[1]).localeCompare(String(y[1])));
  const totalRow = ['', '', '', tot.reach, tot.impr, Math.round(tot.spend * 100) / 100, tot.purch, Math.round(tot.conv * 100) / 100, tot.clicks, tot.leads, 'USD', '', '', SINCE, UNTIL];
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, [header, totalRow, ...rows].map((r) => r.map(csvCell).join(',')).join('\n') + '\n', 'utf8');
  console.error(`Wrote ${OUT}: ${rows.length} ad-set rows, spend ${tot.spend.toFixed(2)}`);
  if (nonUsd.length) console.error(`Non-USD accounts (spend in own currency): ${nonUsd.join(', ')}`);
  if (errors.length) console.error(`Errors:\n  ${errors.join('\n  ')}`);
}
main().catch((e) => { console.error(e); process.exit(1); });
