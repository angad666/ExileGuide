"""Rate-limit-aware PoE2 trade sampler: what a ring / belt with one given Genesis Tree mod costs at least.

Usage: python sample.py <outdir> <jobs.json> <stats.json>
  jobs.json : {"jobs": [{"tag": str, "cat": "accessory.ring", "any": [[stat number, min value or null], ...]}]}
              or "all": [[[stat, min], ...], ...] instead of "any": one of the stats of EVERY inner list (mod pairs)
              a third number is the maximum value, to price one tier without the better ones: [stat, min, max]
  stats.json: saved copy of https://www.pathofexile.com/api/trade2/data/stats (same User-Agent; a browser one is blocked)
Uncorrupted, non-unique, Instant Buyout listings only (status "securable", user rule 2026-12-21), cheapest 10.
Resumable. Output as tools/jewel-research/sample.py; pacing and 429 handling are the same. Never run two at once.
"""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request

sys.stdout.reconfigure(encoding="utf-8")
OUT, JOBS, STATS = sys.argv[1:4]
CFG = json.load(open(JOBS, encoding="utf8"))
LEAGUE = "Conquerors of Wraeclast"
UA = "mod-research/0.1"
BASE = "https://www.pathofexile.com/api/trade2"
# GGG limits (2026-12): search 5/10s, 15/60s, 30/300s (30 min lockout), 600/6h; fetch 16/12s, 50/300s.
# Staying under the published rules is not enough: after repeated 429s GGG imposes 10-minute IP lockouts
# that come without rate-limit headers and trip sooner each time (2026-12-21, about every 8 searches at 14 s/8 s).
# So pace well below the rules, and slow down 1.5x after every 429.
# 30 s / 15 s still drew a 10-minute fetch lockout after 12 searches (2026-12-25)
SPACING = {"search": 40.0, "fetch": 20.0}
last = {"search": 0.0, "fetch": 0.0}
state = {"search": "", "fetch": ""}   # last X-Rate-Limit-Ip-State seen, logged to diagnose lockouts


def wait(sec):
    """Sleep in short steps against the wall clock, so a suspended laptop resumes at once."""
    end = time.time() + sec
    while (left := end - time.time()) > 0:
        time.sleep(min(left, 5))


def log(msg):
    print(time.strftime("%H:%M:%S ") + msg, flush=True)


def backoff(kind, headers):
    lim, st = headers.get("X-Rate-Limit-Ip", ""), headers.get("X-Rate-Limit-Ip-State", "")
    state[kind] = f"{st} (rules {lim})"
    for l, s in zip(lim.split(","), st.split(",")):
        if not l:
            continue
        cap, win, _ = map(int, l.split(":"))
        hits, _, pen = map(int, s.split(":"))
        if pen > 0:
            log(f"[{kind}] penalty {pen}s, sleeping")
            wait(pen + 5)
        elif win <= 600 and hits >= cap - 2:
            log(f"[{kind}] near limit {hits}/{cap} in {win}s, sleeping {win}s")
            wait(win)
        elif win > 600 and hits >= cap - 20:
            sys.exit(f"[{kind}] {hits}/{cap} used in the {win}s window; stopping, re-run later to resume")


def req(kind, url, body=None):
    dt = time.time() - last[kind]
    if dt < SPACING[kind]:
        wait(SPACING[kind] - dt)
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(url, data=data, headers={"User-Agent": UA, "Content-Type": "application/json"})
    for _ in range(3):
        try:
            with urllib.request.urlopen(r, timeout=30) as resp:
                last[kind] = time.time()
                out = json.loads(resp.read())
                backoff(kind, dict(resp.headers))
                return out
        except urllib.error.HTTPError as e:
            last[kind] = time.time()
            if e.code == 429:
                ra = int(e.headers.get("Retry-After", "120"))
                log(f"429 on {kind}, sleeping {ra}s. In 429: policy {e.headers.get('X-Rate-Limit-Policy')} "
                    f"rules {e.headers.get('X-Rate-Limit-Rules')} ip {e.headers.get('X-Rate-Limit-Ip')} "
                    f"state {e.headers.get('X-Rate-Limit-Ip-State')} account {e.headers.get('X-Rate-Limit-Account')} "
                    f"account-state {e.headers.get('X-Rate-Limit-Account-State')}. Last OK state: {state[kind]}")
                wait(ra + 5)
                for k in SPACING:
                    SPACING[k] = min(SPACING[k] * 1.5, 120.0)
                log(f"spacing now search {SPACING['search']:.0f}s, fetch {SPACING['fetch']:.0f}s")
                continue
            print(f"HTTP {e.code} on {kind}: {e.read()[:300]}", flush=True)
            return None
        except (urllib.error.URLError, TimeoutError) as e:
            print(f"network error on {kind}: {e}, retrying in 30s", flush=True)
            wait(30)
    return None


