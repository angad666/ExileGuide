"""Rate-limit-aware PoE2 trade sampler for Precursor Tablets.

For every tablet base it records
  1. the newest listings (what is actually on the market, with mods, rolls, uses, rarity),
  2. the price floor of the base with no mod filter (white tablets are not searched, user 2026-12-21),
  3. the price floor of the base with each mod of its pool (poe2-data/tablet-mods.json),
  4. the floor of a few mods whose high rolls ask far more than low ones (HIGH_ROLLS),
Unique tablets are not researched (user, 2026-12-21). Instant Buyout listings only (status "securable", user rule 2026-12-21).
Floors fetch the FLOOR_N cheapest: there is no uses-remaining filter, and part-used tablets ask much less, so
analyze.py prices from the 10-use listings among them.

Usage: python sample.py <outdir> [newest_per_base]
Resumable: re-running with the same outdir skips searches already done (done.json).
Output: <outdir>/samples.jsonl (one listing per line, tagged) and <outdir>/totals.json.
"""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request

OUT = sys.argv[1]
NEWEST = int(sys.argv[2]) if len(sys.argv) > 2 else 50
LEAGUE = "Conquerors of Wraeclast"
UA = "tablet-research/0.1"
FLOOR_N = 20
# (base, stat, min roll): mods whose high rolls ask far more than their any-roll floor (checked 2026-12-21)
HIGH_ROLLS = [("Delirium Tablet", "explicit.stat_3836551197", 25),   # Simulacrum Splinter stack size 15-30%
              ("Delirium Tablet", "explicit.stat_3962960008", 25),   # Unique Bosses chance 15-30%
              ("Ritual Tablet", "explicit.stat_4219853180", 60),     # Favours are Omens 35-70%
              ("Ritual Tablet", "explicit.stat_120737942", 3)]       # of Prayers, 1-3 rerolls
BASE = "https://www.pathofexile.com/api/trade2"
HERE = os.path.dirname(os.path.abspath(__file__))
POOL = json.load(open(os.path.join(HERE, "..", "..", "poe2-data", "tablet-mods.json"), encoding="utf8"))
UNIQUES = ["Clear Skies", "Cruel Hegemony", "Forgotten By Time", "Freedom of Faith", "Mastered Domain",
           "Season of the Hunt", "The Grand Project", "Unforeseen Consequences", "Visions of Paradise",
           "Wraeclast Besieged"]
# GGG limits (2026-12): search 5/10s, 15/60s, 30/300s (30 min lockout), 600/6h; fetch 16/12s, 50/300s.
# Staying under the published rules is not enough: after repeated 429s GGG imposes 10-minute IP lockouts
# that come without rate-limit headers and trip sooner each time (2026-12-21, about every 8 searches at 14 s/8 s).
# So pace well below the rules, and slow down 1.5x after every 429.
SPACING = {"search": 30.0, "fetch": 15.0}
last = {"search": 0.0, "fetch": 0.0}
state = {"search": "", "fetch": ""}   # last X-Rate-Limit-Ip-State seen, logged to diagnose lockouts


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
            time.sleep(pen + 5)
        elif win <= 600 and hits >= cap - 2:
            log(f"[{kind}] near limit {hits}/{cap} in {win}s, sleeping {win}s")
            time.sleep(win)
        elif win > 600 and hits >= cap - 20:
            sys.exit(f"[{kind}] {hits}/{cap} used in the {win}s window; stopping, re-run later to resume")


def req(kind, url, body=None):
    dt = time.time() - last[kind]
    if dt < SPACING[kind]:
        time.sleep(SPACING[kind] - dt)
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
                time.sleep(ra + 5)
                for k in SPACING:
                    SPACING[k] = min(SPACING[k] * 1.5, 120.0)
                log(f"spacing now search {SPACING['search']:.0f}s, fetch {SPACING['fetch']:.0f}s")
                continue
            print(f"HTTP {e.code} on {kind}: {e.read()[:300]}", flush=True)
            return None
        except (urllib.error.URLError, TimeoutError) as e:
            print(f"network error on {kind}: {e}, retrying in 30s", flush=True)
            time.sleep(30)
    return None


def search(base, stat=None, name=None, sort=None, rarity="nonunique", vmin=None):
    f = {"id": stat, **({"value": {"min": vmin}} if vmin is not None else {})}
    q = {"status": {"option": "securable"}, "type": base,
         "filters": {"trade_filters": {"filters": {"sale_type": {"option": "priced"}}}},
         "stats": [{"type": "and", "filters": [f] if stat else []}]}
    if name:
        q["name"] = name
    else:   # uniques share the base type and some stats (e.g. Wraeclast Besieged): keep them out
        q["filters"]["type_filters"] = {"filters": {"rarity": {"option": rarity}}}
    return req("search", f"{BASE}/search/poe2/{urllib.parse.quote(LEAGUE)}",
               {"query": q, "sort": sort or {"price": "asc"}})


