// Converts the seven AM November 2026 workbooks (Drive folder
// 1BpYEGfgnfFt-AoLlneArGcmFCTfa2e4D, downloaded to Monthly Data/2026-11 November)
// into per-client PMS CSVs, plus a conversion audit (every dropped row and why).
//
// November's exports differ from October's in almost every tab (new PMS exports,
// side tables of promo uses, all-time guest lists, a line-item ledger), so each
// tab is read by an explicit spec instead of October's header guessing:
//   • only bookings MADE in November 2026 are kept where the tab has a booking /
//     reservation date (Walden, Tuxedo, FLOHOM and others carry other months)
//   • cancelled / expired / inquiry rows are dropped
//   • OTA rows are dropped (source/channel/listing site, or an OTA relay email:
//     expediapartnercentral, guest.booking.com, agoda, airbnb, vrbo)
//   • $0 rows (owner blocks, comps, unpaid holds) are dropped and listed
//   • promo codes come from the code column, from discount text (Hospitable,
//     Away2PA, Cabin Collective), from discount line-item columns (Sunapee) or
//     from the side tables of package uses matched by reservation number or name
//     (Asheville, Glasscombe, North Star, Starlight x2, CGG, Tuxedo)
// Totals rows, blank rows and the raw "Sheet 1…" exports are skipped.
//
// Usage: npx tsx scripts/convert-november-xlsx.mts
// Writes public/data/periods/november-2026/xlsx-source/<client>/PMS data.csv and
// Monthly Data/2026-11 November/conversion-audit.json

import ExcelJS from 'exceljs';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'Monthly Data', '2026-11 November');
const OUT = path.join(ROOT, 'public', 'data', 'periods', 'november-2026', 'xlsx-source');
const MONTH = '2026-11';

// ── cell helpers ────────────────────────────────────────────────────────────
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
const str = (v: unknown) => { const x = cv(v); return x === null || x === undefined ? '' : x instanceof Date ? x.toISOString().slice(0, 10) : String(x).trim(); };
function num(v: unknown): number {
  const x = cv(v);
  if (typeof x === 'number') return x;
  const s = String(x ?? '').replace(/[$,£\s]/g, '');
  if (!s || !/^-?\d+(\.\d+)?$/.test(s)) return NaN;
  return Number(s);
}
/** ISO date from a Date cell or a text date; dmy for UK exports. */
function isoDate(v: unknown, dmy = false): string {
  const x = cv(v);
  if (x instanceof Date) return x.toISOString().slice(0, 10);
  const s = String(x ?? '').trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
  if (m) {
    const y = m[3].length === 2 ? '20' + m[3] : m[3];
    const [mm, dd] = dmy ? [m[2], m[1]] : [m[1], m[2]];
    return `${y}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`;
  }
  return '';
}
/** Excel turned Weiss Lake's reservation numbers into dates; undo it. */
function dateToSerial(v: unknown): string {
  const x = cv(v);
  if (x instanceof Date) return String(Math.round((x.getTime() - Date.UTC(1899, 11, 30)) / 86400000));
  return str(x);
}
const normName = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z]/g, '');

interface Table { headers: string[]; rows: { r: number; get: (h: string) => unknown; at: (c: number) => unknown }[] }
/** Rows of a tab under one header row, restricted to columns [from, to] (1-based). */
function readTable(ws: ExcelJS.Worksheet, opts: { headerRow?: number; from?: number; to?: number; untilBlankKey?: string } = {}): Table {
  const hr = opts.headerRow ?? 1;
  const hv = Array.from(ws.getRow(hr).values as unknown[]);
  const from = opts.from ?? 1;
  let to = opts.to ?? hv.length - 1;
  if (opts.to === undefined) { to = from; while (to + 1 < hv.length && str(hv[to + 1])) to++; }
  const headers: string[] = [];
  const idx = new Map<string, number>();
  for (let c = from; c <= to; c++) { const h = str(hv[c]).toLowerCase(); headers.push(h); if (h && !idx.has(h)) idx.set(h, c); }
  const rows: Table['rows'] = [];
  for (let r = hr + 1; r <= ws.rowCount; r++) {
    const vals = Array.from(ws.getRow(r).values as unknown[]);
    const any = vals.slice(from, to + 1).some((v) => str(v) !== '');
    if (!any) continue;
    rows.push({
      r,
      get: (h: string) => { const c = idx.get(h.toLowerCase()); if (c === undefined) throw new Error(`${ws.name}: no column "${h}"`); return vals[c]; },
      at: (c: number) => vals[c],
    });
  }
  return { headers, rows };
}

// ── booking model + audit ───────────────────────────────────────────────────
interface Booking { guest: string; email: string; revenue: number; date: string; code: string; discount: number; source: string; ref?: string }
interface Drop { reason: string; guest: string; revenue: number; detail?: string }
interface TabResult { client: string; am: string; tab: string; bookings: Booking[]; drops: Drop[]; notes: string[] }

const OTA_SOURCE = /airbnb|vrbo|booking\.com|bookingcom|expedia|homeaway|tripadvisor|hotels\.com|agoda|priceline|google vacation|hipcamp/i;
const OTA_EMAIL = /expediapartnercentral|guest\.booking\.com|agoda-mess|guest\.airbnb|airbnb\.com|messages\.homeaway|vrbo\.com|hipcamp/i;
const NOT_A_CODE = /^(no coupon|no promo|none|n\/a|na|-+|0|-?\d+(?:\.\d+)?)$/i;
function cleanCode(v: unknown): string {
  let c = str(v).toUpperCase();
  const m = c.match(/^(.*?)\s*\(\s*-?\s*\$?\s*[\d,.]+\s*\)\s*$/);
  if (m) c = m[1].trim();
  return !c || NOT_A_CODE.test(c) ? '' : c;
}

