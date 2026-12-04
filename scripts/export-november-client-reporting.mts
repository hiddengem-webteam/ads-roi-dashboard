// Exports exactly what the November 2026 month (DRAFT) displays per client — the Client Performance
// Tracking sheet's revenue + New Leads figures, combined with the
// snapshot-derived Meta metrics (attribution capped at the displayed revenue,
// matching AugustReportingSummarySection). Same format finalized for July
// (scripts/export-august-client-reporting.mts).
//
// Usage: npx tsx scripts/export-november-client-reporting.mts

import fs from 'fs';
import path from 'path';
import { ProcessedData, CampaignStats } from '../src/types';
import { computeCampaignRevenue } from '../src/lib/analysis/campaignRevenue';
import { NOVEMBER_REPORTING_SHEET } from '../src/components/november/novemberReportingSheetData';
import { NOVEMBER_CLIENT_NOTES } from '../src/components/november/novemberClientNotes';

const ROOT = path.resolve(import.meta.dirname, '..');

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function campaignBlock(
  stats: CampaignStats | null | undefined,
  attributedBookings: number,
  bookingRevenue: number,
  opts: { includeLeads?: boolean; instagramTagLeads?: number; avgBookings?: number } = {},
) {
  if (!stats || (stats.spend === 0 && stats.impressions === 0)) return null;
  const costPerBooking = stats.spend > 0 && attributedBookings > 0 ? stats.spend / attributedBookings : null;
  // Average over bookings that carry revenue ($0 package-list uses excluded).
  const avgDivisor = opts.avgBookings ?? attributedBookings;
  const campaignAvgBookingValue = avgDivisor > 0 && bookingRevenue > 0
    ? bookingRevenue / avgDivisor
    : null;
  const pctOfBookingValue = costPerBooking !== null && campaignAvgBookingValue !== null
    ? round2((costPerBooking / campaignAvgBookingValue) * 100)
    : null;
  return {
    spend: round2(stats.spend),
    impressions: stats.impressions,
    linkClicks: stats.linkClicks,
    ...(opts.includeLeads ? {
      leads: stats.leads,
      costPerLead: stats.leads > 0 && stats.spend > 0 ? round2(stats.spend / stats.leads) : null,
    } : {}),
    ...(opts.instagramTagLeads !== undefined ? { instagramTagLeads: opts.instagramTagLeads } : {}),
    totalBookings: attributedBookings,
    costPerBooking: costPerBooking !== null ? round2(costPerBooking) : null,
    campaignAvgBookingValue: campaignAvgBookingValue !== null ? round2(campaignAvgBookingValue) : null,
    pctOfBookingValue,
    bookingRevenue: round2(bookingRevenue),
    roas: stats.spend > 0 && bookingRevenue > 0 ? round2(bookingRevenue / stats.spend) : null,
  };
}