def clean(t):
    return re.sub(r"\[[^|\]]*\|([^\]]*)\]", r"\1", re.sub(r"\[([^|\]]*)\]", r"\1", t))


def parse(r, tag):
    it = r["item"]
    imp = " ".join(m["description"] for m in it.get("implicitMods", [])) if isinstance(
        (it.get("implicitMods") or [None])[0], dict) else " ".join(it.get("implicitMods", []))
    uses = re.search(r"(\d+) uses? remaining", imp)
    mods = []
    for m in it.get("explicitMods", []):
        if isinstance(m, dict):
            mods.append({"text": clean(m["description"]), "stat": m.get("hash", "").replace("stat.", ""),
                         "name": (m.get("mods") or [{}])[0].get("name"),
                         "tier": (m.get("mods") or [{}])[0].get("tier")})
        else:
            mods.append({"text": clean(m)})
    return {"tag": tag, "id": it["id"], "base": it.get("baseType") or it["typeLine"], "name": it.get("name") or "",
            "rarity": it.get("rarity"), "ilvl": it.get("ilvl"), "corrupted": bool(it.get("corrupted")),
            "uses": int(uses.group(1)) if uses else None, "price": r["listing"]["price"],
            "account": r["listing"]["account"]["name"], "indexed": r["listing"].get("indexed"), "mods": mods}


def fetch(ids, qid, tag, f):
    out = []
    for i in range(0, len(ids), 10):
        res = req("fetch", f"{BASE}/fetch/{','.join(ids[i:i + 10])}?query={qid}")
        for r in (res or {}).get("result", []):
            if r:
                d = parse(r, tag)
                out.append(d)
                f.write(json.dumps(d, ensure_ascii=False) + "\n")
        f.flush()
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    done_p, tot_p = f"{OUT}/done.json", f"{OUT}/totals.json"
    done = set(json.load(open(done_p))) if os.path.exists(done_p) else set()
    totals = json.load(open(tot_p)) if os.path.exists(tot_p) else {}

    jobs = []
    # white (Normal) tablets are not searched any more (user, 2026-12-21)
    for base, stat, vmin in HIGH_ROLLS:
        jobs.append((f"high|{base}|{stat}|{vmin}", dict(base=base, stat=stat, vmin=vmin), FLOOR_N))
    for base in POOL:
        jobs.append((f"new|{base}", dict(base=base, sort={"indexed": "desc"}), NEWEST))
        jobs.append((f"floor|{base}|-", dict(base=base), FLOOR_N))
    # unique tablets are not researched (user, 2026-12-21); UNIQUES stays listed for reference
    for base, mods in POOL.items():
        for stat in dict.fromkeys(m["stat"] for m in mods):
            jobs.append((f"floor|{base}|{stat}", dict(base=base, stat=stat), FLOOR_N))

    UBASE = {"Clear Skies": "Delirium Tablet", "Cruel Hegemony": "Overseer Tablet", "Forgotten By Time": "Expedition Tablet",
             "Freedom of Faith": "Ritual Tablet", "Mastered Domain": "Irradiated Tablet", "Season of the Hunt": "Overseer Tablet",
             "The Grand Project": "Irradiated Tablet", "Unforeseen Consequences": "Abyss Tablet",
             "Visions of Paradise": "Irradiated Tablet", "Wraeclast Besieged": "Breach Tablet"}

    todo = [j for j in jobs if j[0] not in done]
    print(f"{len(jobs)} searches in total, {len(todo)} to do", flush=True)
    with open(f"{OUT}/samples.jsonl", "a", encoding="utf8") as f:
        for n, (tag, kw, k) in enumerate(todo, 1):
            if tag.startswith("unique|"):
                kw["base"] = UBASE[kw["name"]]
            s = search(**kw)
            if s is None:
                continue
            got = fetch(s["result"][:k], s["id"], tag, f) if s["total"] else []
            totals[tag] = {"total": s["total"], "n": len(got)}
            done.add(tag)
            json.dump(totals, open(tot_p, "w"), indent=0)
            json.dump(sorted(done), open(done_p, "w"))
            log(f"[{n}/{len(todo)}] {tag}: total {s['total']} fetched {len(got)}  "
                f"search {state['search'].split(' ')[0]} fetch {state['fetch'].split(' ')[0]}")
    print("DONE", flush=True)


if __name__ == "__main__":
    main()
