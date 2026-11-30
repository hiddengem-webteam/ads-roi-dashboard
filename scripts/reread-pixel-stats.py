"""Re-read Meta pixel stats for the same window as pixel_pull.json and keep the fuller figure.

First-pass `stats` reads can come back empty or partial without an error (PROJECT.md
section 6, 2026-11-23 and 2026-11-30 learnings). Run this after
`npx tsx scripts/pull-pixel-stats.mts DATE`:

    python3 scripts/reread-pixel-stats.py --suspects          # list pixels worth a second read
    python3 scripts/reread-pixel-stats.py PIXEL_ID [...]      # print old -> new totals
    python3 scripts/reread-pixel-stats.py PIXEL_ID [...] --patch   # also write the fuller figures back

--suspects flags a pixel when its host or source sum is near zero against a non-zero
event total, or when its 28-day Purchase split is 0 while events_28d counts Purchases.
A total that sits above the host/source sums on every read is normal (Glasscombe,
Inspired Retreats on 30 Nov) and is not flagged.

Reads META_ACCESS_TOKEN from the repo-root .env (system user HG - ROI Dashboard).
"""
import json, sys, os, re, urllib.request, datetime, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PULL = os.path.join(ROOT, ".claude/skills/pixel-domain-check/pixel_pull.json")
API = "https://graph.facebook.com/v21.0"

tok = None
for line in open(os.path.join(ROOT, ".env")):
    if line.startswith("META_ACCESS_TOKEN="):
        tok = line.split("=", 1)[1].strip().strip('"')
if not tok:
    sys.exit("META_ACCESS_TOKEN missing from .env")

d = json.load(open(PULL))
px = {p["id"]: p for p in d["pixels"]}


def ts(s):
    return int(datetime.datetime.fromisoformat(s.replace("Z", "+00:00")).timestamp())


end = ts(d["window"]["end"])
start = ts(d["window"]["start"])
start28 = ts(d["window_28d"]["start"])


def get(url):
    err = None
    for _ in range(3):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                return json.load(r)
        except Exception as e:
            err = e
            time.sleep(3)
    raise err


def pages(pid, agg, frm=start, extra=""):
    # Only follow paging when a page is full: every stats response carries paging.next,
    # and following it on single-bucket aggregations repeats the bucket (SKILL.md, API quirks).
    out = []
    nxt = f"{API}/{pid}/stats?aggregation={agg}{extra}&start_time={frm}&end_time={end}&limit=500&access_token={tok}"
    while nxt:
        b = get(nxt)
        data = b.get("data", [])
        out += data
        nxt = b.get("paging", {}).get("next", "") if len(data) >= 500 else ""
    return out


