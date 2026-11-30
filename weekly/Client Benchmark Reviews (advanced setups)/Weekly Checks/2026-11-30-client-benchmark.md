# Client Benchmark Review (advanced setups) — 2026-11-30

Run: 30 November 2026 (Monday), eleventh run, compared against 2026-11-23-client-benchmark.csv. Live reads through the Meta Marketing API with the HG - ROI Dashboard system user, the standing data path (`scripts/pull-campaign-insights.mts`); every account read live and the CSV export 2026-10-19 to 2026-10-25 was not needed for scoring. Scope: clients marked **Advanced** in the CRM "Meta Ads" column (Clients - Onboarding tab), re-read today: 36 clients, 28 with an ad account. Nine Pines Retreat is mapped this week (launched 25 Nov). New Advanced rows in the CRM with no ad account: Root & Ramble (Charlotte) and Breathtaking Views Resort (no AM in the CRM). 8 Advanced clients have no ad account mapped. Scoring as since 4 Nov: Sales-objective campaigns only (Retargeting, Prospecting, Sales, on 14-day pixel ROAS); Lead Gen rows and the Discovery bucket row stay in each client's table for context with no state. Changes since last Monday come from each account's Meta activity log: Shawal's 25 Nov raises on the scale candidates (under his second profile John Martin), the Starlight Black Friday move on 26 and 27 Nov, Dustin's budget changes at The Preserve, and client-side rebuilds at Selah, Dunya Camp and Tàberg. Two reading rules are new this week: campaigns built through HiddenGem's own API system user (HG - ROI Dashboard) count as HiddenGem's, not client-run; and a campaign that reads Active while every ad set under it is paused is treated as paused (Starlight's 03/03 campaigns). The 27 Nov Meta Ads Sync kept scaling semi-automated: Claude recommends, a person changes the budget, and one conversion in a short window is no reason to raise. ROAS is read against this week's pixel check where duplicate Purchases inflate it or missing Purchases deflate it.

| Advanced clients | Live reads | From CSV | Rows scored | Under spend gate | Flag to Shawal | Review w/ HG AI | Monitor | Healthy | Scale w/ HG AI | Frequency over 5 | Not scored (lead gen) | Not scored (discovery) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 28 (+8 unmapped) | 28 | 0 | 31 | 13 | 11 | 2 | 8 | 7 | 3 | 0 | 24 | 27 |

States come from the Decision Making table in the Benchmarks doc and apply to Sales-objective campaigns only (Shawal, 4 Nov 2026): Retargeting, Prospecting and Sales campaigns on 14-day pixel ROAS with a $200 gate. Bands: above 15x Scale, 8–15x Healthy, 5–8x Monitor, 2–5x Review, under 2x or zero purchases Flag, inclusive on the lower bound. Lead Gen rows (leads, CPL) and the Discovery bucket row (giveaway + lead spend against 30-day sign-up promo-code revenue from the PMS) are listed under each client for context and carry no state.

## Weekly Meta Ads meetings since last run (Notes by Gemini)

Source: "Notes by Gemini" docs attached to the calendar events, read via Drive. Summary, decisions and next steps as Gemini wrote them; client-specific sentences are pulled into each client's section below. Transcript not used.

### The Preserve Meta Ads — 2026-11-23 — doc `1K4LAJw2GJUH-H92XWRNBiBOcxqaDqmILkta_dumkCiQ`

Meta ads optimization reviewed via audience targeting and landing page updates

Meta Ads Campaign Performance

Retargeting costs run high while testing top income demographics with Advantage Plus settings enabled.

Pricing Value Concerns

High nightly rates clash with sparse listing details creating false demand problems.

Analytics Access and Closing

Live data pulls will enable Google Analytics reviews and tracking integrations.

Decisions:
- Leaving Advantage Plus enabled for audience targeting Dustin Baker agreed to leave Advantage Plus on for the audience targeting in the Meta ads campaign.
- Removing team retreat booking ads The team agreed to remove the two team retreat ads that send people to a book-now stay.
- Updating prospecting campaign landing page destination The team agreed to update the prospecting campaign landing page to point to the main site resort-spa page instead of directly to the booking page.

Next steps:
- Create extra ads incorporating the new viral videos with updated CTA and text to add to the prospecting campaigns.
- Send an email request to obtain additional API access if required based on Leshan's live data review.
- Send an email to the team today requesting that the search bar be made more prominent on the site.
- Pull live data via the API integration to confirm if guest contact details are successfully populated.
- Pull the previous booking revenue data to enable conversion rate calculations for the property.
- Conduct a call with Paul and Phil to discuss pricing strategies and booking page conversion issues while including Alicia Morin.
- Add Alicia to the booking call invitation and keep them updated regarding scheduling with the property team.
- Set up the data integration for the campaign and obtain a better customer list to improve lookalike audience targeting.
- Update the prospecting campaign links to point directly to the hobbit house landing page.
- Add conversion tags to the preserve page on the call button and the search bar button to track user actions.
- Review the Google Analytics and search console data to calculate conversion benchmarks once Leshan pulls the previous booking revenue data.

### Increasing Meta Ads Conversion — 2026-11-26 — doc `1N-14XgxP_RaOj4m3PFVp1n0tTuKsW5dv5LIqZdIYhbM`

Landing page proposal and booking friction analysis and campaign strategies evaluated.

Proposal for Landing Page

Proposal introduced for a bottom-of-funnel landing page addressing luxury strategy gaps. AI-powered trip planner integration planned.

Review Booking Friction

Booking friction highlighted across current client properties. Wedding landing page prioritized before trip planner.

Meta Verified Features

Lookalike campaign launched using existing data. Meta Verified subscription benefits discussed for expanded links.

Decisions:
- Development of a trip-planning landing page The team aligned to test and build a robust bottom-of-funnel trip-planning and inspiration landing page, starting with The Preserve client.
- Prioritization of the wedding landing page The team aligned to develop and launch the wedding landing page for The Preserve prior to building the trip-planning landing page.
- Deployment of the lookalike audience campaign The team aligned to launch the lookalike audience campaign in its current state using existing audience data from the ad account.

Next steps:
- Create bottom-of-funnel landing pages for testing with initial clients like the Preserve and Kimpton Masas to enhance trip planning and inspire users before they reach the booking engine checkout.
- Create design variations for the new preserve landing page to showcase during the check-in early next week.
- Conduct research on top-performing websites using Claude to pull inspiration and best practices from travel and hospitality checkout flows.
- Send a follow-up email to Phil regarding the Maestro transition to ask who is leading the process.
- Create more reels for the preserve and send them to Paul along with a note explaining the delay in receiving the voiceover from Nicholas.
- Email Lee regarding the Meta verification package for the preserve to get it set up once Makenna sends over a recommendation.
- Loop Brandon into the wedding landing page details once the wedding coordinator responds with further information.
- Launch the lookalike campaign in its current state using the audience already built in the ad account.
- Look into the Meta verified packages and send a recommendation to Alicia regarding which option to use for the preserve.

### Meta Ads Sync — 2026-11-27 — doc `1JDMb82HNdHsvenAQzch62yB3ptHE6TFeqWYnoA0TrNE`

Guidelines established via risk management and technical tracking for optimal ad performance.

Claude Usage and Strategy

Prohibited browser extensions for ads. Permitted Meta API connections.

Risk Management and Automation

Mitigated ad account shutdowns. Preferred semi-automated ad spend scaling.

Tracking and Attribution

Ensured data accuracy for clients. Validated underlying tracking logic.

Decisions:
- Prohibition of Claude Chrome extensions The team established a hard rule across all Hidden Gem accounts to never use the Claude Chrome extension for ad manager analysis or management.
- Manual ad upload workflow via Claude artifacts The team decided to have Claude output ad structures as an exact guide artifact for manual upload rather than using automated bulk publishing through MCP for now.
- Contractual updates for guest data usage The team agreed to incorporate legal jargon into client contracts regarding lookalike audience data usage so it is not stated too bluntly.

Next steps:
- Send the client list via chat to Dustin so Dustin can remove unwanted clients and return the updated version.
- Send the draft contract clauses to Gillian containing the proposed Claude usage terms so Gillian can rewrite them using legal jargon.
- Send the client list and contract documents to Dustin for the lookalike audience setup.
- Review the global instructions for Claude sent by Gillian in the chat and send a response message.
- Launch the wedding ads for the Preserve to get them live.
- Create and update the lookalike audience for the Preserve once Dustin confirms the list.
- Revise the client list received from Shawal by erasing unwanted clients and sending the updated version back.
- Update the contract verbiage using legal jargon based on the draft clauses provided by Shawal.
- Communicate the prohibition rule to the team regarding the restriction on using the Claude Chrome extension.
- Apply the organization-wide rule across hidden gem accounts to prohibit using the Claude Chrome extension.

## Action needed

Sales-objective campaigns only (Retargeting, Prospecting, Sales; Shawal, 4 Nov 2026). Flag to Shawal before Review w/ HG AI, highest spend first.

| Client | AM | Campaign | Type | Spend / window | Governing metric | State | Status vs last week |
|---|---|---|---|---|---|---|---|
| The Preserve | Alicia | BoF - Website Retargeting Campaign - 11/12/2026 | Retargeting (BoF) | $1,676 / 14d | ROAS — | Flag to Shawal | Still open, week 2 |
| Tàberg Falls | Anna | MoF - Lookalike Sales Campaign - 08/21/2026 | Prospecting (MoF lookalike) | $1,418 / 14d | ROAS 0.9x | Flag to Shawal | New flag, was Monitor |
| The Preserve | Alicia | MoF - Top 10% Income Earners - 11/20/2026 | Prospecting (MoF lookalike) | $796 / 14d | ROAS — | Flag to Shawal | New, not in the 23 Nov run |
| Endless Stays | Nicole | BoF - Sales Campaign - Retargeting Website Visitors | Retargeting (BoF) | $691 / 14d | ROAS — | Flag to Shawal | Still open, week 9 (was Review w/ HG AI) |
| The Preserve | Alicia | MoF - Lookalike Sales Campaign - 11/20/2026 | Prospecting (MoF lookalike) | $517 / 14d | ROAS — | Flag to Shawal | New, not in the 23 Nov run |
| AwayFrames | Alicia | MoF - Lookalike Sales Campaign - 10/29/2026 | Prospecting (MoF lookalike) | $410 / 14d | ROAS — | Flag to Shawal | New flag, was Scale w/ HG AI |
| Gooseberry Lodges | Alicia | BoF - Sales Campaign - Retargeting Website Visitors - 10.27/2026 | Retargeting (BoF) | $353 / 14d | ROAS — | Flag to Shawal | Still open, week 2 |
| Little River Landing | Makenna | MoF - Lookalike Sales Campaign - 11/13/2026 | Prospecting (MoF lookalike) | $284 / 14d | ROAS — | Flag to Shawal | New flag, was Under gate |
| Little River Landing | Makenna | BoF - Sales Campaign - Retargeting Website Visitors - 09/16/2026 | Retargeting (BoF) | $281 / 14d | ROAS — | Flag to Shawal | Still open, week 4 |
| Stay Saluda NC | Makenna | MoF - Lookalike Sales Campaign - 11/13/2026 | Prospecting (MoF lookalike) | $279 / 14d | ROAS — | Flag to Shawal | New flag, was Under gate |
| Dunya Camp | Chiara | BoF - Sales Campaign - Retargeting Website Visitors | Retargeting (BoF) | $229 / 14d | ROAS — | Flag to Shawal | New flag, was Under gate |
| Endless Stays | Nicole | MoF - Lookalike Sales Campaign - 11/13/2026 | Prospecting (MoF lookalike) | $700 / 14d | ROAS 3.6x | Review w/ HG AI | Still open, week 2 |
| Stay Saluda NC | Makenna | BoF - Sales Campaign - Retargeting Website Visitors | Retargeting (BoF) | $421 / 14d | ROAS 4.4x | Review w/ HG AI | Still open, week 2 |

## Scale candidates

| Client | AM | Campaign | Type | Spend / window | Governing metric | State | Status vs last week |
|---|---|---|---|---|---|---|---|
| Stay On 30A | Charlotte | MoF - Sales Campaign - HiddenGem Pixel LoL - 07/17/26 | Prospecting (MoF lookalike) | $2,334 / 14d | ROAS 21.0x | Scale w/ HG AI | Unchanged |
| Paradise Pointe | Makenna | BoF - Sales Campaign - Retargeting Website Visitors | Retargeting (BoF) | $698 / 14d | ROAS 17.7x | Scale w/ HG AI | Unchanged |
| Ridge & Falls | Makenna | BoF - Sales Campaign - Retargeting Website Visitors - 09/01/26 | Retargeting (BoF) | $211 / 14d | ROAS 19.7x | Scale w/ HG AI | Unchanged |

## Frequency watch (Sales / Retargeting above 5)

Sales, Retargeting and MoF-lookalike campaigns whose 14-day frequency is above 5.0 (Shawal, 6 Oct 2026). Frequency does not change the ROAS state; this is the list to refresh creative or widen the audience on. The diagnostics column still notes anything above 3.0.

| Client | AM | Campaign | Type | Frequency | Spend / window | Governing metric | State |
|---|---|---|---|---|---|---|---|
| — | | | | | | | |

## Per client, ordered by scored MoF + BoF spend

### Stay On 30A — AM Charlotte — account Stay on 30a Ads (25640434272252212) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $3,004 over 30 days.

Blended 30d (every HiddenGem campaign): spend $15,256; pixel purchase value $150,498 + sign-up promo revenue $63,132 = $213,630, ROAS 14.0x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $355,036 from 134 bookings, +14% vs 1 Oct–30 Oct ($311,735 from 120 bookings) · promo codes: 68 uses (EARLY BIRD DIRECT ×39, VIP100 ×19, WELCOME100 ×17, SNOWBIRD30A ×5, CINDYSWANSON10 ×2, WELCOMEBACK15 ×2, ESCAPE30A ×1, RETURNINGGUEST ×1, STAY200 ×1).

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - RT Website Visitors - 07/13/26 | Retargeting (BoF) | 14d | $2,795 | 10 purchases | ROAS 11.3x | 4.19 | Healthy | CPC $1.36 > $0.62; CPM $37.51 > $16.50; cost/booking $279.54 > $90; freq 4.2 > 3.0 | 30d ROAS 13.4x, 19 purchases | Unchanged |
| MoF - Sales Campaign - HiddenGem Pixel LoL - 07/17/26 | Prospecting (MoF lookalike) | 14d | $2,334 | 10 purchases | ROAS 21.0x | 1.61 | Scale w/ HG AI | CPC $0.86 > $0.62; CPM $28.44 > $16.50; cost/booking $233.37 > $90 | 30d ROAS 14.6x, 16 purchases | Unchanged |
| MoF - Lead Campaign - RT Engagers - 07/16/26 | Lead Gen (MoF) | 30d | $1,511 | 845 leads | CPL $1.79 (diagnostic) | — | Not scored (lead gen) | CPC $0.47 > $0.30; CPM $45.08 > $14.84 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $2.06 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $4,515 | 17 promo bookings, $63,132 | promo ROAS 14.0x | — | Not scored (discovery) | WELCOME100 ×17 $63,132; not counted (not sign-up codes): EARLY BIRD DIRECT ×39 $204,852, VIP100 ×19 $75,420, SNOWBIRD30A ×5 $34,420, RETURNINGGUEST ×1 $4,941, CINDYSWANSON10 ×2 $3,363, STAY200 ×1 $3,171, WELCOMEBACK15 ×2 $2,524, ESCAPE30A ×1 $1,196 | $4,515 in 30 days across ToF - Giveaway Traffic Campaign - 02/05/2026, MoF - Lead Campaign - RT Engagers - 07/16/26, against direct bookings booked 31 Oct–30 Nov with a sign-up code; context only: Discovery is not scored (Shawal, 4 Nov 2026; Hostaway drops code names, so this read understates Tàberg, AwayFrames, Selah, Green Springs and FLOHOM) | Unchanged |

Monthly ROI: July: spend $6,407, 67 Meta-attributed bookings, blended ROAS 32.3x, retargeting ROAS 14.6x, CPL $1.24 on 583 leads · August: spend $12,420, 85 Meta-attributed bookings, blended ROAS 17.8x, retargeting ROAS 15.5x, CPL $2.58 on 594 leads · September: spend $12,606, 91 Meta-attributed bookings, blended ROAS 24.4x, retargeting ROAS 23.1x, CPL $1.52 on 1001 leads · October: spend $15,161, 51 Meta-attributed bookings, blended ROAS 15.5x, retargeting ROAS 17.2x, CPL $1.47 on 1036 leads.

Meeting notes (Meta Ads Sync 2026-11-27): Shawal Nazir acknowledged that while data for accounts like Stay on 38 appears logical, a comprehensive audit across all clients regarding promo code and retargeting overlaps has not yet been completed.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). The LoL lookalike holds Scale at 21.0x on 10 purchases ($2,334), and Shawal raised it $150 to $200/day on 25 Nov: the account is now $550/day, about $16.7k a month against the CRM's $15,000 range, which the AM still has to update with the client. BoF holds Healthy at 11.3x on 10 purchases ($2,795), frequency 4.2; five new reels went into each campaign on 18 Nov, and Charlotte submitted 'RT ad 3 - Reel - (Christmas Home)' on 23 Nov. Direct revenue month to date $355.0k, +14% on October; EARLY BIRD DIRECT ×39, VIP100 ×19, WELCOME100 ×17.

