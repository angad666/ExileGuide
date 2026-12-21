"""Is this tablet worth something? Paste a tablet copied in game (Ctrl+C or Ctrl+Alt+C).

Usage:
  python check.py                 reads the clipboard
  python check.py item.txt        reads a file
  python check.py -               reads stdin
Values come from poe2-data/tablet-values.json (refresh with sample.py + analyze.py).
"""
import json, os, re, subprocess, sys

sys.stdout.reconfigure(encoding="utf-8")
HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "..", "poe2-data")
POOL = json.load(open(os.path.join(DATA, "tablet-mods.json"), encoding="utf8"))
VAL = json.load(open(os.path.join(DATA, "tablet-values.json"), encoding="utf8"))
EXD, EXC = VAL["rates"]["ex_per_div"], VAL["rates"]["ex_per_chaos"]
HIGH, WORTH = 0.5 * EXD, 4 * EXC          # verdict thresholds in exalted; user sells nothing under 4 chaos


def fmt(x):
    if x is None:
        return "?"
    return f"{x / EXD:.2g} div" if x >= 0.5 * EXD else f"{x / EXC:.2g} c" if x >= EXC else f"{x:.2g} ex"


def stem(w):
    if w.endswith(("sses", "xes")):
        return w[:-2]
    if w.endswith("ies"):
        return w[:-3] + "y"
    return w[:-1] if w.endswith("s") and not w.endswith("ss") else w


def key(t):
    """Number- and plural-free form of a mod line, so 'Map contains an additional Abyss' and the
    pool's 'Map contains 1 additional Abysses' compare equal."""
    t = t.lower().replace("reduced", "increased").replace("slower", "faster")
    t = re.sub(r"\([^)]*\)|[+-]?\d+(\.\d+)?|#|\b(an|a)\b", " ", t)
    t = re.sub(r"[^a-z ]", " ", t)
    return " ".join(stem(w) for w in t.split())


if len(sys.argv) > 1 and sys.argv[1] != "-":
    text = open(sys.argv[1], encoding="utf8").read()
elif len(sys.argv) > 1:
    text = sys.stdin.read()
else:
    text = subprocess.run(["powershell", "-NoProfile", "-Command", "Get-Clipboard -Raw"],
                          capture_output=True, text=True, encoding="utf8").stdout
lines = [l.strip() for l in text.replace("\r", "").split("\n") if l.strip()]
# magic names wrap the base ("Crystallised Delirium Tablet of the Antiquarian"); only look at the header lines
head = lines[:next((i for i, l in enumerate(lines) if l.startswith("---")), len(lines))]
base = next((b for l in head for b in POOL if b in l), None)
if not base:
    sys.exit("No tablet base found in the text. Copy the tablet in game with Ctrl+C and run again.")
rarity = next((l.split(":", 1)[1].strip() for l in lines if l.startswith("Rarity:")), "?")
uses = next((int(m.group(1)) for l in lines if (m := re.search(r"(\d+) uses? remaining", l))), None)
corrupted = any(l == "Corrupted" for l in lines)
B = VAL["bases"].get(base, {})
if VAL.get("market") != "securable":   # research run before 2026-12-21 searched in-person listings
    print("WARNING: these prices are from in-person trade listings, not Instant Buyout (the real 1.0 market):\n"
          "         they can be far too low. Re-run the research (sample.py now uses Instant Buyout).\n")
print(f"{rarity} {base}  ·  {uses if uses is not None else '?'} uses{'  ·  corrupted' if corrupted else ''}")
print(f"Cheapest {base}s of any rarity sell for about {fmt(B.get('quick_ex'))} ({B.get('listed')} listed).")
W = B.get("white") or {}
if W.get("quick_ex") is not None:
    print(f"White (Normal) {base}: about {fmt(W['quick_ex'])} quick sale, {fmt(W.get('floor_ex'))} median "
          f"({W.get('listed')} listed){'' if W.get('ten_use', True) else ', part-used listings'}.")

if rarity == "Unique":
    sys.exit("Unique tablets are not covered by this research: price-check it on trade.")

