"""Price tablet mod COMBINATIONS with few trade searches (about 25, against ~270 for sample.py).

How it saves searches
  - Knock-out rounds: search a base for "at least one of these mods", cheapest first. Every mod seen on a cheap
    listing is capped at that price, so one search rules out several mods. Repeat with the mods not seen yet; the
    last one standing is the base's best league mod.
  - BEST: once a base's best mod is known to be worth far more than the rest, only tablets that have it are priced.
  - The trade site can filter by uses remaining (pseudo stat), so part-used tablets never use up a fetch.
  - "count" groups price a whole family at once (best league mod + any 2 good mods).
  - Every answer is cached in <outdir>/combos.json: re-running with the same outdir repeats nothing.

Usage: python combos.py <outdir>      prints a report, resumable
"""
import json, os, statistics, sys
import urllib.parse, urllib.request
import sample as S

sys.stdout.reconfigure(encoding="utf-8")
OUT = S.OUT
S.SPACING.update(search=30.0, fetch=30.0)   # 2027-01-02: a 10-minute fetch lockout came every ~15-20 fetches whatever the pace (12-30 s)
# League mods worth pricing per base, best first; everything else on that base was far cheaper (ranked 2027-01-02;
# Expedition, Ritual and Temple 2026-12-21). Only tablets that have one of them are priced (user rule).
# Remove a base here to have it ranked from scratch (new league or patch). [] = nothing worth pricing.
BEST = {"Abyss Tablet": [2722831300],                  # chance to lead to an Abyssal Depths
        "Breach Tablet": [],
        "Delirium Tablet": [900933517],                # increased Mirror Shards
        "Expedition Tablet": [3653794255],             # Surpassing chance for an additional Verisium Remnant
        "Overseer Tablet": [775597083, 3040603554],    # additional Azmeri Spirits, additional Strongboxes
        "Ritual Tablet": [4219853180],                 # Favours are Omens: the standard best mod (user)
        "Temple Tablet": [1940774881]}                 # additional Crystal from Vaal Beacons
REROLL = 120737942   # Ritual: reroll Favours additional times. A jackpot like the additional modifier (user)
EFF = 2065500219
USES = "pseudo.pseudo_number_of_uses_remaining"
st = lambda n: f"explicit.stat_{n}"
GOOD = {st(2065500219): "Effectiveness", st(4142653832): "Monster Rarity", st(3793155082): "Rare Monsters",
        st(2306002879): "Item Rarity", st(2777224821): "Waystones"}
JACKPOT, EXILED = st(588512487), st(3550168289)
IMPLICIT = {"Irradiated Tablet": 4041853756, "Breach Tablet": 2219129443, "Expedition Tablet": 1714888636,
            "Delirium Tablet": 3879011313, "Overseer Tablet": 3376302538, "Ritual Tablet": 3166002380,
            "Temple Tablet": 3035440454, "Abyss Tablet": 2369421690}
COMMON = set.intersection(*[{m["family"] for m in v} for v in S.POOL.values()])
LEAGUE_MODS = {b: {m["stat"]: f'{m["name"]}: {m["text"]}' for m in v if m["family"] not in COMMON}
               for b, v in S.POOL.items()}

os.makedirs(OUT, exist_ok=True)
CACHE_P, RATES_P = f"{OUT}/combos.json", f"{OUT}/rates.json"
cache = json.load(open(CACHE_P, encoding="utf8")) if os.path.exists(CACHE_P) else {}
if not os.path.exists(RATES_P):
    url = ("https://poe.ninja/poe2/api/economy/exchange/current/overview?type=Currency&league=" + urllib.parse.quote(S.LEAGUE))
    j = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": S.UA})))
    json.dump({l["id"]: l["primaryValue"] for l in j["lines"]}, open(RATES_P, "w"), indent=0)
DIV = {**json.load(open(RATES_P)), "divine": 1.0}
count = {"search": 0, "fetch": 0}


def any_of(stats, n=1):
    return {"type": "count", "value": {"min": n}, "filters": [{"id": s} for s in stats]}