class Collector {
  bookings: Booking[] = []; drops: Drop[] = []; notes: string[] = [];
  private seen = new Set<string>();
  constructor(public client: string, public am: string, public tab: string) {}
  drop(reason: string, guest: string, revenue: number, detail?: string) { this.drops.push({ reason, guest, revenue: Number.isFinite(revenue) ? revenue : 0, detail }); }
  /** Applies the shared filters; returns true when kept. */
  add(b: Partial<Booking> & { guest: string; revenue: number }, f: { status?: string; dropStatus?: RegExp; requireMonth?: boolean; keepZero?: boolean; dedupeKey?: string } = {}): boolean {
    const bk: Booking = { email: '', date: '', code: '', discount: 0, source: '', ...b };
    if (!bk.guest || !/[a-z]/i.test(bk.guest)) return false; // totals / blank rows
    // ResNexus exports repeat the whole reservation total on every room row of a
    // multi-room reservation (Tuxedo: Virginia Richards x4 at $3,980): keep one.
    if (f.dedupeKey) {
      if (this.seen.has(f.dedupeKey)) { this.drop('repeat room row of a multi-room reservation', bk.guest, bk.revenue, bk.ref || bk.date); return false; }
      this.seen.add(f.dedupeKey);
    }
    if (f.status !== undefined && (f.dropStatus ?? /cancel|expired|inquiry|declined|denied/i).test(f.status)) { this.drop(`status: ${f.status}`, bk.guest, bk.revenue, bk.date); return false; }
    if (bk.source && OTA_SOURCE.test(bk.source)) { this.drop('OTA source', bk.guest, bk.revenue, bk.source); return false; }
    if (bk.email && OTA_EMAIL.test(bk.email)) { this.drop('OTA relay email', bk.guest, bk.revenue, bk.email.replace(/^[^@]*/, '…')); return false; }
    if (f.requireMonth !== false && bk.date && !bk.date.startsWith(MONTH)) {
      const keep = PMS_CORRECTIONS[this.client]?.keepOutsideMonth?.find((k) => Math.abs(k.amount - bk.revenue) < 0.005);
      if (!keep) { this.drop('booked outside November', bk.guest, bk.revenue, bk.date); return false; }
      this.notes.push(`kept ${bk.guest} $${bk.revenue} dated ${bk.date}: ${keep.reason}`);
    }
    if (!Number.isFinite(bk.revenue)) { this.drop('no revenue value', bk.guest, 0); return false; }
    if (bk.revenue <= 0 && !f.keepZero) { this.drop('$0 booking', bk.guest, bk.revenue, bk.code || bk.source || ''); return false; }
    this.bookings.push(bk);
    return true;
  }
  result(): TabResult { return { client: this.client, am: this.am, tab: this.tab, bookings: this.bookings, drops: this.drops, notes: this.notes }; }
}

/** Side table of package/promo uses: Res# → code (several night lines per stay collapse to one). */
function sideUses(t: Table, resH: string, codeOf: (row: Table['rows'][number]) => string): Map<string, string> {
  const m = new Map<string, string>();
  for (const row of t.rows) { const res = str(row.get(resH)); const code = codeOf(row); if (res && code && /^\w/.test(res)) m.set(res, code); }
  return m;
}

// ── per-tab specs ───────────────────────────────────────────────────────────
type Handler = (ws: ExcelJS.Worksheet, c: Collector) => void;

/** Generic flat export: one header row, named columns. */
function flat(cols: { guest: string[]; email?: string; revenue: string; date?: string; dmy?: boolean; code?: string; discount?: string; source?: string; status?: string; headerRow?: number; to?: number; codeFromText?: (s: string) => string; requireMonth?: boolean; dedupe?: string[]; ref?: string }): Handler {
  return (ws, c) => {
    const t = readTable(ws, { headerRow: cols.headerRow, to: cols.to });
    for (const row of t.rows) {
      const guest = cols.guest.map((h) => str(row.get(h))).filter(Boolean).join(' ').replace(/\s+/g, ' ');
      const discRaw = cols.discount ? row.get(cols.discount) : '';
      let code = cols.code ? cleanCode(row.get(cols.code)) : '';
      if (!code && cols.codeFromText && cols.discount) code = cols.codeFromText(str(discRaw));
      const disc = Math.abs(num(discRaw)) || 0;
      c.add({
        guest,
        email: cols.email ? str(row.get(cols.email)) : '',
        revenue: num(row.get(cols.revenue)),
        date: cols.date ? isoDate(row.get(cols.date), cols.dmy) : '',
        code, discount: disc,
        source: cols.source ? str(row.get(cols.source)) : '',
        ref: cols.ref ? str(row.get(cols.ref)) : undefined,
      }, { status: cols.status ? str(row.get(cols.status)) : undefined, requireMonth: cols.requireMonth, dedupeKey: cols.dedupe ? cols.dedupe.map((h) => str(row.get(h)).toLowerCase()).join('|') : undefined });
    }
  };
}

