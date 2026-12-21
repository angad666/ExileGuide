"""Turn a sample.py run into per-base, per-mod tablet values.

Usage: python analyze.py <outdir>
Writes <outdir>/tablet-values.json (what check.py reads) and prints a markdown report.
Currency rates come from poe.ninja at run time and are cached in <outdir>/rates.json.
"""
import json, os, statistics as st, sys, urllib.parse, urllib.request
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")
D = sys.argv[1]
LEAGUE = "Conquerors of Wraeclast"
HERE = os.path.dirname(os.path.abspath(__file__))
POOL = json.load(open(os.path.join(HERE, "..", "..", "poe2-data", "tablet-mods.json"), encoding="utf8"))

rp = f"{D}/rates.json"
if not os.path.exists(rp):
    url = ("https://poe.ninja/poe2/api/economy/exchange/current/overview?type=Currency&league="
           + urllib.parse.quote(LEAGUE))
    j = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "tablet-research/0.1"})))
    json.dump({l["id"]: l["primaryValue"] for l in j["lines"]}, open(rp, "w"), indent=0)
DIV = json.load(open(rp))                     # value of 1 unit in divines
EX = {k: v / DIV["exalted"] for k, v in DIV.items()}   # value of 1 unit in exalted
EX_PER_DIV, EX_PER_CHAOS = EX["divine"], EX["chaos"]


def ex(price):
    r = EX.get(price["currency"])
    return price["amount"] * r if r else None


def fmt(x):
    if x is None:
        return "–"
    if x >= EX_PER_DIV * 0.5:
        return f"{x / EX_PER_DIV:.2g} div"
    if x >= EX_PER_CHAOS:
        return f"{x / EX_PER_CHAOS:.2g} c"
    return f"{x:.2g} ex"


rows = [json.loads(l) for l in open(f"{D}/samples.jsonl", encoding="utf8")]
# a re-run search (sample.py after removing its tag from done.json) appends again: keep only its latest batch
latest = {}
for i, d in enumerate(rows):
    if i == 0 or rows[i - 1]["tag"] != d["tag"]:
        latest[d["tag"]] = i
rows = [d for i, d in enumerate(rows) if i >= latest[d["tag"]] and
        all(rows[j]["tag"] == d["tag"] for j in range(latest[d["tag"]], i))]
totals = json.load(open(f"{D}/totals.json"))
for d in rows:
    d["ex"] = ex(d["price"])
skipped = Counter(d["price"]["currency"] for d in rows if d["ex"] is None)
by_tag = defaultdict(list)
for d in rows:
    # uniques share the base type, so the base and mod searches return them too: price them separately
    if d["ex"] is not None and (d["rarity"] != "Unique" or d["tag"].startswith("unique|")):
        by_tag[d["tag"]].append(d)


def pick(tag):
    """The listings a price is taken from: the 10-use ones among the cheapest fetched (part-used tablets ask
    much less on Instant Buyout), or all of them when fewer than 3 have 10 uses (thin market)."""
    ds = by_tag.get(tag, [])
    full = [d for d in ds if d["uses"] == 10]
    return full if len(full) >= 3 else ds


def floor(tag):
    """Median of the 10 cheapest (10-use where possible)."""
    p = sorted(d["ex"] for d in pick(tag))[:10]
    return st.median(p) if p else None