def clean(t):
    return re.sub(r"\[[^|\]]*\|([^\]]*)\]", r"\1", re.sub(r"\[([^|\]]*)\]", r"\1", t))



STAT = {}
for g in json.load(open(STATS, encoding="utf8"))["result"]:
    if g["id"] in ("explicit", "desecrated"):
        for e in g["entries"]:
            STAT[e["id"]] = clean(e["text"])


def groups(job):
    return job["all"] if "all" in job else [job["any"]]


def search(job):
    """one stat (explicit or desecrated, at >= its minimum) of every group, cheapest first"""
    stats = []
    for group in groups(job):
        f = []
        for num, lo, *hi in group:
            val = {k: v for k, v in (("min", lo), ("max", hi[0] if hi else None)) if v}
            for sec in ("explicit", "desecrated"):
                if f"{sec}.stat_{num}" in STAT:
                    f.append({"id": f"{sec}.stat_{num}", "value": val})
        stats.append({"type": "count", "value": {"min": 1}, "filters": f})
    q = {"status": {"option": "securable"}, "stats": stats,
         "filters": {"trade_filters": {"filters": {"sale_type": {"option": "priced"}}},
                     "type_filters": {"filters": {"category": {"option": job["cat"]}, "rarity": {"option": "nonunique"}}},
                     "misc_filters": {"filters": {"corrupted": {"option": "false"}}}}}
    return req("search", f"{BASE}/search/poe2/{urllib.parse.quote(LEAGUE)}", {"query": q, "sort": {"price": "asc"}})


def parse(r, tag):
    it = r["item"]
    mods = []
    for sec in ("explicitMods", "craftedMods", "desecratedMods", "fracturedMods"):
        for m in it.get(sec) or []:
            mods.append({"text": clean(m["description"] if isinstance(m, dict) else m), "sec": sec,
                         "stat": m.get("hash", "") if isinstance(m, dict) else ""})
    return {"tag": tag, "id": it["id"], "rarity": it.get("rarity"), "price": r["listing"]["price"],
            "account": r["listing"]["account"]["name"], "indexed": r["listing"].get("indexed"), "mods": mods}


for j in CFG["jobs"]:
    for num, *_ in (x for g in groups(j) for x in g):
        if f"explicit.stat_{num}" not in STAT and f"desecrated.stat_{num}" not in STAT:
            sys.exit(f"unknown stat: {num}")
os.makedirs(OUT, exist_ok=True)
done_p, tot_p = f"{OUT}/done.json", f"{OUT}/totals.json"
done = set(json.load(open(done_p))) if os.path.exists(done_p) else set()
totals = json.load(open(tot_p)) if os.path.exists(tot_p) else {}
todo = [j for j in CFG["jobs"] if j["tag"] not in done]
print(f"{len(CFG['jobs'])} searches in total, {len(todo)} to do", flush=True)
with open(f"{OUT}/samples.jsonl", "a", encoding="utf8") as f:
    for n, j in enumerate(todo, 1):
        s = search(j)
        if s is None:
            continue
        got, ids = 0, s["result"][:j.get("n", 10)]
        for i in range(0, len(ids), 10):
            res = req("fetch", f"{BASE}/fetch/{','.join(ids[i:i + 10])}?query={s['id']}")
            for r in (res or {}).get("result", []):
                if r:
                    f.write(json.dumps(parse(r, j["tag"]), ensure_ascii=False) + "\n")
                    got += 1
        f.flush()
        totals[j["tag"]] = {"total": s["total"], "n": got}
        done.add(j["tag"])
        json.dump(totals, open(tot_p, "w"), indent=0)
        json.dump(sorted(done), open(done_p, "w"))
        log(f"[{n}/{len(todo)}] {j['tag']}: total {s['total']} fetched {got}")
print("DONE", flush=True)
