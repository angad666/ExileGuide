"""Build the sell / farm / travel stash regexes for tablets and test them.

Usage: python regex.py [combos.json ...]   tests on random legal tablets, plus the listings in those files
Rules (user, 2027-01-02): sell = best league mod + 2 good mods, or a jackpot + 1 good mod; farm = best league mod
+ 1 good mod; travel = Irradiated with Waystones found, or Temple with the additional Crystal.
"""
import json, os, random, re, sys

sys.stdout.reconfigure(encoding="utf-8")
POOL = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "poe2-data", "tablet-mods.json"), encoding="utf8"))
# token: shortest text found in only that mod ("s have 1\d" also hits Abyss "of Escalation" and a Breach mod: harmless)
GOOD = {2065500219: r"s have 1\d", 4142653832: "d monster r", 3793155082: "f rare m", 2306002879: "ms found", 2777224821: "es found"}
BEST = {2722831300: "l dep", 900933517: "ror sh", 3653794255: "l verisium r", 4219853180: "omens", 1940774881: "l cry"}
OVER = {775597083: "l azm", 3040603554: "l strongb"}      # same wording as cheap mods on every base: need "overseer t"
JACK = {588512487: "m modi", 120737942: "w rer"}
L, OV, J = "|".join(BEST.values()), "|".join(OVER.values()), "|".join(JACK.values())


def good(skip=None):
    t = [v for k, v in GOOD.items() if k != skip]
    if "ms found" in t and "es found" in t:
        t = [x for x in t if not x.endswith("s found")] + ["[me]s found"]
    return "|".join(t)


TWO = " ".join(f'"{good(k)}"' for k in GOOD)              # at least 2 of 5 = every group of 4 has one
REGEX = {"sell, best mod + 2 good": f'"{L}" {TWO}',
         "sell, jackpot + 1 good": f'"{J}" "{L}|{good()}"',
         "sell, Overseer": f'"overseer t" "{OV}" {TWO}',
         "farm": f'"{L}|{OV}" "{L}|overseer t" "{good()}"',
         "travel": '"irradiated t|l cry" "es found|temple t"'}


def truth(base, s):
    g, l, o, j = len(s & set(GOOD)), bool(s & set(BEST)), bool(s & set(OVER)), bool(s & set(JACK))
    return {"sell, best mod + 2 good": l and g >= 2, "sell, jackpot + 1 good": j and (g >= 1 or l),
            "sell, Overseer": o and g >= 2, "farm": (l or o) and g >= 1,
            "travel": base == "Irradiated Tablet" and 2777224821 in s or 1940774881 in s}


def match(rx, text):
    return all(re.search(t, text, re.I) for t in re.findall(r'"([^"]*)"', rx))


def roll(text):
    t = re.sub(r"\((-?\d+)-(-?\d+)\)", lambda m: str(random.randint(*sorted(map(int, m.groups())))), text)
    if re.search(r"\b1 additional\b", t):                 # the game writes "an additional Shrine"
        t = re.sub(r"(xes|sses|s)$", lambda m: {"xes": "x", "sses": "ss", "s": ""}[m.group()], t.replace("1 additional", "an additional")) if "random" not in t else t
    return t


if __name__ == "__main__":
    random.seed(1)
    tests = []
    for _ in range(40000):
        base = random.choice(list(POOL)); ms = []
        for gen in "PS":
            pool = [m for m in POOL[base] if m["gen"] == gen]
            for m in random.sample(pool, min(len(pool), random.choice((1, 2, 2)))):
                if m["family"] not in {x["family"] for x in ms}:
                    ms.append(m)
        tests.append(("random", base, {int(m["stat"][14:]) for m in ms}, [roll(m["text"]) for m in ms]))
    seen = set()
    for p in sys.argv[1:]:
        for v in json.load(open(p, encoding="utf8")).values():
            for d in v["rows"]:
                if d["id"] not in seen and d["rarity"] != "Unique" and all(m.get("stat") for m in d["mods"]):
                    seen.add(d["id"])
                    tests.append(("listing", next(b for b in POOL if b in d["base"]),
                                  {int(m["stat"].split("_")[-1]) for m in d["mods"]}, [m["text"] for m in d["mods"]]))
    for name, rx in REGEX.items():
        print(f"\n{name}  ({len(rx)} characters)\n{rx}")
        for kind in ("random", "listing"):
            T = [t for t in tests if t[0] == kind]
            r = [(match(rx, "\n".join([t[1]] + t[3])), bool(truth(t[1], t[2])[name]), t) for t in T]
            miss, extra = [x for x in r if x[1] and not x[0]], [x for x in r if x[0] and not x[1]]
            print(f"  {kind}: {len(T)} tablets, should match {sum(x[1] for x in r)}, missed {len(miss)}, extra {len(extra)}")
            for x in (miss + extra)[:2]:
                print("     ", "MISSED" if x in miss else "EXTRA", x[2][1], x[2][3])
