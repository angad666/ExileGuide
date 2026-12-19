"""Find a PoE2 stash-search regex (OR of per-stat thresholds) that best selects the
top 20% of T15 waystones by price-model score. Weights given as log-ex per stat point."""
import json, sys, itertools, math
D = sys.argv[1]
CURVE = json.loads(sys.argv[2])      # {"wdc":[[x,price_ex],..],..} floor curves
TOP = float(sys.argv[3]) if len(sys.argv) > 3 else 0.2
U = [d for d in json.load(open(f"{D}/uniq.json")) if d["tier"] == 15]
pop = [d for d in U if d["tag"].startswith("new")] or U
def lf(k, x):
    pts = [(0, 1.0)] + CURVE[k]
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        if x <= x1:
            return math.log(y0) + (math.log(y1) - math.log(y0)) * (x - x0) / (x1 - x0)
    (x0, y0), (x1, y1) = pts[-2], pts[-1]
    return math.log(y1) + (math.log(y1) - math.log(y0)) / (x1 - x0) * (x - x1)
score = lambda d: sum(lf(k, d.get(k, 0)) for k in CURVE)
cut = sorted((score(d) for d in pop), reverse=True)[max(0, int(len(pop) * TOP) - 1)]
print(f"population n={len(pop)}  score cutoff (top {TOP:.0%}) = {cut:.3f}")

ANCHOR = {"wdc": "ce: \\+", "iir": "m rarity: \\+", "rare": "r rarity: \\+",
          "eff": "ss: \\+", "pack": "ze: \\+"}

def rng(lo):
    return "\\d" if lo == 0 else ("9" if lo == 9 else f"[{lo}-9]")

def ge(n):
    """compact regex for integers n..999 (number is delimited by '+' and '%')"""
    s = str(n); L = len(s); parts = []
    for i in range(L):
        d = int(s[i]); rest = s[i+1:]
        if i == 0 and L > 1 and all(c == "0" for c in rest):
            parts.append(rng(d) + "\\d" * (L - 1)); break
        if i == L - 1:
            parts.append(s[:i] + rng(d)); break
        if all(c == "0" for c in rest):
            parts.append(s[:i] + rng(d) + "\\d" * (L - i - 1)); break
        if d < 9:
            parts.append(s[:i] + rng(d + 1) + "\\d" * (L - i - 1))
    parts.reverse()
    if L < 3:
        parts.append("\\d" * (L + 1) if L == 2 else "\\d\\d+")
    return "(" + "|".join(parts) + ")" if len(parts) > 1 else parts[0]

def rule_re(k, n): return ANCHOR[k] + ge(n) + "%"

vals = {k: sorted({d.get(k, 0) for d in pop if d.get(k, 0) > 0}) for k in ANCHOR}
cands = []
for k in ANCHOR:
    step = 10 if k == "wdc" else 5
    for n in sorted({(v // step) * step for v in vals[k] if v >= step}):
        hit = frozenset(i for i, d in enumerate(pop) if d.get(k, 0) >= n)
        if 0 < len(hit) <= 0.6 * len(pop):
            cands.append((k, n, hit))
pos = frozenset(i for i, d in enumerate(pop) if score(d) >= cut)

def f1(hit):
    tp = len(hit & pos)
    if tp == 0: return 0, 0, 0
    p, r = tp / len(hit), tp / len(pos)
    return 2 * p * r / (p + r), p, r

best = []
for size in (1, 2, 3, 4):
    for combo in itertools.combinations(cands, size):
        if len({c[0] for c in combo}) < size: continue
        hit = frozenset().union(*[c[2] for c in combo])
        f, p, r = f1(hit)
        best.append((f, p, r, len(hit) / len(pop), combo))
best.sort(key=lambda t: -t[0])
seen = 0
for f, p, r, frac, combo in best[:15]:
    rx = '"' + "|".join(rule_re(k, n) for k, n, _ in combo) + '"'
    print(f"F1={f:.2f} prec={p:.2f} rec={r:.2f} match={frac:.0%}  " +
          " OR ".join(f"{k}>={n}" for k, n, _ in combo) + f"  len={len(rx)}\n    {rx}")
