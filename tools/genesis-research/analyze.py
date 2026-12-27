"""What the cheapest listings with each mod cost, in exalted. Usage: python analyze.py <outdir> <ex per divine> <ex per chaos>
One seller's repeats count once (his cheapest). floor = 2nd cheapest seller (the cheapest is often a mistake or bait)."""
import collections, json, sys
sys.stdout.reconfigure(encoding="utf-8")
out, div, cha = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
RATE = {"exalted": 1, "divine": div, "chaos": cha}
tot = json.load(open(f"{out}/totals.json"))
by = collections.defaultdict(dict)
other = collections.Counter()
for l in open(f"{out}/samples.jsonl", encoding="utf8"):
    r = json.loads(l)
    p = r["price"]
    if p["currency"] not in RATE:
        other[p["currency"]] += 1
        continue
    v = p["amount"] * RATE[p["currency"]]
    by[r["tag"]][r["account"]] = min(v, by[r["tag"]].get(r["account"], 9e9))
rows = []
for t, x in tot.items():
    v = sorted(by[t].values())
    rows.append((v[1] if len(v) > 1 else (v[0] if v else 0), t, x["total"], v))
for f, t, n, v in sorted(rows, reverse=True):
    print(f"{t:34} listed {n:6}  floor {f:7.0f} ex  median of cheapest {v[len(v)//2] if v else 0:7.0f}  {[round(z) for z in v]}")
print("other currencies skipped:", dict(other))