async function main() {
  const snapshot: { period: { id: string; label: string }; data: ProcessedData } = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'snapshots', 'november-2026.json'), 'utf8'),
  );

  const clients = Object.values(snapshot.data.clients).sort((a, b) => a.name.localeCompare(b.name));

  const exportClients = clients.map((client) => {
    const fig = NOVEMBER_REPORTING_SHEET[client.name];
    const fb = client.facebookStats;
    const pms = client.pmsAnalysis;
    const cr = computeCampaignRevenue(client);

    const totalSpend = (fb?.followers?.spend ?? 0) + (fb?.retargeting?.spend ?? 0) + (fb?.newLeads?.spend ?? 0);
    const bookingCount = pms?.summary.directBookingCount ?? 0;
    const snapshotRevenue = pms?.summary.totalRevenue ?? 0;

    // Same rule as AugustReportingSummarySection: a zero in the sheet means
    // the revenue cell isn't filled — fall back to the AM booking-sheet total
    // while still using the sheet's lead count.
    const sheetRevenue = fig && fig.directBookingRevenue > 0 ? fig.directBookingRevenue : null;
    const displayRevenue = sheetRevenue ?? snapshotRevenue;
    const revenueSource = sheetRevenue !== null
      ? 'client-reporting-sheet'
      : fig
      ? 'dashboard-snapshot (sheet revenue not filled)'
      : 'dashboard-snapshot (not listed in reporting sheet)';

    const followersRan = (fb?.followers?.spend ?? 0) > 0;
    const retargetingRan = (fb?.retargeting?.spend ?? 0) > 0;
    const newLeadsRan = (fb?.newLeads?.spend ?? 0) > 0;
    const metaAttributedRevenueRaw =
      (followersRan ? cr.followers : 0) + (retargetingRan ? cr.retargeting : 0) + (newLeadsRan ? cr.newLeads : 0);
    const metaAttributedRevenue = displayRevenue > 0
      ? Math.min(metaAttributedRevenueRaw, displayRevenue)
      : metaAttributedRevenueRaw;

    const metaAttributedBookingsRaw =
      (followersRan ? cr.followersUses : 0) +
      (retargetingRan ? fb?.retargeting?.purchases ?? 0 : 0) +
      (newLeadsRan ? pms?.facebook.matchCount ?? 0 : 0);
    const metaAttributedBookings = bookingCount > 0
      ? Math.min(metaAttributedBookingsRaw, bookingCount)
      : metaAttributedBookingsRaw;

    const costPerMetaBooking = totalSpend > 0 && metaAttributedBookings > 0 ? totalSpend / metaAttributedBookings : null;
    // Avg booking value derives from the DISPLAYED revenue so revenue ÷
    // bookings always ties out in the export (the PMS summary's own average
    // can disagree when the reporting sheet overrides revenue).
    const avgDirectBookingValue = bookingCount > 0 && displayRevenue > 0 ? displayRevenue / bookingCount : 0;
    // % of booking value = spend ÷ actual ad-attributed revenue, matching the
    // campaign-level formula (was cost-per-booking ÷ avg value, which drifted
    // from the campaign blocks).
    const pctOfBookingValue = totalSpend > 0 && metaAttributedRevenue > 0
      ? round2((totalSpend / metaAttributedRevenue) * 100)
      : null;
    const roas = totalSpend > 0 && metaAttributedRevenue > 0 ? round2(metaAttributedRevenue / totalSpend) : null;

    return {
      clientName: client.name,
      note: NOVEMBER_CLIENT_NOTES[client.name] ?? null,
      revenueSource,
      // null (not 0) when the client has no booking-level data at all
      totalDirectBookings: pms ? bookingCount : null,
      totalDirectBookingRevenue: round2(displayRevenue),
      totalLeads: fig ? fig.newLeads : (fb?.newLeads?.leads ?? 0) > 0 ? fb!.newLeads!.leads : null,
      leadsSource: fig ? 'client-reporting-sheet' : (fb?.newLeads?.leads ?? 0) > 0 ? 'meta-lead-campaigns (no sheet row)' : null,
      overallMetaAdSpend: round2(totalSpend),
      totalBookingsAttributedToMeta: metaAttributedBookings,
      costPerMetaAttributedBooking: costPerMetaBooking !== null ? round2(costPerMetaBooking) : null,
      avgDirectBookingValue: avgDirectBookingValue > 0 ? round2(avgDirectBookingValue) : null,
      pctOfBookingValue,
      directBookingRevenueAttributedToMeta: round2(metaAttributedRevenue),
      metaAttributedRevenueCappedAtTotal: metaAttributedRevenueRaw > metaAttributedRevenue,
      blendedRoas: roas,
      campaigns: {
        followers: campaignBlock(fb?.followers, cr.followersUses, cr.followers, {
          instagramTagLeads: pms?.instagram.totalGHLLeads ?? 0,
          avgBookings: cr.followersPaidUses,
        }),
        retargeting: campaignBlock(fb?.retargeting, fb?.retargeting?.purchases ?? 0, cr.retargeting),
        newLeads: campaignBlock(fb?.newLeads, pms?.facebook.matchCount ?? 0, cr.newLeads, { includeLeads: true }),
      },
    };
  });

  const out = {
    period: snapshot.period.label,
    periodId: snapshot.period.id,
    generatedFrom: 'November 2026 (revenue + leads from the Client Performance Tracking sheet; Meta metrics from the November snapshot)',
    totalClients: exportClients.length,
    totals: {
      totalDirectBookingRevenue: round2(exportClients.reduce((s, c) => s + c.totalDirectBookingRevenue, 0)),
      totalLeads: exportClients.reduce((s, c) => s + (c.totalLeads ?? 0), 0),
    },
    clients: exportClients,
  };

  const outPath = path.join(ROOT, 'public', 'data', 'snapshots', 'november-2026-client-reporting-export.json');
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2), 'utf8');
  console.log(`Wrote ${outPath} — ${exportClients.length} clients`);
  // Weekly client-benchmark review reads this folder for monthly ROI context.
  const weeklyDir = path.join(ROOT, 'weekly', 'Monthly ROI data');
  fs.mkdirSync(weeklyDir, { recursive: true });
  const weeklyPath = path.join(weeklyDir, `${out.period} - Client Reporting.json`);
  fs.writeFileSync(weeklyPath, JSON.stringify(out, null, 2), 'utf8');
  console.log(`Wrote ${weeklyPath} (weekly benchmark input)`);
}

main().catch((err) => {
  console.error('Export failed:', err);
  process.exit(1);
});
