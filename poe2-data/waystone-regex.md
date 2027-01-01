# T15 waystone stash regex (Conquerors of Wraeclast)

Paste into the stash or vendor search box (include the quotes). Each regex highlights a waystone if **any** one of its stats reaches the threshold.
Last researched **2027-01-01**, on **Instant Buyout** asking prices. The December runs used in-person listings and are superseded.

## Travel maps (the old "top ~20%", kept on purpose)

```
"ce: \+[1-9]\d\d%|m rarity: \+([6-9]\d|\d\d\d)%|ss: \+(5[5-9]|[6-9]\d|\d\d\d)%"
```

Matches any of: Waystone Drop Chance ≥ 100% · Item Rarity ≥ 60% · Monster Effectiveness ≥ 55%. Matched 30 of the 50 newest T15s, so it is no longer a top fifth.
The re-priced top fifth (Drop Chance ≥ 120 · Item Rarity ≥ 80 · Effectiveness ≥ 40) highlighted too few waystones for travel maps.

## Top ~10%

```
"ce: \+(13[5-9]|1[4-9]\d|[2-9]\d\d)%|m rarity: \+([89]\d|\d\d\d)%|ss: \+([4-9]\d|\d\d\d)%"
```

Matches any of: Waystone Drop Chance ≥ 135% · Item Rarity ≥ 80% · Monster Effectiveness ≥ 40%. Each is listed from about 2 chaos.
Matched 4 of the 50 newest T15s.

## Worth selling one by one (roughly 5 chaos and up)

```
"ce: \+(1[4-9]\d|[2-9]\d\d)%|m rarity: \+(7[5-9]|[89]\d|\d\d\d)%|ss: \+([5-9]\d|\d\d\d)%"
```

Matches any of: Waystone Drop Chance ≥ 140% · Item Rarity ≥ 75% · Monster Effectiveness ≥ 50%. Matched 1 of the 50 newest T15s.
Loosened on 2027-01-01 from 150 / 80 / 55, whose measured floors are 18 / 11 / 15 chaos. The ~5 chaos figure is read off between the measured floors, not searched.

How the three are used: sell what this one highlights, then farm what is left in the top ~10%, then use what is left in the travel regex.

The short anchors are `ce:` for Drop Chance, `m rarity` for Item Rarity, `r rarity` for Monster Rarity, `ss:` for Effectiveness and `ze:` for Pack Size. They only match the waystone property lines (`Name: +N%`), never the modifier lines. Checked 2027-01-01: each regex matches exactly its thresholds for every value 0–999 and hits 0 of the 216 modifier lines sampled. If GGG renames a property, fix its anchor here.

## What the market asks (2027-01-01, T15, Instant Buyout, 1 div = 331.9 ex = 18.34 chaos)

Median of the 10 cheapest listings that meet each threshold.

| Stat | Threshold | Listings | Floor |
|---|---|---|---|
| Waystone Drop Chance | ≥ 100% | 100,000+ | 2 ex |
| | ≥ 120% | 100,000+ | 1 chaos |
| | ≥ 135% | 50,596 | 3 chaos |
| | ≥ 150% | 3,639 | 18 chaos (~1 div) |
| | ≥ 200% | 0 | – |
| Item Rarity | ≥ 60% | 21,040 | 13 ex |
| | ≥ 80% | 915 | 11 chaos |
| Monster Effectiveness | ≥ 25% | 100,000+ | 3 ex |
| | ≥ 40% | 91,330 | 2 chaos |
| | ≥ 55% | 15,550 | 15 chaos |
| Monster Rarity | ≥ 60% | 57,588 | 1 chaos |
| Pack Size | ≥ 30% | 76,913 | 1 chaos |

- Monster Rarity and Pack Size don't lift the floor above 1 chaos at the thresholds tested, so they are in none of the regexes.
- These are asking prices, not sales. Waystones with several good stats are asked well above these single-stat floors.
- The site caps totals at 100,000, and a capped result is not reliably the cheapest: a search with no stat filter showed 1 chaos while Drop Chance ≥ 100% showed 1–2 ex. Treat floors on the 100,000+ rows as "at most".
- The sample of newest listings is small (50, and 39 of them from 3 sellers), so "20%" and "10%" are approximate. The thresholds rest mainly on the floors. Against the price model's own top fifth and top tenth the 120 / 80 / 40 and 135 / 80 / 40 thresholds score F1 1.00 and 0.67.

## Re-running the research later in the league

The scripts are in `tools/waystone-research/` and need Python 3 only (no packages). Use a new `<outdir>` for each research date.

1. `python sample.py <outdir>`: samples the 50 newest T15 listings and the price floors. Update `RATE` in `sample.py` and `analyze.py` first. poe.ninja's exchange API (`/poe2/api/economy/exchange/current/overview?league=...&type=Currency`) gives the exact values under `core.rates`. It shares the per-IP limit with the trade overlay, so don't price-check meanwhile. It saves requests in three ways:
   - It tries each stat's highest threshold first and skips the lower ones once a floor is at 1 chaos or less.
   - It doesn't fetch listings for an empty search.
   - Run again with the same `<outdir>`, it resumes and doesn't repeat finished searches.
   A full run is at most 13 searches, or 10 if prices look like today's (it used to be 16).
2. `python analyze.py <outdir>`: prints the floor table and the stat distribution.
3. `python optimize.py <outdir> '<floor curves json>' 0.2`: prints the best OR-regexes (0.1 for the top 10%). The curves are `{"stat": [[threshold, floor_ex], ...]}` taken from step 2.
   - 2027-01-01: `{"wdc":[[100,2],[120,18.1],[135,54.3],[150,325.7]],"iir":[[60,13],[80,199]],"rare":[[60,18.1]],"eff":[[25,3],[40,36.2],[55,271.5]],"pack":[[30,18.1]]}`
   - With a small sample it over-fits. Prefer thresholds whose own floor is high over the best F1.

The December versions (in-person prices) are in this file's git history.
