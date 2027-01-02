"""Magic tablets: is it better to keep the mods (regal + exalt) or to alchemy them (4 new random mods)?

Usage: python magic.py
Expected value of the finished rare in div, from the 2027-01-02 floors (poe2-data/tablet-values.md). The game does not publish
mod weights, so every answer is computed twice: all mods equally likely, and the valuable ones much rarer (RARE).
Orb costs (about 1 ex each) are ignored: they are the same size for both options.
"""
import itertools, json, os, sys

sys.stdout.reconfigure(encoding="utf-8")
POOL = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "poe2-data", "tablet-mods.json"), encoding="utf8"))
EFF, WS = 2065500219, 2777224821
GOOD = {EFF: "Effectiveness", 4142653832: "Monster Rarity", 3793155082: "Rare Monsters", 2306002879: "Item Rarity", WS: "Waystones"}
JACK, REROLL = 588512487, 120737942
NAME = {**GOOD, JACK: "Additional modifier", REROLL: "Reroll Favours"}
# best mod: (alone, + 2 good, + Effectiveness + 1 good); then additional modifier + 1 good; then a worthless tablet
BEST = {"Abyss Tablet": {2722831300: (.71, .82, 1.34)}, "Delirium Tablet": {900933517: (.36, .44, .44)},
        "Expedition Tablet": {3653794255: (1.26, 1.37, 4.0)}, "Overseer Tablet": {775597083: (2.0, 2.4, 3.0), 3040603554: (1.0, 1.09, 1.09)},
        "Ritual Tablet": {4219853180: (.46, .55, .55)}, "Temple Tablet": {1940774881: (.71, .71, .71)}}
JACKPOT = {"Abyss Tablet": 3.1, "Delirium Tablet": 2.0, "Irradiated Tablet": 1.48, "Overseer Tablet": .44, "Temple Tablet": .44,
           "Breach Tablet": .38, "Ritual Tablet": .35, "Expedition Tablet": .3}
JUNK = {"Abyss Tablet": .1, "Delirium Tablet": .15, "Ritual Tablet": .08}
RARE = {JACK: .1, REROLL: .15, 775597083: .15, 3040603554: .25, 1940774881: .4, 900933517: .4}   # rough, from listing counts


def value(base, s):
    g, v = len(s & set(GOOD)), JUNK.get(base, .03)
    for m, (alone, two, eff) in BEST.get(base, {}).items():
        if m in s:
            v = max(v, eff if EFF in s and g >= 2 else two if g >= 2 else alone)
    if base == "Irradiated Tablet" and EFF in s and g >= 3:
        v = max(v, .27)
    if JACK in s:
        v = max(v, JACKPOT[base] if g else JACKPOT[base] * .7)
    if REROLL in s:
        v = max(v, 9.0)
    return v


def draws(pool, k, w, fams):
    """Every way to add k mods in turn, one per family: (probability, ids, families)."""
    if k <= 0:
        yield 1.0, frozenset(), fams
        return
    opts = [(w.get(i, 1), i, f) for i, f in pool if f not in fams]
    tot = sum(o[0] for o in opts)
    for x, i, f in opts:
        for p, ids, ff in draws(pool, k - 1, w, fams | {f}):
            yield x / tot * p, ids | {i}, ff


def ev(base, start, w):
    """Exact expected value after filling to 2 prefixes + 2 suffixes."""
    have = frozenset(int(m["stat"][14:]) for m in start)
    side = {g: [(int(m["stat"][14:]), m["family"]) for m in POOL[base] if m["gen"] == g] for g in "PS"}
    need = {g: 2 - sum(m["gen"] == g for m in start) for g in "PS"}
    matter = set(GOOD) | {JACK, REROLL} | set(BEST.get(base, {}))
    def outcomes(g):       # merge outcomes that only differ in worthless mods
        d = {}
        for p, ids, _ in draws(side[g], need[g], w, frozenset(m["family"] for m in start)):
            d[ids & matter] = d.get(ids & matter, 0) + p
        return d.items()
    suf = list(outcomes("S"))
    return sum(p * q * value(base, have | a | b) for a, p in outcomes("P") for b, q in suf)


if __name__ == "__main__":
    for base, pool in POOL.items():
        alch = [ev(base, [], w) for w in ({}, RARE)]
        print(f"\n{base}: alchemy = {alch[0]:.2f} div (valuable mods rarer: {alch[1]:.2f})")
        kinds = {}
        for m in pool:
            i = int(m["stat"][14:])
            kinds.setdefault(NAME.get(i) or ("BEST " + m["text"][:45] if i in BEST.get(base, {}) else "junk " + m["gen"]), m)
        pre, suf = ([k for k, m in kinds.items() if m["gen"] == g] for g in "PS")
        out = []
        for c in [(p,) for p in pre] + [(s,) for s in suf] + list(itertools.product(pre, suf)):
            k = [ev(base, [kinds[x] for x in c], w) for w in ({}, RARE)]
            out.append((min(k[0] / alch[0], k[1] / alch[1]), max(k[0] / alch[0], k[1] / alch[1]), k, " + ".join(c)))
        for lo, hi, k, n in sorted(out, reverse=True):
            if lo > .95 or len(n.split(" + ")) == 1:
                print(f"   {'KEEP ' if lo > 1.15 else 'close' if hi > 1.0 else 'alch '} {lo:5.2f}-{hi:5.2f}x  {k[0]:.2f} / {k[1]:.2f}  {n}")