vals = {m["stat"]: m for m in B.get("mods", [])}
bykey = {}
for m in POOL[base]:
    bykey.setdefault(key(m["text"]), []).append(m)
hits = []
affix = None   # Ctrl+Alt+C puts '{ Suffix Modifier "of Worship" ... }' above each mod line
for l in lines:
    if l.startswith("{"):
        a = re.search(r'Modifier "([^"]+)"', l)
        affix = a.group(1) if a else None
        continue
    if l.endswith("(implicit)") or "uses remaining" in l:
        continue
    cands = bykey.get(key(re.sub(r"\s*\((crafted|desecrated|fractured)\)$", "", l)))
    if not cands:
        continue
    named = [c for c in cands if c["name"] == affix]
    # same wording on two mods (Overseer: of the Devoted vs of Worship): without the affix name,
    # assume the pricier one so a tablet is never undervalued
    m = named[0] if named else max(cands, key=lambda c: vals.get(c["stat"], {}).get("quick_ex") or 0)
    if len(cands) > 1 and not named:
        l += f"  (could be {' or '.join(c['name'] for c in cands)}: copy with Ctrl+Alt+C to tell)"
    v = vals.get(m["stat"], {})
    # a few mods ask far more at high rolls (analyze.py "high_rolls"): use that price when the roll qualifies
    num = re.search(r"-?\d+", l.split("  (could be")[0])
    x = int(num.group()) if num else (1 if re.search(r"\ban additional\b", l) else None)
    for h in sorted(B.get("high_rolls", []), key=lambda h: -h["min"]):
        if h["stat"] == m["stat"] and x is not None and x >= h["min"] and h.get("quick_ex") is not None:
            v = {**v, "quick_ex": h["quick_ex"], "floor_ex": h["floor_ex"], "listed": h["listed"],
                 "note": f"high roll ({h['min']:g}+) price"}
            break
    hits.append((v.get("quick_ex") or 0, l, m, v))
if not hits and rarity != "Normal":
    print("No explicit mods recognised (a normal tablet, or text the checker doesn't know).")
hits.sort(key=lambda h: -h[0])
for f, l, m, v in hits:
    tag = "HIGH " if f >= HIGH else "worth" if f >= WORTH else "  -  "
    thin = ", thin market" if (v.get("listed") or 0) < 10 else ""
    rng = re.search(r"\((-?\d+)-(-?\d+)\)", m["text"])
    roll = ""
    if rng and (num := re.search(r"-?\d+", l.split("  (could be")[0])):
        lo, hi, x = int(rng.group(1)), int(rng.group(2)), int(num.group())
        if lo != hi:
            roll = f", roll {round(100 * (x - lo) / (hi - lo))}% of range ({min(lo, hi)}-{max(lo, hi)})"
    print(f"  [{tag}] {l}\n          quick sale {fmt(v.get('quick_ex'))}, median of 10 cheapest {fmt(v.get('floor_ex'))}, "
          f"{v.get('listed', '?')} listed{thin}{roll}{', ' + v['note'] if v.get('note') else ''}")

top = hits[0][0] if hits else 0
good = [h for h in hits if h[0] >= WORTH]
wq = W.get("quick_ex") or 0
if rarity == "Normal" and W.get("quick_ex") is None:
    verdict = "White tablet: this data has no white-tablet price yet (re-run the research)."
elif rarity == "Normal":
    verdict = (f"White tablet: sells for about {fmt(wq)} as a crafting base. "
               + ("VALUABLE: do not vendor." if wq >= HIGH else "Worth listing." if wq >= WORTH else "Low value."))
elif top >= HIGH:
    verdict = "VALUABLE: do not vendor. Price-check it on trade (the prices above are for the mod alone)."
elif good:
    verdict = "Worth listing: at least one mod sells above the plain base."
else:
    verdict = f"Nothing special: no mod sells for more than {fmt(WORTH)} on this base."
if len(good) >= 2:
    verdict += f" It has {len(good)} mods that sell on their own, so check trade for that combination."
if uses is not None and uses < 10:
    verdict += f" Only {uses} uses left: expect proportionally less."
print("\n" + verdict)