/** Hospitable "Guest Discount" text: "WELCOME10 (-$31.80)" → WELCOME10; "Manager 25% …" → ''. */
function codeFromHospitable(s: string): string {
  if (!s) return '';
  const trailing = s.match(/\(\s*([A-Za-z][A-Za-z0-9]*)\s*\)\s*$/);
  if (trailing && /\d/.test(trailing[1])) return trailing[1].toUpperCase();
  const tok = s.split(/[\s(/]/)[0].toUpperCase();
  return tok && /\d/.test(tok) && /[A-Z]/.test(tok) ? tok : '';
}

const HANDLERS: Record<string, { client: string; am: string; h: Handler } | 'skip'> = {
  // ── Alicia ──
  'Alicia/Awayframes': { client: 'Awayframes', am: 'Alicia', h: flat({ guest: ['guest name'], email: 'email', revenue: 'total price', date: 'check-in date', code: 'coupon name', discount: 'coupon discount', requireMonth: false }) },
  'Alicia/Selah Place': { client: 'Selah Place', am: 'Alicia', h: flat({ guest: ['guest name'], email: 'email', revenue: 'total paid', date: 'check-in date', code: 'coupon name', discount: 'coupon discount', status: 'status', requireMonth: false }) },
  'Alicia/Green Springs Inn': { client: 'Green Springs Inn', am: 'Alicia', h: flat({ guest: ['guest name'], email: 'email', revenue: 'total paid', date: 'check-in date', code: 'coupon name', discount: 'coupon discount', status: 'status', requireMonth: false }) },
  'Alicia/Hiawassee Glamping': { client: 'Hiawassee Glamping', am: 'Alicia', h: flat({ guest: ['name'], email: 'email', revenue: 'totalamount', date: 'datecreated', code: 'promotioncode' }) },
  // 4 Dec: Alicia re-exported the tab as "Hiawassee" (Lodgify: Id, Source, PromotionsTotal, Promo Code Name)
  'Alicia/Hiawassee': { client: 'Hiawassee Glamping', am: 'Alicia', h: flat({ guest: ['name'], email: 'email', revenue: 'totalamount', date: 'datecreated', code: 'promo code name', discount: 'promotionstotal', source: 'source', ref: 'id' }) },
  'Alicia/Gooseberry': { client: 'Gooseberry Lodges', am: 'Alicia', h: flat({ guest: ['first name', 'last name'], email: 'e-mail', revenue: 'payment total', date: 'booked-on date', code: 'promotion code', discount: 'promotional discount' }) },
  'Alicia/Away2PA': {
    client: 'Away2PA', am: 'Alicia', h: flat({
      guest: ['first name', 'last name'], email: 'email address', revenue: 'paid', date: 'booked', discount: 'discount amount', code: 'discount name', ref: 'booking #',
      // "HiddenGem- Welcome Offer based on $100.00 per stay" = WELCOME100; "Welcome Back- HG …" = WELCOMEBACK10
    }),
  },
  // ── Anna ──
  'Anna/The Outpost': { client: 'The Outpost', am: 'Anna', h: flat({ guest: ['guest first name'], email: 'guest email', revenue: 'total price', date: 'booking date', discount: 'guest discount', codeFromText: codeFromHospitable }) },
  'Anna/Ponderosa Pines Resort': { client: 'Ponderosa Pines Resort', am: 'Anna', h: flat({ guest: ['guest first name'], email: 'guest email', revenue: 'total price', date: 'booking date', discount: 'guest discount', codeFromText: codeFromHospitable }) },
  'Anna/Walden Retreats': { client: 'Walden Retreats', am: 'Anna', h: walden },
  'Anna/Taberg Falls': { client: 'Tàberg Falls', am: 'Anna', h: flat({ guest: ['guest name'], email: 'email', revenue: 'total price', date: 'reservation date', code: 'coupon name', discount: 'coupon discount', source: 'channel', status: 'status', to: 99 }) },
  'Anna/Arca Boutique Hotel': { client: 'Arca Boutique Hotel', am: 'Anna', h: flat({ guest: ['name'], email: 'email', revenue: 'grand total', date: 'date booked', source: 'source' }) },
  // ── Kristal ──
  'Kristal/Parker Reserve': { client: 'Parker Reserve', am: 'Kristal', h: flat({ guest: ['guest name'], email: 'guest email', revenue: 'gross revenue', date: 'booked at', code: 'discount code' }) },
  'Kristal/StayLuxe': { client: 'StayLuxe', am: 'Kristal', h: flat({ guest: ['guest name'], email: 'guest email', revenue: 'gross revenue', date: 'booked at', code: 'discount code' }) },
  'Kristal/Myrinn': { client: 'Myrinn', am: 'Kristal', h: flat({ guest: ['guest'], email: "guest's email", revenue: 'total payout', code: 'discount code' }) },
  'Kristal/Stay with Branch': { client: 'Stay with Branch', am: 'Kristal', h: flat({ guest: ['guest'], email: "guest's email", revenue: 'total payout', code: 'discount code' }) },
  'Kristal/Three Suns Cabins': { client: 'Three Suns Cabins', am: 'Kristal', h: flat({ guest: ['guest_first_name'], email: 'guest_email', revenue: 'revenue', date: 'booking_date', discount: 'guest_discount', source: 'platform' }) },
  'Kristal/Raven Rock Mountain': 'skip', // no Meta ad account / spend in November
  // ── Makenna (Guesty) ──
  ...Object.fromEntries(['Paradise Pointe', 'Treetop Escapes', 'Stay Saluda', 'Inspired Retreats', 'Ridge & Falls', 'Little River Landing'].map((t) => [
    `Makenna/${t}`, { client: t, am: 'Makenna', h: flat({ guest: ['guest'], email: "guest's email", revenue: 'total payout', date: 'creation date', code: 'coupon code', discount: 'coupon discount' }) },
  ])),
  'Makenna/FLOHOM': { client: 'Flohom', am: 'Makenna', h: flat({ guest: ['guest name'], email: 'email', revenue: 'total price', date: 'reservation date', code: 'coupon name', discount: 'coupon discount' }) },
  // ── Charlotte ──
  'Charlotte/Starlight Haven Hot Springs': { client: 'Starlight Haven Hot Springs', am: 'Charlotte', h: starlight(false) },
  'Charlotte/Starlight Haven Weiss Lake': { client: 'Starlight Haven Weiss Lake', am: 'Charlotte', h: starlight(true) },
  'Charlotte/Home Base': { client: 'Home Base', am: 'Charlotte', h: flat({ guest: ['guest'], email: "guest's email", revenue: 'total payout', date: 'check-in', code: 'coupon code', source: 'source', requireMonth: false }) },
  'Charlotte/Stay on 30a': { client: 'Stay on 30a', am: 'Charlotte', h: flat({ guest: ['guest'], email: "guest's email", revenue: 'total payout', date: 'check-in', code: 'coupon code', requireMonth: false }) },
  'Charlotte/Asheville River Cabins': { client: 'Asheville River Cabins', am: 'Charlotte', h: cloudbedsWithCodes({ name: 'name', res: 'reservation number', revenue: 'grand total', date: 'reservation date', source: 'source', status: 'status', sideFrom: 10 }) },
  'Charlotte/Glasscombe': { client: 'Glasscombe', am: 'Charlotte', h: cloudbedsWithCodes({ name: 'name', res: 'reservation number', revenue: 'grand total', date: 'date booked', dmy: true, source: 'source', status: 'status', sideFrom: 13 }) },
  'Charlotte/North Star': { client: 'North Star Lodge & Resort', am: 'Charlotte', h: cloudbedsWithCodes({ name: 'name', res: 'reservation number', revenue: 'grand total', date: 'reservation date', source: 'source', status: 'status', sideFrom: 14 }) },
  'Charlotte/Sunapee Stays': { client: 'Sunapee Stays', am: 'Charlotte', h: sunapee },
  'Charlotte/Sheet 1': 'skip', // raw Cloudbeds export behind the Asheville tab (all sources)
  'Charlotte/Sheet 1 (1)': 'skip', // raw Cloudbeds export behind the North Star tab
  'Charlotte/Sheet 1 (2)': 'skip', // raw Cloudbeds export behind the Glasscombe tab
  'Charlotte/Sheet16': 'skip', // empty
  // ── Chiara ──
  'Chiara/Bison Ridge Retreat': { client: 'Bison Ridge Retreat', am: 'Chiara', h: flat({ guest: ['guest'], email: "guest's email", revenue: 'total paid', date: 'check-in', code: 'coupon code', requireMonth: false }) },
  'Chiara/Stay Southern Illinois': 'skip', // property revenue summary, no booking rows (handled as sheet-revenue only)
  'Chiara/Columbia Gorge Getaways': { client: 'Columbia Gorge Getaways', am: 'Chiara', h: resnexusWithPackages },
  'Chiara/Tuxedo Falls': { client: 'Tuxedo Falls', am: 'Chiara', h: resnexusWithPackages },
  'Chiara/Oak & Ember': { client: 'Oak & Ember', am: 'Chiara', h: flat({ guest: ['guest_first_name', 'code'], revenue: 'revenue', date: 'booking_date', discount: 'guest_discount', source: 'platform', status: 'status' }) },
  'Chiara/Cabin Collective': { client: 'Cabin Collective', am: 'Chiara', h: ownerRezLedger },
  'Chiara/Dunya Camp': 'skip', // empty tab
  // ── Nicole ──
  'Nicole/Evergreen Cabins': { client: 'Evergreen Cabins', am: 'Nicole', h: flat({ guest: ['guest_first_name', 'guest_last_name'], email: 'guest_email', revenue: 'revenue', date: 'booking_date', code: 'discount code', discount: 'guest_discount', source: 'platform' }) },
  'Nicole/Endless Stays': { client: 'Endless Stays', am: 'Nicole', h: flat({ guest: ['guest_first_name', 'guest_last_name'], email: 'guest_email', revenue: 'revenue', date: 'booking_date', code: 'discount code', discount: 'guest_discount', source: 'platform' }) },
  'Nicole/Red White & Blue Views': { client: 'Red White & Blue Views', am: 'Nicole', h: flat({ guest: ['guest'], revenue: 'total price', date: 'reservation date', code: 'coupon name', discount: 'coupon discount' }) },
  'Nicole/Best Texas Travels': { client: 'Best Texas Travel', am: 'Nicole', h: flat({ guest: ['guest'], revenue: 'total price', date: 'reservation date', code: 'coupon name', discount: 'coupon discount', source: 'channel' }) },
  'Nicole/Nine Pines Retreats': { client: 'Nine Pines Retreats', am: 'Nicole', h: flat({ headerRow: 3, guest: ['guest'], revenue: 'total paid', date: 'reservation date', code: 'coupon name', discount: 'coupon discount', source: 'channel' }) },
};

// PMS cross-check corrections (HiddenGem AI pms_bookings, read 2026-12-03 with
// the platform's own status, direct-channel and property rules). Only fixes the
// PMS settles beyond doubt: rows an AM tab lists as bookings that the PMS
// records as cancelled / inquiry / expired (Makenna's FLOHOM export has no
// status column), and month-edge bookings the export dates in UTC. Matched by
// exact amount, one row per entry.
const PMS_CORRECTIONS: Record<string, { drop?: { amount: number; reason: string }[]; keepOutsideMonth?: { amount: number; reason: string }[]; adjust?: { amount: number; to: number; reason: string }[] }> = {
  Flohom: {
    drop: ([
      [1292.48, 'cancelled'], [1355.78, 'cancelled'], [453.44, 'cancelled'], [470.48, 'cancelled'], [553.77, 'cancelled'], [733.23, 'cancelled'],
      [1077.87, 'inquiry'], [701.54, 'inquiry'], [747.86, 'inquiry'], [793.47, 'inquiry'], [1512.05, 'expired'], [1754.38, 'expired'],
    ] as [number, string][]).map(([amount, st]) => ({ amount, reason: 'PMS status: ' + st })),
    keepOutsideMonth: [{ amount: 839.56, reason: 'PMS booked_at is 30 Nov (Eastern); the export shows 1 Dec (UTC)' }],
  },
  // Nicole's tab lists 8 VIP100 bookings at their price before the $100 discount;
  // the PMS has them after it (Shawal 2026-12-03: use the PMS figure, $9,667.81).
  'Red White & Blue Views': {
    adjust: [605.38, 605.38, 605.38, 605.38, 424.43, 424.43, 424.43, 424.43].map((amount) => ({ amount, to: Math.round((amount - 100) * 100) / 100, reason: 'PMS amount after the VIP100 discount' })),
  },
};
function applyPmsDrops(c: Collector): void {
  for (const a of PMS_CORRECTIONS[c.client]?.adjust ?? []) {
    const b = c.bookings.find((x) => Math.abs(x.revenue - a.amount) < 0.005 && !(x as Booking & { adjusted?: boolean }).adjusted);
    if (!b) { c.notes.push('PMS adjustment found no row at $' + a.amount); continue; }
    b.revenue = a.to;
    (b as Booking & { adjusted?: boolean }).adjusted = true;
  }
  const nAdj = (PMS_CORRECTIONS[c.client]?.adjust ?? []).length;
  if (nAdj) c.notes.push(nAdj + ' booking amounts set to the PMS amount (' + PMS_CORRECTIONS[c.client]!.adjust![0].reason + ')');
  for (const d of PMS_CORRECTIONS[c.client]?.drop ?? []) {
    const i = c.bookings.findIndex((b) => Math.abs(b.revenue - d.amount) < 0.005);
    if (i < 0) { c.notes.push('PMS correction found no row at $' + d.amount); continue; }
    const [b] = c.bookings.splice(i, 1);
    c.drop(d.reason, b.guest, b.revenue, b.date);
  }
}

// Clients whose November bookings come from the HiddenGem AI PMS instead of the
// AM tab (Shawal, 2026-12-03: "use the PMS figures now"): the tab misses
// bookings the PMS has (Home Base, Cabin Collective), carries part-payments
// (Away2PA's "Paid"), or there is no tab (The Preserve, Brightwild). Rows in
// Monthly Data/2026-11 November/pms-bookings.csv, pulled with the platform's
// rules (booked in Nov ET, revenue statuses, non-OTA incl. Hopper / Google
// Vacation Rentals, no owner stays, tenant property filter). Promo codes carry
// over from the AM tab by booking number (OwnerRez ORB…) or email, one AM row
// per PMS row; Guesty rows bring their own codes.
const PMS_REPLACE: Record<string, string> = {
  'Home Base': 'Charlotte', 'Away2PA': 'Alicia', 'Cabin Collective': 'Chiara', 'The Preserve': '(no AM tab)',
  'Arca Boutique Hotel': 'Anna', // Shawal 2026-12-03: tracking row was a $6,000 placeholder
  'Stay Southern Illinois': 'Chiara', // Shawal 2026-12-03: tab is a property summary; Southern Illinois Cabins site bookings only (revenue stays the sheet's)
};
interface PmsRow { client: string; external_id: string; booked: string; amount: string; platform: string; guest: string; email: string; code: string }
function loadPmsRows(): PmsRow[] {
  const file = path.join(SRC, 'pms-bookings.csv');
  if (!fs.existsSync(file)) return [];
  const lines = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/);
  const hdr = lines[0].split(',');
  return lines.slice(1).map((l) => { const v = l.split(','); return Object.fromEntries(hdr.map((h, i) => [h, (v[i] ?? '').trim()])) as unknown as PmsRow; });
}
function replaceWithPms(c: Collector, rows: PmsRow[]): void {
  const mine = rows.filter((r) => r.client === c.client);
  if (!mine.length) return;
  const byRef = new Map<string, Booking>();
  const byEmail = new Map<string, Booking[]>();
  for (const b of c.bookings) {
    if (b.ref) byRef.set(b.ref.replace(/^ORB/i, ''), b);
    if (b.email) byEmail.set(b.email.toLowerCase(), [...(byEmail.get(b.email.toLowerCase()) ?? []), b]);
  }
  const used = new Set<Booking>();
  const next: Booking[] = mine.map((p) => {
    let am = byRef.get(p.external_id);
    if (am && used.has(am)) am = undefined;
    if (!am && p.email) am = (byEmail.get(p.email.toLowerCase()) ?? []).find((b) => !used.has(b));
    // last resort for rows without email (e.g. a manual Guesty booking): same guest name
    if (!am) am = c.bookings.find((b) => !used.has(b) && normName(b.guest) === normName(p.guest) && normName(p.guest).length > 4);
    if (am) used.add(am);
    return { guest: p.guest, email: p.email, revenue: Number(p.amount), date: p.booked, code: p.code || am?.code || '', discount: am?.discount ?? 0, source: p.platform + ' (HG AI PMS)', ref: p.external_id };
  });
  let updated = 0;
  for (const b of c.bookings) {
    if (!used.has(b)) c.drop('not a confirmed direct November booking in the PMS', b.guest, b.revenue, b.ref || b.date);
    else updated++;
  }
  c.notes.push('bookings taken from the HG AI PMS (' + next.length + '); ' + updated + ' matched an AM row (codes carried over), ' + (next.length - updated) + ' were missing from the tab');
  c.bookings = next;
}

