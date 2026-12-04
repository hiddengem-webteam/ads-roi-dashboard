// November 2026 figures from the "Client Performance Tracking" Google Sheet
// (each client tab's November 2026 row: "Direct Booking Revenue" + "🎉 New
// Leads"), read 2026-12-03 and re-read 2026-12-04 from the full workbook export.
// A zero revenue here means the client has no revenue figure (Dunya Camp).
//
// Signed off 2026-12-04. Rule (Shawal, 4 Dec): every client's direct booking
// revenue is the client reporting sheet figure (the AMs pull it from their PMS);
// booking counts and attribution come from the AM tabs / HG AI. Exceptions:
// Home Base, whose sheet figure double counts its tab (see below), and Arca,
// whose revenue comes from HG AI's Cloudbeds connection (Shawal, 4 Dec evening).
// Not in this map: Nature Nooks (no November row, paused until May) and The
// Preserve (no tracking tab; revenue from HG AI via the snapshot). Dunya Camp has
// leads (481) but no revenue. Sheet figures stand even where the AM tabs or HG AI
// differ (cancelled bookings included at Taberg and Glasscombe, etc.).
// Glasscombe's sheet figure is in pounds and is converted to USD (see below).
// Parker Reserve's tab has its header on row 3 (revenue 13,188.84, leads 50).
import type { ClientReportingFigures } from '@/components/september/septemberReportingSheetData';

export const NOVEMBER_REPORTING_SHEET: Record<string, ClientReportingFigures> = {
  // Arca: Ananya filled the row on 4 Dec ($84,050 / 164 leads; it read $6,000 / 500
  // placeholders before). Per Shawal (4 Dec evening) revenue comes from HG AI's
  // Cloudbeds connection instead: 27 paid direct bookings, $82,095.30, via the
  // snapshot (0 = snapshot revenue). Leads stay the sheet's.
  'Arca Boutique Hotel': { directBookingRevenue: 0, newLeads: 164 },
  'Asheville River Cabins': { directBookingRevenue: 96759.27, newLeads: 1304 },
  // Away2PA and Cabin Collective: booking counts come from HG AI (50 and 30); revenue
  // is the sheet's (HG AI shows $256,871.55 and $56,835.67).
  'Away2PA': { directBookingRevenue: 219532.73, newLeads: 1910 },
  'Awayframes': { directBookingRevenue: 38072.23, newLeads: 1071 },
  'Best Texas Travel': { directBookingRevenue: 18970.26, newLeads: 181 },
  'Bison Ridge Retreat': { directBookingRevenue: 939.06, newLeads: 185 },
  'Cabin Collective': { directBookingRevenue: 47297.74, newLeads: 323 },
  'Columbia Gorge Getaways': { directBookingRevenue: 12275, newLeads: 118 },
  'Endless Stays': { directBookingRevenue: 47919.58, newLeads: 1611 },
  'Evergreen Cabins': { directBookingRevenue: 28449.6, newLeads: 1147 },
  'Dunya Camp': { directBookingRevenue: 0, newLeads: 481 },
  // FLOHOM: row added 3 Dec. Bookings are the 65 the PMS confirms; revenue is the
  // sheet's (HG AI's confirmed bookings total $61,839.92).
  'Flohom': { directBookingRevenue: 73286.27, newLeads: 576 },
  // Sheet figure is pounds (Shawal 2026-12-03): GBP 15,633 x 1.3245 (November 2026
  // average ECB rate) = $20,705.69. The converter converts the tab the same way.
  'Glasscombe': { directBookingRevenue: 20705.69, newLeads: 854 },
  'Gooseberry Lodges': { directBookingRevenue: 23405, newLeads: 285 },
  'Green Springs Inn': { directBookingRevenue: 46517.8, newLeads: 288 },
  'Hiawassee Glamping': { directBookingRevenue: 18960, newLeads: 243 },
  // Home Base: the sheet's 285,306.45 is the tab's 50 booking rows (142,357.05)
  // plus the tab's own 'Total (USD)' row (142,949.40) summed again. Until Charlotte
  // corrects it, the tab's total row stands (Shawal, 4 Dec).
  'Home Base': { directBookingRevenue: 142949.4, newLeads: 172 },
  'Inspired Retreats': { directBookingRevenue: 47230.75, newLeads: 394 },
  'Little River Landing': { directBookingRevenue: 2436.3, newLeads: 116 },
  'Myrinn': { directBookingRevenue: 4957.35, newLeads: 168 },
  'Nine Pines Retreats': { directBookingRevenue: 31859.62, newLeads: 53 },
  'North Star Lodge & Resort': { directBookingRevenue: 61388.32, newLeads: 169 },
  'Oak & Ember': { directBookingRevenue: 19840.42, newLeads: 1582 },
  'Paradise Pointe': { directBookingRevenue: 156269.03, newLeads: 1205 },
  'Parker Reserve': { directBookingRevenue: 13188.84, newLeads: 50 },
  'Ponderosa Pines Resort': { directBookingRevenue: 47722.2, newLeads: 669 },
  // Red White & Blue: the sheet counts 8 VIP100 bookings before the $100 discount
  // (HG AI shows $9,667.81); the sheet figure stands.
  'Red White & Blue Views': { directBookingRevenue: 10467.81, newLeads: 185 },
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
