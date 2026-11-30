"""Writes the dated pixel domain check .md and .csv from pixel_pull.json.

The per-pixel flags, expected domains and notes are authored by Claude in
ROWS below each week (the judgement part of the audit); events, hosts,
browser/server split and the week-over-week diff are computed here.
"""
import json, csv, os, glob, datetime, collections
SP=os.path.dirname(os.path.abspath(__file__))
ROOT=os.path.abspath(os.path.join(SP,"..","..",".."))
OUT=os.path.join(ROOT,"weekly","Meta Pixel Reviews","Weekly Checks")
TODAY="2026-11-30"
pull=json.load(open(os.path.join(SP,"pixel_pull.json"),encoding="utf-8"))
px={p["id"]:p for p in pull["pixels"]}
# Purchase check inputs (2026-10-30): PMS bookings and HG AI CAPI state saved by the run, rules in purchase_rules.py
import sys; sys.path.insert(0,SP)
from purchase_rules import judge
def _load(name,key="rows"):
    f=os.path.join(SP,name)
    return {r["name"]:r for r in json.load(open(f,encoding="utf-8"))[key]} if os.path.exists(f) else {}
PMS=_load("pms_direct_28d.json"); CAPI=_load("capi_status.json")
SHEET={r[0]:{"attribution":r[1],"status":r[2]} for r in json.load(open(os.path.join(SP,"sheet_status.json"),encoding="utf-8"))["rows"]} if os.path.exists(os.path.join(SP,"sheet_status.json")) else {}
_sp=sorted(glob.glob(os.path.join(ROOT,"weekly","Ad Spends Checks","Weekly Checks","*-ad-spend-check.csv")))
SPEND={r["client"]:r for r in csv.DictReader(open(_sp[-1],encoding="utf-8"))} if _sp else {}
def _f(x):
    try: return float(x or 0)
    except ValueError: return 0.0
CLIENTS_ON_SHEET=len(SHEET) or 48; NOT_LIVE=sum(1 for v in SHEET.values() if not v["status"].lower().startswith("live")); OFFBOARDED_EXCLUDED=["Canopy at Moody Moon Ridge","The Cohost Company"]
NOT_CHECKED=[]  # Nine Pines Retreats mapped 30 Nov (ads live since 25 Nov), checked from this week
WINDOW="23 Nov to 30 Nov"
OFF_SHEET=["Dunya Camp","The Preserve"]
OFFBOARDED_TODAY=[]  # The Cohost Company left the checks on 23 Nov (offboarded 16 Nov)
DUNYA_ACCT_NOTE="Second reads the same morning (same window): Stay on 30a's host breakdown came back empty and its event total partial (6,965 of 52,280), Ridge & Falls' event total came back partial (445 of 2,230), and the 28-day Purchase read came back empty for Treetop Escapes (0 of 54) and StayLuxe (0 of 1); each was re-read and the fuller figure kept. Re-reads of Glasscombe, Stay Southern Illinois, Inspired Retreats, Dunya Camp, Parker Reserve, Selah, Home Base and Endless Stays returned the same figures."

