// Per-client notes for November 2026 (signed off 2026-12-04), shown on each client's November
// view and included in the client-reporting JSON export. Keys are canonical
// dashboard client names. Data caveats only so far; AM notes from the tracking
// sheet ("Launched new RT Ads" etc.) are internal and left out.
export const NOVEMBER_CLIENT_NOTES: Record<string, string> = {
  'Nine Pines Retreats': 'Ads started on 25 November, so only the last six days of the month had ads running; the direct booking revenue covers the whole month.',
  'Stay Southern Illinois': 'Revenue is the client reporting sheet figure for the Southern Illinois Cabins site only; the 14 bookings come from the booking system connected to HiddenGem AI for that site. No promo codes are recorded, so attributed revenue is Meta\'s reported retargeting purchases (14, $9,300.84), capped at the site\'s revenue. October\'s booking count (80) came from an export covering the client\'s other brands too, so the change vs October is not like-for-like.',
  'Cabin Collective': 'Revenue is the client reporting sheet figure; the booking count (30) comes from the booking system connected to HiddenGem AI, which lists 5 bookings the monthly booking ledger did not.',
  'The Preserve': 'Only HiddenGem\'s funnel campaigns (from 10 November) are counted; the account\'s other campaigns are run by another agency. Direct bookings come from the booking system connected to HiddenGem AI (17 bookings). Guest details are not available there, so promo-code bookings cannot be matched; the 2 bookings from the lead campaign were identified in a manual review and are counted at the purchase value Meta reported for that campaign ($1,208.40).',
  'Dunya Camp': 'No data for November: no booking data was received for Dunya Camp, so bookings, revenue and Meta attribution are blank. Spend counts only HiddenGem\'s funnel campaigns (from 16 November); the client\'s own campaigns in the account are excluded.',
  'Arca Boutique Hotel': 'Revenue and the booking count (27 bookings, $82,095.30, across website, phone, email and walk-in reservations) come from the Cloudbeds booking system connected to HiddenGem AI. No HiddenGem promo codes were used.',
  'Glasscombe': 'Revenue is reported in pounds: £15,633 converted to $20,705.69 at 1.3245, the November 2026 average exchange rate.',
  'Home Base': 'Revenue is the total from the account manager\'s Guesty export ($142,949.40). The client reporting sheet\'s November figure counts those bookings twice and is being corrected.',
  'Nature Nooks': 'No booking data for November yet; ad spend is shown without revenue.',
  'Gooseberry Lodges': 'Meta reported no retargeting purchases for November, so Retargeting counts the 4 bookings made with the VIP10 retargeting code ($1,273.96), as confirmed in the booking system. Discovery counts the 10 WELCOME10 bookings.',
};