### The Preserve — AM Alicia — account Preserve Sporting Club & Residences (528888625350386) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $3,392 over 30 days.

Blended 30d (every HiddenGem campaign): spend $8,368; pixel purchase value $0 + sign-up promo revenue $0 = $0, ROAS 0.0x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $33,934 from 17 bookings, −41% vs 1 Oct–30 Oct ($57,595 from 36 bookings) · promo codes: not tracked by brightwild.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Website Retargeting Campaign - 11/12/2026 | Retargeting (BoF) | 14d | $1,676 | 0 purchases | ROAS — | 1.87 | Flag to Shawal | CPC $0.80 > $0.62; CPM $16.83 > $16.50 | no purchases | Still open, week 2 |
| MoF - Top 10% Income Earners - 11/20/2026 | Prospecting (MoF lookalike) | 14d | $796 | 0 purchases | ROAS — | 1.45 | Flag to Shawal | CPC $1.34 > $0.62; CPM $18.53 > $16.50 | no purchases | New, not in the 23 Nov run |
| MoF - Lookalike Sales Campaign - 11/20/2026 | Prospecting (MoF lookalike) | 14d | $517 | 0 purchases | ROAS — | 1.40 | Flag to Shawal | CPC $1.93 > $0.62; CPM $22.92 > $16.50 | no purchases | New, not in the 23 Nov run |
| MoF - Lead Campaign - Retargeting Engagers -  11/11/26 | Lead Gen (MoF) | 30d | $1,856 | 865 leads | CPL $2.15 (diagnostic) | — | Not scored (lead gen) | CPC $0.39 > $0.30; CPM $19.95 > $14.84 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $2.23 | Unchanged |
| MoF - Lead Campaign - Weddings -  11/27/26 | Lead Gen (MoF) | 30d | $131 | 1 leads | CPL $131.02 (diagnostic) | — | Not scored (lead gen) | CPC $0.67 > $0.30; CPM $28.30 > $14.84 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $131.02 | New, not in the 23 Nov run |
| Discovery bucket (3 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $5,378 | — | promo ROAS — | — | Not scored (discovery) | — | $5,378 in 30 days across ToF - Giveaway Campaign - 11/10/2026, MoF - Lead Campaign - Retargeting Engagers -  11/11/26, MoF - Lead Campaign - Weddings -  11/27/26; brightwild does not store promo codes on the booking, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Client-run, not scored: Leads / Preserve Sporting Club / RLP (Lead Gen (MoF), active), created by Michael Hourigan on 2026-08-05, $546 / 30d, 5 leads, CPL $109.21. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Client-run, not scored: Cl:Preserve_Ch:Meta_Obj:Conv_Tac:Prospecting_Typ:ABO_Of:EVG_CT:Standard_Notes: (Sales, paused), created by Maddy Watson on 2026-10-21, $1,459 / 14d, 0 purchases, ROAS —. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Client-run, not scored: Cl:Preserve_Ch:Meta_Obj:Conv_Tac:Retargeting_Typ:ABO_Of:EVG_CT:Standard_Notes: (Retargeting (BoF), paused), created by Maddy Watson on 2026-10-21, $779 / 14d, 1 purchases, ROAS 1.0x. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Monthly ROI: no record in the Monthly ROI data files.

Meeting notes (Increasing Meta Ads Conversion 2026-11-26): Review of Current Booking Friction Across Properties: Dustin Baker highlighted booking friction across current client properties, noting that locations like The Preserve, Asheville River cabins, and Vail Colorado direct warm traffic to suboptimal booking engines or third-party platforms like hotel beds where pricing and included amenities are unclear. Lookalike Audience Campaign Strategy: Shawal Nazir noted that the lookalike audience list from The Preserve had not yet been received due to pending privacy policy updates and owner sign-off. Asset Updates and Collaborative Social Media Marketing: Alicia Morin confirmed they are sending new reels to Paul for The Preserve while addressing missing voiceovers from Nicholas due to access issues.
Meeting notes (Meta Ads Sync 2026-11-27): Dustin Baker also suggested leveraging this updated lookalike audience for The Preserve since their current seed is too small, and Shawal Nazir agreed to share the client list via chat for revisions. Tracking and Technical Integration for New Clients: Dustin Baker emphasized the need to monitor backend tracking for The Preserve and prepare technical setups for incoming clients like Kimpton Mas Verde, ensuring ownership over property management system hurdles. For larger clients like The Preserve, Gillian Conley and Dustin Baker stressed the importance of obtaining direct property management system admin access to bypass restrictive third-party teams like Bright Wild, ensuring hidden gem AI is properly configured before launch and monitored closely for the first 90 days.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF stays Flag, week 2: 0 purchases on $1,676 in 14 days (Dustin raised it $100 to $150/day on 25 Nov and set it to $120 on 29 Nov). The two MoF campaigns built on 20 Nov went live when Dustin switched their ad sets on (24 and 26 Nov) and are new Flags: Top 10% Income Earners 0 purchases on $796, Lookalike 0 on $517 (both $100 to $150 on 25 and 26 Nov, back to $100 on 29 Nov). That is $2,989 of Sales spend in 14 days with no attributed purchase, while the pixel recorded 17 Purchases in 28 days, all server-side (none in the browser, last on 24 Nov), against 16 PMS bookings now syncing from Brightwild. Tracking is still the first fix: with no browser Purchase on the booking confirmation, Meta has little to attribute to ad clicks. The 23 Nov meeting kept Advantage+ on, dropped the two team-retreat ads and moved prospecting links to the resort-spa page; the 26 Nov meeting launched the lookalike on the account's existing audience. Shawal built 'MoF - Lead Campaign - Weddings - 11/27/26' on 27 Nov ($100, then $50/day): 1 lead on $131, an undercount because the weddings form fires SubmitApplication, not Lead. The client's RLP lead campaign (Michael Hourigan) was switched back on on 25 Nov: 5 leads at $109. Direct revenue month to date $33.9k from 17 bookings, −41% on October.

### Tàberg Falls — AM Anna — account Táberg Falls (827872700004659) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $1,811 over 30 days.

Blended 30d (every HiddenGem campaign): spend $9,055; pixel purchase value $41,052 + sign-up promo revenue $4,971 = $46,023, ROAS 5.1x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $56,818 from 35 bookings, +7% vs 1 Oct–30 Oct ($53,190 from 38 bookings) · promo codes: 2 uses (Hostaway does not store code names).

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| MoF - Lookalike Sales Campaign - 08/21/2026 | Prospecting (MoF lookalike) | 14d | $1,418 | 1 purchases | ROAS 0.9x | 1.37 | Flag to Shawal | CPC $0.67 > $0.62; CPM $17.28 > $16.50; cost/booking $1,418.44 > $90 | 30d ROAS 5.0x, 9 purchases | New flag, was Monitor |
| BoF - Website Retargeting Campaign - 08/21/2026 | Retargeting (BoF) | 14d | $1,418 | 11 purchases | ROAS 11.5x | 2.66 | Healthy | CPC $0.93 > $0.62; CPM $23.97 > $16.50; cost/booking $128.89 > $90 | 30d ROAS 8.6x, 16 purchases | Fixed, was Review w/ HG AI |
| MoF - Leads Campaign - 06/19/26 | Lead Gen (MoF) | 30d | $1,205 | 1870 leads | CPL $0.64 (diagnostic) | — | Not scored (lead gen) | within lines | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $0.78 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $3,016 | 2 promo bookings, $4,971 | promo ROAS 1.6x | — | Not scored (discovery) | 2 coupon bookings; Hostaway stores no code names, so every coupon booking is counted (may include past-guest codes) | $3,016 in 30 days across MoF - Leads Campaign - 06/19/26, ToF - Giveaway Campaign - 07/08/2026, against direct bookings booked 31 Oct–30 Nov with a sign-up code; context only: Discovery is not scored (Shawal, 4 Nov 2026; Hostaway drops code names, so this read understates Tàberg, AwayFrames, Selah, Green Springs and FLOHOM) | Unchanged |

Client-run, not scored: TF / Speed Plan / Clean build (Sales, active), created by Denver Brenizer on 2026-11-21, $956 / 14d, 0 purchases, ROAS —. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Monthly ROI: July: spend $11,739, 80 Meta-attributed bookings, blended ROAS 9.5x, retargeting ROAS 15.8x, CPL $0.67 on 2320 leads · August: spend $11,259, 48 Meta-attributed bookings, blended ROAS 6.3x, retargeting ROAS 8.0x, CPL $0.46 on 4015 leads · September: spend $10,800, 42 Meta-attributed bookings, blended ROAS 5.6x, retargeting ROAS 7.1x, CPL $0.55 on 3261 leads · October: spend $8,391, 34 Meta-attributed bookings, blended ROAS 5.8x, retargeting ROAS 8.3x, CPL $0.58 on 2779 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF recovers from Review (5.0x) to Healthy at 11.5x on 11 purchases ($1,418): Fixed. The lookalike drops from Monitor (5.7x) to Flag at 0.9x on 1 purchase ($1,418; 30-day 5.0x on 9), a new Action row; the CRM goal is 7x. The client's 'TF / Speed Plan / Clean build' (Denver Brenizer, 21 Nov) has spent $956 in 14 days with 0 purchases, listed not scored; on 24 Nov Denver also added two 'RT / Cozy Winter / NYC engagers + visitors' ad sets ($15 and $30), left inactive, and deleted one. The pixel's 30 Purchases in 28 days are all server-side against 33 online bookings. Direct revenue month to date $56.8k, +7% on October.

### Endless Stays — AM Nicole — account Endless Stays (896372356081479) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $2,002 over 30 days.

Blended 30d (every HiddenGem campaign): spend $6,008; pixel purchase value $6,478 + sign-up promo revenue $0 = $6,478, ROAS 1.1x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $47,920 from 32 bookings, +10% vs 1 Oct–30 Oct ($43,495 from 22 bookings) · promo codes: not tracked by hospitable.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors | Retargeting (BoF) | 14d | $691 | 0 purchases | ROAS — | 2.33 | Flag to Shawal | CPC $0.83 > $0.62; CPM $23.35 > $16.50 | no purchases; 30d ROAS 2.2x, 2 purchases | Still open, week 9 (was Review w/ HG AI) |
| MoF - Lookalike Sales Campaign - 11/13/2026 | Prospecting (MoF lookalike) | 14d | $700 | 1 purchases | ROAS 3.6x | 1.27 | Review w/ HG AI | CPM $17.37 > $16.50; cost/booking $700.24 > $90 | 30d ROAS 3.0x, 1 purchases | Still open, week 2 |
| MoF Lead Campaign - Retargeting Engagers - 09/09/2026 | Lead Gen (MoF) | 30d | $1,343 | 1110 leads | CPL $1.21 (diagnostic) | — | Not scored (lead gen) | CPC $0.31 > $0.30; CPM $15.58 > $14.84 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $1.40 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $3,345 | — | promo ROAS — | — | Not scored (discovery) | — | $3,345 in 30 days across ToF - Giveaway Traffic Campaign - AZ, FL, VA, PA, TN, MoF Lead Campaign - Retargeting Engagers - 09/09/2026; hospitable does not store promo codes on the booking, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Monthly ROI: July: spend $1,534, 9 Meta-attributed bookings, blended ROAS 16.0x · August: spend $1,553, 10 Meta-attributed bookings, blended ROAS 11.6x, retargeting ROAS 38.8x, CPL $9.73 on 26 leads · September: spend $2,539, 6 Meta-attributed bookings, blended ROAS 2.9x, retargeting ROAS 4.7x, CPL $1.05 on 532 leads · October: spend $6,184, 5 Meta-attributed bookings, blended ROAS 2.6x, retargeting ROAS 3.3x, CPL $0.89 on 1715 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF goes from Review to Flag (open 9 weeks): 0 purchases on $691 in 14 days, 30-day 2.2x on 2. The lookalike stays Review, week 2, at 3.6x on 1 purchase ($700). Three new BoF ads (Ad Refresh 9, 10 and 11 Carousel, dated 20 Nov) were switched on on 23 Nov (Shawal as John Martin). The pixel's Purchases come only from the HG AI CAPI and stopped after 22 Nov (14 in 28 days, 0 in 7); the PMS shows 4 direct bookings in the last 7 days, all manual, so this is a quiet online week rather than a broken tag. Last week's rule was to move BoF's $50/day if it was still under 5x today; the lookalike at 3.6x is no better home, so the lead campaign ($1.21 on 1,110 leads) is the candidate (Nicole). Direct revenue month to date $47.9k, +10% on October.

### Paradise Pointe — AM Makenna — account Paradise Pointe Ads (1585826092078255) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $1,058 over 30 days.

Blended 30d (every HiddenGem campaign): spend $5,744; pixel purchase value $58,290 + sign-up promo revenue $72,702 = $130,992, ROAS 22.8x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $154,451 from 143 bookings, +17% vs 1 Oct–30 Oct ($131,977 from 134 bookings) · promo codes: 74 uses (WELCOME100 ×57, VIP100 ×11, WELCOME10 ×5, WELCOMEBACK10 ×1).

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| MoF - LoL Sales Campaign - 09/28/26 | Prospecting (MoF lookalike) | 14d | $1,403 | 11 purchases | ROAS 9.7x | 1.97 | Healthy | CPC $0.71 > $0.62; cost/booking $127.54 > $90 | 30d ROAS 14.1x, 28 purchases | Unchanged |
| BoF - Sales Campaign - Retargeting Website Visitors | Retargeting (BoF) | 14d | $698 | 13 purchases | ROAS 17.7x | 4.61 | Scale w/ HG AI | CPC $1.09 > $0.62; CPM $18.37 > $16.50; freq 4.6 > 3.0 | 30d ROAS 16.8x, 25 purchases | Unchanged |
| MoF - Lead Campaign - Retargeting Engagers | Lead Gen (MoF) | 30d | $837 | 703 leads | CPL $1.19 (diagnostic) | — | Not scored (lead gen) | CPC $0.30 > $0.30 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $1.30 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $1,894 | 63 promo bookings, $72,702 | promo ROAS 38.4x | — | Not scored (discovery) | WELCOME100 ×58 $66,441, WELCOME10 ×5 $6,261; not counted (not sign-up codes): VIP100 ×11 $12,698, WELCOMEBACK10 ×1 $1,111 | $1,894 in 30 days across MoF - Lead Campaign - Retargeting Engagers, ToF - Giveaway Traffic Campaign, against direct bookings booked 31 Oct–30 Nov with a sign-up code; context only: Discovery is not scored (Shawal, 4 Nov 2026; Hostaway drops code names, so this read understates Tàberg, AwayFrames, Selah, Green Springs and FLOHOM) | Unchanged |

Monthly ROI: July: spend $2,237, 74 Meta-attributed bookings, blended ROAS 21.6x, retargeting ROAS 16.7x, CPL $1.01 on 90 leads · August: spend $3,109, 113 Meta-attributed bookings, blended ROAS 23.1x, retargeting ROAS 18.0x, CPL $1.64 on 471 leads · September: spend $3,074, 98 Meta-attributed bookings, blended ROAS 28.8x, retargeting ROAS 13.0x, CPL $0.97 on 764 leads · October: spend $4,651, 124 Meta-attributed bookings, blended ROAS 21.5x, retargeting ROAS 9.8x, CPL $1.03 on 746 leads.

Meeting notes (Meta Ads Sync 2026-11-27): Dustin Baker stressed that near-perfect attribution is critical for high-spending accounts like Flowhome and Paradise Point, prompting Shawal Nazir to confirm they will validate the underlying logic across five or six clients using different property management systems.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF holds Scale at 17.7x on 13 purchases ($698), frequency 4.6. The LoL lookalike holds Healthy at 9.7x on 11 purchases ($1,403). Shawal raised the giveaway $40 to $50/day on 25 Nov: $230/day, about $7k a month against a CRM range still at $4,500. The Fix List task to shift lookalike budget into BoF (paradise-bof-scale) is open. Discovery read (context only) 38.4x: WELCOME100 ×58 ($66.4k) in 30 days. Direct revenue month to date $154.5k, +17% on October.

### AwayFrames — AM Alicia — account Awayframes Ad Account (2471256056603833) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $1,212 over 30 days.

Blended 30d (every HiddenGem campaign): spend $4,857; pixel purchase value $15,967 + sign-up promo revenue $0 = $15,967, ROAS 3.3x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $37,316 from 26 bookings, +90% vs 1 Oct–30 Oct ($19,628 from 21 bookings) · promo codes: 0 uses (Hostaway does not store code names).

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| MoF - Lookalike Sales Campaign - 10/29/2026 | Prospecting (MoF lookalike) | 14d | $410 | 0 purchases | ROAS — | 1.24 | Flag to Shawal | CPC $0.81 > $0.62 | no purchases; 30d ROAS 5.3x, 5 purchases | New flag, was Scale w/ HG AI |
| BoF - Sales Campaign - Retargeting Website Visitors 07/31/2026 | Retargeting (BoF) | 14d | $408 | 1 purchases | ROAS 6.1x | 2.93 | Monitor | CPC $1.72 > $0.62; CPM $27.21 > $16.50; cost/booking $408.24 > $90 | 30d ROAS 7.9x, 8 purchases | Was Scale w/ HG AI |
| MoF - Lead Campaign - Retargeting Engagers 07/31/2026 | Lead Gen (MoF) | 30d | $1,223 | 802 leads | CPL $1.52 (diagnostic) | — | Not scored (lead gen) | CPC $0.33 > $0.30 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $1.82 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $2,434 | 0 promo bookings, $0 | promo ROAS 0.0x | — | Not scored (discovery) | 0 coupon bookings; Hostaway stores no code names, so every coupon booking is counted (may include past-guest codes) | $2,434 in 30 days across ToF - Giveaway Traffic Campaign - 07/31/2026, MoF - Lead Campaign - Retargeting Engagers 07/31/2026, against direct bookings booked 31 Oct–30 Nov with a sign-up code; no sign-up promo bookings in 30 days; context only: Discovery is not scored (Shawal, 4 Nov 2026; Hostaway drops code names, so this read understates Tàberg, AwayFrames, Selah, Green Springs and FLOHOM) | Unchanged |

Monthly ROI: July: spend $923, 9 Meta-attributed bookings, blended ROAS 18.6x, CPL $2.44 on 2 leads · August: spend $869, 8 Meta-attributed bookings, blended ROAS 21.8x, retargeting ROAS 27.0x, CPL $2.68 on 58 leads · September: spend $895, 7 Meta-attributed bookings, blended ROAS 11.1x, retargeting ROAS 4.9x, CPL $1.83 on 82 leads · October: spend $1,898, 20 Meta-attributed bookings, blended ROAS 9.9x, retargeting ROAS 15.3x, CPL $1.56 on 316 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). The 10/29 lookalike drops from Scale (15.7x) to Flag on 0 purchases ($410 in 14 days; 30-day 5.3x on 5); BoF drops from Scale (24.7x) to Monitor at 6.1x on 1 purchase ($408). The account was UNSETTLED 16 to 23 Nov and delivering again from 24 Nov, so the window holds about a week on each side of the gap. The pixel recorded 22 server Purchases in 28 days but 1 in the last 7, against 2 online PMS bookings in 7 days; the HG AI CAPI is off. The scale read pencilled in for about 8 Dec needs two clean weeks; this is the first. Direct revenue month to date $37.3k, +90% on October.