M,W,C,B="match","warning","critical","blocker"
ROWS=[
 dict(client="American River Resort",pid="2862601447415133",name="American River Resort - Meta Pixel",acct="953162737054331",flag=M,exp="americanriverresort.com",src="inferred",
  notes="Clean. Ads off since 15 Oct (paused, not offboarded). 3,498 events (−15%), half server, no Lead or Purchase; the site still fires (3,445) and the GHL hosts sent 15 events."),
 dict(client="Asheville River Cabins",pid="1634367080775220",name="Asheville River Cabins Meta Pixel",acct="615836588009747",flag=W,exp="ashevillerivercabins.com + Cloudbeds",src="inferred",
  notes="Week 11: domains clean (Cloudbeds engine 11,143, site 6,851, bio 458, GHL 362, hiddengem.media 8); 18,893 events (−2%), 105 Lead, 36 Purchase in the week. Still 0 server events while the sheet says 'CAPI Setup (HG Ai)': the HG AI CAPI has never sent for this tenant (no PMS connection), so all 226 Purchases in 28 days are browser-side. Next action (Charlotte / Leshan): get the Cloudbeds API access so the HG AI CAPI can send, and correct the sheet until it does."),
 dict(client="Away2PA",pid="772693422494226",name="Away 2PA Meta Pixel",acct="603977626130795",flag=M,exp="away2pa.com | awaytopa.com",src="inferred",
  notes="Clean on domains (away2pa.com 27,262, bio.awaytopa.com 3,153, OwnerRez 637, links. 26). 31,193 events (+1%), half server, 346 Lead, 23 Purchase. Purchase 28d: 131 (41 browser / 90 server) against 47 PMS online bookings: 90 server Purchases against 51 sent by the HG AI CAPI, so a second server sender is still active. Over-count in the Purchase check, week 3 (decision 42). Next action (Alicia / Leshan): keep one server sender for Away2PA."),
 dict(client="Arca Boutique Hotel",pid="691002320103417",name="ArcaRoatan_pixel",acct="1003623765640520",flag=W,exp="arcaroatan.com + Cloudbeds",src="inferred",
  notes="Week 2: the main site arcaroatan.com still fires nothing, while the BoF retargeting ads link to it. Hosts are the Cloudbeds engine (hotels. 5,889, us1. 94), the HG GHL funnel go.arcaroatan.com 1,374, the HG Netlify landing page 22 and a local build 13. 7,482 events (−1%), half server, 125 Lead, 4 Purchase. Purchase 28d: 22 (11 browser / 11 server) against 21 PMS online bookings (105%; HG AI CAPI on since 18 Nov, 10 sent). Next action (Anna): install the pixel base code on arcaroatan.com so site visitors join the retargeting audience."),
 dict(client="Awayframes",pid="773898245792839",name="Awayframes - Meta Pixel",acct="2471256056603833",flag=M,exp="awayframes.com",src="inferred",
  notes="Clean (site 11,572, bio 3,725, book. 101, links. 40, an HG Netlify preview 3). 15,518 events (+391%): the payment hold cleared and ads ran again from 24 Nov ($200/day). 545 Lead, 1 Purchase. Purchase 28d: 22, all server, against 24 PMS online bookings (92%); the HG AI CAPI is OFF, so Hostaway's CAPI is the sender."),
 dict(client="Best Texas Travel",pid="4108409325970216",name="Best Texas - Meta Pixel",acct="1982551189319458",flag=M,exp="besttexastravel.com | riverroadcabins.com + Holiday Future",src="confirmed",
  notes="Clean (River Road Cabins is the client's own brand, Shawal 16 Nov): book.besttexastravel.com 26,100, bookings.riverroadcabins.com 7,346, riverroadcabins.com 1,830, site 632, bio 432, Holiday Future 302; one event from www.texasbowhunter.com (a referrer, negligible). 36,732 events (+24%), 54% server, 72 Lead, 3 Purchase. Purchase 28d: 32, all server, against 34 PMS online bookings (94%; HG AI CAPI on, 34 sent)."),
 dict(client="Big Moon Ranch",pid="1208874174466414",name="Big Moon Ranch - Meta Pixel",acct="758851247064974",flag=W,exp="bigmoonranch.com | staybigmoonranch.com",src="inferred",
  notes="Week 9: client offboarded 28 Sep, but the HG BM pixel is still on bigmoonranch.com: 4,227 events (−29%), half server, so a CAPI connection still sends too. Still on the Master sheet. Next action (Charlotte): remove the pixel from the site, disconnect the CAPI connection and take the row off the sheet (decision 25)."),
 dict(client="Bison Ridge Retreat",pid="1241959234316508",name="Bison Ridge - Meta Pixel",acct="950241787963535",flag=M,exp="bisonridgeretreat.com",src="inferred",
  notes="Clean (site 4,048, bio 365, link. 159). 4,632 events (−24%), half server, 58 Lead. No Purchase in 28 days with $5/day on BoF and no PMS in the platform; the team agreed on 18 Nov that the property manager will not connect a PMS, so the account runs without Purchase tracking."),
 dict(client="Cabin Collective",pid="1654110122884436",name="Cabin Collective BB Meta Pixel (New)",acct="2194562394139883",flag=M,exp="cabincollectivebb.com + OwnerRez",src="inferred",
  notes="Clean, sixth week: site 8,044, the HG landing page on Netlify 561, OwnerRez 545, bio 242, Bluehost staging 8. 9,430 events (−15%), half server, 130 Lead, 16 Purchase. Purchase 28d: 75 (28 browser / 47 server) against 27 PMS online bookings: the HG AI CAPI (20 sent) and OwnerRez both send server Purchases, 1.7x bookings, week 3 of the over-count. The sheet still reads Not Live although the account runs $30/day, so the Purchase check stays n/a. Next action (Chiara / Leshan): keep one server sender, set the sheet row to Live and detach the dead 'Cabin Collective BB Pixel' 1338006181525466."),
 dict(client="Columbia Gorge Getaways",pid="595257656540749",name="CGG Pixel",acct="490940113157881",flag=W,exp="columbiagorgegetaways.com | columbiagorgeglamping.com",src="inferred",
  notes="Week 11: unchanged. Fires only from the Wix static host (483) and the GHL funnel go.columbiagorgeglamping.com (376), never from the main site, browser only; 15 Lead. Two live pixels on one client. Next action (Chiara): put the primary pixel on the GHL funnel pages and retire this one, or record it as the funnel pixel."),
 dict(client="Columbia Gorge Getaways",pid="700947282709400",name="Columbia Gorge Getaways Pixel",acct="490940113157881",flag=M,exp="columbiagorgegetaways.com + ResNexus",src="inferred",
  notes="Clean. Main site 4,576 and the ResNexus engine 1,184; 5,784 events (+15%), 40% server, 1 Purchase. Purchase 28d: 20 (13 browser / 7 server); no PMS in the platform to compare."),
 dict(client="Endless Stays",pid="876508505381758",name="Endless Stays Meta Pixel",acct="896372356081479",flag=M,exp="stayendless.com + Hospitable",src="inferred",
  notes="Clean on domains (site 42,546, bio 3,843, join. 2,709, Hospitable 142, GHL 44; 4 from MSN and YouTube referrers). 49,434 events (+67%), half server, 447 Lead, no Purchase this week. Purchase 28d: 14, all server, against 17 PMS online bookings (82%); the last Purchase was 22 Nov and the PMS has no online direct booking in the last 7 days either (4 manual entries), so the pixel is not missing bookings."),
 dict(client="Evergreen Cabins",pid="1474685406530880",name="Evergreen Cabins Meta Pixel",acct="453808647114273",flag=M,exp="evergreencabins.co + Hospitable",src="inferred",
  notes="Clean (site 19,480, bio 1,319, Hospitable 127, links. 41, GHL API 13). 21,039 events (−21%), 29% server, 69 Lead, 1 Purchase. Purchase 28d: 22, all server, against 21 PMS online bookings (HG AI CAPI on, 23 sent)."),
 dict(client="FLOHOM",pid="139231105894533",name="FLO2 Conversion",acct="2100710320122219",flag=M,exp="flohom.com | goflohom.com",src="inferred",
  notes="Clean. 17,115 events (−28%), 141 Lead, 9 Purchase in the week; site 10,546, book.flohom.com 5,616, bio 774, links. 107, hiddengem.media 8, an HG Netlify build 2, GHL 1. Purchase 28d: 66 (6 browser / 60 server) against 66 PMS online bookings (100%); the HG AI CAPI is OFF, so Hostaway's CAPI is the sender. Pixel also shared into Taberg's account."),
 dict(client="Glasscombe",pid="1369498611461163",name="Aero Camp Pixel",acct="2030318804465316",flag=M,exp="glasscombe.com + Cloudbeds",src="inferred",
  notes="Clean. 14,216 events (−12%), 39% server, 360 Lead, 3 Purchase in the week; site 6,112, Cloudbeds 2,473, bio 1,683, reserve. 42 (a second read gave the same figures). Purchase 28d: 39 (11 browser / 28 server) against 25 PMS online bookings; the server side is 1.1x bookings (HG AI CAPI on, 21 sent)."),
 dict(client="Green Springs Inn",pid="1602971745164199",name="Green Springs Inn Event Data",acct="1390516335151357",flag=W,exp="greenspringsinn.com + Holiday Future",src="inferred",
  notes="Week 11: unchanged. Receives booking-engine events only (book.greenspringsinn.com 37,835), the same host that fires the Wix pixel, so bookings are counted on both pixels; 60 Purchase here this week. Purchase 28d: 175 (87 browser / 88 server) against 89 PMS online bookings, 2.0x. Next action (Alicia): remove the booking-engine snippet from one pixel (decision 11)."),
 dict(client="Green Springs Inn",pid="1098954801239133",name="GSI - Wix Pixel",acct="1390516335151357",flag=M,exp="greenspringsinn.com | staygreenspringsinn.com + Holiday Future",src="inferred",
  notes="Clean on its own: booking engine 37,442, site 8,295, GHL subdomains 366, Holiday Future 10, GHL API 7. 46,666 events (+22%), 49% server, 135 Lead, 28 Purchase. Purchase 28d: 86, all server (HG AI CAPI on, 92 sent), against 89 PMS online bookings (97%). See the Event Data row for the double count."),
 dict(client="Hiawassee Glamping",pid="1149628220675980",name="Hiawassee Meta Pixel",acct="4219624811692502",flag=M,exp="hiawasseeglamping.com",src="inferred",
  notes="Clean (site 7,387, bio 646, links. 11). 8,115 events (+12%), half server, 114 Lead, 3 Purchase (none the week before). Purchase 28d: 8, all server, against 5 PMS online bookings (HG AI CAPI on, 8 sent); Purchases resumed with the bookings (last 28 Nov)."),
 dict(client="Home Base",pid="1467511861488785",name="Home Base Bnb - Meta Pixel",acct="3224125791099903",flag=M,exp="homebasebnbs.com | stayhomebase.com + Guesty",src="inferred",
  notes="Clean (site 7,141, bio 870, go. 373, Guesty engine 128, host. and staging. 10). New this week: 285 events (3%, 24 to 26 Nov) from kl7ipsfuxd-staging.onrocket.site, a Rocket.net staging copy of the site, accepted as a staging host. 8,952 events (+11%), half server, 81 Lead, 32 Purchase. Purchase 28d: 99 (2 browser / 97 server) against 43 online and 129 direct PMS bookings: the HG AI CAPI (on, 64 sent) sends every direct booking, owner and manual entries included, so the BoF campaign optimises partly on bookings no ad could have driven. Within the over-count rule, which is judged on direct bookings."),
 dict(client="Inspired Retreats",pid="1547510566197386",name="Inspired Retreats Meta Pixel",acct="1494841894957652",flag=M,exp="stayinspiredretreats.com",src="inferred",
  notes="Saluda hosts accepted (Shawal, 30 Nov): Stay Saluda's GHL pages carry both pixel IDs and keep reaching this pixel after the 16 Nov block, go.staysaluda.com 457, links.staysaluda.com 132 and bio.staysaluda.com 104 this window, 693 events or 19% of 3,576 (821 the week before). They send PageView only; the 180 Lead come from Inspired Retreats' own hosts. Listed as accepted extra hosts in expected-domains.csv and no longer raised. Purchase: 3 server Purchases in 28 days (2 in the last 7) against 7 PMS online bookings with $5/day on BoF; see the Purchase check."),
 dict(client="Little River Landing",pid="1816709606431185",name="Little River Landing Meta Pixel",acct="884285717873613",flag=M,exp="staylittleriver.com",src="inferred",
  notes="Clean on domains, ninth clean week: site 1,450, GHL funnel 310. 1,763 events (−35%), half server, 28 Lead, 1 Purchase. Purchase 28d: 6, all server, against 9 PMS online bookings (67%), up from 3: the HG AI ledger shows 4 sends in the last 7 days, the latest on 25 Nov at 15:02 UTC (outside the half-hourly sync), while the tenant's CAPI toggle still reads OFF, and the pixel's server Purchases land on 20, 21 and 24 Nov, so they look like a one-off manual send of older bookings. The browser still never fires Purchase. Next action (Makenna / Leshan): switch the HG AI CAPI on for the tenant so every booking is sent, not only a manual batch."),
 dict(client="Myrinn",pid="1943632852972363",name="Myrinn - Meta Pixel",acct="1668286333836716",flag=M,exp="staywithmyrinn.com",src="inferred",
  notes="Clean (site 3,388, links. 168). 3,595 events (−18%), half server, 21 Lead, 1 Purchase. Purchase 28d: 3, all server, against 4 PMS online bookings (HG AI CAPI on, 4 sent); most of Myrinn's direct bookings are owner entries (10 of 15)."),
 dict(client="Nature Nooks",pid="844302611320158",name="Nature Nooks - Meta Pixel",acct="1796752774213285",flag=M,exp="naturenooksacadia.com",src="inferred",
  notes="Clean (site 262, bio 10). 290 events (−4%), fourth week with all campaigns paused ($0/day). No Purchase; the Purchase check is n/a while ads are off. The team agreed on 18 Nov that Purchase tracking cannot be set up for Nature Nooks (no compatible PMS)."),
 dict(client="Nine Pines Retreats",pid="4120815361560941",name="Nine Pines Retreats Pixel",acct="1671947624532383",flag=W,exp="ninepinesretreats.com + Hostaway (Holiday Future)",src="inferred",
  notes="New row: account mapped 30 Nov, three HiddenGem campaigns live since 25 Nov at $10/day each. Domains clean: www.ninepinesretreats.com (Webflow) 1,228, bio. (GHL sign-up) 320, plus test hosts 127.0.0.1 44, ninepines.webflow.io 13 and the HG Netlify page 1 (3.5%, all from 24 to 26 Nov). 1,637 events, browser apart from 5 server Purchases, 38 Lead. The Hostaway engine ninepinesretreats.holidayfuture.com fires no browser pixel; the HG AI CAPI (on since 19 Nov, 10 sent) is the only Purchase sender and sent all 5 online bookings of the last 7 days. Warning: both site pages also load a second pixel, 1332707158028995, which the system user cannot read, so page views may be counted twice. The sheet still reads Not Live, so the Purchase check is n/a. Next action (Nicole): find out whose pixel 1332707158028995 is and remove it if it is not needed; set the sheet row to Live."),
 dict(client="North Star Resort & Lodge",pid="3440147309499983",name="North Star Lodge Killington - Meta Pixel",acct="2003562593933799",flag=W,exp="northstarkillington.com + GHL + Cloudbeds",src="inferred",
  notes="Week 11: the Cloudbeds engine fired 9 events this week, so most booking pages still do not carry the pixel. Site 851, GHL funnel 212; 1,080 events (+28%), 27 Lead, 10 Purchase, all server from the HG AI CAPI (10 sent in 7 days). Purchase 28d: 45 against 63 PMS online bookings (71%); against the 44 'Website/Booking Engine' bookings the server Purchases match about one for one. Next action (Charlotte / Leshan): reinstall the account pixel in the Cloudbeds engine so the browser Purchase fires again (decision 9)."),
 dict(client="North Star Resort & Lodge",pid="1904436107168032",name="Northstar Meta Pixel",acct="2003562593933799",flag=W,exp="northstarkillington.com + Cloudbeds",src="inferred",
  notes="Week 11: dead. Zero events, last fired 26 Oct. Not attached to the ad account. Next action (Charlotte): retire it once the account pixel above is the one installed in Cloudbeds (decision 9)."),
 dict(client="Oak & Ember",pid="1729106025177871",name="Oak & Ember - Meta Pixel",acct="831762063342909",flag=M,exp="stayoakandember.com + Hospitable",src="inferred",
  notes="Clean (site 31,810, GHL funnel 6,689, Hospitable 138). 38,748 events (+161%): a spike on 28 and 29 Nov (18,661 and 8,849 events on the site and funnel, against about 1,200 to 2,300 a day from 23 to 27 Nov), with budgets unchanged at $30/day; 707 SubmitApplication and 53 Lead in the week. No Purchase in 28 days with $5/day on BoF: the Hospitable account is not connected to the platform, so nothing sends a Purchase."),
 dict(client="Paradise Pointe",pid="707016175006193",name="Paradise Pointe - Pixel",acct="1585826092078255",flag=M,exp="stayparadisepointe.com",src="inferred",
  notes="Clean (site 32,047, go. 846, bio 565, links. 7; 7 from Facebook, scraper referrers and a local build). 33,516 events (+1%), 302 Lead, 44 Purchase. Purchase 28d: 191 (91 browser / 100 server) against 104 PMS online and 135 direct bookings; the larger side is 0.74x direct bookings, so no over-count. The HG AI CAPI is OFF and Guesty is the server sender. Decision 26 (purchase value) still open."),
 dict(client="Parker Reserve",pid="1188475652520634",name="Parker Reserve - Pixel",acct="1002927148609804",flag=W,exp="parkerreserve.com",src="inferred",
  notes="Week 11: parkerhouseohio.com 30 events (1.7%), still unconfirmed. 1,723 events (−50%), half server, no Purchase this week. Purchase 28d: 6, all server (HG AI CAPI on, 7 sent), against 8 PMS online bookings (75%); no PMS online booking in the last 7 days either, and no Sales budget ($10/day giveaway only). Next action (Nicole): confirm parkerhouseohio.com is a Parker property or remove the pixel from it."),
 dict(client="Ponderosa Pines Resort",pid="1293211539656211",name="Ponderosa Pines Resort - Meta Pixel",acct="1058846326445255",flag=M,exp="ponderosapinesresort.com + Newbook",src="inferred",
  notes="Clean on domains: site 13,041, bio 1,706, Wix static 1,350, Newbook 61. 16,259 events (−17%), half server, 279 Lead, 95 Purchase. Purchase 28d: 345 (226 browser / 119 server) against 122 PMS online bookings: the browser alone is 1.9x, so the Newbook confirmation still fires Purchase more than once per booking, and the HG AI CAPI (on, 14 sent) adds a server copy. Over-count in the Purchase check, week 5; the $40/day MoF lookalike optimises on this signal. Next action (Anna): make the Newbook confirmation fire Purchase once per booking."),
 dict(client="Ponderosa Pines Resort",pid="1743173753375733",name="Ponderosa Pines Resort's Pixel",acct="1058846326445255",flag=W,exp="ponderosapinesresort.com",src="inferred",
  notes="Week 8: the client-owned pixel attached to the ad account still fires PageView only from www.ponderosapinesresort.com (3,579 events, browser only), so page views are double-counted with the HG pixel above. Next action (Anna): confirm which pixel the ads use and remove the other from the site (decision 33)."),
 dict(client="Raven Rock Mountain",pid="1359649962298380",name="Raven Rock Meta Pixel",acct="1065186195582056",flag=W,exp="ravenrockmountain.com | stayravenrockmountain.com",src="inferred",
  notes="Week 11: domains clean (site 4,974, info. 867, links. 481; 3 from webmail and Facebook referrers); 6,362 events (+70%), 79 SubmitApplication, 4 Purchase, but the pixel is still NOT shared to ad account 1065186195582056 (the account lists zero pixels). Purchase 28d: 10, all server (HG AI CAPI on, 10 sent), against 10 PMS online bookings. Client Not Live, $0/day. Next action (Anna): share the pixel to the account before any campaign relaunch."),
 dict(client="Red White & Blue Views",pid="1625871301864243",name="Red White & Blue - Meta Pixel",acct="1419930382946246",flag=M,exp="redwhiteandblueviews.com",src="inferred",
  notes="Clean on domains: the book. booking-engine host 23,806 (mostly gallery_interaction), bio 652, site 339, GHL 197. 25,015 events (+20%), half server, 62 Lead, no Purchase this week. Purchase 28d: 11, all server, against 11 PMS online bookings (HG AI CAPI on, 11 sent); the last Purchase was 23 Nov and the PMS has no direct booking in the last 7 days either."),
 dict(client="Ridge & Falls",pid="1332286819018269",name="Ridge & Falls - Meta Pixel",acct="1313401330776046",flag=M,exp="ridgeandfalls.com",src="inferred",
  notes="Clean (site 1,466, GHL funnel 679, GHL sites host 81). 2,230 events (−30%; the first event-total read came back partial at 445 and was re-read), 45 Lead, 1 Purchase. The double Purchase was fixed on 23 Nov by switching the HG AI CAPI off (the client has an AI website): since then 1 server Purchase (28 Nov) against 1 online booking in 7 days. Purchase 28d: 24, all server, against 12 online and 13 direct PMS bookings, still 1.8x because the 28-day window holds the weeks before the fix; it clears as those days roll off (around 21 Dec)."),
 dict(client="Selah Place",pid="1235173718368839",name="Selah.Place Event Data",acct="1275283434220508",flag=M,exp="selah.place + Holiday Future",src="inferred",
  notes="Clean on domains. 127,909 events (−16%): the Holiday Future engine 113,347 (mostly gallery_interaction), site 6,461, reserve. 4,069, bio 2,242, Wix static 1,507, blackwalnut. 28, a staging host 1. 476 Lead, 14 Purchase in the week. Purchase 28d: 135 (25 browser / 110 server) against 46 PMS online bookings, server 2.4x: the HG AI CAPI (on, 52 sent) and Hostaway's CAPI each send every booking. The double-Purchase task was closed on 23 Nov with the second sender kept, because the client runs its own purchase campaign (Launchboom) on it, so the over-count flag below is a known, accepted state."),
 dict(client="Selah Place",pid="1786742402537824",name="Selah | Black Walnut",acct="1275283434220508",flag=W,exp="blackwalnut.selah.place",src="inferred",
  notes="Week 4: the client's Black Walnut pixel fired 2,169 events (+372%) with the client's Black Walnut campaigns running, and since 23 Nov it fires from reserve.selah.place too (2,025 events, 113 to 360 a day), the booking host the main Selah pixel also receives (4,069), so reserve. visits are counted on two pixels as well as blackwalnut.selah.place (128 here, 28 on the main pixel). 58 Lead, 6 Purchase (11 in 28 days, 4 browser / 7 server). Next action (Alicia): agree with the client which pixel stays on blackwalnut.selah.place and reserve.selah.place (decision 40)."),
 dict(client="Selah Place",pid="3327546500757583",name="LinkTree",acct="1275283434220508",flag=W,exp="selah.place | linktr.ee",src="inferred",
  notes="Week 11: the second pixel is still installed on www.selah.place (2,378 of its 2,389 events), so page views are double-counted; 9 events from linktr.ee itself. Next action (Alicia): remove this pixel from the site, keep it on Linktree only."),
 dict(client="Starlight Haven - Hot Springs",pid="766226461367996",name="Starlight Haven Pixel - ResNexus",acct="901138032027913",flag=M,exp="visitstarlight.com + ResNexus",src="inferred",
  notes="Clean. One pixel shared by both Starlight accounts (this row: Hot Springs) and shared into Taberg's account, browser only as the sheet says. ResNexus 20,453, site 7,589, book. 1,136, GHL 283, shop. and bio. 6, a local build 8; 29,531 events (+7%) in the first Black Friday week (BF campaigns from 27 Nov), 511 Lead, 78 Purchase. Purchase 28d: 336, all browser; no PMS in the platform."),
 dict(client="Starlight Haven - Weiss Lake",pid="766226461367996",name="Starlight Haven Pixel - ResNexus",acct="74756899",flag=M,exp="visitstarlight.com + ResNexus",src="inferred",
  notes="Clean. Same pixel as Hot Springs (this row: Weiss Lake); see that row for the figures."),
 dict(client="Stay on 30a",pid="1464927198465632",name="Stay on 30a - Meta Pixel",acct="25640434272252212",flag=M,exp="stayon30a.com | stayson30a.com",src="inferred",
  notes="Clean (site 49,929, links.stayson30a.com 2,270; the first read returned no hosts and a partial event total, 6,965, and was re-read). 52,280 events (−12%), half server, 376 Lead, 16 Purchase. Purchase 28d: 73, all server, against 70 PMS online bookings (104%); the HG AI CAPI is OFF, so Guesty is the sender."),
 dict(client="Stay Saluda NC",pid="4250460185185664",name="Stay Saluda - Meta Pixel",acct="1863632561215857",flag=M,exp="staysaluda.com",src="inferred",
  notes="Clean on its own pixel (site 17,794, go. 1,430, links. 346, bio 272). 19,901 events (−7%), 46% server, 447 Lead, 2 Purchase. Purchase 28d: 19, all server, against 23 PMS online bookings (83%); the HG AI CAPI is OFF, so Guesty is the sender and the browser never fires Purchase. Its GHL hosts also fire the Inspired Retreats pixel, accepted by Shawal on 30 Nov (see that row)."),
 dict(client="Stay Southern Illinois",pid="1328561309169535",name="Southern Illinois Cabins - Meta Pixel",acct="1661949078036229",flag=M,exp="southernilcabins.com | staysouthernillinois.com | shawneeforestcabins.com | woodlandcabins.net + OwnerRez",src="confirmed",
  notes="Clean (brands confirmed 9 Nov): site 9,971, shawneeforestcabins.com 2,727, woodlandcabins.net 1,650, OwnerRez 1,694, GHL 614; newvillagevacationhomes.com 59 still unconfirmed; 8 from Dropmark and a Flywheel staging copy. 19,910 events (−21%), half server, 45 Lead, 36 Purchase. Purchase 28d: 135 (63 browser / 72 server) against 66 PMS online bookings; the server side is 1.1x (HG AI CAPI on, 10 sent, plus OwnerRez)."),
 dict(client="Stay With Branch",pid="1107997340818783",name="Branch",acct="1269399754049770",flag=M,exp="staywithbranch.com | gostaywithbranch.com + Guesty",src="inferred",
  notes="Clean (site 632, Guesty engine 374, GHL 320). 1,331 events (−6%), 51 Lead, 1 server Purchase on 30 Nov, sent by the HG AI CAPI for the one direct booking the PMS shows in 28 days."),
 dict(client="StayLuxe",pid="4293491110916917",name="StayLuxe Meta Pixel",acct="25033578722931437",flag=M,exp="stayluxe.vacations | gostayluxevacations.com + Uplisting",src="inferred",
  notes="Clean (site 975, bio 421, Booked Directly engine 306, book. 16). 1,726 events (−16%), half server, 44 Lead. Purchase 28d: 1 (7 Nov; the first read missed it and was re-read) against 1 PMS online booking; low volume matches the $20/day budget."),
 dict(client="Sunapee Stays",pid="471248637966769",name="sunapeestays's Pixel",acct="651114096215889",flag=M,exp="sunapeestays.com",src="sheet",
  notes="Clean (site 3,092, go. 93). 3,245 events (−33%), 13 Lead, 6 Purchase. Purchase 28d: 21, all server, against 24 PMS online bookings (88%; HG AI CAPI on, 24 sent)."),
 dict(client="Taberg Falls",pid="964214909847907",name="Taberg Falls - Meta Pixel",acct="827872700004659",flag=M,exp="tabergfalls.com",src="inferred",
  notes="Clean (site 32,698, bio 9,102; 27 from a local build, Facebook and the HG Netlify landing page). 41,943 events (−18%), 39% server, 1,382 Lead, 8 Purchase. Purchase 28d: 30, all server, against 33 PMS online bookings (91%); the HG AI CAPI is OFF, so Hostaway's CAPI is the sender."),
 dict(client="The Outpost",pid="1691591692267740",name="HG - The Outpost Grand Canyon Event Data",acct="1530849534802936",flag=W,exp="outpostgrandcanyon.com",src="inferred",
  notes="Week 11: the HiddenGem-managed pixel still receives only link-in-bio events (493; 76 Lead, half server). Site and booking engine fire the client-owned pixel below; the funnel is split. Decision 10 open. Next action (Anna): pick one pixel and install it on the site too."),
 dict(client="The Outpost",pid="734783866381382",name="Outpost Grand Canyon",acct="1530849534802936",flag=W,exp="outpostgrandcanyon.com + Newbook",src="inferred",
  notes="Week 11: the client-BM pixel carries the Newbook booking engine (1,705) and the site (482); 2,355 events (−1%), 2 Purchase. Purchase 28d: 12, all server (HG AI CAPI on, 13 sent), against 24 PMS online bookings (50%): the Newbook confirmation fires no browser Purchase. See the row above."),
 dict(client="Three Suns Cabins",pid="691977289952800",name="Three Suns Cabins - Pixel",acct="1210218584137342",flag=W,exp="threesunscabins.com",src="inferred",
  notes="Week 11: still nothing from the main website, only the link-in-bio page (108); 109 events, 1 Purchase server-side. Purchase 28d: 15, all server (HG AI CAPI on, 18 sent), against 18 PMS online bookings, so the platform covers Purchases, but the pixel base code is still missing from threesunscabins.com. Next action (Anna): install the pixel on the site."),
 dict(client="Treetop Escapes",pid="1178838797064774",name="Treetop Escapes - Pixel",acct="967636478877602",flag=M,exp="staytreetopescapes.com + Guesty",src="inferred",
  notes="Clean (site 23,701, go. 1,685, bio 544, links. 36, Guesty 10). 26,100 events (−5%), 45% server, 480 Lead, 10 Purchase. Pixel also shared into Taberg's account. Purchase 28d: 54 (10 browser / 44 server; the first read returned 0 and was re-read) against 41 PMS online bookings; the server side (Guesty; the HG AI CAPI is OFF) is 1.0x direct bookings."),
 dict(client="Tuxedo Falls",pid="1839806973541001",name="Tuxedo Falls - Main Pixel",acct="2077151009889326",flag=M,exp="tuxedofalls.com + ResNexus + GHL",src="inferred",
  notes="Clean: site 4,410, ResNexus 2,058, GHL funnel 947 plus 58 on GHL hosts. 7,522 events (−11%), browser only, 16 Lead, 4 Purchase. Purchase 28d: 23, all browser (ResNexus confirmations), the last on 27 Nov; no PMS in the platform. The old 'Tuxedo Falls - Ad Account's Pixel' 1561325308991270 is still attached to the ad account and silent since 1 Sep (week 2 of the ask). Next action (Chiara): detach it (decision 18)."),
 dict(client="Walden Retreats",pid="505477285266646",name="Walden Retreat's Data",acct="973261794434226",flag=M,exp="waldenretreats.com + ResNexus",src="inferred",
  notes="Clean on domains: site 9,088, ResNexus 4,471, bio 838, hiddengem.media 20. 14,510 events (−15%), half server, 132 Lead, 1,044 InitiateCheckout. Purchase 28d: 282 (168 browser / 114 server), 62 in the last 7 days, still in spikes (46 on 16 Nov, 32 on 21 Nov, 26 on 23 Nov, 16 on 29 Nov). The HG AI CAPI has sent nothing (no PMS connection), so the server copies come from another sender, and there is no PMS to check the count against. Next action (Anna), open since 23 Nov: check ResNexus for the bookings made on 16, 21 and 23 Nov; if there are far fewer than 46, 32 and 26, the confirmation page fires Purchase more than once."),
 dict(client="Dunya Camp",pid="229378313100169",name="Dunya Camp Pixel",acct="629838998232110",flag=M,exp="dunyacamp.com + LuxuryRes booking engine",src="inferred",
  notes="Clean, third week (not on the Master sheet). 20,304 events (−54%; a second read gave the same figure), half server from a non-HG sender (the HG AI tenant has no PMS and has sent nothing). Hosts: dunyacamp.com 10,856, the LuxuryRes engine 7,860, the HG GHL funnel go.dunyacamp.com 1,489, local and Showit builds 18, HG Netlify 3. The legacy funnel's custom 'Step 1' (3,869) and 'Step 2' (3,892) events still fire. 225 Lead, 4 Purchase. Purchase 28d: 22 (11 browser / 11 server), back after none from 19 to 27 Nov (2 on 28 Nov, 2 on 29 Nov); no PMS to compare."),
 dict(client="The Preserve",pid="541451090721842",name="Preserve Properties's Pixel",acct="528888625350386",flag=W,exp="thepreserveri.com",src="inferred",
  notes="Week 3, tracking fault unchanged: www.thepreserveri.com still fires Lead and CompleteRegistration on most page views (31,372 Lead and 30,750 CompleteRegistration against 55,513 PageView in the week; about 17,000 to 20,000 events a day on the main site since 24 Nov). Any campaign optimising on website Lead learns on this signal and website-Lead CPL reads far too low; the wedding inquiry form on bio. fires SubmitApplication, not Lead, so the 27 Nov wedding ad set was rebuilt to optimise on SubmitApplication. Second fault: the Brightwild engine book.thepreserveri.com, where the BoF ads land, fires no browser event (2 events in the week, server Purchases only), so ad clicks there are never seen as visits. 142,076 events (−14%), almost all browser. Other hosts: bio 4,903, preservemembership.com 2,301, dbsteak.com 1,340, preserveaspot.com 23 (sister sites, still unconfirmed). Purchase 28d: 17, all server, against 16 PMS online bookings now that the HG AI platform reads Brightwild (HG AI CAPI on, 0 sent, so the engine's own server sender catches each booking). Next actions (Alicia): limit the Lead / CompleteRegistration tag to real form submissions; put the pixel base code on book.thepreserveri.com or point the BoF ads at the main site; confirm the three sister domains."),
 dict(client="Gooseberry Lodges",pid="3431371590511492",name="Gooseberry's Pixel",acct="701051796368186",flag=M,exp="gooseberrylodges.com + SiteMinder (direct-book.com)",src="inferred",
  notes="Clean on domains, third week: site 3,230, bio (GHL sign-up) 403, the SiteMinder engine direct-book.com 12. 3,702 events (−8%), browser only (no CAPI), 60 Lead, 11 Purchase. Purchase 28d: 43, all browser, 1 to 3 a day, so the booking confirmation fires; no PMS in the platform to check capture. But the 25 Nov BoF review found these Purchases carry a value and no email or phone, and few carry a Facebook cookie, so Meta attributes none of them to ads (0 purchases in every campaign). Next action (Alicia / Leshan): connect Little Hotelier to the HG AI platform so its CAPI can send matched Purchases, or turn on advanced matching on direct-book.com."),
]

