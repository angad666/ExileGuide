"""Rate-limit-aware PoE2 trade sampler for waystones (T15/T16).
Writes data/samples.jsonl (one listing per line) and data/floors.json."""
import json, sys, time, re, urllib.request, urllib.parse, urllib.error

OUT = sys.argv[1]
LEAGUE = "Conquerors of Wraeclast"
UA = "waystone-research/0.1"
BASE = "https://www.pathofexile.com/api/trade2"
SPACING = {"search": 20.0, "fetch": 12.0}   # well under GGG limits; shares budget with user's overlay
last = {"search": 0.0, "fetch": 0.0}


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
floor_specs = [
    ("base", {}),
    ("wdc>=100", {"map_bonus": {"min": 100}}), ("wdc>=150", {"map_bonus": {"min": 150}}),
    ("wdc>=200", {"map_bonus": {"min": 200}}),
    ("iir>=40", {"map_iir": {"min": 40}}), ("iir>=60", {"map_iir": {"min": 60}}),
    ("iir>=80", {"map_iir": {"min": 80}}),
    ("rare>=30", {"map_rare_monsters": {"min": 30}}), ("rare>=45", {"map_rare_monsters": {"min": 45}}),
    ("rare>=60", {"map_rare_monsters": {"min": 60}}),
    ("eff>=25", {"map_magic_monsters": {"min": 25}}), ("eff>=40", {"map_magic_monsters": {"min": 40}}),
    ("eff>=55", {"map_magic_monsters": {"min": 55}}),
    ("pack>=20", {"map_packsize": {"min": 20}}), ("pack>=30", {"map_packsize": {"min": 30}}),
]

with open(f"{OUT}/samples.jsonl", "a", encoding="utf8") as f:
    floors = {}
    # 1) newest-listed sample: a less price-biased view of what's on the market
    for tier, pages in ((15, 10),):
        s = search({"map_tier": {"min": tier, "max": tier}}, {"indexed": "desc"})
        if s:
            print(f"newest T{tier}: total {s['total']}", flush=True)
            fetch(s["result"][:pages * 10], s["id"], f"new_t{tier}", f)
    # 2) price floors at stat thresholds (T15+)
    for name, flt in floor_specs:
        s = search({**T, **flt}, {"price": "asc"})
        if not s:
            continue
        got = fetch(s["result"][:10], s["id"], f"floor:{name}", f)
        floors[name] = {"total": s["total"], "n": len(got)}
        print(f"floor {name}: total {s['total']} fetched {len(got)}", flush=True)
        json.dump(floors, open(f"{OUT}/floors.json", "w"), indent=1)
print("DONE", flush=True)
