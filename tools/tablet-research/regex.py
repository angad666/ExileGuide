"""Build and test the stash regexes (PoE2 search box limit: 250 characters) for tablets: sell and farm per tablet type, plus travel and magic bases.

Usage: python regex.py [combos.json ...]   tests on random legal tablets, plus the listings in those files
Rules (user, 2027-01-02): sell = best league mod + 2 good mods, or a jackpot + 1 good mod (reroll Favours: always);
farm = best league mod + 1 good mod; travel = Irradiated with Waystones found, or Temple with the additional Crystal;
Breach (user, 2027-01-02, not priced): sell = Hiveblood + Wombgift quantity, or jackpot + 1 good mod or Hiveblood; farm = Hiveblood.
magic = worth regal + exalt instead of alchemy (magic.py): has the best league mod or a jackpot.
"""
import json, os, random, re, sys

sys.stdout.reconfigure(encoding="utf-8")
POOL = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "poe2-data", "tablet-mods.json"), encoding="utf8"))
EFF, MRAR, RAREM, IRAR, WS, JACK, REROLL = 2065500219, 4142653832, 3793155082, 2306002879, 2777224821, 588512487, 120737942
GOOD = (EFF, MRAR, RAREM, IRAR, WS)
BEST = {"Abyss Tablet": {2722831300: "l dep"}, "Delirium Tablet": {900933517: "ror sh"}, "Expedition Tablet": {3653794255: "l verisium r"},
        "Overseer Tablet": {775597083: "l azm", 3040603554: "l stro"},     # worded like cheap mods: some lookalikes
        "Ritual Tablet": {4219853180: "omens"}, "Temple Tablet": {1940774881: "l cry"}, "Irradiated Tablet": {}, "Breach Tablet": {}}
J, R = "m mod", "w re"
HIVE, WOMB, H, W = 2778285247, 472809816, "hiveb", "gifts f"      # Breach: increased Quantity of Hiveblood / Wombgifts


def tokens(base):
    """Short text for each good mod, unambiguous among the mods this base can roll (Abyss: Effectiveness also hits
    of Escalation, a decent Abyss mod)."""
    return {EFF: r"rs have 1\d" if base == "Breach Tablet" else "d eff", MRAR: "d mons" if base == "Expedition Tablet" else "r rar",
            RAREM: "f rare m" if base == "Breach Tablet" else "f rare", IRAR: "ms fo", WS: "es fo"}


def good(base, skip=None):
    t = [v for k, v in tokens(base).items() if k != skip]
    if "ms fo" in t and "es fo" in t:
        t = [x for x in t if not x.endswith("s fo")] + ["[me]s fo"]
    return "|".join(t)


def sell(base):
    typ, best = base.lower()[:-5].replace("ritual", "tual"), "|".join(BEST[base].values())   # Ritual is at the 250 limit
    jack = f"{J}|{R}" if base == "Ritual Tablet" else J
    if base == "Breach Tablet":   # (H and W) or (J and (good or H))
        g = good(base)
        return f'"{typ}" "{H}|{J}" "{H}|{g}" "{W}|{J}" "{W}|{H}|{g}"'
    if not best:
        return f'"{typ}" "{J}" "{good(base)}"'
    sure = f"{best}|{R}" if base == "Ritual Tablet" else best
    return " ".join([f'"{typ}"', f'"{jack}|{best}"', f'"{sure}|{good(base)}"'] + [f'"{jack}|{good(base, k)}"' for k in GOOD])


def farm(base):
    typ, best = base.lower()[:-5], "|".join(BEST[base].values())
    if base == "Breach Tablet":
        return f'"{typ}" "{H}"'
    if best:
        return f'"{typ}" "{best}" "{good(base)}"'
    return f'"{typ}" "d eff" "{good(base, EFF)}"' if base == "Irradiated Tablet" else None


ONE = "|".join(v for b, m in BEST.items() if b != "Overseer Tablet" for v in m.values())
OVER = "|".join(BEST["Overseer Tablet"].values())
TRAVEL = '"irradiated t|l cry" "es fo|temple t"'
MAGIC = f'"y: magic" "{J}|{R}|{H}|{ONE}|{OVER}" "{J}|{R}|{H}|{ONE}|overseer t"'