# ---------- compute ----------
def events_of(pid): return px[pid]["total_events"] if pid in px else 0
def hosts_of(pid):
    if pid not in px: return []
    return [h for h,v in sorted(px[pid]["hosts"].items(), key=lambda kv:-kv[1]["count"])]
def server_of(pid):
    p=px.get(pid); return "Y" if p and p["server_events"]>0 else "N"
prevfiles=sorted(f for f in glob.glob(os.path.join(OUT,"*-pixel-domain-check.csv")) if os.path.basename(f)[:10]<TODAY)
PREV=os.path.basename(prevfiles[-1]) if prevfiles else None
prev={}
if prevfiles:
    for r in csv.DictReader(open(prevfiles[-1],encoding="utf-8")): prev[(r["pixel_id"],r["client"])]=r
FLAGGED=(W,C,B)
for r in ROWS:
    r["events"]=events_of(r["pid"]); r["hosts"]=hosts_of(r["pid"]); r["server"]=server_of(r["pid"])
    _p=px.get(r["pid"],{}); _q=_p.get("purchase_28d",{})
    r["events_28d"]=_p.get("total_events_28d",0); r["p28"]=_q.get("total",0); r["p28_b"]=_q.get("browser",0); r["p28_s"]=_q.get("server",0)
    r["p7"]=_p.get("purchase_7d",{}).get("total",0); r["p_last"]=(_q.get("last") or "")[:10]
    _pm=PMS.get(r["client"]); r["pms_online28"]=_pm["online28_bk"] if _pm else None; r["pms_direct28"]=_pm["direct28_bk"] if _pm else None
    _c=CAPI.get(r["client"]); r["hgai_capi"]=(("on" if _c["capi_enabled"] else "OFF")+f", {_c['capi_sent_28d']} sent 28d") if _c else "no tenant"
    _s=SPEND.get(r["client"]); r["sales_budget"]=_f(_s["bof_sales"])+_f(_s["mof_sales_lol"]) if _s else 0.0; r["total_live"]=_f(_s["total_live"]) if _s else 0.0
    r["status"]=(SHEET.get(r["client"],{}).get("status") or "").strip() or "not on sheet"
    r["live"]=r["status"].lower().startswith("live") and r["total_live"]>0
    p=prev.get((r["pid"],r["client"])) or next((v for (pid,c),v in prev.items() if pid==r["pid"] and c.startswith(r["client"][:10])),None)
    if p is None: r["diff"],r["weeks"]="new",(1 if r["flag"] in FLAGGED else 0); continue
    pw=int(p.get("weeks_open") or 0)
    if p["flag"] in FLAGGED and r["flag"] in FLAGGED: r["diff"],r["weeks"]="still_open",pw+1
    elif p["flag"] in FLAGGED and r["flag"] not in FLAGGED: r["diff"],r["weeks"]="fixed",0
    elif p["flag"] not in FLAGGED and r["flag"] in FLAGGED: r["diff"],r["weeks"]="new",1
    else: r["diff"],r["weeks"]="unchanged",0