// Clients whose booking system reports in another currency (Shawal 2026-12-03:
// Glasscombe's figures are pounds; convert so totals and ROAS stay in USD).
// Rate = November 2026 average of the ECB daily GBP/USD reference rate
// (api.frankfurter.app, 21 business days, range 1.3048-1.3500).
const CURRENCY: Record<string, { rate: number; note: string }> = {
  Glasscombe: { rate: 1.3245, note: 'amounts converted from GBP at 1.3245 USD (November 2026 average ECB rate)' },
};
function convertCurrency(c: Collector): void {
  const fx = CURRENCY[c.client];
  if (!fx) return;
  const r2 = (n: number) => Math.round(n * fx.rate * 100) / 100;
  for (const b of c.bookings) { b.revenue = r2(b.revenue); b.discount = r2(b.discount); }
  for (const d of c.drops) d.revenue = r2(d.revenue);
  c.notes.push(fx.note);
}

// Code names a PMS writes instead of the code itself (Shawal-confirmed meaning):
// Lodgify labels Hiawassee's $50 welcome offer "HiddenGem Promo Code" (WELCOME50).
const CODE_ALIASES: Record<string, Record<string, string>> = {
  'Hiawassee Glamping': { 'HIDDENGEM PROMO CODE': 'WELCOME50' },
};

