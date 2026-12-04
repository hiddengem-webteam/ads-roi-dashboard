'use client';

import { ClientFacebookStats, PMSSummary, LeadAnalysis } from '@/types';
import { formatCurrency, formatNumber } from '@/lib/utils';

interface CampaignRevenue {
  followers: number;
  followersUses: number;
  retargeting: number;
  /** Meta purchase events, or retargeting code uses when the client is flagged for it. */
  retargetingBookings: number;
  newLeads: number;
}

export interface GhlTagLeadCounts {
  'meta ads lead': number | null;
  'instagram lead': number | null;
  'facebook lead': number | null;
}

interface ClientSummarySectionProps {
  facebookStats: ClientFacebookStats | null;
  pmsSummary: PMSSummary | null;
  campaignRevenue: CampaignRevenue;
  instagramLeads: LeadAnalysis | null;
  facebookLeads: LeadAnalysis | null;
  /** Live tag-scoped counts from the GHL API sync (null = not synced for this client/period) */
  ghlTagLeads?: GhlTagLeadCounts | null;
}

function SummaryCard({
  label,
  value,
  sub,
  placeholder,
}: {
  label: string;
  value?: string;
  sub?: string;
  placeholder?: string;
}) {
  return (
    <div className="bg-[var(--surface)] rounded-[12px] border border-[var(--border)] shadow-[var(--shadow-xs)] px-6 py-6">
      <p className="text-[12px] font-medium text-[var(--muted)] mb-2">{label}</p>
      {value ? (
        <>
          <p className="text-[26px] font-semibold text-[var(--foreground)] tracking-[-0.01em] leading-[1.15] july-tabular">{value}</p>
          {sub && <p className="text-[12px] text-[var(--muted-soft)] mt-1.5">{sub}</p>}
        </>
      ) : (
        <p className="text-[20px] font-bold text-[var(--muted-soft)]">{placeholder ?? '—'}</p>
      )}
    </div>
  );
}