# Purchase check per client, judged on the pixel with the most Purchases (purchase_rules.py)
_byc=collections.defaultdict(list)
for r in ROWS: _byc[r["client"]].append(r)
for _c,_rs in _byc.items():
    _rs.sort(key=lambda r:(-r["p28"],-r["events_28d"])); _prim=_rs[0]
    for r in _rs[1:]: r["pflag"],r["pnote"]="see",f"judged on {_prim['pid']}"+(f"; also carries {r['p28']} Purchase, check for double counting" if r["p28"] and _prim["p28"] else "")
    _prim["pflag"],_n=judge(_prim); _prim["pnote"]="; ".join(_n)
    if _c in OFFBOARDED_TODAY: _prim["pflag"],_prim["pnote"]="n/a",f"offboarded on 16 Nov, so it is out of the ad spend check and not judged; {_prim['p28']} Purchase in 28d"
    if _c in OFF_SHEET: _prim["pflag"],_prim["pnote"]="n/a",f"not on the Master sheet, so the Purchase check does not judge it; {_prim['p28']} Purchase in 28d"
PI={"ok":"✅","warning":"⚠️","critical":"❌","n/a":"n/a","see":"↳"}
def pcell(r): return f"{r['p28']:,} ({r['p28_b']}b / {r['p28_s']}s)" if r["p28"] else "0"
seen={(r["pid"],r["client"]) for r in ROWS}
removed=[v for k,v in prev.items() if k not in seen and not any(k[0]==r["pid"] and k[1].startswith(r["client"][:10]) for r in ROWS)]
ROWS.sort(key=lambda r:(r["client"],r["pid"]))
distinct={r["pid"] for r in ROWS if r["pid"]}
total_events=sum(px[p]["total_events"] for p in distinct if p in px)
counts=collections.Counter(r["flag"] for r in ROWS)
ICON={M:"✅",W:"⚠️",C:"❌",B:"🔴"}
fixed=[r for r in ROWS if r["diff"]=="fixed"]
new_flags=[r for r in ROWS if r["diff"]=="new" and r["flag"] in FLAGGED]

