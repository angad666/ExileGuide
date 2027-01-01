import json, math, sys, statistics as st
D = sys.argv[1]
RATE = {"exalted": 1.0, "divine": 331.9, "chaos": 331.9 / 18.34}
rows, seen = [], set()
for line in open(f"{D}/samples.jsonl", encoding="utf8"):
    d = json.loads(line)
    c = d["price"]["currency"]
    if c not in RATE:
        continue
    d["ex"] = d["price"]["amount"] * RATE[c]
    for k in ("wdc", "iir", "rare", "eff", "pack", "revives"):
        d.setdefault(k, 0)
    d["key"] = d["id"]
    rows.append(d)
uniq = {}
for d in rows:
    uniq.setdefault(d["id"], d)
U = list(uniq.values())
print("rows", len(rows), "unique", len(U))
STATS = ["wdc", "iir", "rare", "eff", "pack"]

def summary(sel, name):
    p = sorted(d["ex"] for d in sel)
    if not p: return
    print(f"{name:12s} n={len(p):3d} min={p[0]:.1f} p25={p[len(p)//4]:.1f} med={st.median(p):.1f} p75={p[3*len(p)//4]:.1f} max={p[-1]:.0f}")

new = [d for d in U if d["tag"].startswith("new")]
summary([d for d in new if d["tier"] == 16], "new T16")
summary([d for d in new if d["tier"] == 15], "new T15")
print("\nstat distribution (newest listings, T15/16):")
for k in STATS + ["revives"]:
    v = sorted(d[k] for d in new)
    q = lambda f: v[min(len(v) - 1, int(f * len(v)))]
    print(f"  {k:7s} zero%={sum(1 for x in v if x == 0)/len(v):.0%} p50={q(.5)} p70={q(.7)} p80={q(.8)} p90={q(.9)} max={v[-1]}")
print("\nfloors (cheapest 10, T15+):")
for tag in sorted({d["tag"] for d in rows if d["tag"].startswith("floor")}):
    sel = [d for d in rows if d["tag"] == tag]
    summary(sel, tag[6:])

# OLS on log price
def ols(X, y):
    n, m = len(X), len(X[0])
    A = [[sum(X[i][a] * X[i][b] for i in range(n)) for b in range(m)] for a in range(m)]
    B = [sum(X[i][a] * y[i] for i in range(n)) for a in range(m)]
    for i in range(m):
        piv = max(range(i, m), key=lambda r: abs(A[r][i])); A[i], A[piv] = A[piv], A[i]; B[i], B[piv] = B[piv], B[i]
        for r in range(m):
            if r != i:
                f = A[r][i] / A[i][i]
                A[r] = [A[r][c] - f * A[i][c] for c in range(m)]; B[r] -= f * B[i]
    return [B[i] / A[i][i] for i in range(m)]

FEAT = {**{k: (lambda d, k=k: d[k]) for k in STATS},
        "t16": lambda d: 1.0 if d["tier"] == 16 else 0.0, "revives": lambda d: d["revives"]}
for name, sel in (("all unique", U), ("newest only", new)):
    # drop features that never vary in this sample (e.g. t16 in a T15-only run): they make the system singular
    feats = [k for k, fn in FEAT.items() if len({fn(d) for d in sel}) > 1]
    x = lambda d: [1.0] + [FEAT[k](d) for k in feats]
    y = [math.log(d["ex"]) for d in sel]
    b = ols([x(d) for d in sel], y)
    pred = [sum(bi * xi for bi, xi in zip(b, x(d))) for d in sel]
    ym = st.mean(y); r2 = 1 - sum((a - p) ** 2 for a, p in zip(y, pred)) / sum((a - ym) ** 2 for a in y)
    print(f"\nlog-price OLS ({name}, n={len(sel)}, R2={r2:.2f}):")
    for k, bi in zip(["const"] + feats, b):
        print(f"  {k:8s} {bi:+.4f}" + (f"   (x{math.exp(bi*10):.2f} per +10)" if k in STATS else ""))
json.dump(U, open(f"{D}/uniq.json", "w"))