// Away2PA's code column holds discount names, not codes.
const AWAY2PA_CODES: [RegExp, string][] = [[/welcome offer/i, 'WELCOME100'], [/welcome ?back/i, 'WELCOMEBACK10']];

/** Starlight (Cloudbeds/ResNexus guest export + a side table of "Package: … Welcome Email (10% …)" uses by stay night). */
function starlight(weiss: boolean): Handler {
  return (ws, c) => {
    const main = readTable(ws, { to: weiss ? 9 : 7 });
    const side = readTable(ws, { from: weiss ? 11 : 9, to: weiss ? 15 : 13 });
    // package uses: one line per night; key by name (Hot Springs has no res# in the main table)
    const welcomeByName = new Map<string, string>();
    const welcomeByRes = new Map<string, string>();
    const other = new Map<string, number>();
    for (const row of side.rows) {
      const det = str(row.get('details'));
      const name = str(row.get('name'));
      if (!det) continue;
      if (/welcome email/i.test(det)) { welcomeByName.set(normName(name), 'STAR23'); welcomeByRes.set(str(row.get('res#')), 'STAR23'); }
      else other.set(det.replace(/^Package:\s*/i, '').slice(0, 40), (other.get(det) ?? 0) + 1);
    }
    if (other.size) c.notes.push(`side table also lists other packages: ${[...other.keys()].join('; ')}`);
    let matched = 0;
    for (const row of main.rows) {
      const guest = `${str(row.get('first name'))} ${str(row.get('last name'))}`.trim();
      const res = weiss ? dateToSerial(row.get('reservation')) : '';
      const code = (res && welcomeByRes.get(res)) || welcomeByName.get(normName(guest)) || '';
      const key = res || [normName(guest), str(row.get('start date')), str(row.get('reserved on')), str(row.get('reservation total'))].join('|');
      if (c.add({ guest, email: str(row.get('email')), revenue: num(row.get('reservation total')), date: isoDate(row.get('reserved on')), code, ref: res }, { dedupeKey: key }) && code) matched++;
    }
    c.notes.push(`${welcomeByName.size} guests in the welcome-package side table; ${matched} of them matched a November booking in the main table (the side table is by stay night, so the rest are stays booked in earlier months)`);
  };
}