### Ponderosa Pines Resort — AM Anna — account Ponderosa Pines Resort (1058846326445255) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $1,034 over 30 days.

Blended 30d (every HiddenGem campaign): spend $3,336; pixel purchase value $14,209 + sign-up promo revenue $0 = $14,209, ROAS 4.3x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $45,186 from 127 bookings, +19% vs 1 Oct–30 Oct ($37,883 from 130 bookings) · promo codes: not tracked by newbook.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| Website Retarget Campaign - 07/13/26 | Retargeting (BoF) | 14d | $562 | 6 purchases | ROAS 5.2x | 2.01 | Monitor | CPC $0.83 > $0.62; CPM $19.90 > $16.50; cost/booking $93.72 > $90 | 30d ROAS 5.9x, 19 purchases | Unchanged |
| MoF - Lookalike Sales Campaign - 11/13/26 | Prospecting (MoF lookalike) | 14d | $565 | 13 purchases | ROAS 11.9x | 2.12 | Healthy | CPC $1.01 > $0.62; CPM $21.96 > $16.50 | 30d ROAS 10.7x, 14 purchases | Was Monitor |
| Leads Campaign - 07/16/26 | Lead Gen (MoF) | 30d | $436 | 315 leads | CPL $1.38 (diagnostic) | — | Not scored (lead gen) | CPC $0.36 > $0.30; CPM $17.51 > $14.84 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $1.49 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $1,470 | — | promo ROAS — | — | Not scored (discovery) | — | $1,470 in 30 days across Discovery Campaign - Giveaway - June 2026, Leads Campaign - 07/16/26; newbook does not store promo codes on the booking, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Monthly ROI: July: spend $2,089, 17 Meta-attributed bookings, blended ROAS 3.6x, retargeting ROAS 22.3x, CPL $0.91 on 356 leads · August: spend $3,101, 103 Meta-attributed bookings, blended ROAS 15.0x, retargeting ROAS 21.3x, CPL $1.32 on 471 leads · September: spend $2,985, 119 Meta-attributed bookings, blended ROAS 17.9x, retargeting ROAS 21.6x, CPL $0.84 on 708 leads · October: spend $3,065, 39 Meta-attributed bookings, blended ROAS 6.0x, retargeting ROAS 12.5x, CPL $1.02 on 601 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). The 13 Nov lookalike moves up to Healthy at 11.9x on 13 purchases ($565); BoF holds Monitor at 5.2x on 6 purchases ($562). Both are upper bounds while the Newbook confirmation fires browser and server Purchases (345 in 28 days against 122 online bookings). Direct revenue month to date +19% on October.

