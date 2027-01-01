"""Rate-limit-aware PoE2 trade sampler for waystones (T15/T16).
Writes data/samples.jsonl (one listing per line) and data/floors.json."""
import json, statistics, sys, time, re, urllib.request, urllib.parse, urllib.error

OUT = sys.argv[1]
LEAGUE = "Conquerors of Wraeclast"
UA = "waystone-research/0.1"
BASE = "https://www.pathofexile.com/api/trade2"
SPACING = {"search": 20.0, "fetch": 12.0}   # well under GGG limits; shares budget with user's overlay
last = {"search": time.time(), "fetch": time.time()}   # a restart waits too
count = {"search": 0, "fetch": 0}


def wait_for(kind, headers=None):
    if headers:
        lim = headers.get("X-Rate-Limit-Ip", "")
        st = headers.get("X-Rate-Limit-Ip-State", "")
        for l, s in zip(lim.split(","), st.split(",")):
            if not l:
                continue
            cap, win, _ = map(int, l.split(":"))
            hits, _, pen = map(int, s.split(":"))
            if pen > 0:
                print(f"[{kind}] penalty {pen}s, sleeping", flush=True)
                time.sleep(pen + 5)
            elif hits >= cap - 3:
                print(f"[{kind}] near limit {hits}/{cap} in {win}s, sleeping {win}s", flush=True)
                time.sleep(win)
    dt = time.time() - last[kind]
    if dt < SPACING[kind]:
        time.sleep(SPACING[kind] - dt)


def req(kind, url, body=None):
    wait_for(kind)
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(url, data=data, headers={"User-Agent": UA, "Content-Type": "application/json"})
    for attempt in range(3):
        count[kind] += 1
        try:
            with urllib.request.urlopen(r, timeout=30) as resp:
                last[kind] = time.time()
                h = dict(resp.headers)
                out = json.loads(resp.read())
                wait_for(kind, h)  # back off pre-emptively if headers say we're close
                return out
        except urllib.error.HTTPError as e:
            last[kind] = time.time()
            if e.code == 429:
                ra = int(e.headers.get("Retry-After", "120"))
                print(f"429 on {kind}, sleeping {ra}s", flush=True)
                time.sleep(ra + 5)
                continue
            print(f"HTTP {e.code} on {kind}: {e.read()[:300]}", flush=True)
            return None
    return None


def search(map_filters, sort):
    q = {"query": {"status": {"option": "securable"},
                   "stats": [{"type": "and", "filters": []}],
                   "filters": {"type_filters": {"filters": {"category": {"option": "map.waystone"}}},
                               "trade_filters": {"filters": {"sale_type": {"option": "priced"}}},
                               "map_filters": {"filters": map_filters}}},
         "sort": sort}
    return req("search", f"{BASE}/search/poe2/{urllib.parse.quote(LEAGUE)}", q)


PROP = {"Item Rarity": "iir", "Pack Size": "pack", "Monster Effectiveness": "eff",
        "Monster Rarity": "rare", "Waystone Drop Chance": "wdc", "Revives Available": "revives",
        "Magic Monsters": "magic"}


def parse(r, tag):
    it = r["item"]
    d = {"tag": tag, "id": it["id"], "tier": int(re.search(r"Tier (\d+)", it["typeLine"]).group(1)),
         "rarity": it.get("rarity"), "corrupted": bool(it.get("corrupted")),
         "price": r["listing"]["price"], "account": r["listing"]["account"]["name"],
         "nmods": len(it.get("explicitMods", []))}
    for p in it.get("properties", []):
        name = re.sub(r"\[[^|\]]*\|([^\]]*)\]", r"\1", p["name"])
        if name in PROP and p.get("values"):
            d[PROP[name]] = int(re.sub(r"[^\d-]", "", p["values"][0][0]) or 0)
        elif name not in ("Monster Level",):
            d.setdefault("other", {})[name] = p.get("values")
    d["mods"] = [m["description"] for m in it.get("explicitMods", [])]
    return d


def fetch(ids, qid, tag, f):
    out = []
    for i in range(0, len(ids), 10):
        res = req("fetch", f"{BASE}/fetch/{','.join(ids[i:i+10])}?query={qid}")
        if not res:
            continue
        for r in res["result"]:
            if r:
                d = parse(r, tag)
                out.append(d)
                f.write(json.dumps(d) + "\n")
        f.flush()
    return out


T = {"map_tier": {"min": 15, "max": 15}}
# Highest threshold first: a floor can only fall as the threshold drops, so once a threshold sells
# for SKIP_EX or less every lower one does too, and its search + fetch are skipped.
# No no-filter search: totals are capped at 100,000 and a capped result is not reliably the cheapest.
LADDERS = [
    ("wdc", "map_bonus", (150, 135, 120)),
    ("iir", "map_iir", (80, 60)),
    ("eff", "map_magic_monsters", (55, 40)),
    ("rare", "map_rare_monsters", (60, 45, 30)),
    ("pack", "map_packsize", (30, 20)),
]
# ex per unit, as in analyze.py; update both from poe.ninja
RATE = {"exalted": 1.0, "divine": 331.9, "chaos": 331.9 / 18.34}
SKIP_EX = RATE["chaos"] * 1.05   # about 1 chaos: not worth listing on its own
NEW_PAGES = 5      # newest listings to fetch, 10 per request
MIN_LISTINGS = 5   # fewer than this is too thin to decide that lower thresholds can be skipped


def load(path):
    try:
        return [json.loads(l) for l in open(path, encoding="utf8")]
    except FileNotFoundError:
        return []


def median_ex(rows):
    p = sorted(d["price"]["amount"] * RATE[d["price"]["currency"]] for d in rows if d["price"]["currency"] in RATE)
    return statistics.median(p) if p else None


# A re-run with the same OUT resumes: anything already sampled is not requested again.
have = {}
for d in load(f"{OUT}/samples.jsonl"):
    have.setdefault(d["tag"], []).append(d)
try:
    floors = json.load(open(f"{OUT}/floors.json"))
except FileNotFoundError:
    floors = {}

with open(f"{OUT}/samples.jsonl", "a", encoding="utf8") as f:
    def floor(name, flt):
        if name in floors:
            return floors[name]
        s = search({**T, **flt}, {"price": "asc"})
        if not s:
            return None
        got = fetch(s["result"][:10], s["id"], f"floor:{name}", f) if s["result"] else []
        floors[name] = {"total": s["total"], "n": len(got), "median_ex": median_ex(got)}
        print(f"floor {name}: {floors[name]}", flush=True)
        json.dump(floors, open(f"{OUT}/floors.json", "w"), indent=1)
        return floors[name]

    # 1) newest-listed sample: a less price-biased view of what's on the market
    if "new_t15" not in have:
        s = search(T, {"indexed": "desc"})
        if s:
            print(f"newest T15: total {s['total']}", flush=True)
            fetch(s["result"][:NEW_PAGES * 10], s["id"], "new_t15", f)
    # 2) price floors at stat thresholds
    for stat, flt, steps in LADDERS:
        for i, n in enumerate(steps):
            r = floor(f"{stat}>={n}", {flt: {"min": n}})
            if r and r["n"] >= MIN_LISTINGS and r["median_ex"] and r["median_ex"] <= SKIP_EX:
                if steps[i + 1:]:
                    print(f"  {stat}>={n} is at 1 chaos or less, skipping {steps[i + 1:]}", flush=True)
                break
print(f"DONE, requests: {count}", flush=True)