def truth(kind, base, rarity, s):
    g, b = len(s & set(GOOD)), bool(s & set(BEST[base]))
    if base == "Breach Tablet" and kind in ("sell", "farm"):
        return HIVE in s and (kind == "farm" or WOMB in s or JACK in s) or kind == "sell" and JACK in s and g >= 1
    if kind == "sell":
        return b and g >= 2 or JACK in s and (g >= 1 or b) or REROLL in s
    if kind == "farm":
        return b and g >= 1 or base == "Irradiated Tablet" and EFF in s and g >= 2
    if kind == "magic":
        return rarity == "Magic" and (b or JACK in s or REROLL in s or HIVE in s)
    return base == "Irradiated Tablet" and WS in s or 1940774881 in s


def match(rx, text):
    return all(re.search(t, text, re.I) for t in re.findall(r'"([^"]*)"', rx))


def text(base, rarity, lines):
    return "\n".join([f"Rarity: {rarity}", base, "Item Level: 79", "Adds something to a Map", "10 uses remaining", *lines,
                      "Can be used in a personal Map Device to add modifiers to a Map."])


def roll(t):
    t = re.sub(r"\((-?\d+)-(-?\d+)\)", lambda m: str(random.randint(*sorted(map(int, m.groups())))), t)
    if re.search(r"\b1 additional\b", t) and "random" not in t:      # the game writes "an additional Shrine"
        t = re.sub(r"(xes|sses|s)$", lambda m: {"xes": "x", "sses": "ss", "s": ""}[m.group()], t.replace("1 additional", "an additional"))
    return t


if __name__ == "__main__":
    random.seed(1)
    tests = []
    for _ in range(40000):
        base, rarity, ms = random.choice(list(POOL)), random.choice(("Magic", "Rare", "Rare")), []
        for gen in "PS":
            pool = [m for m in POOL[base] if m["gen"] == gen]
            key = [m for m in pool if int(m["stat"][14:]) in {*GOOD, JACK, REROLL, HIVE, WOMB, *BEST[base]}]
            for _ in range(random.choice((0, 1)) if rarity == "Magic" else 2):
                m = random.choice(key if key and random.random() < .5 else pool)   # valuable mods over-represented on purpose
                if m["family"] not in {x["family"] for x in ms}:
                    ms.append(m)
        tests.append(("random", base, rarity, {int(m["stat"][14:]) for m in ms}, [roll(m["text"]) for m in ms]))
    seen = set()
    for p in sys.argv[1:]:
        for v in json.load(open(p, encoding="utf8")).values():
            for d in v["rows"]:
                if d["id"] not in seen and d["rarity"] != "Unique" and all(m.get("stat") for m in d["mods"]):
                    seen.add(d["id"])
                    tests.append(("listing", next(b for b in POOL if b in d["base"]), d["rarity"],
                                  {int(m["stat"].split("_")[-1]) for m in d["mods"]}, [m["text"] for m in d["mods"]]))
    jobs = [(k, b, f(b)) for b in POOL for k, f in (("sell", sell), ("farm", farm)) if f(b)] + [("travel", None, TRAVEL), ("magic", None, MAGIC)]
    for kind, base, rx in jobs:
        print(f"\n{base or 'All types'}, {kind} ({len(rx)})\n{rx}")
        for src in ("random", "listing"):
            res = [(match(rx, text(t[1], t[2], t[4])), bool(truth(kind, *t[1:4])) and base in (None, t[1]), t) for t in tests if t[0] == src]
            miss, extra = [x for x in res if x[1] and not x[0]], [x for x in res if x[0] and not x[1]]
            print(f"  {src}: should match {sum(x[1] for x in res)} of {len(res)}, missed {len(miss)}, extra {len(extra)}")
            for x in (miss + extra)[:1]:
                print("     ", "MISSED" if x in miss else "EXTRA", x[2][1:3], x[2][4])