### Treetop Escapes — AM Makenna — account Treetop Escapes Ads (967636478877602) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $905 over 30 days.

Blended 30d (every HiddenGem campaign): spend $3,026; pixel purchase value $16,071 + sign-up promo revenue $14,829 = $30,900, ROAS 10.2x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $40,587 from 47 bookings, −1% vs 1 Oct–30 Oct ($41,158 from 48 bookings) · promo codes: 15 uses (WELCOME100 ×12, VIP100 ×2, WELCOME10 ×1).

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors | Retargeting (BoF) | 14d | $571 | 6 purchases | ROAS 6.9x | 3.36 | Monitor | CPC $0.73 > $0.62; CPM $23.92 > $16.50; cost/booking $95.22 > $90; freq 3.4 > 3.0 | 30d ROAS 11.4x, 18 purchases | Unchanged |
| MoF - Lookalike Sales Campaign - 11/13/2026 | Prospecting (MoF lookalike) | 14d | $284 | 2 purchases | ROAS 5.1x | 1.43 | Monitor | cost/booking $141.82 > $90 | 30d ROAS 6.7x, 3 purchases | Was Under gate |
| MoF - Lead Campaign - Retargeting Engagers | Lead Gen (MoF) | 30d | $567 | 642 leads | CPL $0.88 (diagnostic) | — | Not scored (lead gen) | CPM $15.06 > $14.84 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $1.19 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $1,473 | 13 promo bookings, $14,829 | promo ROAS 10.1x | — | Not scored (discovery) | WELCOME100 ×12 $11,507, WELCOME10 ×1 $3,322; not counted (not sign-up codes): VIP100 ×2 $822 | $1,473 in 30 days across MoF - Lead Campaign - Retargeting Engagers, ToF - Giveaway Traffic Campaign, against direct bookings booked 31 Oct–30 Nov with a sign-up code; context only: Discovery is not scored (Shawal, 4 Nov 2026; Hostaway drops code names, so this read understates Tàberg, AwayFrames, Selah, Green Springs and FLOHOM) | Unchanged |

Monthly ROI: July: spend $2,487, 44 Meta-attributed bookings, blended ROAS 14.5x, retargeting ROAS 22.2x, CPL $1.48 on 21 leads · August: spend $3,082, 33 Meta-attributed bookings, blended ROAS 12.3x, retargeting ROAS 16.3x, CPL $1.49 on 620 leads · September: spend $2,998, 23 Meta-attributed bookings, blended ROAS 7.9x, retargeting ROAS 7.9x, CPL $0.88 on 1019 leads · October: spend $3,081, 32 Meta-attributed bookings, blended ROAS 10.9x, retargeting ROAS 11.8x, CPL $0.79 on 1164 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF holds Monitor at 6.9x on 6 purchases ($571), frequency 3.4; 30-day 11.4x. The 13 Nov lookalike reaches the gate at Monitor, 5.1x on 2 purchases ($284). Direct revenue month to date flat on October ($40.6k). Discovery read 10.1x: WELCOME100 ×12.

### Stay Saluda NC — AM Makenna — account Stay Saluda Ads (1863632561215857) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $900 over 30 days.

Blended 30d (every HiddenGem campaign): spend $2,734; pixel purchase value $9,048 + sign-up promo revenue $10,501 = $19,549, ROAS 7.2x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $18,526 from 29 bookings, −1% vs 1 Oct–30 Oct ($18,732 from 31 bookings) · promo codes: 16 uses (ENJOY10 ×13, VIP10 ×2, WELCOME10 ×1).

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| MoF - Lookalike Sales Campaign - 11/13/2026 | Prospecting (MoF lookalike) | 14d | $279 | 0 purchases | ROAS — | 1.48 | Flag to Shawal | CPM $17.53 > $16.50 | no purchases; 30d ROAS 1.5x, 1 purchases | New flag, was Under gate |
| BoF - Sales Campaign - Retargeting Website Visitors | Retargeting (BoF) | 14d | $421 | 3 purchases | ROAS 4.4x | 4.25 | Review w/ HG AI | CPC $1.02 > $0.62; CPM $24.76 > $16.50; cost/booking $140.45 > $90; freq 4.3 > 3.0 | 30d ROAS 9.5x, 13 purchases | Still open, week 2 |
| MoF - Lead Campaign - Retargeting Engagers | Lead Gen (MoF) | 30d | $600 | 569 leads | CPL $1.05 (diagnostic) | — | Not scored (lead gen) | within lines | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $1.21 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $1,500 | 14 promo bookings, $10,501 | promo ROAS 7.0x | — | Not scored (discovery) | ENJOY10 ×13 $9,851, WELCOME10 ×1 $650; not counted (not sign-up codes): VIP10 ×2 $1,298 | $1,500 in 30 days across MoF - Lead Campaign - Retargeting Engagers, ToF - Giveaway Traffic Campaign - NC/SC/GA/TN, against direct bookings booked 31 Oct–30 Nov with a sign-up code; context only: Discovery is not scored (Shawal, 4 Nov 2026; Hostaway drops code names, so this read understates Tàberg, AwayFrames, Selah, Green Springs and FLOHOM) | Unchanged |

Monthly ROI: July: spend $2,140, 10 Meta-attributed bookings, blended ROAS 2.6x, retargeting ROAS 0.8x · August: spend $2,367, 10 Meta-attributed bookings, blended ROAS 3.9x, retargeting ROAS 5.2x, CPL $2.59 on 146 leads · September: spend $2,394, 14 Meta-attributed bookings, blended ROAS 3.8x, retargeting ROAS 3.5x, CPL $1.00 on 596 leads · October: spend $2,449, 25 Meta-attributed bookings, blended ROAS 7.0x, retargeting ROAS 5.7x, CPL $0.94 on 647 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF stays Review, week 2: 4.4x on 3 purchases ($421), 30-day 9.5x on 13, frequency 4.3. The 13 Nov lookalike crosses the gate with 0 purchases on $279 (30-day 1.5x on 1): Flag, new. The pixel recorded 19 Purchases in 28 days (2 in the last 7) against 23 online bookings, so tracking is working and the fortnight is simply thin. No change in the account since 23 Nov. Direct revenue month to date $18.5k, flat on October.

### Selah Place — AM Alicia — account Selah.place (1275283434220508) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $906 over 30 days.

Blended 30d (every HiddenGem campaign): spend $2,793; pixel purchase value $13,556 + sign-up promo revenue $10,244 = $23,800, ROAS 8.5x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $21,167 from 48 bookings, −11% vs 1 Oct–30 Oct ($23,737 from 49 bookings) · promo codes: 17 uses (Hostaway does not store code names).

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF-Website Retarget Campaign - 07/24/2026 | Retargeting (BoF) | 14d | $581 | 8 purchases | ROAS 7.5x | 3.53 | Monitor | CPC $0.85 > $0.62; CPM $28.54 > $16.50; freq 3.5 > 3.0 | 30d ROAS 10.8x, 22 purchases | Was Scale w/ HG AI |
| MoF - Lookalike Sales Campaign - 11/13/2026 | Prospecting (MoF lookalike) | 14d | $284 | 4 purchases | ROAS 7.0x | 1.44 | Monitor | CPM $18.62 > $16.50 | 30d ROAS 6.6x, 5 purchases | Was Under gate |
| MoF - Lead Campaign - Retargeting Engagers | Lead Gen (MoF) | 30d | $502 | 507 leads | CPL $0.99 (diagnostic) | — | Not scored (lead gen) | within lines | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $1.12 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $1,408 | 20 promo bookings, $10,244 | promo ROAS 7.3x | — | Not scored (discovery) | 20 coupon bookings; Hostaway stores no code names, so every coupon booking is counted (may include past-guest codes) | $1,408 in 30 days across MoF - Lead Campaign - Retargeting Engagers, ToF - Giveaway Traffic Campaign - 08/07/2026, against direct bookings booked 31 Oct–30 Nov with a sign-up code; context only: Discovery is not scored (Shawal, 4 Nov 2026; Hostaway drops code names, so this read understates Tàberg, AwayFrames, Selah, Green Springs and FLOHOM) | Unchanged |

Client-run, not scored: SP / Willow / Lead Gen / VIP List / 10-2026 (Lead Gen (MoF), paused), created by Nathan Jay Herrington on 2026-10-20, $1,600 / 30d, 925 leads, CPL $1.73. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Client-run, not scored: SP / Willow / Sales / Top-5 Audiences / 11-2026 (Sales, paused), created by Nathan Jay Herrington on 2026-10-28, $948 / 14d, 6 purchases, ROAS 1.0x. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Client-run, not scored: SP / Black Walnut / Sales / Pre-Sale / 11-2026 (Sales, paused), created by Nathan Jay Herrington on 2026-11-05, $157 / 14d, 0 purchases, ROAS —. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Client-run, not scored: SP / Black Walnut / Leads / Early Access / 11-2026 (Lead Gen (MoF), paused), created by Nathan Jay Herrington on 2026-11-07, $762 / 30d, 68 leads, CPL $11.21. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Client-run, not scored: SP / Black Walnut / Leads / BF Pre-Booking / 11-2026 (Lead Gen (MoF), paused), created by Nathan Jay Herrington on 2026-11-18, $309 / 30d, 28 leads, CPL $11.03. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Client-run, not scored: SP / Black Walnut / Sales / BF Pre-Booking / 11-2026 (Sales, paused), created by Nathan Jay Herrington on 2026-11-18, $501 / 14d, 2 purchases, ROAS 0.2x. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Client-run, not scored: SP / Selah Place / Sales / BF Robe $50 / 11-2026 (Sales, active), created by Nathan Jay Herrington on 2026-11-18, $391 / 14d, 0 purchases, ROAS —. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Client-run, not scored: SP / Willow / Sales / BF50 / 11-2026 (Sales, active), created by Nathan Jay Herrington on 2026-11-26, $351 / 14d, 0 purchases, ROAS —. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Monthly ROI: July: spend $1,054, 4 Meta-attributed bookings, blended ROAS 3.2x, retargeting ROAS 86.3x, CPL $0.80 on 49 leads · August: spend $1,545, 15 Meta-attributed bookings, blended ROAS 4.8x, retargeting ROAS 25.1x, CPL $1.08 on 144 leads · September: spend $1,304, 27 Meta-attributed bookings, blended ROAS 10.4x, retargeting ROAS 38.2x, CPL $0.63 on 232 leads · October: spend $1,842, 23 Meta-attributed bookings, blended ROAS 5.8x, retargeting ROAS 9.7x, CPL $0.61 on 405 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). HiddenGem's BoF eases from Scale (17.6x) to Monitor at 7.5x on 8 purchases ($581); the 13 Nov lookalike reaches the gate at Monitor, 7.0x on 4 purchases ($284). The client (Nathan Jay Herrington) rebuilt his side again: on 25 Nov he paused the Willow VIP lead campaign and Black Walnut Pre-Sale and built 'Willow / Sales / 5 Audiences'; on 26 Nov he paused 'Top-5 Audiences', built 'Willow / Sales / BF50' and switched 'Selah Place / Sales / BF Robe $50' back on; on 30 Nov he paused both Black Walnut BF Pre-Booking campaigns. All client-run, listed not scored; none of his Sales campaigns reads above 1x in 14 days. Spend check: $350 to $220/day. Direct revenue month to date −11% on October.