/** Cloudbeds main table + side table (Res#, Name, Surname, Arrival, Departure, Code). */
function cloudbedsWithCodes(o: { name: string; res: string; revenue: string; date: string; dmy?: boolean; source: string; status: string; sideFrom: number }): Handler {
  return (ws, c) => {
    const main = readTable(ws, { to: o.sideFrom - 2 });
    // the side table's header is on row 1 or 2 (Asheville's starts one row down)
    let sideHdr = 1;
    while (sideHdr < 4 && str(ws.getRow(sideHdr).getCell(o.sideFrom).value).toLowerCase() !== 'reservation number') sideHdr++;
    const side = readTable(ws, { from: o.sideFrom, headerRow: sideHdr });
    const codes = sideUses(side, 'reservation number', (row) => cleanCode(row.get('code')));
    let matched = 0;
    const seen = new Set<string>();
    for (const row of main.rows) {
      const res = str(row.get(o.res));
      const code = codes.get(res) ?? '';
      if (c.add({ guest: str(row.get(o.name)), email: str(row.get('email')), revenue: num(row.get(o.revenue)), date: isoDate(row.get(o.date), o.dmy), code, source: str(row.get(o.source)), ref: res }, { status: str(row.get(o.status)) }) && code) { matched++; seen.add(res); }
    }
    const unmatched = [...codes.keys()].filter((r) => !seen.has(r));
    c.notes.push(`code side table: ${codes.size} reservations with a code; ${matched} matched a kept November booking; ${unmatched.length} not in the kept main table (booked in another month, or dropped)`);
  };
}

/** Sunapee (Track export): code = the discount line-item column that is non-zero. */
function sunapee(ws: ExcelJS.Worksheet, c: Collector): void {
  const t = readTable(ws, { to: 38 });
  // "First Stay Promo" is the welcome offer line; treated as WELCOME10 (to confirm with Charlotte)
  const promoCols: [string, string][] = [['first stay promo', 'WELCOME10'], ['black friday 2026', 'BLACKFRIDAY2026'], ['friends 20%', 'FRIENDS20'], ['special discount 10%', 'SPECIAL10'], ['last minute discount', 'LASTMINUTE']];
  for (const row of t.rows) {
    let code = '', disc = 0;
    for (const [h, name] of promoCols) { const v = num(row.get(h)); if (v && v < 0) { code = name; disc = -v; break; } }
    // revenue: "Gross" (rent + surcharges − discounts + taxes), the booking value incl. tax
    c.add({ guest: str(row.get('guest')), revenue: num(row.get('gross')), date: isoDate(row.get('booked')), code, discount: disc, source: str(row.get('listing site')) }, { status: str(row.get('status')) });
  }
};

/** ResNexus guest export (all-time for Tuxedo) + a package-use list by stay night below it (CGG) or pasted as CSV text (Tuxedo). */
// Clients whose package-use list (by stay night) counts as code uses for guests
// who booked in an earlier month (Shawal, 4 Dec 2026: CGG's "Welcome Offer (10%)"
// lines are the WELCOME10 offer).
const PACKAGE_PRIOR_USES = new Set<string>(['Columbia Gorge Getaways', 'Tuxedo Falls', 'Walden Retreats']);
// Count every reservation on the list, even when its stay lines all fall in a
// later month (Shawal, 4 Dec: CGG's December-stay guests "made the booking in
// Nov"; the tab's November bookings table does not list them).
const PACKAGE_COUNT_ALL_LISTED = new Set<string>(['Columbia Gorge Getaways']);

