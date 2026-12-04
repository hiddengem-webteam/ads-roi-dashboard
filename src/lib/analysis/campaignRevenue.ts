import { ClientData } from '@/types';

export interface CampaignRevenue {
  followers: number;
  followersUses: number;
  /** Followers uses that carry revenue (excludes $0 uses such as package-list guests who booked in an earlier month): the divisor for an average booking value. */
  followersPaidUses: number;
  followersDeduped: number;
  retargeting: number;
  retargetingUsesConversionValue: boolean;
  /** Retargeting bookings: Meta purchase events, or code uses when retargetingFromCodes. */
  retargetingBookings: number;
  /** Retargeting counted from Retarget-type promo code uses (client.retargetingFromPromoCodes). */
  retargetingFromCodes: boolean;
  /** The Retarget-type codes counted when retargetingFromCodes (e.g. ['VIP10']). */
  retargetingCodes: string[];
  /** Set when client.retargetingOverride replaced Meta's full purchase figures. */
  retargetingOverride?: { bookings: number; revenue: number; basis: string };
  newLeads: number;
}

/** Revenue (and attributed booking counts) per Meta campaign type, for one client. */
export function computeCampaignRevenue(client: ClientData | null | undefined): CampaignRevenue {
  const codes = client?.pmsAnalysis?.promoCode.codes ?? [];

  // Build set of PMS emails already attributed to New Leads (FB lead matches).
  // When both campaigns are running, a guest matched in FB leads takes priority
  // over any promo code they also used — so we exclude them from Followers.
  const fbLeadEmailSet = new Set<string>();
  for (const match of (client?.pmsAnalysis?.facebook.matches ?? [])) {
    if (match.pmsEmail) fbLeadEmailSet.add(match.pmsEmail.toLowerCase().trim());
  }

  let followers = 0;
  let followersUses = 0;
  let followersPaidUses = 0;
  let followersDeduped = 0; // guests moved to New Leads
  for (const code of codes) {
    const ct = code.campaignType.toLowerCase();
    if (ct.includes('follower')) {
      for (const guest of code.guests) {
        if (guest.isZeroRevenue) {
          // A recorded use without revenue this month (e.g. Tuxedo's promo-use
          // list naming prior-month bookings): counts as an attributed booking
          // so the campaign card matches the promo table, adds no revenue.
          followersUses++;
          continue;
        }
        const email = guest.email?.toLowerCase().trim();
        if (email && fbLeadEmailSet.has(email)) {
          followersDeduped++;
          continue; // already attributed to New Leads
        }
        followers += guest.revenue;
        followersUses++;
        followersPaidUses++;
      }
    }
  }

  // Retargeting: Meta's own purchase conversion value when it's reporting one
  // (Flohom and other clients with Meta pixel purchase tracking wired up);
  // otherwise fall back to FB purchase events × avg direct booking value.
  const avgBookingValue = client?.pmsAnalysis?.summary.avgDirectBookingValue ?? 0;
  const retargetingPurchases = client?.facebookStats?.retargeting?.purchases ?? 0;
  const retargetingConversionValue = client?.facebookStats?.retargeting?.purchasesConversionValue ?? 0;
  let retargetingUsesConversionValue = retargetingConversionValue > 0;
  let retargeting = retargetingUsesConversionValue
    ? retargetingConversionValue
    : retargetingPurchases * avgBookingValue;
  let retargetingBookings = retargetingPurchases;

  // Opt-in per client and month (set in the snapshot build): when Meta reports no
  // attributed purchases, count the Retarget-type code uses (VIP10 etc.) instead,
  // the same way Followers counts its codes. Guests already matched to New Leads
  // stay there.
  const retargetingFromCodes = !!client?.retargetingFromPromoCodes;
  const retargetingCodes: string[] = [];
  if (retargetingFromCodes) {
    retargeting = 0;
    retargetingBookings = 0;
    retargetingUsesConversionValue = false;
    for (const code of codes) {
      if (!code.campaignType.toLowerCase().includes('retarget')) continue;
      let counted = 0;
      for (const guest of code.guests) {
        const email = guest.email?.toLowerCase().trim();
        if (!guest.isZeroRevenue && email && fbLeadEmailSet.has(email)) continue;
        if (!guest.isZeroRevenue) retargeting += guest.revenue;
        retargetingBookings++;
        counted++;
      }
      if (counted > 0) retargetingCodes.push(code.code);
    }
  }

  // Opt-in per client and month: only part of Meta's purchases belong to this
  // client's scope (e.g. a pixel shared with the client's other brand sites).
  const retargetingOverride = client?.retargetingOverride;
  if (retargetingOverride && !retargetingFromCodes) {
    retargeting = retargetingOverride.revenue;
    retargetingBookings = retargetingOverride.bookings;
    retargetingUsesConversionValue = true;
  }

  // New Leads: revenue from matched Facebook leads in PMS
  const newLeads = client?.pmsAnalysis?.facebook.totalRevenue ?? 0;

  return {
    followers, followersUses, followersPaidUses, followersDeduped,
    retargeting, retargetingUsesConversionValue, retargetingBookings, retargetingFromCodes, retargetingCodes,
    retargetingOverride: retargetingOverride && !retargetingFromCodes ? retargetingOverride : undefined,
    newLeads,
  };
}
