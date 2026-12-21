# T15 waystone stash regex (Conquerors of Wraeclast)

> **Warning (2026-12-21): these prices come from in-person ("online") trade listings, not Instant Buyout.** In 1.0 the real
> market is Instant Buyout (e.g. white Delirium tablets: 107 in person, many cheap and days old, vs 1,714 Instant Buyout at
> ~170 ex for 10 uses). Treat the numbers below as unreliable until the research is re-run; the samplers now use Instant Buyout.

Paste into the stash or vendor search box (include the quotes). Each regex highlights a waystone if **any** one of its stats reaches the threshold.
Last researched **2026-12-20** (first run 2026-12-19, see the bottom).

## Top ~20% (use this one)

```
"ce: \+[1-9]\d\d%|m rarity: \+([6-9]\d|\d\d\d)%|ss: \+(5[5-9]|[6-9]\d|\d\d\d)%"
```

Matches any of: Waystone Drop Chance ≥ 100% · Item Rarity ≥ 60% · Monster Effectiveness ≥ 55%.
79 characters. Matched 18 of 90 newly listed T15s (F1 0.89 against the top fifth).

## Top ~10% (stricter)

```
"ce: \+(1[2-9]\d|[2-9]\d\d)%|m rarity: \+([6-9]\d|\d\d\d)%|ss: \+(5[5-9]|[6-9]\d|\d\d\d)%"
```

Matches any of: Waystone Drop Chance ≥ 120% · Item Rarity ≥ 60% · Monster Effectiveness ≥ 55%.
90 characters. Matched 6 of 90 newly listed T15s (F1 0.80 against the top tenth).

## Worth selling one by one (~0.4 div and up)

```
"ce: \+(1[5-9]\d|[2-9]\d\d)%|m rarity: \+([89]\d|\d\d\d)%|ss: \+(5[5-9]|[6-9]\d|\d\d\d)%"
```

Matches any of: Waystone Drop Chance ≥ 150% · Item Rarity ≥ 80% · Monster Effectiveness ≥ 55%. These are the only thresholds whose cheapest listings are well above 1 chaos. They are rare: none of the 90 newest T15s had one.

The short anchors are `ce:` for Drop Chance, `m rarity` for Item Rarity, `r rarity` for Monster Rarity, `ss:` for Effectiveness and `ze:` for Pack Size. They only match the waystone property lines (`Name: +N%`), never the modifier lines. Checked 2026-12-20: each regex matches exactly its thresholds for every value 0–999, hits 0 of 1,030 modifier lines and agrees with the thresholds on all 199 sampled T15 waystones. If GGG renames a property, fix its anchor here.

## What the market pays (2026-12-20, PoE2 trade API, T15, online sellers, 1 div = 302.6 ex = 22.5 chaos)

The table shows the median of the 10 cheapest listings that meet each threshold. Without any filter the floor is 1 ex.

| Stat | Threshold | Listings | Floor (median of 10 cheapest) | 2026-12-19 |
|---|---|---|---|---|
| Waystone Drop Chance | ≥ 100% | 2,610 | 1 chaos | 1 chaos |
| | ≥ 150% | 4 | ~1.05 div | ~1.1 div |
| | ≥ 200% | 0 | – | – |
| Item Rarity | ≥ 40% | 1,647 | ~9 ex | 1 chaos |
| | ≥ 60% | 132 | ~1 chaos | ~4 chaos |
| | ≥ 80% | 4 | ~1.1 div | ~1.3 div |
| Monster Effectiveness | ≥ 25% | 2,492 | 3 ex | 3 ex |
| | ≥ 40% | 392 | 1 chaos | 4 ex |
| | ≥ 55% | 34 | ~0.4 div | ~0.5 div |
| Monster Rarity | ≥ 30% | 2,522 | 5 ex | 3 ex |
| | ≥ 45% / ≥ 60% | 690 / 329 | 1 chaos | 1 chaos |
| Pack Size | ≥ 20% / ≥ 30% | 2,758 / 514 | 1 chaos | 1 chaos |

How to read it: about twice as many waystones are listed as yesterday, and the mid-range has sunk to the 1-chaos floor. Item Rarity 60% now sells for about 1 chaos, down from about 4. Real prices remain only for Item Rarity 80+, Drop Chance 150+ and Effectiveness 55+ (the third regex). Monster Rarity and Pack Size never lift the price above 1 chaos, so neither is in today's regexes. Yesterday's top-20% regex keyed on them and matched 33 of today's 90 waystones (37%), far more than a fifth.

Weights used: each stat's value is read off its floor curve on a log scale, and the stat values are summed. The top 20% are the waystones whose total falls in the top fifth of the newest T15 listings. The regex is the combination of per-stat thresholds whose matches best agree with that group (F1 score). The optimizer's best top-20% regex today was Drop Chance ≥ 100 alone. Item Rarity ≥ 60 and Effectiveness ≥ 55 were added because they don't change the sample score (no sampled waystone reached them) and they catch the valuable rare cases. A straight regression on asking prices still doesn't work (R² 0.03–0.32), because most sellers price whole tabs at round numbers.

## Re-running the research later in the league

The scripts are in `tools/waystone-research/` and need Python 3 only (no packages).

1. `python sample.py <outdir>`: samples T15 listings and the price floor at each threshold. It deliberately waits 20 s between searches and 12 s between fetches, and backs off when the rate-limit headers get close. The trade overlay shares the same per-IP limit, and both runs so far hit one 429 and waited out a 10-minute cooldown. Don't run it while you are trading. Edit the floor thresholds in `floor_specs` and the league name in `LEAGUE` at the top.
2. `python analyze.py <outdir>`: prints the floor table and the stat distribution. Update the chaos and divine rates in `RATE` first. poe.ninja's exchange API (`/poe2/api/economy/exchange/current/overview?league=...&type=Currency`) gives the exact values under `core.rates`.
3. `python optimize.py <outdir> '<floor curves json>' 0.2`: prints the best OR-regexes. The curves are `{"stat": [[threshold, floor_ex], ...]}` taken from step 2.
   - 2026-12-20: `{"wdc":[[100,13.4],[150,319.4]],"iir":[[40,9.2],[60,11.7],[80,336.2]],"rare":[[30,5],[45,13.4],[60,13.4]],"eff":[[25,3],[40,13.4],[55,121]],"pack":[[20,13.4],[30,13.4]]}`
   - 2026-12-19: `{"wdc":[[100,13.7],[150,307]],"iir":[[40,13.7],[60,55],[80,344]],"rare":[[30,3],[45,13.7],[60,13.7]],"eff":[[25,3],[40,4],[55,144]],"pack":[[20,13.7],[30,13.7]]}`

## Previous version (2026-12-19)

Top ~20%: `"ce: \+(9\d|\d\d\d)%|m rarity: \+(4[5-9]|[5-9]\d|\d\d\d)%|(r rarity|rare monsters): \+(4[5-9]|[5-9]\d)%|ss: \+(5[5-9]|[6-9]\d)%|ze: \+[3-9]\d%"`
(Drop Chance ≥ 90 · Item Rarity ≥ 45 · Monster Rarity ≥ 45 · Effectiveness ≥ 55 · Pack Size ≥ 30)

Top ~10%: `"ce: \+(1[1-9]\d|[2-9]\d\d)%|m rarity: \+([6-9]\d|\d\d\d)%|(r rarity|rare monsters): \+(4[5-9]|[5-9]\d)%|ss: \+(5[5-9]|[6-9]\d)%"`
(Drop Chance ≥ 110 · Item Rarity ≥ 60 · Monster Rarity ≥ 45 · Effectiveness ≥ 55)