function resnexusWithPackages(ws: ExcelJS.Worksheet, c: Collector): void {
  const main = readTable(ws, { to: 24 });
  const pkgs = new Map<string, string>(); // res# → package
  const pkgRows: { res: string; name: string; det: string; amt: number; date: string }[] = [];
  for (const row of main.rows) {
    // CGG: rows below the guest table with Res# | Date | Name | Details | Amount in cols 1-5
    const a = str(row.at(1)), d = str(row.at(4));
    if (/^\d{4,}$/.test(a) && /package|discount|friends|trade|ambassador/i.test(d)) pkgRows.push({ res: a, name: str(row.at(3)), det: d, amt: num(row.at(5)), date: isoDate(row.at(2)) });
    // Tuxedo: the same list pasted as one comma-joined cell
    const m = a.match(/^(\d{4,}),([\d/]+),([^,]*),(.*?),"?\$?([\d,.]+)"?$/);
    if (m) pkgRows.push({ res: m[1], name: m[3], det: m[4], amt: num(m[5]), date: isoDate(m[2]) });
  }
  for (const p of pkgRows) {
    const code = /welcome offer/i.test(p.det) ? 'WELCOME10' : /vip/i.test(p.det) ? 'VIP10' : '';
    if (code) pkgs.set(p.res, code);
  }
  const others = [...new Set(pkgRows.filter((p) => !/welcome offer|vip/i.test(p.det)).map((p) => p.det.replace(/^Package:\s*/i, '').slice(0, 30)))];
  let matched = 0;
  const matchedRes = new Set<string>();
  for (const row of main.rows) {
    const first = str(row.get('first name'));
    if (!first || /^\d/.test(first) || first.toLowerCase() === 'res#') continue; // package list rows
    const res = str(row.get('reservation'));
    const code = pkgs.get(res) ?? '';
    if (c.add({ guest: `${first} ${str(row.get('last name'))}`.trim(), email: str(row.get('email')), revenue: num(row.get('reservation total')), date: isoDate(row.get('reserved on')), code, ref: res }, { dedupeKey: res || undefined }) && code) { matched++; matchedRes.add(res); }
  }
  // Package uses by guests who booked in an earlier month and stayed in this
  // one: a $0 code use (counts as an attributed booking, adds no revenue, is
  // not a direct booking), as for Tuxedo in October (Shawal). Only reservations
  // with a package line dated in the month; later stays wait for their month.
  let priorUses = 0;
  if (PACKAGE_PRIOR_USES.has(c.client)) {
    for (const [res, code] of pkgs) {
      if (matchedRes.has(res)) continue;
      const lines = pkgRows.filter((p) => p.res === res);
      if (!PACKAGE_COUNT_ALL_LISTED.has(c.client) && !lines.some((p) => p.date.startsWith(MONTH))) continue;
      if (c.add({ guest: lines[0].name + ' (prior-month booking)', revenue: 0, code, ref: res }, { keepZero: true, requireMonth: false })) priorUses++;
    }
  }
  c.notes.push(`package-use list: ${pkgRows.length} night lines, ${pkgs.size} reservations with Welcome Offer/VIP; ${matched} matched a November booking; ${priorUses} November stays booked earlier added as $0 code uses. Other packages listed (not HG codes): ${others.join('; ') || 'none'}`);
};

/** Walden (ResNexus guest export, no reservation # column) + package-use list
 *  below it (Res# | Date | Name | Details, one line per night). October's
 *  Hospitable export showed "Walden Subscriber Discount … (WELCOME10)", so that
 *  package = WELCOME10; matched to bookings by guest name. */
function walden(ws: ExcelJS.Worksheet, c: Collector): void {
  const t = readTable(ws, { to: 9 });
  const byName = new Map<string, string>();
  const listNames = new Map<string, { name: string; dates: string[] }>();
  const other = new Set<string>();
  for (const row of t.rows) {
    const a = str(row.at(1)), name = str(row.at(3)), det = str(row.at(4));
    if (!/^\d{5,}$/.test(a) || !det) continue;
    if (/subscriber discount/i.test(det)) {
      byName.set(normName(name), 'WELCOME10');
      const e = listNames.get(normName(name)) ?? { name, dates: [] }; e.dates.push(isoDate(row.at(2))); listNames.set(normName(name), e);
    }
    else other.add(det.replace(/^Package:\s*/i, '').slice(0, 30));
  }
  let matched = 0;
  const matchedNames = new Set<string>();
  for (const row of t.rows) {
    const first = str(row.get('first name'));
    if (!first || /^\d/.test(first) || first.toLowerCase() === 'res#') continue;
    const guest = `${first} ${str(row.get('last name'))}`.trim();
    const key = [normName(guest), str(row.get('start date')), str(row.get('reserved on')), str(row.get('reservation total'))].join('|');
    const code = byName.get(normName(guest)) ?? '';
    if (c.add({ guest, email: str(row.get('email')), revenue: num(row.get('reservation total')), date: isoDate(row.get('reserved on')), code }, { dedupeKey: key }) && code) { matched++; matchedNames.add(normName(guest)); }
  }
  // November stays booked earlier: $0 code uses (rule shared with CGG / Tuxedo)
  let priorUses = 0;
  if (PACKAGE_PRIOR_USES.has(c.client)) {
    for (const [k, e] of listNames) {
      if (matchedNames.has(k)) continue;
      if (!PACKAGE_COUNT_ALL_LISTED.has(c.client) && !e.dates.some((d) => d.startsWith(MONTH))) continue;
      if (c.add({ guest: e.name + ' (prior-month booking)', revenue: 0, code: 'WELCOME10' }, { keepZero: true, requireMonth: false })) priorUses++;
    }
  }
  c.notes.push(`package-use list: ${byName.size} guests with "Walden Subscriber Discount" (= WELCOME10 in October's export), ${matched} matched a November booking by name, ${priorUses} November stays booked earlier added as $0 code uses; other packages: ${[...other].join('; ')}`);
}

/** OwnerRez line-item ledger: one booking = all lines with the same Booking #. */
function ownerRezLedger(ws: ExcelJS.Worksheet, c: Collector): void {
  const t = readTable(ws, { to: 10 });
  const byRes = new Map<string, { total: number; site: string; codes: string[]; disc: number; arrival: string }>();
  for (const row of t.rows) {
    const res = str(row.get('booking #'));
    if (!/^ORB/i.test(res)) continue;
    const e = byRes.get(res) ?? { total: 0, site: str(row.get('listing site')), codes: [], disc: 0, arrival: isoDate(row.get('arrival')) };
    const amt = num(row.get('amount')) || 0;
    e.total += amt;
    if (str(row.get('type')).toLowerCase() === 'discount') {
      const d = str(row.get('description'));
      e.disc += -amt;
      if (/welcome offer/i.test(d)) e.codes.push('WELCOME10');
      else if (/welcome back/i.test(d)) e.codes.push('WELCOMEBACK10');
      else { const m = d.match(/^([A-Z][A-Z0-9]{3,})\b/); e.codes.push(m ? m[1] : `(${d.slice(0, 30)})`); }
    }
    byRes.set(res, e);
  }
  for (const [res, e] of byRes) {
    const code = e.codes.find((x) => !x.startsWith('(')) ?? '';
    c.add({ guest: res, revenue: Math.round(e.total * 100) / 100, code, discount: e.disc, source: e.site, ref: res }, { requireMonth: false });
  }
  c.notes.push('ledger has no guest name, email or booking date: booking # used as the guest, booked-in-November not verifiable; revenue = sum of all lines incl. tax and damage protection');
};