### Asheville River Cabins — AM Charlotte — account Asheville River Cabins Ads (615836588009747) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $1,037 over 30 days.

Blended 30d (every HiddenGem campaign): spend $3,026; pixel purchase value $27,195 + sign-up promo revenue $0 = $27,195, ROAS 9.0x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month: no PMS connection on the HiddenGem AI platform, so direct revenue and promo codes are not tracked here.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Website Retargeting Campaign - 11/16/26 | Retargeting (BoF) | 14d | $274 | 2 purchases | ROAS 7.6x | 2.08 | Monitor | CPC $1.04 > $0.62; CPM $20.68 > $16.50; cost/booking $136.94 > $90 | 30d ROAS 7.6x, 2 purchases | Was Under gate |
| MoF - Broad - 06/08/26 | Prospecting (MoF lookalike) | 14d | $722 | 12 purchases | ROAS 13.4x | 2.06 | Healthy | CPC $0.76 > $0.62; CPM $19.67 > $16.50 | 30d ROAS 18.1x, 33 purchases | Unchanged |
| MoF - Lead Campaign - Retargeting Engagers | Lead Gen (MoF) | 30d | $301 | 661 leads | CPL $0.46 (diagnostic) | — | Not scored (lead gen) | within lines | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $0.62 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $1,338 | — | promo ROAS — | — | Not scored (discovery) | — | $1,338 in 30 days across MoF - Lead Campaign - Retargeting Engagers, ToF - Discovery Campaign Giveaway - 09/17/26; no PMS connection on the HiddenGem AI platform, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Paused in window, not scored: BoF - Website Retargeting Campaign - 12/11/26 (Retargeting (BoF)), $12 / 14d, 0 purchases, ROAS —. Live campaigns only are scored (decision 2026-09-23).

Monthly ROI: July: spend $2,029, 39 Meta-attributed bookings, blended ROAS 18.6x, retargeting ROAS 51.6x · August: spend $2,424, 82 Meta-attributed bookings, blended ROAS 27.2x, retargeting ROAS 65.0x, CPL $0.42 on 605 leads · September: spend $2,252, 70 Meta-attributed bookings, blended ROAS 19.1x, retargeting ROAS 42.5x, CPL $0.30 on 936 leads · October: spend $2,233, 68 Meta-attributed bookings, blended ROAS 23.1x, retargeting ROAS 27.4x, CPL $0.32 on 869 leads.

Meeting notes (Increasing Meta Ads Conversion 2026-11-26): Review of Current Booking Friction Across Properties: Dustin Baker highlighted booking friction across current client properties, noting that locations like The Preserve, Asheville River cabins, and Vail Colorado direct warm traffic to suboptimal booking engines or third-party platforms like hotel beds where pricing and included amenities are unclear.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). 'MoF - Broad - 06/08/26' holds Healthy at 13.4x on 12 purchases ($722). The 16 Nov retargeting rebuild reaches the gate at Monitor, 7.6x on 2 purchases ($274). No budget change since 23 Nov.

### FLOHOM — AM Makenna — account FLOHOM Ads (2100710320122219) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $299 over 30 days.

Blended 30d (every HiddenGem campaign): spend $4,222; pixel purchase value $24,777 + sign-up promo revenue $8,804 = $33,581, ROAS 8.0x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $61,000 from 71 bookings, −44% vs 1 Oct–30 Oct ($109,434 from 118 bookings) · promo codes: 12 uses (Hostaway does not store code names).

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors | Retargeting (BoF) | 14d | $707 | 4 purchases | ROAS 6.9x | 2.10 | Monitor | CPC $0.68 > $0.62; CPM $18.22 > $16.50; cost/booking $176.69 > $90 | 30d ROAS 7.9x, 11 purchases | Was Healthy |
| MoF - Lookalike Sales Campaign - 07/29/26 | Prospecting (MoF lookalike) | 14d | $709 | 8 purchases | ROAS 10.6x | 1.73 | Healthy | CPC $0.69 > $0.62; CPM $20.37 > $16.50 | 30d ROAS 7.9x, 15 purchases | Was Monitor |
| [Myrtle Beach] MoF - Lookalike Sales Campaign - 09/17/26 | Prospecting (MoF lookalike) | 14d | $151 | 0 purchases | ROAS — | 2.04 | Under gate | CPC $1.20 > $0.62; CPM $20.88 > $16.50 | spend $150.96 < $200 gate; 30d ROAS 2.0x, 1 purchases | Fixed, was Review w/ HG AI |
| [Myrtle Beach] MoF - Broad - 11/16/26 | Prospecting (MoF lookalike) | 14d | $139 | 0 purchases | ROAS — | 1.75 | Under gate | CPC $0.78 > $0.62 | spend $138.93 < $200 gate | Unchanged |
| MoF - Lead Campaign - Retargeting Engagers – 08/17/26 | Lead Gen (MoF) | 30d | $303 | 450 leads | CPL $0.67 (diagnostic) | — | Not scored (lead gen) | within lines | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $0.76 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $602 | 12 promo bookings, $8,804 | promo ROAS 14.6x | — | Not scored (discovery) | 12 coupon bookings; Hostaway stores no code names, so every coupon booking is counted (may include past-guest codes) | $602 in 30 days across ToF - Giveaway Traffic Campaign, MoF - Lead Campaign - Retargeting Engagers – 08/17/26, against direct bookings booked 31 Oct–30 Nov with a sign-up code; context only: Discovery is not scored (Shawal, 4 Nov 2026; Hostaway drops code names, so this read understates Tàberg, AwayFrames, Selah, Green Springs and FLOHOM) | Unchanged |

Monthly ROI: July: spend $5,555, 103 Meta-attributed bookings, blended ROAS 17.2x, retargeting ROAS 19.1x, CPL $7.66 on 66 leads · August: spend $9,331, 90 Meta-attributed bookings, blended ROAS 8.5x, retargeting ROAS 8.2x, CPL $2.24 on 708 leads · September: spend $8,855, 82 Meta-attributed bookings, blended ROAS 8.9x, retargeting ROAS 8.9x, CPL $0.50 on 2192 leads · October: spend $5,455, 71 Meta-attributed bookings, blended ROAS 12.0x, retargeting ROAS 9.7x, CPL $0.56 on 809 leads.

Meeting notes (Meta Ads Sync 2026-11-27): Dustin Baker stressed that near-perfect attribution is critical for high-spending accounts like Flowhome and Paradise Point, prompting Shawal Nazir to confirm they will validate the underlying logic across five or six clients using different property management systems.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF eases from Healthy (12.8x) to Monitor at 6.9x on 4 purchases ($707); the main lookalike moves up from Monitor (7.8x) to Healthy at 10.6x on 8 purchases ($709). Both Myrtle Beach campaigns are under the gate with 0 purchases in 14 days (lookalike $151, Broad $139), so last week's Myrtle Beach Review row closes on spend, not on results. The December budget update ($4,045) is due 1 Dec. Direct revenue month to date $61.0k, −44% on October.

### Little River Landing — AM Makenna — account Little River Landing (884285717873613) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $1,580 over 30 days.

Blended 30d (every HiddenGem campaign): spend $2,595; pixel purchase value $298 + sign-up promo revenue $0 = $298, ROAS 0.1x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $2,436 from 16 bookings, −27% vs 1 Oct–30 Oct ($3,332 from 18 bookings) · promo codes: 1 uses (STAY10 ×1).

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| MoF - Lookalike Sales Campaign - 11/13/2026 | Prospecting (MoF lookalike) | 14d | $284 | 0 purchases | ROAS — | 1.36 | Flag to Shawal | CPC $0.90 > $0.62 | no purchases | New flag, was Under gate |
| BoF - Sales Campaign - Retargeting Website Visitors - 09/16/2026 | Retargeting (BoF) | 14d | $281 | 0 purchases | ROAS — | 3.60 | Flag to Shawal | CPC $0.89 > $0.62; CPM $17.66 > $16.50; freq 3.6 > 3.0 | no purchases; 30d ROAS 0.6x, 1 purchases | Still open, week 4 |
| MoF - Lead Campaign - Retargeting Engagers - 09/16/2026 | Lead Gen (MoF) | 30d | $149 | 69 leads | CPL $2.16 (diagnostic) | — | Not scored (lead gen) | CPC $0.54 > $0.30; CPM $26.31 > $14.84 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $2.53 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $1,730 | 0 promo bookings, $0 | promo ROAS 0.0x | — | Not scored (discovery) | no sign-up code bookings in 30 days; not counted (not sign-up codes): STAY10 ×1 $223 | $1,730 in 30 days across ToF - Giveaway Traffic Campaign - AL - 09/16/2026, MoF - Lead Campaign - Retargeting Engagers - 09/16/2026, against direct bookings booked 31 Oct–30 Nov with a sign-up code; no sign-up promo bookings in 30 days; context only: Discovery is not scored (Shawal, 4 Nov 2026; Hostaway drops code names, so this read understates Tàberg, AwayFrames, Selah, Green Springs and FLOHOM) | Unchanged |

Monthly ROI: September: spend $921, 0 Meta-attributed bookings, blended ROAS —, retargeting ROAS —, CPL $1.86 on 46 leads · October: spend $2,165, 1 Meta-attributed bookings, blended ROAS 0.2x, retargeting ROAS 1.5x, CPL $1.50 on 101 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF stays Flag, week 4: 0 purchases on $281 in 14 days (30-day 0.6x on 1). The 13 Nov lookalike crosses the gate with 0 purchases on $284: Flag, new. The pixel recorded 6 server Purchases in 28 days (last on 24 Nov) against 9 online PMS bookings; the HG AI ledger shows 4 sends on 25 Nov although the CAPI toggle reads off. Shawal raised the giveaway $40 to $50/day on 25 Nov. Last week's recommendation stands: pause the lookalike and hold BoF at $20 until Purchase tracking is fixed (Makenna / Leshan). Leads $2.16 on 69.

### Gooseberry Lodges — AM Alicia — account Gooseberry Ad Account (701051796368186) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $1,205 over 30 days.

Blended 30d (every HiddenGem campaign): spend $2,032; pixel purchase value $0 + sign-up promo revenue $0 = $0, ROAS 0.0x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month: no PMS connection on the HiddenGem AI platform, so direct revenue and promo codes are not tracked here.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors - 10.27/2026 | Retargeting (BoF) | 14d | $353 | 0 purchases | ROAS — | 1.69 | Flag to Shawal | CPC $0.76 > $0.62 | no purchases | Still open, week 2 |
| MoF - Lead Campaign - Retargeting Engagers - 10/27/2026 | Lead Gen (MoF) | 30d | $324 | 184 leads | CPL $1.76 (diagnostic) | — | Not scored (lead gen) | CPC $0.42 > $0.30 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $1.94 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $1,528 | — | promo ROAS — | — | Not scored (discovery) | — | $1,528 in 30 days across MoF - Lead Campaign - Retargeting Engagers - 10/27/2026, ToF - Giveaway Traffic Campaign - SW Drive Markets (LV / SoCal / NUT) - 10/27/2026; no PMS connection on the HiddenGem AI platform, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Monthly ROI: no record in the Monthly ROI data files.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF stays Flag, week 2: 0 purchases on $353 in 14 days and 0 on $504 in 30. The pixel recorded 43 browser Purchases in 28 days (11 in the last 7) from the SiteMinder engine, but the 25 Nov review found those events carry no customer data (no email or phone), so Meta cannot match them to ad viewers and nothing is attributed account-wide. No change in the account since 23 Nov (activity log). Leads $1.76 on 184. Next step (Alicia): get advanced matching or a server-side Purchase with customer data on the SiteMinder confirmation; hold BoF at $25/day until the first attributed purchase.

### Ridge & Falls — AM Makenna — account Ridge & Falls ad account (1313401330776046) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $1,505 over 30 days.