# ---------- md ----------
L=[]
L.append(f"# Meta Pixel Domain Check, {TODAY}\n")
L.append(f"**Date:** {TODAY} · **Clients on sheet:** {CLIENTS_ON_SHEET} + {len(OFF_SHEET)} off-sheet ({CLIENTS_ON_SHEET-len(OFFBOARDED_EXCLUDED)-len(NOT_CHECKED)+len(OFF_SHEET)} checked) · **Pixel rows reviewed:** {len(ROWS)} ({len(distinct)} distinct pixels) · **Receiving events correctly:** {counts[M]} ✅ · **Critical:** {counts[C]} ❌ · **Warnings:** {counts[W]} ⚠️ · **Blocked:** {counts[B]} 🔴 · **Total events, last 7 days:** {total_events:,}\n")
L.append(f"Eleventh run (Monday). Compared against the {PREV[:10]} report. Read through the Meta Marketing API with the HG - ROI Dashboard system user (`scripts/pull-pixel-stats.mts`, {WINDOW}, window ending 06:40 PT): each pixel's 7-day host breakdown with per-day counts, event totals, browser/server split, and the 28-day Purchase split. New this week: Nine Pines Retreats (ad account 1671947624532383 mapped today; three HiddenGem campaigns live since 25 Nov). Canopy at Moody Moon Ridge and The Cohost Company are offboarded and excluded. Expected domains are still the inferred set from the first run except where the footer says otherwise. Checked against the actions log in PROJECT.md section 9, the 25 Nov BoF flags review, and this week's spend check.\n")
HDR="| Client | Pixel Name | Pixel ID | Events (last 7d) | Purchase (28d, browser / server) | Domains Seen | Expected Domain(s) | Match | Notes/Issues |\n|---|---|---|---|---|---|---|---|---|"
def trow(r): return f"| {r['client']} | {r['name']} | {r['pid']} | {r['events']:,} | {pcell(r)} | {', '.join(r['hosts']) if r['hosts'] else 'none'} | {r['exp']} | {ICON[r['flag']]} | {r['notes']} |"
L.append("## Critical issues (❌ and 🔴)\n")
crit=[r for r in ROWS if r["flag"] in (C,B)]
if crit:
    if any(r["flag"]==B and r["client"]=="Dunya Camp" for r in crit): L.append("**Dunya Camp, new to the checks, has no readable live pixel yet.**\n")
    for i,r in enumerate(crit,1):
        L.append(f"{i}. **{r['client']} ({r['name']}, {r['pid']}).** {r['notes']}\n")
    L.append(HDR)
    for r in crit: L.append(trow(r))
    L.append("")
