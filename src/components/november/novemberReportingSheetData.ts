// November 2026 figures from the "Client Performance Tracking" Google Sheet
// (each client tab's November 2026 row: "Direct Booking Revenue" + "🎉 New
// Leads"), read 2026-12-03 from the full workbook export. A zero revenue here
// means the revenue is deliberately not taken from the sheet: the page falls
// back to the AM booking tab while still using the sheet's lead count.
//
// Signed off 2026-12-04. Not in this map: Nature Nooks (no November row).
// Arca Boutique Hotel is left out on purpose: its row reads $6,000 /
// 500 leads dated 27 Nov (round placeholder figures); per Shawal 2026-12-03 its
// revenue comes from the HG AI PMS (27 bookings, $82,095.30 re-read 4 Dec) via the snapshot. Dunya Camp has leads (481) but no revenue
// (ads-only). Sheet figures stand even where they include cancelled bookings
// (Taberg 5 / $3,542.20, Glasscombe 4 / $2,553.40), per Shawal 2026-12-03.
// Glasscombe's sheet figure is in pounds and is converted to USD (see below).
// Parker Reserve's tab has its header on row 3 (revenue 13,188.84, leads 50).
import type { ClientReportingFigures } from '@/components/september/septemberReportingSheetData';

export const NOVEMBER_REPORTING_SHEET: Record<string, ClientReportingFigures> = {
  // Arca: Ananya filled the row on 4 Dec ($84,050 = her tab across all sources /
  // 164 leads). Revenue stays HG AI's confirmed $82,095.30 (Shawal's call, 0 =
  // snapshot); leads from the sheet.
  'Arca Boutique Hotel': { directBookingRevenue: 0, newLeads: 164 },
  'Asheville River Cabins': { directBookingRevenue: 96759.27, newLeads: 1304 },
  // Per Shawal 2026-12-03, Away2PA, Cabin Collective and Home Base use the HG AI
  // PMS bookings (0 = take revenue from the snapshot, which now holds them):
  // Away2PA PMS 50 / $256,871.55 (sheet 219,532.73; tab 'Paid' = part-payments),
  // Cabin Collective PMS 30 / $56,835.67 (sheet = ledger 47,297.74, 5 bookings short).
  'Away2PA': { directBookingRevenue: 0, newLeads: 1910 },
  'Awayframes': { directBookingRevenue: 38072.23, newLeads: 1071 },
  'Best Texas Travel': { directBookingRevenue: 18970.26, newLeads: 181 },
  'Bison Ridge Retreat': { directBookingRevenue: 939.06, newLeads: 185 },
  'Cabin Collective': { directBookingRevenue: 0, newLeads: 323 },
  'Columbia Gorge Getaways': { directBookingRevenue: 12275, newLeads: 118 },
  'Endless Stays': { directBookingRevenue: 47919.58, newLeads: 1611 },
  'Evergreen Cabins': { directBookingRevenue: 28449.6, newLeads: 1147 },
  'Dunya Camp': { directBookingRevenue: 0, newLeads: 481 },
  // Sheet figure is pounds (Shawal 2026-12-03): GBP 15,633 x 1.3245 (November 2026
  // average ECB rate) = $20,705.69. The converter converts the tab the same way.
  // FLOHOM's row appeared 3 Dec (afternoon): $73,286.27 / 576 leads. The revenue is
  // Makenna's tab total incl. 12 rows the PMS records as cancelled / inquiry /
  // expired ($11,446.35); per Shawal the PMS figure stands (0 = snapshot,
  // 65 / $61,839.92), leads from the sheet.
  'Flohom': { directBookingRevenue: 0, newLeads: 576 },
  'Glasscombe': { directBookingRevenue: 20705.69, newLeads: 854 },
  'Gooseberry Lodges': { directBookingRevenue: 23405, newLeads: 285 },
  'Green Springs Inn': { directBookingRevenue: 46517.8, newLeads: 288 },
  'Hiawassee Glamping': { directBookingRevenue: 18960, newLeads: 243 },
  // Sheet reads 285,306.45 = the tab's 50 rows (142,357.05) + the tab's 'Total
  // (USD)' row (142,949.40) again: a double count. Now the HG AI PMS bookings:
  // 56 / $149,582.32 (Hopper and owner stays excluded; re-read 4 Dec, one
  // booking reduced in Guesty from $19,935.54 to $18,094.97).
  'Home Base': { directBookingRevenue: 0, newLeads: 172 },
  'Inspired Retreats': { directBookingRevenue: 47230.75, newLeads: 394 },
  'Little River Landing': { directBookingRevenue: 2436.3, newLeads: 116 },
  'Myrinn': { directBookingRevenue: 4957.35, newLeads: 168 },
  'Nine Pines Retreats': { directBookingRevenue: 31859.62, newLeads: 53 },
  'North Star Lodge & Resort': { directBookingRevenue: 61388.32, newLeads: 169 },
  'Oak & Ember': { directBookingRevenue: 19840.42, newLeads: 1582 },
  'Paradise Pointe': { directBookingRevenue: 156269.03, newLeads: 1205 },
  'Parker Reserve': { directBookingRevenue: 13188.84, newLeads: 50 },
  'Ponderosa Pines Resort': { directBookingRevenue: 47722.2, newLeads: 669 },
  // Sheet 10,467.81 counts 8 VIP100 bookings before the $100 discount; per Shawal
  // 2026-12-03 the PMS figure ($9,667.81) is used (0 = take it from the snapshot).
  'Red White & Blue Views': { directBookingRevenue: 0, newLeads: 185 },
  'Ridge & Falls': { directBookingRevenue: 6974.64, newLeads: 318 },
  'Selah Place': { directBookingRevenue: 19591, newLeads: 762 },
  'Starlight Haven Hot Springs': { directBookingRevenue: 116963.63, newLeads: 1644 },
  'Starlight Haven Weiss Lake': { directBookingRevenue: 37615.4, newLeads: 515 },
  'Stay on 30a': { directBookingRevenue: 356181.73, newLeads: 893 },
  'Stay Saluda': { directBookingRevenue: 20029.89, newLeads: 810 },
  'Stay Southern Illinois': { directBookingRevenue: 9152.29, newLeads: 319 },
  'Stay with Branch': { directBookingRevenue: 2574.66, newLeads: 208 },
  'StayLuxe': { directBookingRevenue: 500, newLeads: 138 },
  'Sunapee Stays': { directBookingRevenue: 19327.32, newLeads: 126 },
  'The Outpost': { directBookingRevenue: 11132.51, newLeads: 201 },
  'Three Suns Cabins': { directBookingRevenue: 8246.45, newLeads: 80 },
  'Treetop Escapes': { directBookingRevenue: 40922.79, newLeads: 1342 },
  'Tuxedo Falls': { directBookingRevenue: 55595.57, newLeads: 288 },
  'Tàberg Falls': { directBookingRevenue: 60161, newLeads: 2872 },
  'Walden Retreats': { directBookingRevenue: 75929.75, newLeads: 367 },
};
