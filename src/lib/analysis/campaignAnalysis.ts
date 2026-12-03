import { FacebookAdsRow, CampaignType, CampaignStats, ClientFacebookStats } from '@/types';
import { resolveClientName, isExcludedAccount } from '@/lib/accountMapping';

// Client-run "launch boom" campaigns are excluded from agency ROI (per Shawal,
// Jul 2026): the "LB " / "LB-" prefix marks Launch Boom, and the word "launch"
// catches client launch campaigns (Launch Blitz, Launch Special, etc.).
// Matched on a word boundary so "relaunch"/"launchpad" aren't swept up.
function isExcludedCampaign(lower: string): boolean {
  return lower.startsWith('lb ') || lower.startsWith('lb-') || /\blaunch\b/.test(lower);
}

// Client-run campaigns inside accounts the agency otherwise manages, matched by
// the client's own naming convention (raw ad-account name, lowercased → regex on
// the lowercased campaign name). Per Shawal (2026-11-09): Selah Place's client
// runs its own "SP | <property> | …" campaigns (Willow, Black Walnut; probably
// Launch Boom, unconfirmed) and they stay out of Selah's ROI. Account-scoped so
// another client's "SP |" name is not swept up.
// Per Shawal (2026-12-03): The Preserve and Dunya Camp count only HiddenGem's own
// funnel campaigns (names starting "ToF"/"MoF"/"BoF"). Everything else in those
// accounts is another agency's ("Cl:Preserve_…", "Leads | … | RLP") or the
// client's legacy campaigns ("Fall step 2", "LAL winter purchase", …).
const NOT_HG_FUNNEL = /^(?!(tof|mof|bof)\b)/;
const CLIENT_RUN_CAMPAIGN_PATTERNS: Record<string, RegExp[]> = {
  'selah place': [/^sp\s*\|/],
  'the preserve': [NOT_HG_FUNNEL],
  'dunya camp': [NOT_HG_FUNNEL],
};

export function isClientRunCampaign(accountName: string, campaignName: string): boolean {
  const patterns = CLIENT_RUN_CAMPAIGN_PATTERNS[accountName.trim().toLowerCase()];
  if (!patterns) return false;
  const lower = campaignName.trim().toLowerCase();
  return patterns.some((re) => re.test(lower));
}

// Bucket a Meta campaign by name, or null to leave it out of ROI.
// Keyword rules confirmed with Shawal (Jul 2026): the agency names campaigns by
// objective/funnel stage, so we key off those words.
//
// Precedence matters when a name matches multiple buckets: explicit lead-gen
// campaigns win first (per Shawal, Aug 2026 — "MoF - Lead Campaign -
// Retargeting Engagers" is a lead campaign run against a retargeting
// audience, and was previously mis-bucketed into Retargeting because the
// MoF/RT keywords were checked first). Then purchase-intent (Retargeting)
// wins over the broad awareness keywords (Followers), so e.g. "BOF Video
// Retargeting" is Retargeting, not Followers.
export function classifyCampaign(campaignName: string): CampaignType | null {
  const lower = campaignName.toLowerCase();

  if (isExcludedCampaign(lower)) return null;

  // New Leads — campaigns whose objective is lead-gen, regardless of the
  // audience they run against (matches "Leads Campaign", "Lead Campaign",
  // "New Leads", "Outpost - Leads", …)
  if (/\blead(s)?\b/.test(lower)) return 'New Leads';

  // Retargeting — warm audience / purchase-conversion
  if (
    lower.includes('retarget') || /\brt\b/.test(lower) ||
    lower.includes('purchase') || lower.includes('sales') ||
    /\bmof\b/.test(lower) || /\bbof\b/.test(lower)
  ) return 'Retargeting';

  // Followers — awareness / engagement / follower growth (lowest precedence)
  if (
    lower.includes('discovery') || lower.includes('follower') || lower.includes('giveaway') ||
    lower.includes('video') || lower.includes('awareness') || lower.includes('engagement') ||
    lower.includes('boosted') || lower.includes('instagram post') ||
    lower.includes('pre-booking') || lower.includes('pre booking') || /\btof\b/.test(lower)
  ) return 'Followers';

  return null;
}

function emptyCampaignStats(type: CampaignType): CampaignStats {
  return { type, spend: 0, impressions: 0, linkClicks: 0, leads: 0, purchases: 0, purchasesConversionValue: 0 };
}

function addRow(stats: CampaignStats, row: FacebookAdsRow): void {
  stats.spend += row.amountSpent;
  stats.impressions += row.impressions;
  stats.linkClicks += row.linkClicks;
  stats.leads += row.leads;
  stats.purchases += row.purchases;
  stats.purchasesConversionValue += row.purchasesConversionValue;
}

export function aggregateFacebookStats(rows: FacebookAdsRow[]): Record<string, ClientFacebookStats> {
  const byClient: Record<string, ClientFacebookStats> = {};

  for (const row of rows) {
    if (isExcludedAccount(row.accountName)) continue; // account removed from reporting
    if (isClientRunCampaign(row.accountName, row.campaignName)) continue; // client's own campaigns
    const clientName = resolveClientName(row.accountName);
    const campaignType = classifyCampaign(row.campaignName);
    if (!campaignType) continue;

    if (!byClient[clientName]) {
      byClient[clientName] = {
        clientName,
        accountName: row.accountName,
        followers: undefined,
        retargeting: undefined,
        newLeads: undefined,
      };
    }

    const client = byClient[clientName];

    if (campaignType === 'Followers') {
      if (!client.followers) client.followers = emptyCampaignStats('Followers');
      addRow(client.followers, row);
    } else if (campaignType === 'Retargeting') {
      if (!client.retargeting) client.retargeting = emptyCampaignStats('Retargeting');
      addRow(client.retargeting, row);
    } else if (campaignType === 'New Leads') {
      if (!client.newLeads) client.newLeads = emptyCampaignStats('New Leads');
      addRow(client.newLeads, row);
    }
  }

  return byClient;
}

/** Produce tab-separated row for pasting into Google Sheets */
export function statsToTabRow(stats: CampaignStats): string {
  return [
    stats.type,
    stats.spend.toFixed(2),
    stats.impressions,
    stats.linkClicks,
    stats.leads,
    stats.purchases,
    stats.purchasesConversionValue.toFixed(2),
  ].join('\t');
}