else: L.append("None.\n")
L.append("## Warnings (⚠️)\n")
warn=[r for r in ROWS if r["flag"]==W]
nw=[r for r in warn if r["diff"]=="new"]; cw=[r for r in warn if r["diff"]!="new"]
L.append(f"{len(nw)} new this week, {len(cw)} carried over from {PREV[:10]}. New rows first, then still-open rows.\n")
L.append("**What moved this week.** Decided by Shawal today: Stay Saluda's GHL hosts on the Inspired Retreats pixel (693 events, 19%, still daily after the 16 Nov block) are accepted and no longer raised. New warning: Nine Pines Retreats, checked for the first time, is clean on domains but both its pages also load a second, unreadable pixel (1332707158028995). Still open: The Preserve's site-wide Lead and CompleteRegistration tag (31,372 Lead in the week) and, from the 25 Nov BoF review, its booking engine firing no browser event where the BoF ads land; Arca's main site still without the pixel; Selah's Black Walnut pixel now also fires on reserve.selah.place. Moves on the Purchase side: Ridge & Falls' double Purchase was fixed on 23 Nov (HG AI CAPI off) and the last 7 days match one for one, but the 28-day window still reads 1.8x; Little River Landing went from 3 to 6 Purchases after a manual-looking HG AI send on 25 Nov while its CAPI toggle stays OFF; Selah's over-count is now an accepted state (second sender kept on 23 Nov for the client's own purchase campaign); Ponderosa and Away2PA stay over-counted; Gooseberry's 43 browser Purchases carry no customer data, so none attribute to ads. Awayframes' events recovered (+391%) with ads back on 24 Nov. Everything else is carried over.\n")
L.append("**Removed:** none. Tuxedo Falls' silent 'Ad Account's Pixel' 1561325308991270 is still attached to the ad account and stays in the Tuxedo notes.\n")
L.append(HDR)
for r in nw+cw: L.append(trow(r))
L.append("")
L.append("## Fixed since last week\n")
if fixed:
    L.append(HDR)
    for r in fixed: L.append(trow(r))