def run(label, groups, base=None, spread=False):
    """Ten 10-use listings matching the stat groups: the cheapest, or spread over the 100 cheapest (more sellers)."""
    stats = [{"type": "and", "filters": [{"id": USES, "value": {"min": 10}}]}] + groups
    # Logged out, GGG refuses queries over a complexity limit (2027-01-02): 9 counted mods + uses fit only without the
    # rarity and sale-type filters. Uniques are dropped below instead; Instant Buyout listings always have a price.
    q = {"status": {"option": "securable"}, "stats": stats}
    # Exalted/chaos/divine prices only: the site sorts other currencies by its own rates and puts Orb of Chance asks
    # worth 2+ div among the "cheapest". One listing per seller, or a single seller can fill the page.
    q["filters"] = {"trade_filters": {"filters": {"price": {"option": "exalted_chaos_divine"}, "collapse": {"option": "true"}}}}
    if base:
        q["type"] = base
    else:
        q["filters"]["type_filters"] = {"filters": {"category": {"option": "map.tablet"}}}
    key = json.dumps(q, sort_keys=True)
    if key not in cache:
        r = S.req("search", f"{S.BASE}/search/poe2/{urllib.parse.quote(S.LEAGUE)}", {"query": q, "sort": {"price": "asc"}})
        if r is None:
            print(f"[{label}] refused or failed, skipped", flush=True)
            return None, []
        count["search"] += 1
        ids, got = r["result"], []
        ids = ids[::max(1, len(ids) // 10)][:10] if spread else ids[:10]
        for i in range(0, len(ids), 10):
            f = S.req("fetch", f"{S.BASE}/fetch/{','.join(ids[i:i + 10])}?query={r['id']}")
            count["fetch"] += 1
            got += [S.parse(x, label) for x in (f or {}).get("result", []) if x]
        cache[key] = {"label": label, "total": r["total"], "rows": got}
        json.dump(cache, open(CACHE_P, "w", encoding="utf8"), ensure_ascii=False)
    c = cache[key]
    rows = []
    for d in c["rows"]:
        v = DIV.get(d["price"]["currency"])
        if v and d["rarity"] != "Unique":
            rows.append({"div": d["price"]["amount"] * v, "base": next((b for b in IMPLICIT if b in d["base"]), d["base"]),
                         "stats": [m.get("stat") for m in d["mods"]], "uses": d["uses"], "mods": d["mods"]})
    rows.sort(key=lambda d: d["div"])
    print(f"[{label}] {c['total']} listed; cheapest {[round(d['div'], 2) for d in rows[:10]]}", flush=True)
    return c["total"], rows


def knockout(base, names):
    """Rank a base's mods by floor: {stat: 2nd-cheapest ask carrying it (an upper bound of the floor)}."""
    left, floor, rnd = dict(names), {}, 0
    while left and rnd < 6:
        rnd += 1
        ask = list(left)[:9]   # query complexity limit
        total, rows = run(f"{base} league mods, round {rnd}, {len(left)} left", [any_of(ask)], base, spread=len(ask) > 1)
        if not rows:
            break
        seen = {}
        for d in rows:
            for s in d["stats"]:
                if s in left:
                    seen.setdefault(s, []).append(d["div"])
        out = {s: p[1] for s, p in seen.items() if len(p) > 1} or {s: p[0] for s, p in seen.items()}
        if not out:
            print("  listings carry none of the searched stat ids: check tablet-mods.json", flush=True)
            break
        for s, p in sorted(out.items(), key=lambda kv: kv[1]):
            floor[s] = p
            print(f"    {p:5.2f} div  {left.pop(s)}", flush=True)
    return floor


def show(rows):
    for d in rows:
        print(f"    {d['div']:5.2f}  {d['base']}  {' + '.join(GOOD[x] for x in d['stats'] if x in GOOD)}", flush=True)


for base, names in LEAGUE_MODS.items():
    if not names:
        continue
    if base in BEST:
        tops = [st(n) for n in BEST[base]]
    else:
        knockout(base, names)
        print(f"{base}: ranked above, later rounds are worth more. Add the best to BEST and re-run.", flush=True)
        continue
    for top in tops:
        run(f"{base}: {names[top]}", [any_of([top])], base)
        show(run(f"{base}: {names[top]} + 2 good", [any_of([top]), any_of(GOOD, 2)], base)[1])
others = [s for s in GOOD if s != st(EFF)]
for base in ("Abyss Tablet", "Expedition Tablet"):   # is Effectiveness worth more than the other good mods?
    top = st(BEST[base][0])
    show(run(f"{base}: best + Effectiveness + 1 good", [{"type": "and", "filters": [{"id": top}, {"id": st(EFF)}]}, any_of(others)], base)[1])
show(run("Irradiated: 3 good", [any_of(GOOD, 3)], "Irradiated Tablet")[1])
show(run("Irradiated: Effectiveness + 2 good", [any_of([st(EFF)]), any_of(others, 2)], "Irradiated Tablet")[1])
show(run("Ritual: reroll Favours + 1 good", [any_of([st(REROLL)]), any_of(GOOD)], "Ritual Tablet")[1])
show(run("any base: additional modifier + 1 good", [any_of([JACKPOT]), any_of(GOOD)])[1])
for base in ("Irradiated Tablet", "Abyss Tablet", "Overseer Tablet", "Temple Tablet", "Delirium Tablet"):
    show(run(f"{base}: additional modifier + 1 good", [any_of([JACKPOT]), any_of(GOOD)], base)[1])
print("DONE, new requests:", count, flush=True)