Blended 30d (every HiddenGem campaign): spend $2,108; pixel purchase value $9,002 + sign-up promo revenue $0 = $9,002, ROAS 4.3x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $6,975 from 15 bookings, +54% vs 1 Oct–30 Oct ($4,534 from 10 bookings) · promo codes: 9 uses (HELLO10 ×6, STAY10 ×2, 15% ×1).

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors - 09/01/26 | Retargeting (BoF) | 14d | $211 | 8 purchases | ROAS 19.7x | 4.97 | Scale w/ HG AI | freq 5.0 > 3.0 | 30d ROAS 19.9x, 20 purchases | Unchanged |
| MoF - Lead Campaign - Retargeting Engagers - 09/01/26 | Lead Gen (MoF) | 30d | $151 | 46 leads | CPL $3.27 (diagnostic) | — | Not scored (lead gen) | CPC $0.38 > $0.30 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $3.22 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $1,655 | 0 promo bookings, $0 | promo ROAS 0.0x | — | Not scored (discovery) | no sign-up code bookings in 30 days; not counted (not sign-up codes): HELLO10 ×6 $2,794, STAY10 ×2 $955, 15% ×1 $315 | $1,655 in 30 days across ToF - Giveaway Traffic Campaign - GA, AL - 09/01/26, MoF - Lead Campaign - Retargeting Engagers - 09/01/26, against direct bookings booked 31 Oct–30 Nov with a sign-up code; no sign-up promo bookings in 30 days; context only: Discovery is not scored (Shawal, 4 Nov 2026; Hostaway drops code names, so this read understates Tàberg, AwayFrames, Selah, Green Springs and FLOHOM) | Unchanged |

Monthly ROI: September: spend $1,036, 0 Meta-attributed bookings, blended ROAS —, retargeting ROAS —, CPL $8.16 on 16 leads · October: spend $1,941, 10 Meta-attributed bookings, blended ROAS 2.5x, retargeting ROAS 18.7x, CPL $2.33 on 64 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF holds Scale at 19.7x on 8 purchases ($211), frequency 4.97, at the 5.0 watch line. First week after the 23 Nov fix (HG AI CAPI removed because the AI website sends its own): the pixel shows 24 server Purchases in 28 days against 12 online bookings, mostly from before the fix, and 1 in the last 7 days. Read the ROAS as an upper bound until a clean fortnight. At $70/day the account is at its CRM range.

### Starlight Haven Hot Springs — AM Charlotte — account Starlight Haven Hot Springs (901138032027913) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $754 over 30 days.

Blended 30d (every HiddenGem campaign): spend $2,325; pixel purchase value $15,639 + sign-up promo revenue $0 = $15,639, ROAS 6.7x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month: no PMS connection on the HiddenGem AI platform, so direct revenue and promo codes are not tracked here.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BF - Purchase - 11/26/26 | Sales | 14d | $192 | 3 purchases | ROAS 11.6x | 1.89 | Under gate | CPC $0.69 > $0.62; CPM $20.77 > $16.50 | spend $192.40 < $200 gate; 30d ROAS 11.6x, 3 purchases | New, not in the 23 Nov run |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $1,547 | — | promo ROAS — | — | Not scored (discovery) | — | $1,547 in 30 days across Discovery Campaign - Giveaway - 12/16/2025, New Leads Campaign - 03/03/26 (paused); no PMS connection on the HiddenGem AI platform, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Paused in window, not scored: New Leads Campaign - 03/03/26 (Lead Gen (MoF)), $793 / 30d, 2354 leads, CPL $0.34. Live campaigns only are scored (decision 2026-09-23).

Paused in window, not scored: Website Retargeting Campaign - 03/03/26 (Retargeting (BoF)), $270 / 14d, 11 purchases, ROAS 31.1x. Live campaigns only are scored (decision 2026-09-23).

Monthly ROI: July: spend $2,160, 17 Meta-attributed bookings, blended ROAS 5.1x, retargeting ROAS 17.1x, CPL $0.33 on 2813 leads · August: spend $2,193, 19 Meta-attributed bookings, blended ROAS 6.3x, retargeting ROAS 22.3x, CPL $0.36 on 2589 leads · September: spend $2,155, 61 Meta-attributed bookings, blended ROAS 16.5x, retargeting ROAS 28.5x, CPL $0.34 on 2597 leads · October: spend $2,298, 71 Meta-attributed bookings, blended ROAS 21.0x, retargeting ROAS 22.1x, CPL $0.32 on 2869 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). Black Friday (30% off to 6 Dec): on 25 Nov Shawal raised retargeting $20 to $40/day (both ad sets $10 to $20) and cut the Broad engagers lead ad set $30 to $20; on 26 Nov he built 'BF - Purchase - 11/26/26' (RT Broad and Engagers + Website Visitors, $20 each), and on 27 Nov switched off the 03/03 retargeting and lead ad sets and raised both BF ad sets to $30. The 03/03 campaigns still read Active at campaign level, but every ad set is paused, so they are listed as paused (BoF was 31.1x on 11 purchases, $270). BF campaign: 11.6x on 3 purchases ($192), under the gate. Spend check $85/day ($60 BF, $25 giveaway).

### Green Springs Inn — AM Alicia — account Green Springs Inn (1390516335151357) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $604 over 30 days.

Blended 30d (every HiddenGem campaign): spend $1,205; pixel purchase value $6,715 + sign-up promo revenue $20,701 = $27,416, ROAS 22.8x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $46,742 from 92 bookings, +24% vs 1 Oct–30 Oct ($37,689 from 88 bookings) · promo codes: 36 uses (Hostaway does not store code names).

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors - 08/28/26 | Retargeting (BoF) | 14d | $141 | 3 purchases | ROAS 12.2x | 3.14 | Under gate | CPC $1.02 > $0.62; CPM $17.28 > $16.50; freq 3.1 > 3.0 | spend $141.44 < $200 gate; 30d ROAS 22.3x, 12 purchases | Unchanged |
| MoF - Lead Campaign/08/28/2026 | Lead Gen (MoF) | 30d | $300 | 150 leads | CPL $2.00 (diagnostic) | — | Not scored (lead gen) | CPC $0.38 > $0.30 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $2.32 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $903 | 36 promo bookings, $20,701 | promo ROAS 22.9x | — | Not scored (discovery) | 36 coupon bookings; Hostaway stores no code names, so every coupon booking is counted (may include past-guest codes) | $903 in 30 days across ToF - Giveaway Traffic Campaign - 07/24/2026, MoF - Lead Campaign/08/28/2026, against direct bookings booked 31 Oct–30 Nov with a sign-up code; context only: Discovery is not scored (Shawal, 4 Nov 2026; Hostaway drops code names, so this read understates Tàberg, AwayFrames, Selah, Green Springs and FLOHOM) | Unchanged |

Monthly ROI: July: spend $1,222, 17 Meta-attributed bookings, blended ROAS 7.8x, retargeting ROAS 14.6x, CPL $5.65 on 8 leads · August: spend $1,247, 23 Meta-attributed bookings, blended ROAS 8.2x, retargeting ROAS 17.1x, CPL $9.09 on 34 leads · September: spend $1,199, 24 Meta-attributed bookings, blended ROAS 8.5x, retargeting ROAS 9.0x, CPL $1.84 on 166 leads · October: spend $1,231, 26 Meta-attributed bookings, blended ROAS 10.6x, retargeting ROAS 9.5x, CPL $1.42 on 214 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF under the gate at 12.2x on 3 purchases ($141); 30-day 22.3x. Discovery read (context only) 22.9x on 36 Hostaway coupon bookings. Direct revenue month to date +24% on October.

### Glasscombe — AM Charlotte — account Glasscombe (2030318804465316) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $602 over 30 days.

Blended 30d (every HiddenGem campaign): spend $1,132; pixel purchase value $5,466 + sign-up promo revenue $0 = $5,466, ROAS 4.8x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $13,080 from 25 bookings, +147% vs 1 Oct–30 Oct ($5,292 from 14 bookings) · promo codes: not tracked by cloudbeds.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors - 10/09/26. | Retargeting (BoF) | 14d | $242 | 3 purchases | ROAS 9.8x | 2.22 | Healthy | CPM $25.51 > $16.50 | 30d ROAS 17.0x, 6 purchases | Was Under gate |
| MoF - Lead Campaign - Retargeting Engagers -  10/09/26 | Lead Gen (MoF) | 30d | $208 | 455 leads | CPL $0.46 (diagnostic) | — | Not scored (lead gen) | within lines | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $0.54 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $810 | — | promo ROAS — | — | Not scored (discovery) | — | $810 in 30 days across ToF - Giveaway Traffic Campaign - UK, MoF - Lead Campaign - Retargeting Engagers -  10/09/26; cloudbeds does not store promo codes on the booking, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Monthly ROI: October: spend $541, 2 Meta-attributed bookings, blended ROAS 2.2x, retargeting ROAS —, CPL $0.29 on 306 leads. Note in the October file: LaunchBoom pre-bookings led to high occupancy at low revenue this month (AM note from the tracking sheet).

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF crosses the gate at Healthy, 9.8x on 3 purchases ($242); 30-day 17.0x on 6. Direct revenue month to date $13.1k, +147% on October.

### Sunapee Stays — AM Charlotte — account Sunapee Stays Ads Account (651114096215889) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $702 over 30 days.

Blended 30d (every HiddenGem campaign): spend $1,112; pixel purchase value $1,737 + sign-up promo revenue $0 = $1,737, ROAS 1.6x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $16,803 from 26 bookings, −40% vs 1 Oct–30 Oct ($27,850 from 48 bookings) · promo codes: not tracked by ownerrez.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors | Retargeting (BoF) | 14d | $71 | 2 purchases | ROAS 24.6x | 2.58 | Under gate | CPC $0.79 > $0.62; CPM $17.68 > $16.50 | spend $70.72 < $200 gate; 30d ROAS 8.4x, 2 purchases | Unchanged |
| MoF - Lead Campaign - Retargeting Engagers | Lead Gen (MoF) | 30d | $204 | 91 leads | CPL $2.24 (diagnostic) | — | Not scored (lead gen) | CPC $0.55 > $0.30; CPM $22.93 > $14.84 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $2.52 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $906 | — | promo ROAS — | — | Not scored (discovery) | — | $906 in 30 days across ToF Discovery Campaign - Giveaway - 06/10/26, MoF - Lead Campaign - Retargeting Engagers; ownerrez does not store promo codes on the booking, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Monthly ROI: July: spend $939, 16 Meta-attributed bookings, blended ROAS 9.9x, CPL $2.06 on 9 leads · August: spend $1,494, 10 Meta-attributed bookings, blended ROAS 5.8x, retargeting ROAS 25.1x, CPL $2.74 on 112 leads · September: spend $1,495, 14 Meta-attributed bookings, blended ROAS 6.5x, retargeting ROAS 6.7x, CPL $1.64 on 184 leads · October: spend $1,540, 11 Meta-attributed bookings, blended ROAS 3.4x, retargeting ROAS 10.7x, CPL $1.89 on 161 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF under the gate at 24.6x on 2 purchases ($71). Direct revenue month to date −40% on October.

### Dunya Camp — AM Chiara — account Dunya Camp (629838998232110) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $458 over 30 days.

Blended 30d (every HiddenGem campaign): spend $1,558; pixel purchase value $5,533 + sign-up promo revenue $0 = $5,533, ROAS 3.6x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month: no PMS connection on the HiddenGem AI platform, so direct revenue and promo codes are not tracked here.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors | Retargeting (BoF) | 14d | $229 | 0 purchases | ROAS — | 1.42 | Flag to Shawal | CPC $0.70 > $0.62 | no purchases | New flag, was Under gate |
| MoF - Lead Campaign - Retargeting Engagers | Lead Gen (MoF) | 30d | $228 | 163 leads | CPL $1.40 (diagnostic) | — | Not scored (lead gen) | CPC $0.39 > $0.30 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $1.40 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $687 | — | promo ROAS — | — | Not scored (discovery) | — | $687 in 30 days across ToF - Giveaway Traffic Campaign, MoF - Lead Campaign - Retargeting Engagers; no PMS connection on the HiddenGem AI platform, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Paused in window, not scored: New Winter LAL Step 3 (Sales), $152 / 14d, 0 purchases, ROAS —. Live campaigns only are scored (decision 2026-09-23).

Deferred, not scored: Retargeting - Sales - Step 3 (Retargeting (BoF)), $11 / 14d, 0 purchases, ROAS —. It optimises on Dunya Camp's custom 'Step 3' event; part of the older custom-event funnel left as is (Shawal, 12 Nov 2026).