export default function ClientSummarySection({
  facebookStats,
  pmsSummary,
  campaignRevenue,
  instagramLeads,
  facebookLeads,
  ghlTagLeads,
}: ClientSummarySectionProps) {
  const totalSpend =
    (facebookStats?.followers?.spend ?? 0) +
    (facebookStats?.retargeting?.spend ?? 0) +
    (facebookStats?.newLeads?.spend ?? 0);
  const hasSpend = totalSpend > 0;

  // Direct booking revenue = the platform's PMS direct-booking total. OTA
  // bookings (Airbnb/VRBO/Booking.com/…) are already excluded upstream by
  // roi-export, so every booking here is a direct booking.
  const directBookingRevenue = pmsSummary?.totalRevenue ?? 0;
  const bookingCount = pmsSummary?.directBookingCount ?? 0;
  const hasRevenue = !!pmsSummary && directBookingRevenue > 0;

  let revenueSub: string | undefined;
  if (hasRevenue && pmsSummary) {
    revenueSub =
      `${formatCurrency(pmsSummary.avgDirectBookingValue)} avg` +
      (pmsSummary.zeroRevenueCount > 0 ? ` · ${pmsSummary.zeroRevenueCount} $0 excluded` : '');
  }

  // Revenue attributed across all three Meta campaign types (Followers promo
  // attribution + Retargeting purchase events + New Leads matched bookings).
  // Retargeting's figure comes from Meta's own pixel-reported purchase value,
  // independent of our PMS booking list — when that list is incomplete, the
  // pixel can report more purchase value than we actually have on record.
  // Capped at the real total so "attributed" never nonsensically exceeds
  // "total" on the dashboard (per decision — the raw pixel number is still
  // useful for spotting tracking gaps, but shouldn't be shown as a sum here).
  // A campaign type only contributes to the blended Meta-attribution figures
  // if it actually ran this period (has spend) — e.g. promo-code revenue does
  // not count when no Followers campaign ran (per Shawal, Aug 2026).
  const followersRan = (facebookStats?.followers?.spend ?? 0) > 0;
  const retargetingRan = (facebookStats?.retargeting?.spend ?? 0) > 0;
  const newLeadsRan = (facebookStats?.newLeads?.spend ?? 0) > 0;
  const metaAttributedRevenueRaw =
    (followersRan ? campaignRevenue.followers : 0) +
    (retargetingRan ? campaignRevenue.retargeting : 0) +
    (newLeadsRan ? campaignRevenue.newLeads : 0);
  const metaAttributedRevenue = hasRevenue
    ? Math.min(metaAttributedRevenueRaw, directBookingRevenue)
    : metaAttributedRevenueRaw;
  const hasMetaAttributedRevenue = metaAttributedRevenue > 0;

  // Bookings attributed to Meta — same per-campaign-type attribution logic used
  // in the Facebook Campaign Stats tabs: Followers via promo code, Retargeting
  // via FB purchase events, New Leads via matched PMS bookings. Capped at the
  // total direct booking count for the same reason as revenue above.
  const metaAttributedBookingsRaw =
    (followersRan ? campaignRevenue.followersUses : 0) +
    (retargetingRan ? campaignRevenue.retargetingBookings : 0) +
    (newLeadsRan ? facebookLeads?.matchCount ?? 0 : 0);
  const metaAttributedBookings = bookingCount > 0
    ? Math.min(metaAttributedBookingsRaw, bookingCount)
    : metaAttributedBookingsRaw;
  const hasMetaAttributedBookings = metaAttributedBookings > 0;

  const costPerMetaBooking =
    hasSpend && hasMetaAttributedBookings ? totalSpend / metaAttributedBookings : null;

  // % of Booking Value = cost per Meta-attributed booking ÷ the client-wide avg
  // direct booking value (all sources, not just Meta) — how much of a typical
  // booking's value is spent acquiring a Meta-attributed one.
  const avgDirectBookingValue = pmsSummary?.avgDirectBookingValue ?? 0;
  const pctOfBookingValue =
    costPerMetaBooking !== null && avgDirectBookingValue > 0
      ? (costPerMetaBooking / avgDirectBookingValue) * 100
      : null;

  const metaRoas = hasSpend && hasMetaAttributedRevenue ? metaAttributedRevenue / totalSpend : null;


  return (
    <div className="space-y-4">
      {/* Row 1: overall direct booking totals */}
      <div className="grid grid-cols-2 gap-4">
        <SummaryCard
          label="Total direct bookings"
          value={bookingCount > 0 ? formatNumber(bookingCount) : undefined}
          sub={bookingCount > 0 ? 'All sources' : undefined}
          placeholder="No PMS data"
        />
        <SummaryCard
          label="Total direct booking revenue"
          value={hasRevenue ? formatCurrency(directBookingRevenue) : undefined}
          sub={revenueSub}
          placeholder="No PMS data"
        />
      </div>

      {/* Row 2: Meta ad spend + attribution */}
      <div className="grid grid-cols-3 gap-4">
        <SummaryCard
          label="Overall spend"
          value={hasSpend ? formatCurrency(totalSpend) : undefined}
          sub={hasSpend ? 'All campaign types combined' : undefined}
          placeholder="No ad data"
        />
        <SummaryCard
          label="Total direct bookings attributed to Meta"
          value={hasMetaAttributedBookings ? formatNumber(metaAttributedBookings) : undefined}
          sub={hasMetaAttributedBookings ? (metaAttributedBookingsRaw > metaAttributedBookings ? 'Followers + Retargeting + New Leads · capped at total bookings' : 'Followers + Retargeting + New Leads') : undefined}
          placeholder="No attribution data"
        />
        <SummaryCard
          label="Cost per total direct bookings attributed to Meta"
          value={costPerMetaBooking !== null ? formatCurrency(costPerMetaBooking) : undefined}
          sub={costPerMetaBooking !== null ? `${formatCurrency(totalSpend)} ÷ ${metaAttributedBookings} booking${metaAttributedBookings !== 1 ? 's' : ''}` : undefined}
          placeholder="No data"
        />
      </div>

      {/* Row 3: Meta ad efficiency + revenue */}
      <div className="grid grid-cols-3 gap-4">
        <SummaryCard
          label="% of booking value"
          value={pctOfBookingValue !== null ? `${pctOfBookingValue.toFixed(1)}%` : undefined}
          sub={pctOfBookingValue !== null ? `Cost per Meta booking ÷ ${formatCurrency(avgDirectBookingValue)} avg booking value` : undefined}
          placeholder="No data"
        />
        <SummaryCard
          label="Direct booking revenue (attributed to Meta Ads)"
          value={hasMetaAttributedRevenue ? formatCurrency(metaAttributedRevenue) : undefined}
          sub={hasMetaAttributedRevenue ? (metaAttributedRevenueRaw > metaAttributedRevenue ? 'Followers + Retargeting + New Leads · capped at total revenue' : 'Followers + Retargeting + New Leads') : undefined}
          placeholder="No attribution data"
        />
        <SummaryCard
          label="Blended ROAS"
          value={metaRoas !== null ? `${metaRoas.toFixed(2)}x` : undefined}
          sub={metaRoas !== null ? `${formatCurrency(metaAttributedRevenue)} Meta-attributed revenue ÷ ${formatCurrency(totalSpend)} spend` : undefined}
          placeholder="No data"
        />
      </div>

      {/* Row 4: GHL lead volume — live tag-scoped counts pulled from the GHL
          API per period (sync-ghl-lead-counts.mts), not the platform's synced
          contact list. */}
      <div className="grid grid-cols-3 gap-4">
        <SummaryCard
          label="Meta Ads leads (from GHL)"
          value={ghlTagLeads?.['meta ads lead'] != null ? formatNumber(ghlTagLeads['meta ads lead']) : undefined}
          sub={ghlTagLeads?.['meta ads lead'] != null ? 'Meta lead ads · tag “meta ads lead”' : undefined}
          placeholder="No GHL data"
        />
        <SummaryCard
          label="Instagram leads (from GHL)"
          value={ghlTagLeads?.['instagram lead'] != null ? formatNumber(ghlTagLeads['instagram lead']) : undefined}
          sub={ghlTagLeads?.['instagram lead'] != null ? 'IG bio + organic · tag “instagram lead”' : undefined}
          placeholder="No GHL data"
        />
        <SummaryCard
          label="Facebook leads (from GHL)"
          value={ghlTagLeads?.['facebook lead'] != null ? formatNumber(ghlTagLeads['facebook lead']) : undefined}
          sub={ghlTagLeads?.['facebook lead'] != null ? 'FB bio + organic · tag “facebook lead”' : undefined}
          placeholder="No GHL data"
        />
      </div>
    </div>
  );
}