// ── main ────────────────────────────────────────────────────────────────────
const FILES: [string, string][] = [['Alicia', 'Alicia November.xlsx'], ['Anna', 'Anna November.xlsx'], ['Charlotte', 'Charlotte November.xlsx'], ['Chiara', 'Chiara November.xlsx'], ['Kristal', 'Kristal November.xlsx'], ['Makenna', 'Makenna November.xlsx'], ['Nicole', 'Nicole November.xlsx']];

async function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const results: TabResult[] = [];
  const pmsRows = loadPmsRows();
  const unknownTabs: string[] = [];
  for (const [am, file] of FILES) {
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.readFile(path.join(SRC, file));
    for (const ws of wb.worksheets) {
      const key = `${am}/${ws.name.trim()}`;
      const spec = HANDLERS[key];
      if (spec === 'skip') continue;
      if (!spec) { unknownTabs.push(key); continue; }
      const c = new Collector(spec.client, spec.am, ws.name);
      spec.h(ws, c);
      applyPmsDrops(c);
      if (spec.client === 'Away2PA') for (const b of c.bookings) { const hit = AWAY2PA_CODES.find(([re]) => re.test(b.code)); b.code = hit ? hit[1] : b.code; }
      for (const b of c.bookings) { const a = CODE_ALIASES[spec.client]?.[b.code]; if (a) b.code = a; }
      if (PMS_REPLACE[spec.client]) replaceWithPms(c, pmsRows);
      convertCurrency(c);
      results.push(c.result());
    }
  }

  for (const [client, am] of Object.entries(PMS_REPLACE)) {
    if (results.some((r) => r.client === client)) continue;
    const c = new Collector(client, am, '(HG AI PMS, no AM tab)');
    replaceWithPms(c, pmsRows);
    if (c.bookings.length) results.push(c.result());
  }

  const csvCell = (v: unknown) => { const s = v === null || v === undefined ? '' : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  for (const r of results) {
    const dir = path.join(OUT, r.client);
    fs.mkdirSync(dir, { recursive: true });
    const hasCodes = r.bookings.some((b) => b.code);
    const hasDisc = r.bookings.some((b) => b.discount > 0);
    // no codes but discount amounts → amount-based attribution (drop the code column)
    const header = !hasCodes && hasDisc ? 'Guest,Email,Revenue,Check-in date,Coupon discount,Source' : 'Guest,Email,Revenue,Check-in date,Coupon name,Coupon discount,Source';
    const lines = r.bookings.map((b) => (!hasCodes && hasDisc ? [b.guest, b.email, b.revenue, b.date, b.discount || '', b.source] : [b.guest, b.email, b.revenue, b.date, b.code, b.discount || '', b.source]).map(csvCell).join(','));
    fs.writeFileSync(path.join(dir, 'PMS data.csv'), [header, ...lines].join('\n') + '\n', 'utf8');
  }

  const audit = results.map((r) => {
    const dropsByReason: Record<string, { rows: number; revenue: number; examples: string[] }> = {};
    for (const d of r.drops) {
      const k = d.reason.startsWith('status:') ? d.reason.toLowerCase() : d.reason;
      const e = dropsByReason[k] ?? { rows: 0, revenue: 0, examples: [] };
      e.rows++; e.revenue = Math.round((e.revenue + d.revenue) * 100) / 100;
      if (e.examples.length < 4) e.examples.push(`${d.guest}${d.detail ? ` (${d.detail})` : ''}${d.revenue ? ` $${d.revenue}` : ''}`);
      dropsByReason[k] = e;
    }
    const codes: Record<string, number> = {};
    for (const b of r.bookings) if (b.code) codes[b.code] = (codes[b.code] ?? 0) + 1;
    const emails = r.bookings.filter((b) => b.email).length;
    return {
      client: r.client, am: r.am, tab: r.tab,
      bookings: r.bookings.length,
      revenue: Math.round(r.bookings.reduce((s, b) => s + b.revenue, 0) * 100) / 100,
      withEmail: emails, codes, dropsByReason, notes: r.notes,
    };
  });
  fs.writeFileSync(path.join(SRC, 'conversion-audit.json'), JSON.stringify(audit, null, 2), 'utf8');
  // every kept and removed row, for the corrected workbooks (guest PII: stays in Monthly Data)
  fs.writeFileSync(path.join(SRC, 'conversion-rows.json'), JSON.stringify(results.map((r) => ({ client: r.client, am: r.am, tab: r.tab, bookings: r.bookings, removed: r.drops, notes: r.notes })), null, 2), 'utf8');
  for (const a of audit) {
    const drops = Object.entries(a.dropsByReason).map(([k, v]) => `${k} ${v.rows} ($${v.revenue.toLocaleString('en-US')})`).join('; ');
    console.log(`${a.client.padEnd(28)} ${String(a.bookings).padStart(3)} bk  $${a.revenue.toLocaleString('en-US').padStart(11)}  codes ${JSON.stringify(a.codes)}${drops ? `  | dropped: ${drops}` : ''}`);
  }
  if (unknownTabs.length) console.warn(`\nTabs with no spec (not converted): ${unknownTabs.join(', ')}`);
  console.log(`\n${results.length} clients written to ${OUT}`);
}

main().catch((err) => { console.error(err); process.exit(1); });
