# T15 waystone stash regex (Conquerors of Wraeclast)

Paste into the stash or vendor search box (include the quotes). Each regex highlights a waystone if **any** one of its stats reaches the threshold.

## Top ~20% (use this one)

```
"ce: \+(9\d|\d\d\d)%|m rarity: \+(4[5-9]|[5-9]\d|\d\d\d)%|(r rarity|rare monsters): \+(4[5-9]|[5-9]\d)%|ss: \+(5[5-9]|[6-9]\d)%|ze: \+[3-9]\d%"
```

Matches any of: Waystone Drop Chance ≥ 90% · Item Rarity ≥ 45% · Monster Rarity (rare monsters) ≥ 45% · Monster Effectiveness ≥ 55% · Pack Size ≥ 30%.
143 characters. Matched 21 of 99 newly listed T15s.

## Top ~10% (stricter)

```
"ce: \+(1[1-9]\d|[2-9]\d\d)%|m rarity: \+([6-9]\d|\d\d\d)%|(r rarity|rare monsters): \+(4[5-9]|[5-9]\d)%|ss: \+(5[5-9]|[6-9]\d)%"
```

Matches any of: Waystone Drop Chance ≥ 110% · Item Rarity ≥ 60% · Monster Rarity ≥ 45% · Monster Effectiveness ≥ 55%.
129 characters. Matched 11 of 99 newly listed T15s.

The short anchors used in both are `ce:` for Drop Chance, `m rarity` for Item Rarity, `r rarity` for Monster Rarity, `ss:` for Effectiveness and `ze:` for Pack Size. They only match the waystone property lines (`Name: +N%`) and never the modifier lines; this was checked against 203 sampled T15 waystones. If GGG renames a property, fix its anchor here.

## What the market pays (2026-12-19, PoE2 trade API, T15, online sellers, 1 div = 270 ex = 19.7 chaos)

The table shows the median of the 10 cheapest listings that meet each threshold. Without any filter the floor is 1 ex.

| Stat | Threshold | Listings | Floor (median of 10 cheapest) |
|---|---|---|---|
| Waystone Drop Chance | ≥ 100% | 1,483 | 1 chaos |
| | ≥ 150% | 4 | ~1.1 div |
| Item Rarity | ≥ 40% | 965 | 1 chaos |
| | ≥ 60% | 57 | ~4 chaos |
| | ≥ 80% | 6 | ~1.3 div |
| Monster Effectiveness | ≥ 40% | 264 | 4 ex |
| | ≥ 55% | 23 | ~0.5 div |
| Monster Rarity | ≥ 45% | 448 | 1 chaos |
| | ≥ 60% | 215 | 1 chaos |
| Pack Size | ≥ 20% / ≥ 30% | 1,766 / 381 | 1 chaos |

How to read it: most decent T15s sell at the 1-chaos floor. The price only lifts at the high end of Item Rarity (60+), Monster Effectiveness (55+) and Waystone Drop Chance (150+). Monster Rarity and Pack Size never move the price above 1 chaos.

Weights used: each stat's value is read off its floor curve on a log scale, and the stat values are summed. The top 20% are the waystones whose total falls in the top fifth of 99 newly listed T15s. The regex is the combination of per-stat thresholds whose matches best agree with that top fifth (F1 score about 0.9 for both). A straight regression on asking prices didn't work (R² ≈ 0.2), because most sellers price whole tabs at "1 div" or "12 chaos".

## Re-running the research later in the league

The scripts are in `tools/waystone-research/` and need Python 3 only (no packages).

1. `python sample.py <outdir>`: samples T15 listings and the price floor at each threshold. It deliberately waits 20 s between searches and 12 s between fetches, and backs off when the rate-limit headers get close. The trade overlay shares the same per-IP limit: on the first run one 429 still occurred and it waited out a 10-minute cooldown. Don't run it while you are trading. Edit the floor thresholds in `floor_specs` and the league name in `LEAGUE` at the top.
2. `python analyze.py <outdir>`: prints the floor table and the stat distribution.
3. `python optimize.py <outdir> '<floor curves json>' 0.2`: prints the best OR-regexes. The curves are `{"stat": [[threshold, floor_ex], ...]}` taken from step 2. The 2026-12-19 curves were:
   `{"wdc":[[100,13.7],[150,307]],"iir":[[40,13.7],[60,55],[80,344]],"rare":[[30,3],[45,13.7],[60,13.7]],"eff":[[25,3],[40,4],[55,144]],"pack":[[20,13.7],[30,13.7]]}`

`analyze.py` has the chaos and divine rates hard-coded in `RATE`. Update them from poe.ninja before re-running.