Deferred, not scored: Fall step 2 campaign (Sales), $325 / 14d, 0 purchases, ROAS —. It optimises on Dunya Camp's custom 'Step 2' event, not Purchase, so purchase ROAS does not apply; part of the older custom-event funnel left as is (Shawal, 12 Nov 2026).

Client-run, not scored: LAL winter purchase 2026 (Sales, active), created by Sangeetha Ramkumar on 2026-10-07, $364 / 14d, 0 purchases, ROAS —. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Monthly ROI: no record in the Monthly ROI data files.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). HiddenGem's BoF crosses the gate with 0 purchases on $229 in 14 days: Flag, new; the lead campaign reads 163 leads at $1.40. The client side (Sangeetha Ramkumar) reshaped the older funnel: 'Fall step 2' paused on 24 Nov; 'New Winter LAL Step 3' switched on on 25 Nov at $75/day and off on 28 Nov ($152, 0 purchases); 'fall winter purchase 2026' renamed 'LAL winter purchase 2026' and raised $30 to $54 on 28 Nov ($364 in 14 days, 0 purchases, client-run). The pixel recorded 22 Purchases in 28 days (11 browser, 11 server), 4 in the last 7, yet no Sales campaign in the account has an attributed purchase in 14 days. No PMS connection.

### Walden Retreats — AM Anna — account Walden Retreats (973261794434226) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $302 over 30 days.

Blended 30d (every HiddenGem campaign): spend $899; pixel purchase value $8,675 + sign-up promo revenue $0 = $8,675, ROAS 9.7x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month: no PMS connection on the HiddenGem AI platform, so direct revenue and promo codes are not tracked here.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors - 06/10/2026 | Retargeting (BoF) | 14d | $154 | 7 purchases | ROAS 29.2x | 2.27 | Under gate | CPC $1.04 > $0.62; CPM $28.92 > $16.50 | spend $153.87 < $200 gate; 30d ROAS 29.3x, 16 purchases | Unchanged |
| MoF - Lead Campaign - Retargeting Engagers - 10/06/2026 | Lead Gen (MoF) | 30d | $300 | 245 leads | CPL $1.23 (diagnostic) | — | Not scored (lead gen) | CPC $0.34 > $0.30; CPM $17.86 > $14.84 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $1.43 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $603 | — | promo ROAS — | — | Not scored (discovery) | — | $603 in 30 days across ToF - Giveaway Traffic Campaign - ATX, HTX, DAL, SATX, FTW - 10/05/2026, MoF - Lead Campaign - Retargeting Engagers - 10/06/2026; no PMS connection on the HiddenGem AI platform, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Client-run, not scored: TOF Wedding Leads 10.8.26 (Lead Gen (MoF), paused), created by Lindsey Cooke on 2026-10-08, $105 / 30d, 9 leads, CPL $11.72. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Client-run, not scored: MOF Wedding Leads 10.27.26 (Lead Gen (MoF), paused), created by Lindsey Cooke on 2026-10-27, $13 / 30d, 0 leads, CPL —. Campaigns created by someone outside HiddenGem are listed for visibility only (Shawal, 2026-10-19).

Monthly ROI: October: spend $1,295, 26 Meta-attributed bookings, blended ROAS 16.6x, retargeting ROAS 30.8x, CPL $3.57 on 220 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF under the gate at 29.2x on 7 purchases ($154). The pixel's Purchase volume (282 in 28 days, 62 in the last 7) has no PMS to check against, so the ROAS may be inflated.

### Cabin Collective — AM Chiara — account Cabin Collective (2194562394139883) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $299 over 30 days.

Blended 30d (every HiddenGem campaign): spend $899; pixel purchase value $16,428 + sign-up promo revenue $0 = $16,428, ROAS 18.3x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $51,593 from 29 bookings, −19% vs 1 Oct–30 Oct ($63,417 from 35 bookings) · promo codes: not tracked by ownerrez.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors - 10/20/26 | Retargeting (BoF) | 14d | $140 | 7 purchases | ROAS 96.7x | 2.16 | Under gate | CPC $0.62 > $0.62; CPM $18.23 > $16.50 | spend $140.23 < $200 gate; 30d ROAS 55.0x, 9 purchases | Unchanged |
| MoF - Lead Campaign - Retargeting Engagers - 10/20/26 | Lead Gen (MoF) | 30d | $302 | 215 leads | CPL $1.40 (diagnostic) | — | Not scored (lead gen) | CPC $0.31 > $0.30 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $2.03 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $600 | — | promo ROAS — | — | Not scored (discovery) | — | $600 in 30 days across ToF - Giveaway Traffic Campaign - [TX, OK, AR] - 10/20/26, MoF - Lead Campaign - Retargeting Engagers - 10/20/26; ownerrez does not store promo codes on the booking, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Monthly ROI: October: spend $312, 6 Meta-attributed bookings, blended ROAS 28.8x, retargeting ROAS 86.4x, CPL $1.31 on 79 leads. Note in the October file: No booking-level export from the client this month; the direct booking revenue is the client reporting sheet figure and the booking count is unavailable. Attributed revenue comes from Meta-reported retargeting purchases only.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF under the gate at 96.7x on 7 purchases ($140). Last week's pixel check found the HG AI CAPI and OwnerRez both sending server Purchases, so read it as an upper bound. Direct revenue month to date −19% on October.

### The Outpost — AM Anna — account The Outpost Grand Canyon (1530849534802936) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $901 over 30 days.

Blended 30d (every HiddenGem campaign): spend $1,202; pixel purchase value $650 + sign-up promo revenue $0 = $650, ROAS 0.5x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $12,205 from 28 bookings, −46% vs 1 Oct–30 Oct ($22,512 from 50 bookings) · promo codes: not tracked by newbook.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors - 10/08/2026 | Retargeting (BoF) | 14d | $140 | 0 purchases | ROAS — | 2.85 | Under gate | CPC $1.14 > $0.62; CPM $19.16 > $16.50 | spend $140.45 < $200 gate; 30d ROAS 2.2x, 2 purchases | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $901 | — | promo ROAS — | — | Not scored (discovery) | — | $901 in 30 days across Insta Discovery Campaign - Giveaway - May 2026, Facebook Discovery Campaign - Giveaway - May 2026; newbook does not store promo codes on the booking, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Monthly ROI: July: spend $2,182, 1 Meta-attributed bookings, blended ROAS 0.2x, CPL $1.61 on 202 leads · August: spend $1,876, 7 Meta-attributed bookings, blended ROAS 2.1x, CPL $1.71 on 181 leads · September: spend $2,081, 18 Meta-attributed bookings, blended ROAS 3.8x, retargeting ROAS —, CPL $1.80 on 167 leads · October: spend $2,149, 12 Meta-attributed bookings, blended ROAS 2.8x, retargeting ROAS 1.9x, CPL $1.73 on 176 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). Only the 10/08 BoF is live: 0 purchases on $140, under the gate; 30-day 2.2x. Direct revenue month to date −46% on October.

### North Star Lodge & Resort — AM Charlotte — account North Star Lodge & Resort Ads (2003562593933799) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $601 over 30 days.

Blended 30d (every HiddenGem campaign): spend $898; pixel purchase value $1,030 + sign-up promo revenue $0 = $1,030, ROAS 1.1x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $60,724 from 102 bookings, −2% vs 1 Oct–30 Oct ($62,032 from 167 bookings) · promo codes: not tracked by cloudbeds.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors - 09/09/2026 | Retargeting (BoF) | 14d | $70 | 1 purchases | ROAS 4.7x | 3.18 | Under gate | CPC $1.04 > $0.62; freq 3.2 > 3.0 | spend $70.40 < $200 gate; 30d ROAS 6.9x, 3 purchases | Unchanged |
| MoF - Lead Campaign - Retargeting Engagers - 10/26/26 | Lead Gen (MoF) | 30d | $148 | 89 leads | CPL $1.66 (diagnostic) | — | Not scored (lead gen) | CPC $0.45 > $0.30; CPM $17.11 > $14.84 | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $1.95 | Unchanged |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $748 | — | promo ROAS — | — | Not scored (discovery) | — | $748 in 30 days across ToF - Giveaway Traffic Campaign - 09/09/2002, MoF - Lead Campaign - Retargeting Engagers - 10/26/26; cloudbeds does not store promo codes on the booking, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Monthly ROI: September: spend $580, 0 Meta-attributed bookings, blended ROAS — · October: spend $919, 2 Meta-attributed bookings, blended ROAS 0.7x, retargeting ROAS 1.4x, CPL $22.29 on 6 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF under the gate at 4.7x on 1 purchase ($70). Direct revenue month to date flat on October (−2%).

### Starlight Haven Weiss Lake — AM Charlotte — account Starlight Haven Weiss Lake (74756899) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $0 over 30 days.

Blended 30d (every HiddenGem campaign): spend $2,105; pixel purchase value $19,135 + sign-up promo revenue $0 = $19,135, ROAS 9.1x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month: no PMS connection on the HiddenGem AI platform, so direct revenue and promo codes are not tracked here.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BF - Purchase - 11/26/26 | Sales | 14d | $129 | 3 purchases | ROAS 10.5x | 2.49 | Under gate | CPC $1.59 > $0.62; CPM $25.47 > $16.50 | spend $128.57 < $200 gate; 30d ROAS 10.5x, 3 purchases | New, not in the 23 Nov run |
| Discovery bucket (1 campaign: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $683 | — | promo ROAS — | — | Not scored (discovery) | — | $683 in 30 days across New Leads Campaign - 03/03/26 (paused); no PMS connection on the HiddenGem AI platform, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Paused in window, not scored: New Leads Campaign - 03/03/26 (Lead Gen (MoF)), $683 / 30d, 510 leads, CPL $1.34. Live campaigns only are scored (decision 2026-09-23).

Paused in window, not scored: Website Retargeting Campaign - 03/03/26 (Retargeting (BoF)), $559 / 14d, 13 purchases, ROAS 10.6x. Live campaigns only are scored (decision 2026-09-23).

Monthly ROI: July: spend $2,163, 41 Meta-attributed bookings, blended ROAS 10.8x, retargeting ROAS 15.2x, CPL $0.74 on 826 leads · August: spend $2,351, 36 Meta-attributed bookings, blended ROAS 10.7x, retargeting ROAS 17.6x, CPL $1.23 on 617 leads · September: spend $2,152, 79 Meta-attributed bookings, blended ROAS 17.4x, retargeting ROAS 23.8x, CPL $1.01 on 734 leads · October: spend $2,142, 53 Meta-attributed bookings, blended ROAS 15.6x, retargeting ROAS 24.2x, CPL $1.09 on 704 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). Black Friday: 'BF - Purchase - 11/26/26' was built through the system user on 26 Nov, held until 27 Nov (waiting on the ResNexus BF page), then switched on with both ad sets at $30; the 03/03 retargeting, lead and Broad US Engagers ad sets went off the same day (03/03 BoF was 10.6x on 13 purchases, $559; listed as paused because every ad set is off). BF campaign: 10.5x on 3 purchases ($129), under the gate. Spend check $75 to $60/day, all on BF.

### Arca Boutique Hotel — AM Anna — account Arca Ad account (1003623765640520) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $138 over 30 days.

Blended 30d (every HiddenGem campaign): spend $387; pixel purchase value $1,880 + sign-up promo revenue $0 = $1,880, ROAS 4.9x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $81,767 from 30 bookings, −42% vs 1 Oct–30 Oct ($141,720 from 51 bookings) · promo codes: not tracked by cloudbeds.

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| BoF - Sales Campaign - Retargeting Website Visitors - 11/18/2026 | Retargeting (BoF) | 14d | $118 | 1 purchases | ROAS 16.0x | 2.67 | Under gate | cost/booking $117.80 > $90 | spend $117.80 < $200 gate; 30d ROAS 16.0x, 1 purchases | Unchanged |
| MoF - Lead Campaign - Retargeting Engagers - 11/16/2026 | Lead Gen (MoF) | 30d | $126 | 103 leads | CPL $1.22 (diagnostic) | — | Not scored (lead gen) | CTR 2.52% < 3.03% | only Sales-objective campaigns are scored (Shawal, 4 Nov 2026); leads and CPL shown for context; 14d CPL $1.22 | Was Under gate, not scored since 4 Nov |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $264 | — | promo ROAS — | — | Not scored (discovery) | — | $264 in 30 days across ToF - Discovery Campaign - Giveaway - 11/13/2026, MoF - Lead Campaign - Retargeting Engagers - 11/16/2026; cloudbeds does not store promo codes on the booking, so sign-up revenue cannot be measured. Context only: Discovery is not scored (Shawal, 4 Nov 2026) | Unchanged |