def read(pid):
    r = {"hosts": {}, "events": {}, "sources": {}, "total_events": 0, "events_28d": {}, "total_events_28d": 0,
         "purchase_28d": {"total": 0, "browser": 0, "server": 0, "other": 0, "daily": {}, "first": "", "last": ""},
         "purchase_7d": {"total": 0, "browser": 0, "server": 0}}
    for b in pages(pid, "host"):
        hour = str(b.get("start_time", "")); day = hour[:10]
        for v in b.get("data", []):
            h = str(v.get("value", "")).lower()
            c = r["hosts"].setdefault(h, {"count": 0, "first": hour, "last": hour, "daily": {}})
            n = int(v.get("count", 0))
            c["count"] += n; c["first"] = min(c["first"], hour); c["last"] = max(c["last"], hour)
            c["daily"][day] = c["daily"].get(day, 0) + n
    for b in pages(pid, "event_total_counts"):
        for v in b.get("data", []):
            e = str(v.get("value", "")); n = int(v.get("count", 0))
            r["events"][e] = r["events"].get(e, 0) + n; r["total_events"] += n
    for b in pages(pid, "event_source"):
        for v in b.get("data", []):
            s = str(v.get("value", "")); r["sources"][s] = r["sources"].get(s, 0) + int(v.get("count", 0))
    r["server_events"] = sum(v for k, v in r["sources"].items() if re.search("server|capi|conversions", k, re.I))
    for b in pages(pid, "event_total_counts", start28):
        for v in b.get("data", []):
            e = str(v.get("value", "")); n = int(v.get("count", 0))
            r["events_28d"][e] = r["events_28d"].get(e, 0) + n; r["total_events_28d"] += n
    seven = datetime.datetime.fromtimestamp(start, datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S")
    for b in pages(pid, "event_source", start28, "&event=Purchase"):
        hour = str(b.get("start_time", "")); day = hour[:10]
        for v in b.get("data", []):
            n = int(v.get("count", 0)); src = str(v.get("value", "")).upper()
            k = "browser" if src == "BROWSER" else "server" if re.search("SERVER|CAPI|CONVERSIONS", src) else "other"
            q = r["purchase_28d"]; q["total"] += n; q[k] += n; q["daily"][day] = q["daily"].get(day, 0) + n
            if not q["first"] or hour < q["first"]: q["first"] = hour
            if not q["last"] or hour > q["last"]: q["last"] = hour
            if hour >= seven:
                r["purchase_7d"]["total"] += n
                if k != "other": r["purchase_7d"][k] += n
    return r


def host_sum(x):
    return sum(h["count"] for h in x.get("hosts", {}).values())


def suspects():
    out = []
    for pid, p in px.items():
        tot = p.get("total_events", 0) or 0
        why = []
        if tot > 50:
            if host_sum(p) < 0.1 * tot: why.append(f"hosts {host_sum(p)} vs total {tot}")
            if sum(p.get("sources", {}).values()) < 0.1 * tot: why.append(f"sources {sum(p.get('sources', {}).values())} vs total {tot}")
        p28 = (p.get("events_28d") or {}).get("Purchase", 0)
        if p28 and not (p.get("purchase_28d") or {}).get("total"):
            why.append(f"purchase split 0 vs events_28d Purchase {p28}")
        if why:
            out.append(pid)
            print(f"{pid} {p.get('name', '')[:35]}: " + "; ".join(why))
    if not out:
        print("no suspects")
    print("Also re-read any pixel whose total collapsed week over week (compare with last week's CSV).")


if "--suspects" in sys.argv:
    suspects()
    sys.exit(0)

patch = "--patch" in sys.argv
ids = [a for a in sys.argv[1:] if not a.startswith("--")]
if not ids:
    sys.exit(__doc__)
for pid in ids:
    if pid not in px:
        print(f"{pid}: not in pixel_pull.json, skipped"); continue
    old = px[pid]; new = read(pid)
    print(f"{pid} {old['name'][:30]}: total {old['total_events']}->{new['total_events']} hosts {host_sum(old)}->{host_sum(new)} "
          f"src {sum(old['sources'].values())}->{sum(new['sources'].values())} t28 {old['total_events_28d']}->{new['total_events_28d']} "
          f"p28 {old['purchase_28d']['total']}->{new['purchase_28d']['total']} ({new['purchase_28d']['browser']}b/{new['purchase_28d']['server']}s) "
          f"p7 {old['purchase_7d']['total']}->{new['purchase_7d']['total']}")
    if patch:
        if host_sum(new) > host_sum(old): old["hosts"] = new["hosts"]
        if new["total_events"] > old["total_events"]: old["events"] = new["events"]; old["total_events"] = new["total_events"]
        if sum(new["sources"].values()) > sum(old["sources"].values()): old["sources"] = new["sources"]; old["server_events"] = new["server_events"]
        if new["total_events_28d"] > old["total_events_28d"]: old["events_28d"] = new["events_28d"]; old["total_events_28d"] = new["total_events_28d"]
        if new["purchase_28d"]["total"] > old["purchase_28d"]["total"]: old["purchase_28d"] = new["purchase_28d"]; old["purchase_7d"] = new["purchase_7d"]
        old.setdefault("reread", []).append(datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"))
if patch:
    json.dump(d, open(PULL, "w"), indent=1, ensure_ascii=False)
    print("patched", PULL)