else:
    L.append("None.")
L.append("")
L.append("## Purchase check (last 28 days)\n")
_prims=[r for r in ROWS if r["pflag"] in ("ok","warning","critical","n/a")]
_pc=collections.Counter(r["pflag"] for r in _prims)
L.append(f"Judged per client on the pixel with the most Purchase events, against the PMS bookings of the same 28 days (HiddenGem AI platform; 'online' excludes manual, owner, phone and walk-in entries) and the client's Sales budget. {_pc['ok']} ✅ · {_pc['warning']} ⚠️ · {_pc['critical']} ❌ · {_pc['n/a']} n/a. Rules in `purchase_rules.py`; the HG AI CAPI column is the platform's own Conversions API toggle and ledger count, so server Purchases above it come from another sender.\n")
PH="| Client | Pixel ID | Purchase 28d (browser / server) | Purchase 7d | Last Purchase | PMS online bookings 28d | Capture | Sales $/day | HG AI CAPI | Flag | Why |\n|---|---|---|---|---|---|---|---|---|---|---|"
def _cap(r):
    if r["pms_online28"] is None: return "no PMS"
    if r["pms_online28"]==0: return "0 bookings"
    return f"{r['p28']}/{r['pms_online28']} = {r['p28']/r['pms_online28']:.0%}"