def quick(tag):
    """3rd-cheapest ask: what the item realistically sells for fast (the median of 10 is close to
    the typical ask when only 10-20 are listed)."""
    p = sorted(d["ex"] for d in pick(tag))[:10]
    return p[min(2, (len(p) - 1) // 2)] if p else None   # never above the median when few are listed


def full_only(tag):
    ds = by_tag.get(tag, [])
    return sum(d["uses"] == 10 for d in ds) >= 3


names = {(b, m["stat"]): m for b, ms in POOL.items() for m in ms}
COMMON = set.intersection(*[{x["family"] for x in v} for v in POOL.values()])   # mods every tablet can roll
out = {"market": "securable", "rates": {"ex_per_div": EX_PER_DIV, "ex_per_chaos": EX_PER_CHAOS}, "bases": {}, "uniques": {}}
print(f"1 div = {EX_PER_DIV:.0f} ex, 1 chaos = {EX_PER_CHAOS:.1f} ex. Listings in unknown currencies skipped: {dict(skipped)}\n")

for base, mods in POOL.items():
    new = by_tag.get(f"new|{base}", [])
    bf = floor(f"floor|{base}|-")
    btot = totals.get(f"floor|{base}|-", {}).get("total")
    rar = Counter(d["rarity"] for d in new)
    uses = Counter(d["uses"] for d in new)
    newp = sorted(d["ex"] for d in new)
    print(f"## {base}\n")
    print(f"Listed: {btot}. Base floor (median of 10 cheapest, any mods): **{fmt(bf)}**. "
          f"Newest {len(new)}: median ask {fmt(st.median(newp)) if newp else '–'}, rarity {dict(rar)}, "
          f"uses {dict(sorted(uses.items(), key=lambda kv: (kv[0] is None, kv[0])))}.\n")
    res = []
    for stat in dict.fromkeys(m["stat"] for m in mods):
        tag = f"floor|{base}|{stat}"
        t = totals.get(tag)
        if not t:
            continue
        f = floor(tag)
        sel = by_tag.get(tag, [])
        m = names[(base, stat)]
        same = [x for x in mods if x["stat"] == stat]
        label = " / ".join(dict.fromkeys(x["name"] for x in same))
        res.append({"stat": stat, "mod": label, "text": " / ".join(dict.fromkeys(x["text"] for x in same)),
                    "gen": m["gen"], "specific": m["family"] not in COMMON,
                    "listed": t["total"], "n": len(sel), "floor_ex": f, "quick_ex": quick(tag),
                    "x_base": (f / bf) if (f and bf) else None,
                    "floor_uses": st.median([d["uses"] for d in sel if d["uses"]]) if sel else None,
                    "ten_use": full_only(tag)})
    res.sort(key=lambda r: (-(r["quick_ex"] or 0), -(r["floor_ex"] or 0)))
    print("| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |\n|---|---|---|---|---|")
    for r in res:
        thin = (" (thin)" if r["listed"] < 10 else "") + ("" if r["ten_use"] else " (part-used)")
        print(f"| {r['mod']}{' ★' if r['specific'] else ''} | {r['text']} | {r['listed']}{thin} | "
              f"{fmt(r['quick_ex'])} | {fmt(r['floor_ex'])} |")
    print()
    wt = f"white|{base}"
    print(f"White (Normal), {totals.get(wt, {}).get('total')} listed: quick sale **{fmt(quick(wt))}**, "
          f"median of 10 cheapest {fmt(floor(wt))}{'' if full_only(wt) else ' (part-used listings)'}.\n")
    out["bases"][base] = {"listed": btot, "floor_ex": bf, "quick_ex": quick(f"floor|{base}|-"), "newest_n": len(new), "rarity": dict(rar),
                          "newest_median_ex": st.median(newp) if newp else None,
                          "white": {"listed": totals.get(wt, {}).get("total"), "floor_ex": floor(wt), "quick_ex": quick(wt),
                                    "ten_use": full_only(wt)},
                          "high_rolls": [], "mods": res}

print("## High rolls\n\n| Base | Mod | Min roll | Listed | Quick sale | Median of 10 cheapest | Any roll (quick / median) |\n|---|---|---|---|---|---|---|")
for tag in sorted(t for t in totals if t.startswith("high|")):
    _, base, stat, vmin = tag.split("|")
    m = names.get((base, stat), {})
    anyt = f"floor|{base}|{stat}"
    h = {"stat": stat, "mod": m.get("name"), "text": m.get("text"), "min": float(vmin), "listed": totals[tag]["total"],
         "floor_ex": floor(tag), "quick_ex": quick(tag), "ten_use": full_only(tag)}
    if base in out["bases"]:
        out["bases"][base]["high_rolls"].append(h)
    print(f"| {base} | {m.get('name')}: {m.get('text')} | {vmin} | {h['listed']} | {fmt(h['quick_ex'])} | {fmt(h['floor_ex'])} | "
          f"{fmt(quick(anyt))} / {fmt(floor(anyt))} |")
print()

print("## Unique tablets\n\n| Unique | Listed | Quick sale | Median of 10 cheapest |\n|---|---|---|---|")
for tag in sorted(t for t in totals if t.startswith("unique|")):
    u = tag.split("|", 1)[1]
    f = floor(tag)
    out["uniques"][u] = {"listed": totals[tag]["total"], "floor_ex": f}
    out["uniques"][u]["quick_ex"] = quick(tag)
    print(f"| {u} | {totals[tag]['total']} | {fmt(quick(tag))} | {fmt(f)} |")
json.dump(out, open(f"{D}/tablet-values.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