Paused in window, not scored: BoF - Sales Campaign - Retargeting Website Visitors - 11/17/2026 (Retargeting (BoF)), $5 / 14d, 0 purchases, ROAS —. Live campaigns only are scored (decision 2026-09-23).

Monthly ROI: no record in the Monthly ROI data files.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). BoF under the gate at 16.0x on 1 purchase ($118); 103 leads at $1.22. The pixel still misses arcaroatan.com while BoF links there (20 Nov finding). Direct revenue month to date $81.8k, −42% on October.

### Nine Pines Retreat — AM Nicole — account Nine Pines Retreats (1671947624532383) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $47 over 30 days.

Blended 30d (every HiddenGem campaign): spend $144; pixel purchase value $0 + sign-up promo revenue $0 = $0, ROAS 0.0x. Not de-duplicated: a booking can carry both a pixel purchase and a promo code; the HG AI attribution matching (Leshan, from 28 Oct) is what removes that overlap.

This month (booked 1 Nov–30 Nov): direct revenue $15,082 from 33 bookings, −65% vs 1 Oct–30 Oct ($42,631 from 76 bookings) · promo codes: 0 uses (Hostaway does not store code names).

| Campaign | Type | Window | Spend | Results | Governing metric | Frequency | State | Diagnostics vs investigate lines | Notes | Change vs last week |
|---|---|---|---|---|---|---|---|---|---|---|
| MoF - Lead Campaign - Retargeting Engagers - 11/25/26 | Lead Gen (MoF) | 30d | $48 | 17 leads | CPL $2.84 (diagnostic) | — | Under gate | CPC $0.59 > $0.30; CPM $29.96 > $14.84 | spend $48.30 < $100 gate; 14d CPL $2.84 | New, not in the 23 Nov run |
| BoF - Sales Campaign - Retargeting Website Visitors - 11/25/26 | Retargeting (BoF) | 14d | $48 | 0 purchases | ROAS — | 1.55 | Under gate | CPM $21.36 > $16.50 | spend $48.15 < $200 gate | New, not in the 23 Nov run |
| Discovery bucket (2 campaigns: giveaway + leads) | Discovery (ToF + MoF leads) | 30d | $95 | 0 promo bookings, $0 | promo ROAS 0.0x | — | Not scored (discovery) | 0 coupon bookings; Hostaway stores no code names, so every coupon booking is counted (may include past-guest codes) | $95 in 30 days across ToF - Giveaway Traffic Campaign - MO/TN/KY/AL - 11/25/26, MoF - Lead Campaign - Retargeting Engagers - 11/25/26, against direct bookings booked 31 Oct–30 Nov with a sign-up code; no sign-up promo bookings in 30 days; context only: Discovery is not scored (Shawal, 4 Nov 2026; Hostaway drops code names, so this read understates Tàberg, AwayFrames, Selah, Green Springs and FLOHOM) | New, not in the 23 Nov run |

Monthly ROI: no record in the Monthly ROI data files.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep). First week. Nicole launched three campaigns on 25 Nov at $10/day each (giveaway MO/TN/KY/AL, MoF lead on engagers, BoF on website visitors and engagers; code VIP10): BoF $48 with 0 purchases, under the gate; 17 leads at $2.84. The pixel recorded 10 Purchases in 28 days, all server-side from the HG AI CAPI (the Hostaway booking engine has no browser pixel), against 32 online PMS bookings. Direct revenue month to date $15.1k, −65% on October.

### American River Resort — AM Nicole — account American River Resort (953162737054331) — live read

ToF (Discovery / Keyword) spend, context only (inside the Discovery bucket row): $0 over 30 days.

Blended 30d: no HiddenGem campaign spend in the window.

This month: no PMS connection on the HiddenGem AI platform, so direct revenue and promo codes are not tracked here.

No live Lead Gen, Sales or Discovery campaigns with spend in the window.

Monthly ROI: July: spend $1,544, 4 Meta-attributed bookings, blended ROAS 1.1x · August: spend $1,529, 3 Meta-attributed bookings, blended ROAS 1.4x, CPL $18.30 on 30 leads · September: spend $1,453, 0 Meta-attributed bookings, blended ROAS —, CPL $1.48 on 377 leads · October: spend $777, 2 Meta-attributed bookings, blended ROAS 15.1x, CPL $1.27 on 244 leads.

Meeting notes: not mentioned in this week's meetings.

HG AI notes: no HG AI reports this week (none filed since 23 Sep).

## Footer

- Windows: Lead Gen last 30 days, Sales/Retargeting last 14 days (live). CSV accounts use the export period 2026-10-19 to 2026-10-25 (7 days) and are provisional.
- Gates: $100 Lead Gen, $200 Sales/Retargeting. Campaigns under the gate are listed but not judged.
- Classification: by campaign objective (OUTCOME_LEADS → Lead Gen; OUTCOME_SALES → Sales, split into Retargeting (BoF) or MoF lookalike by name; OUTCOME_TRAFFIC / OUTCOME_ENGAGEMENT → ToF, not scored). CSV accounts have no objective column, so classification there is by name.
- Prospecting (MoF lookalike) sales campaigns are scored on the Retargeting ROAS bands because they optimise for purchases. The Benchmarks doc has no separate band for prospecting; Dustin floated a 3x floor on 28 Oct, not yet adopted.
- Scope (Shawal, 2026-11-04): only Sales-objective campaigns carry a state. Lead Gen rows and the Discovery bucket row are context only; they never enter Action needed, Scale candidates or the counts. Rows that were Flag or Review last week on CPL or promo ROAS read "No longer scored" in the diff.
- Discovery bucket (from 2026-10-30, Meta Ads Strategy 2026-10-28; context only since 2026-11-04): one row per client combining the 30-day spend of every HiddenGem ToF (giveaway, keyword) and Lead Gen campaign that spent in the window, paused ones included, against the 30-day revenue of direct bookings carrying a sign-up promo code (WELCOME*, ENJOY*, SIGNUP*, GIVEAWAY*) from the HiddenGem AI platform (pms_mtd.sql). Other codes (VIP, WELCOMEBACK, RETURNING, EARLY BIRD, agent or influencer codes) are listed in the row but not counted. Hostaway stores only a coupon id, so every coupon booking counts there. The promo ROAS is printed for reading only. Clients on a PMS that stores no promo code (Hospitable, Cloudbeds, OwnerRez, Newbook, Lodgify, Uplisting) show no promo data.
- Lead Gen CPL is not a state (28 Oct) and, since 4 Nov, neither is the zero-leads tracking check. CPL stays in the Governing metric column as a diagnostic and the Lead Gen investigate lines still apply.
- Blended 30d line per client: 30-day spend of every HiddenGem campaign against pixel purchase value (Sales rows, spend × ROAS) plus sign-up promo revenue. Not de-duplicated; it is the blended view Dustin asked to keep alongside the buckets, so a budget shift between buckets that lowers the blend is visible.
- Data path: Marketing API v21.0 insights at campaign level through `scripts/pull-campaign-insights.mts` (purchases = omni_purchase, leads = lead, ROAS = purchase_roas, link clicks = inline_link_clicks), the same fields the claude.ai connector exposed. The connector is no longer used for this report (Shawal, 2026-10-19).
- CTR on live rows is Meta's CTR (all clicks), not link CTR. The doc's click-rate lines are probably link CTR, so treat the CTR diagnostic as indicative.
- Frequency and cost per booking are diagnostics only and do not change the state (decision 2026-09-21). From 2026-10-06 (Shawal) every Sales / Retargeting row shows its frequency, and any value above 5.0 is marked ⚠️ in that column and listed in the Frequency watch section; CSV rows use impressions / reach summed over ad sets, which overstates frequency where ad sets overlap.
- Only campaigns live (ACTIVE) at run time are scored. Paused campaigns that spent inside the window are listed per client as "Paused in window" and never enter Action needed or the counts (decision 2026-09-23). A campaign that reads Active while every ad set under it is paused cannot deliver and is treated as paused (2026-11-30): Starlight Haven Hot Springs New Leads Campaign - 03/03/26, Starlight Haven Hot Springs Website Retargeting Campaign - 03/03/26, Starlight Haven Weiss Lake New Leads Campaign - 03/03/26, Starlight Haven Weiss Lake Website Retargeting Campaign - 03/03/26.
- Client-run campaigns (created by a non-HiddenGem login per the account activity log, listed under the client, never scored): Tàberg Falls: TF / Speed Plan / Clean build (Denver Brenizer); Selah Place: SP / Willow / Lead Gen / VIP List / 10-2026 (Nathan Jay Herrington), SP / Willow / Sales / Top-5 Audiences / 11-2026 (Nathan Jay Herrington), SP / Black Walnut / Sales / Pre-Sale / 11-2026 (Nathan Jay Herrington), SP / Black Walnut / Leads / Early Access / 11-2026 (Nathan Jay Herrington), SP / Black Walnut / Leads / BF Pre-Booking / 11-2026 (Nathan Jay Herrington), SP / Black Walnut / Sales / BF Pre-Booking / 11-2026 (Nathan Jay Herrington), SP / Selah Place / Sales / BF Robe $50 / 11-2026 (Nathan Jay Herrington), SP / Willow / Sales / BF50 / 11-2026 (Nathan Jay Herrington); Walden Retreats: TOF Wedding Leads 10.8.26 (Lindsey Cooke), MOF Wedding Leads 10.27.26 (Lindsey Cooke); Dunya Camp: LAL winter purchase 2026 (Sangeetha Ramkumar); The Preserve: Leads / Preserve Sporting Club / RLP (Michael Hourigan), Cl:Preserve_Ch:Meta_Obj:Conv_Tac:Prospecting_Typ:ABO_Of:EVG_CT:Standard_Notes: (Maddy Watson), Cl:Preserve_Ch:Meta_Obj:Conv_Tac:Retargeting_Typ:ABO_Of:EVG_CT:Standard_Notes: (Maddy Watson). Creators are known for campaigns created in the last 180 days; older campaigns are scored as usual.
- Unclassified campaigns: none.
- Previous report: 2026-11-23-client-benchmark.csv. Diff joined on campaign_id for live rows and client + campaign name for CSV rows. Diff counts: 13 new, 6 still open, 2 fixed, 74 unchanged, 0 removed.
- Scope changes vs 23 Nov: Nine Pines Retreat mapped (account 1671947624532383, live since 25 Nov); Root & Ramble and Breathtaking Views Resort are new Advanced rows in the CRM with no account; Bison Ridge Retreat dropped (Basic in the CRM since 12 Nov). Advanced in the CRM but with no ad account mapping in PROJECT.md section 5, not scored: Treetop Hideaways (AM Kristal), Casey Key Resort (AM Nicole), Lundy Farm (AM Charlotte), Kimpton Mas Olas Resort (AM Charlotte), Christiania at Vail (AM Chiara), Black Prong (AM Nicole), Root & Ramble (AM Charlotte), Breathtaking Views Resort (AM —).
- HG AI reports read from `HG AI Reports/` at the project root, dated since the previous run: none.
- Selah Place's campaigns are named with pipes in Meta ("SP | Willow | Sales | Top-5 Audiences | 11-2026"); shown here with slashes.
- Meeting notes: every "Meta Ads Strategy", "Meta Ads Sync" or "Meta Ads x HiddenGem AI Sync" calendar event since the previous run that has a "Notes by Gemini" attachment, read via Drive. Client names are matched with an alias list (Flow Home = FLOHOM, Tabber / Tipik Falls / Debug Falls = Tàberg Falls, Sailor Place = Selah Place, Stay on 38 = Stay On 30A, Ashwood River Cabins = Asheville River Cabins, Flowhome = FLOHOM).
- This month line: direct booking revenue by booking date from the HiddenGem AI platform (pms_bookings, platform direct/OTA rules, tenants on a shared PMS account narrowed to their own properties), month to date at the run date, against the same day span of the previous month. Promo codes come from the booking payload: Guesty stores the code, Hostaway only a coupon id (counted, no names), Hospitable and Cloudbeds nothing. Pulled with pms_mtd.sql through the Supabase connector. Clients without a PMS connection on the platform show no figures.
- Monthly ROI context from `Monthly ROI data/` (July 2026, August 2026, September 2026, October 2026). Revenue there comes from the Client Performance Tracking sheet, not the pixel, so its ROAS is not comparable to the pixel ROAS above.