def prow(r): return f"| {r['client']} | {r['pid']} | {pcell(r)} | {r['p7']} | {r['p_last'] or '—'} | {r['pms_online28'] if r['pms_online28'] is not None else '—'} | {_cap(r)} | ${r['sales_budget']:.0f} | {r['hgai_capi']} | {PI[r['pflag']]} | {r['pnote']} |"
_flagged=[r for r in _prims if r["pflag"] in ("critical","warning")]
_flagged.sort(key=lambda r:(0 if r["pflag"]=="critical" else 1, r["client"]))
if _flagged:
    L.append(PH)
    for r in _flagged: L.append(prow(r))
else: L.append("No client flagged.")
L.append("")
L.append("## All pixels (alphabetical by client)\n")
L.append(HDR)
for r in ROWS: L.append(trow(r))
L.append("")
silent=[r for r in ROWS if r["events"]==0 and r["flag"]!=B]
notsheet=[p for p in pull["pixels"] if not p.get("skipped") and p["id"] not in distinct and p["id"] not in ("861460105842405","638998632168952","1561325308991270")]
L.append("## Footer\n")
L.append(f"- Clients on sheet: {CLIENTS_ON_SHEET} ({CLIENTS_ON_SHEET-NOT_LIVE-len(OFFBOARDED_EXCLUDED)} Live, {NOT_LIVE} Not Live, {len(OFFBOARDED_EXCLUDED)} offboarded and excluded: {', '.join(OFFBOARDED_EXCLUDED)}), plus {', '.join(OFF_SHEET)}, which run ads without a Master sheet row (client map 16 Nov, Shawal). Big Moon Ranch is offboarded too but still on the sheet, so it keeps its row. Pixel rows: {len(ROWS)} ({len(distinct)} distinct pixels; Starlight Haven's pixel serves both accounts; Columbia Gorge, Green Springs, North Star, Ponderosa and The Outpost have two rows each; Selah Place has three: the Event Data pixel, LinkTree and the client's Black Walnut pixel). Nine Pines Retreats is checked from this week (client map 30 Nov); the sheet still reads Not Live although its ads run at $30/day, so its Purchase check is n/a.")
L.append(f"- Pixels found: {len(distinct)}. With events: {len([p for p in distinct if events_of(p)>0])}. Silent: {len(silent)} ({', '.join(r['name'] for r in silent)}). Blocked: {counts[B]}.")
L.append(f"- Total events across all pixels, {WINDOW}: {total_events:,} (each shared pixel counted once, from the API's event totals after the second reads, comparable with last week's 1,035,306).")
L.append("- Server events column: Y = at least one server (CAPI) event inside the 7-day window; the notes give the share. Browser-only by design per the sheet: Starlight Haven, The Outpost (client pixel), Columbia Gorge Getaways (CGG Pixel), Ponderosa's second pixel. A server side that carries Purchase only is a working Purchase-only CAPI (HG AI platform, Hostaway, Guesty, OwnerRez), not silent; the HG AI CAPI column in the Purchase check says whether the platform is the sender. Sheet says CAPI but nothing reaches the pixel server-side: Asheville River Cabins (0), week 11.")
L.append(f"- Ad accounts listed through the API: {len(pull['clients'])} client accounts in the pull, 0 listing errors, 0 read errors. "+DUNYA_ACCT_NOTE+" Raven Rock Mountain still has zero pixels attached. Táberg Falls' account still lists five other clients' pixels (FLOHOM, Paradise Pointe, Starlight Haven, Treetop Escapes, The Cohost Company). Attached pixels that never fired in the window (Event Data, test and retired pixels) are listed in the notes where relevant.")
L.append("- Pixels in the HG BM that belong to no sheet client and fired in the last 28 days: "+", ".join(sorted(f"{p['name']} ({p['total_events']:,})" for p in notsheet if p['total_events']>0))+". Hillside Amble, Cowan Creek, Edenwood and Stay Different run ads without a Master sheet row (section 5 note). Never fired or dead: "+", ".join(sorted(p['name'] for p in notsheet if p['total_events']==0))+".")
L.append(f"- Previous report compared against: {PREV}. Diff joined on pixel ID. Rows removed since last week: "+("; ".join(f"{v['client']} ({v['pixel_id']}, was {v['flag']})" for v in removed) if removed else "none")+".")
L.append("- Expected domains: every row is still `inferred` from the brand name plus observed traffic (first run), except Sunapee Stays (`sheet`), Stay Southern Illinois (`confirmed` 9 Nov; newvillagevacationhomes.com, 59 events this week, still unconfirmed) and Best Texas Travel (`confirmed` 16 Nov). Inferred domains that contain the client's brand name are treated as confirmed; the ⚠️ for inference applies only where it does not (parkerhouseohio.com, links.stayson30a.com, and The Preserve's preservemembership.com, dbsteak.com and preserveaspot.com). New inferred row this week: Nine Pines Retreats (ninepinesretreats.com + the Hostaway engine ninepinesretreats.holidayfuture.com). Confirm with Shawal and flip `source` to `confirmed` in `expected-domains.csv`.")
L.append("- Data path from this week: the claude.ai Meta connector is not used; `pixel_pull.json` in the skill folder is the whole Meta read (listings, hosts per hour, event totals, browser/server split). EMQ is not pulled on this path.")
open(os.path.join(OUT,f"{TODAY}-pixel-domain-check.md"),"w",encoding="utf-8").write("\n".join(L)+"\n")
with open(os.path.join(OUT,f"{TODAY}-pixel-domain-check.csv"),"w",newline="",encoding="utf-8") as fh:
    w=csv.writer(fh); w.writerow("run_date,client,pixel_id,pixel_name,ad_account_id,events_7d,server_events,domains_seen,expected_domains,expected_source,flag,diff_status,weeks_open,notes,events_28d,purchase_28d,purchase_28d_browser,purchase_28d_server,purchase_7d,purchase_last,pms_online_bookings_28d,pms_direct_bookings_28d,sales_budget_per_day,hgai_capi,purchase_flag,purchase_note".split(","))
    for r in ROWS:
        w.writerow([TODAY,r["client"],r["pid"],r["name"],r["acct"],r["events"],r["server"],"|".join(r["hosts"]),r["exp"].replace(" | ","|"),r["src"],r["flag"],r["diff"],r["weeks"],r["notes"],
                    r["events_28d"],r["p28"],r["p28_b"],r["p28_s"],r["p7"],r["p_last"],r["pms_online28"] if r["pms_online28"] is not None else "",r["pms_direct28"] if r["pms_direct28"] is not None else "",f"{r['sales_budget']:.0f}",r["hgai_capi"],r["pflag"],r["pnote"]])
print("rows",len(ROWS),"distinct",len(distinct),"counts",dict(counts),"total",total_events,"removed",[(v['client']) for v in removed])
print("diff",collections.Counter(r["diff"] for r in ROWS))
print("purchase",dict(_pc))
