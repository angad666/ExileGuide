# PoE2 tablet values (Conquerors of Wraeclast)

> **Warning (2026-12-21): these prices come from in-person ("online") trade listings, not Instant Buyout.** In 1.0 the real
> market is Instant Buyout (e.g. white Delirium tablets: 107 in person, many cheap and days old, vs 1,714 Instant Buyout at
> ~170 ex for 10 uses). Treat the numbers below as unreliable until the research is re-run; the samplers now use Instant Buyout.

Researched **2026-12-21** from the PoE2 trade API (online sellers, priced listings, uniques excluded from base and mod searches).
1 div = 323 ex = 24 chaos (poe.ninja, 2026-12-21).

Most tablets are worth almost nothing: a plain tablet of any base sells for about **1 ex** (Delirium ~10 ex).
The value is in a handful of mods, and **the same mod is worth very different amounts on different bases**.

To check a tablet: copy it in game (Ctrl+C, or Ctrl+Alt+C for affix names) and run
`python tools/tablet-research/check.py`, or paste it to Claude.

## Stash highlight: tablets to look at closer

```
"inhabited|random modi|l rare modi|allow rerol|contains (an|1) add"
```

Highlights the mods below that are valuable on most bases. They are flags, not verdicts: an extra Essence/Shrine/Strongbox/Spirit/Circle is ~0.5-1 div on Delirium or Breach but ~1 chaos on Expedition. Run the checker on anything it lights up.
Checked against 3,000 sampled tablets: it matches only these mods and none of the unique tablets' lines.

## White (Normal) tablets

Checked 2026-12-21 (20 cheapest priced online white listings per base, all with 10 uses). White tablets ask more than
the "any mods" floor above on some bases, because they can still be crafted.

| Base | White listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|
| Delirium | 104 | 10 ex | 12 ex |
| Abyss | 383 | 5 ex | 10 ex |
| Ritual | 458 | 10 ex | 10 ex |
| Breach | 392 | 5 ex | 7 ex |
| Irradiated | 1,202 | 1 ex | 2 ex |
| Temple | 888 | 1 ex | 1 ex |
| Expedition | 3,100 | 1 ex | 1 ex |
| Overseer | 0 (none listed white) | – | – |

## High rolls (2026-12-21 follow-up)

The per-mod tables use the cheapest listing at any roll. Re-checked with a minimum roll:

| Mod | Roll range | Any roll (quick / median) | High roll | High roll quick / median |
|---|---|---|---|---|
| Delirium: increased Stack size of Simulacrum Splinters | 15-30% | 10 ex / 1.8 c | >= 25% (20 listed) | **0.5 div / 1 div** |
| Delirium: more likely to spawn Unique Bosses | 15-30% | 3 c / 5 c | >= 25% (27 listed) | **5 c / 0.37 div** |
| Ritual: Favours have increased chance to be Omens | 35-70% | 1 c / 2 c | >= 60% (69 listed) | **4 c / 5 c** |

## The watch list

**Quick sale** is the 3rd-cheapest ask, what a tablet sells for fast. **Median** is the median of the 10 cheapest asks.
When they differ a lot, few are listed and asks are spread out: the real value is in between.
"Thin" = under 10 listed (a few asks, possibly price-fixers; the checker flags these).

### Valuable on almost every base (except Expedition and Irradiated)

| Mod | Text | Abyss | Breach | Delirium | Overseer | Ritual | Temple | Expedition / Irradiated |
|---|---|---|---|---|---|---|---|---|
| of Undertaking | Map has 1 additional random Modifier | ~1 div (thin) | no real price (3 listed, all asking ~100 div) | 10 ex – 0.5 div (2 listed) | ~1 div | 10 c – 0.8 div | ~1 div (thin) | 3-4 c |
| Exiled | Map is inhabited by 1 additional Rogue Exile | 0.8-1 div | 5 c – 1 div | ~1 div (thin) | 7 c – 0.7 div | 5-11 c | ~1 div (thin) | 1 c / 4-10 c |
| of Contest | Unique Monsters have 1 additional Rare Modifier | 10 c – 0.8 div | 10 c – 1 div | ~2 div (1 listed) | 5 c | 5-7 c | 10 c – 0.7 div | 3 c |

### Base by base

- **Ritual: of Prayers** (Ritual Altars allow rerolling Favours 1-3 additional times) is the single most valuable tablet mod: **1-5 div** (13 listed); with 3 rerolls, ~5 div even at 3-6 uses left. Everything else Ritual-specific is ≤2 c.
- **Delirium**: the scarcest base (390 listed vs ~2,000 for others; plain ~10 ex). Almost every mod is worth something here.
  - "1 additional" content mods: Essence (Crystallised), Strongbox (of the Antiquarian), Shrine (of the Devoted), Azmeri Spirit (Azmeri's), Summoning Circle (Summoner's): **0.6-2 div**, all thin (3-8 listed each).
  - Delirium-specific: of Freeze Time (rare kills pause the mirror timer), of Shattering (more Mirror Shards) and of Madness (more Deliriousness): quick sale ~5 c, median 0.7-1 div. Of Mirrors (more Fracturing Mirrors) 8-10 c.
  - Also of Spirits, of Strongboxes, of the Exile, of the Summoning (10 c – 0.9 div).
- **Breach**: Summoner's (1 additional Summoning Circle) **~0.6-0.7 div**. Crystallised and of the Devoted are 4-5 c quick sale, ~0.5-0.6 div median. None of the Breach-specific mods (Hiveblood, Wombgifts, Vruun, Breach pack size) are worth more than ~3 c.
- **Abyss**: beyond the three above, the "1 additional"/"chance to contain" content mods sell for 3-10 c. Abyss-specific: of Hollows (1 additional Abyss) and of the Depths (Abyssal Depths chance) ~4-5 c; the rest ≤3 c.
- **Temple**: the three above (~1 div), then content mods 3-5 c. Of the Vaal Beacon mods, only the extra Crystal (5-10% chance for an additional Crystal) reaches ~4 c.
- **Overseer**: of Undertaking ~1 div; Exiled up to 0.7 div; the boss suffixes (of Worship, Compartments, Crystals, Wisps, Pathways, Hoards, Treasure, Conquering) all ≤3 c.
- **Expedition**: 10,000+ listed. No mod is worth more than ~3 c (of Contest, of Undertaking). Vendor fodder.
- **Irradiated**: only the 24 general mods. Exiled 4-10 c, of Contest/Undertaking 3-4 c, the rest ≤1 c.

### Unique tablets

| Unique | Base | Listed | Quick sale | Median of 10 cheapest |
|---|---|---|---|---|
| The Grand Project | Irradiated | 16 | **6 div** | 6.9 div |
| Visions of Paradise | Irradiated | 18 | **1.2 div** | 1.6 div |
| Unforeseen Consequences | Abyss | 46 | 7.5 c | 0.5 div |
| Cruel Hegemony | Overseer | 233 | 6 ex | 1 c |
| Season of the Hunt | Overseer | 221 | 3 ex | 4 ex |
| Wraeclast Besieged | Breach | 524 | 4 ex | 5 ex |
| Mastered Domain | Irradiated | 332 | 2 ex | 4 ex |
| Freedom of Faith | Ritual | 543 | 1 ex | 5 ex |
| Clear Skies | Delirium | 448 | 1 ex | 1.5 ex |
| Forgotten By Time | Expedition | 0 | – | – |

## What the numbers mean (and don't)

- They are **asking prices for a tablet with that mod**, not sale prices, so treat them as estimates. A rare tablet with two or more of these mods is worth more than either alone: price-check the combination.
- Rolls matter for some mods: the tables below are the cheapest listing at **any** roll, so a high roll can be worth far more
  (see "High rolls" below). Known cases: of Prayers (3 rerolls), Delirium Simulacrum Splinters and Unique Bosses, Ritual Omens.
- Uses left: almost all listings have the full 10 uses. Scale down for part-used tablets.
- Several "1 additional X" mods only exist in 10-50 listings per base, so one seller can move them. The thin flags say where.

## Refreshing

See `.claude/skills/poe2-tablets/SKILL.md`. In short: `sample.py <outdir>` (resumable, 1.5-4 h because the trade
rate limit is per IP and shared with the overlay and the other PC), then `analyze.py <outdir>`, then copy
`tablet-values.json` here and update this summary.

## Full price tables (2026-12-21)

★ = mod only this base can roll.

### Abyss Tablet

Listed: 1941. Base floor (median of 10 cheapest, any mods): **1 ex**. Newest 46: median ask 1 div, rarity {'Magic': 10, 'Rare': 28, 'Normal': 8}, uses {1: 1, 8: 1, 10: 44}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| of Undertaking | Map has 1 additional random Modifiers | 6 (thin) | 1 div | 1 div |
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 14 | 0.78 div | 1 div |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 17 | 10 c | 0.81 div |
| Crystallised | Map contains 1 additional Essences | 33 | 6 c | 10 c |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 47 | 5 c | 10 c |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 55 | 5 c | 7 c |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 24 | 5 c | 5 c |
| of Hollows ★ | Map contains 1 additional Abysses | 68 | 5 c | 5 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 29 | 4.1 c | 7.7 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 38 | 4.1 c | 5 c |
| of the Depths ★ | Abysses in Map have (10-20)% increased chance to lead to an Abyssal Depths | 209 | 4 c | 5 c |
| of the Devoted | Map contains 1 additional Shrines | 26 | 3 c | 5 c |
| Treasurer's | Map contains (2-3) additional Rare Chests | 121 | 3 c | 4.5 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 48 | 3 c | 4 c |
| of Ossification ★ | (20-30)% increased chance for Desecrated Currency from Abysses in Map | 226 | 2 c | 3 c |
| Breeding | (5-7)% increased Pack Size in Map | 158 | 2 c | 2.5 c |
| of Escalation ★ | Abyssal Monsters have (8-12)% increased Effectiveness for each closed Pit, up to 100% | 112 | 2 c | 2.5 c |
| Abounding | Map has (15-20)% increased Monster Rarity | 233 | 2 c | 2 c |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 178 | 1.4 c | 2.5 c |
| Teeming | Map has (30-40)% increased Magic Monsters | 148 | 1.1 c | 2.5 c |
| Summoner's | Map contains 1 additional Summoning Circles | 36 | 1 c | 4 c |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 159 | 1 c | 2.3 c |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 115 | 1 c | 2.1 c |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 53 | 1 c | 2.1 c |
| Collector's | (8-12)% increased Rarity of Items found in Map | 313 | 1 c | 1.6 c |
| of the Horde ★ | Abysses in Map spawn (20-30)% increased Monsters | 234 | 10 ex | 3 c |
| of Schisms ★ | Map has (20-40)% chance to contain four additional Abysses | 110 | 10 ex | 3 c |
| of Treasures ★ | Abyss Pits in Map are twice as likely to have Rewards | 210 | 10 ex | 1.5 c |
| Elevated | (12-18)% increased Experience gain in Map | 262 | 10 ex | 1.1 c |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 327 | 10 ex | 1 c |
| of Champions ★ | (2-3) additional Rare Monsters are spawned from Abysses in Map | 234 | 10 ex | 1 c |
| of Dark Power ★ | (20-30)% increased chance for Abyssal monsters in Map to have Abyssal Modifiers | 224 | 10 ex | 1 c |
| Bountiful | (25-35)% increased Gold found in Map | 311 | 10 ex | 10 ex |

### Breach Tablet

Listed: 2264. Base floor (median of 10 cheapest, any mods): **1 ex**. Newest 28: median ask 1 div, rarity {'Normal': 6, 'Rare': 12, 'Magic': 10}, uses {2: 1, 3: 1, 6: 2, 8: 1, 10: 23}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| of Undertaking | Map has 1 additional random Modifiers | 3 (thin) | 1e+02 div | 1e+02 div |
| Summoner's | Map contains 1 additional Summoning Circles | 29 | 0.62 div | 0.72 div |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 12 | 10 c | 1 div |
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 15 | 5 c | 1 div |
| of the Devoted | Map contains 1 additional Shrines | 37 | 5 c | 0.51 div |
| Crystallised | Map contains 1 additional Essences | 26 | 4 c | 0.62 div |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 23 | 3 c | 7 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 33 | 3 c | 5.5 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 38 | 3 c | 3 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 56 | 3 c | 3 c |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 63 | 2.1 c | 3 c |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 66 | 2 c | 3 c |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 59 | 1 c | 3 c |
| of the Flesh ★ | Wombgifts have (10-30)% chance to drop one Level higher in Map | 123 | 1 c | 3 c |
| of the Commander ★ | Unstable Breaches in Map have (20-50)% increased chance to contain Vruun, Marshal of Xesht | 131 | 1 c | 3 c |
| of the Flow ★ | (30-60)% increased Quantity of Hiveblood found in Map | 229 | 1 c | 2 c |
| of the Invasion ★ | Unstable Breaches in Map spawn (1-2) additional Rare Monsters when Stabilised | 102 | 1 c | 1.9 c |
| of the Horde ★ | Breaches in Map have (5-15)% increased Pack Size | 111 | 1 c | 1.9 c |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 120 | 10 ex | 1 c |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 190 | 10 ex | 12 ex |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 127 | 10 ex | 12 ex |
| Treasurer's | Map contains (2-3) additional Rare Chests | 125 | 5 ex | 3 c |
| Breeding | (5-7)% increased Pack Size in Map | 163 | 5 ex | 1.5 c |
| Abounding | Map has (15-20)% increased Monster Rarity | 196 | 5 ex | 1.3 c |
| Collector's | (8-12)% increased Rarity of Items found in Map | 309 | 5 ex | 1 c |
| Elevated | (12-18)% increased Experience gain in Map | 252 | 5 ex | 1 c |
| of the Form ★ | (30-60)% increased Quantity of Wombgifts found in Map | 234 | 5 ex | 1 c |
| Bountiful | (25-35)% increased Gold found in Map | 248 | 5 ex | 10 ex |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 309 | 5 ex | 9.1 ex |
| Teeming | Map has (30-40)% increased Magic Monsters | 143 | 5 ex | 5 ex |
| of the Hand ★ | (5-20)% increased Effectiveness of Rare Breach Monsters in Map | 229 | 5 ex | 5 ex |

### Delirium Tablet

Listed: 390. Base floor (median of 10 cheapest, any mods): **12 ex**. Newest 46: median ask 1 div, rarity {'Normal': 13, 'Magic': 14, 'Rare': 19}, uses {2: 3, 3: 5, 4: 1, 9: 1, 10: 36}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| of the Antiquarian | Map contains 1 additional Strongboxes | 3 (thin) | 2 div | 2 div |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 1 (thin) | 1.9 div | 1.9 div |
| Crystallised | Map contains 1 additional Essences | 8 (thin) | 1 div | 1 div |
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 7 (thin) | 1 div | 1 div |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 5 (thin) | 0.82 div | 0.82 div |
| of the Devoted | Map contains 1 additional Shrines | 8 (thin) | 0.62 div | 1 div |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 9 (thin) | 10 c | 1 div |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 15 | 10 c | 0.77 div |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 15 | 10 c | 10 c |
| of Mirrors ★ | Delirium Fog in Map spawns (15-30)% increased Fracturing Mirrors | 36 | 8 c | 10 c |
| of Madness ★ | Delirium Fog in Map applies (15-30)% increased Deliriousness to Players | 17 | 5 c | 1 div |
| of Freeze Time ★ | Slaying Rare Monsters in Map pauses the Delirium Mirror Timer for (3-5) seconds | 15 | 5 c | 0.71 div |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 35 | 5 c | 9 c |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 13 | 4.1 c | 0.91 div |
| of Shattering ★ | Delirium Fog in Map spawns (12-26)% increased Mirror Shards | 10 | 4.1 c | 0.75 div |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 26 | 4.1 c | 9.8 c |
| Elevated | (12-18)% increased Experience gain in Map | 41 | 4.1 c | 7.5 c |
| Summoner's | Map contains 1 additional Summoning Circles | 9 (thin) | 3 c | 1 div |
| Breeding | (5-7)% increased Pack Size in Map | 29 | 3 c | 10 c |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 36 | 3 c | 10 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 14 | 3 c | 7 c |
| Bountiful | (25-35)% increased Gold found in Map | 60 | 3 c | 5 c |
| of Phobia ★ | Delirium Encounters in Map are (15-30)% more likely to spawn Unique Bosses | 43 | 3 c | 5 c |
| Collector's | (8-12)% increased Rarity of Items found in Map | 61 | 3 c | 3 c |
| Teeming | Map has (30-40)% increased Magic Monsters | 27 | 3 c | 3 c |
| Abounding | Map has (15-20)% increased Monster Rarity | 60 | 1.5 c | 3.6 c |
| of the Unending ★ | Delirium Fog in Map dissipates (30-20)% slower | 28 | 1 c | 10 c |
| of Undertaking | Map has 1 additional random Modifiers | 2 (thin) | 10 ex | 0.52 div |
| of Eternity ★ | Delirium Fog in Map lasts (6-12) additional seconds before dissipating | 19 | 10 ex | 5 c |
| Treasurer's | Map contains (2-3) additional Rare Chests | 30 | 10 ex | 4 c |
| of the Simulacrum ★ | (15-30)% increased Stack size of Simulacrum Splinters found in Map | 69 | 10 ex | 1.8 c |
| of Persecution ★ | Delirium Monsters in Map have (15-30)% increased Pack Size | 50 | 10 ex | 1.8 c |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 73 | 4 ex | 10 ex |

### Expedition Tablet

Listed: 10000. Base floor (median of 10 cheapest, any mods): **1.3 ex**. Newest 45: median ask 0.82 div, rarity {'Magic': 26, 'Normal': 10, 'Rare': 9}, uses {9: 4, 10: 41}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| of Undertaking | Map has 1 additional random Modifiers | 46 | 2.3 c | 2.6 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 239 | 1 c | 1 c |
| Crystallised | Map contains 1 additional Essences | 338 | 1 c | 1 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 353 | 1 c | 1 c |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 203 | 1 c | 1 c |
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 149 | 1 c | 1 c |
| of Sentinels ★ | Expeditions contain (1-2) Additional Verisium Sentries in Map | 294 | 1 c | 1 c |
| of Twins ★ | Expeditions have +(30-40)% Surpassing chance to Duplicate Runic Monsters in Map | 766 | 1 c | 1 c |
| of Ancient Fiends ★ | Verisium Remnants have +(25-35)% chance to add an additional Runic Modifier in Map | 266 | 1 c | 1 c |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 76 | 10 ex | 3 c |
| of the Past ★ | Expeditions contain (1-2) Vaal Relics in Map | 862 | 3 ex | 1 c |
| of Remnants ★ | Expeditions have +(30-40)% Surpassing chance to contain an additional Verisium Remnant | 215 | 3 ex | 12 ex |
| of the Devoted | Map contains 1 additional Shrines | 235 | 1 ex | 1 c |
| Summoner's | Map contains 1 additional Summoning Circles | 345 | 1 ex | 1 c |
| of Treasure ★ | Expeditions contain (1-2) buried Strongboxes in Map | 770 | 1 ex | 8.1 ex |
| of Power ★ | (15-25)% increased Expedition Monster Rarity in Map | 819 | 1 ex | 7.6 ex |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 482 | 1 ex | 7.3 ex |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 485 | 1 ex | 2.5 ex |
| of Ancient Evil ★ | The first (1-2) unearthed Runic Monsters will be Rare Monsters in Map | 848 | 1 ex | 2.5 ex |
| of Preservation ★ | Expeditions contain 1 Additional Bosses encased in ice in Map | 847 | 1 ex | 2 ex |
| of Knowledge ★ | (15-25)% increased Quantity of Expedition Logbooks dropped by Runic Monsters in Map | 832 | 1 ex | 1.5 ex |
| of Runes ★ | Map contains (15-25)% increased number of Runic Monster Markers | 3100 | 1 ex | 1.5 ex |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 3049 | 1 ex | 1 ex |
| Collector's | (8-12)% increased Rarity of Items found in Map | 2900 | 1 ex | 1 ex |
| Breeding | (5-7)% increased Pack Size in Map | 1491 | 1 ex | 1 ex |
| Teeming | Map has (30-40)% increased Magic Monsters | 1467 | 1 ex | 1 ex |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 1512 | 1 ex | 1 ex |
| Abounding | Map has (15-20)% increased Monster Rarity | 2421 | 1 ex | 1 ex |
| Bountiful | (25-35)% increased Gold found in Map | 2876 | 1 ex | 1 ex |
| Elevated | (12-18)% increased Experience gain in Map | 2751 | 1 ex | 1 ex |
| Treasurer's | Map contains (2-3) additional Rare Chests | 1517 | 1 ex | 1 ex |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 1489 | 1 ex | 1 ex |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 1033 | 1 ex | 1 ex |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 504 | 1 ex | 1 ex |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 454 | 1 ex | 1 ex |
| of the Demolition ★ | (5-10)% increased Expedition Explosive Area of Effect in Map | 3075 | 1 ex | 1 ex |
| of Verisium ★ | Monsters from Verisium Remnants drop (15-25)% increased Verisium | 3065 | 1 ex | 1 ex |

### Irradiated Tablet

Listed: 4936. Base floor (median of 10 cheapest, any mods): **1 ex**. Newest 50: median ask 10 c, rarity {'Normal': 17, 'Rare': 30, 'Magic': 3}, uses {10: 50}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 38 | 4.1 c | 10 c |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 119 | 3 c | 3.5 c |
| of Undertaking | Map has 1 additional random Modifiers | 44 | 2 c | 4.1 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 96 | 2 c | 3 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 210 | 2 c | 2 c |
| Crystallised | Map contains 1 additional Essences | 109 | 1.3 c | 3 c |
| of the Devoted | Map contains 1 additional Shrines | 208 | 1.1 c | 1.5 c |
| Summoner's | Map contains 1 additional Summoning Circles | 87 | 1 c | 4 c |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 189 | 1 c | 1.6 c |
| Breeding | (5-7)% increased Pack Size in Map | 337 | 10 ex | 1 c |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 380 | 10 ex | 1 c |
| Treasurer's | Map contains (2-3) additional Rare Chests | 353 | 10 ex | 1 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 479 | 10 ex | 1 c |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 828 | 5 ex | 1 c |
| Teeming | Map has (30-40)% increased Magic Monsters | 339 | 5 ex | 12 ex |
| Bountiful | (25-35)% increased Gold found in Map | 701 | 5 ex | 11 ex |
| Elevated | (12-18)% increased Experience gain in Map | 644 | 5 ex | 10 ex |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 491 | 5 ex | 10 ex |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 477 | 5 ex | 9.6 ex |
| Collector's | (8-12)% increased Rarity of Items found in Map | 646 | 5 ex | 5 ex |
| Abounding | Map has (15-20)% increased Monster Rarity | 577 | 4 ex | 1 c |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 467 | 4 ex | 10 ex |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 661 | 4 ex | 5 ex |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 1188 | 4 ex | 4.5 ex |

### Overseer Tablet

Listed: 2638. Base floor (median of 10 cheapest, any mods): **1 ex**. Newest 36: median ask 1 div, rarity {'Magic': 25, 'Rare': 11}, uses {4: 4, 7: 1, 8: 3, 9: 1, 10: 27}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| of Undertaking | Map has 1 additional random Modifiers | 10 | 1 div | 1 div |
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 10 | 7.5 c | 0.71 div |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 25 | 5 c | 5 c |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 42 | 4 c | 5 c |
| of Wisps ★ | Map contains (1-2) additional Azmeri Spirits | 45 | 1.9 c | 2.8 c |
| Summoner's | Map contains 1 additional Summoning Circles | 53 | 1.5 c | 2 c |
| Crystallised | Map contains 1 additional Essences | 46 | 1 c | 2 c |
| of Compartments ★ | Map contains (1-2) additional Strongboxes | 43 | 1 c | 1.8 c |
| of Worship ★ | Map contains (1-2) additional Shrines | 45 | 1 c | 1.8 c |
| of the Devoted | Map contains 1 additional Shrines | 52 | 1 c | 1.5 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 59 | 1 c | 1.5 c |
| of Crystals ★ | Map contains (1-2) additional Essences | 47 | 1 c | 1.5 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 47 | 1 c | 1.4 c |
| Teeming | Map has (30-40)% increased Magic Monsters | 183 | 1 c | 1 c |
| Treasurer's | Map contains (2-3) additional Rare Chests | 186 | 1 c | 1 c |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 108 | 1 c | 1 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 100 | 1 c | 1 c |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 89 | 1 c | 1 c |
| of Hoards ★ | (13-20)% increased Quantity of Items dropped by Map Bosses | 378 | 1 c | 1 c |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 120 | 10 ex | 1 c |
| of Pathways ★ | (18-30)% increased Quantity of Waystones dropped by Map Bosses | 171 | 10 ex | 1 c |
| Abounding | Map has (15-20)% increased Monster Rarity | 307 | 7 ex | 1 c |
| Breeding | (5-7)% increased Pack Size in Map | 168 | 5 ex | 1 c |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 188 | 5 ex | 1 c |
| Elevated | (12-18)% increased Experience gain in Map | 292 | 5 ex | 1 c |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 295 | 5 ex | 1 c |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 197 | 5 ex | 1 c |
| Collector's | (8-12)% increased Rarity of Items found in Map | 379 | 5 ex | 10 ex |
| of Conquering ★ | Map Bosses grant (40-80)% increased Experience | 375 | 5 ex | 6 ex |
| of Treasure ★ | (35-60)% increased Rarity of Items dropped by Map Bosses | 427 | 4 ex | 6 ex |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 380 | 4 ex | 5 ex |
| Bountiful | (25-35)% increased Gold found in Map | 357 | 1 ex | 5 ex |

### Ritual Tablet

Listed: 2347. Base floor (median of 10 cheapest, any mods): **1 ex**. Newest 50: median ask 1 div, rarity {'Normal': 4, 'Rare': 36, 'Magic': 10}, uses {5: 3, 8: 3, 10: 44}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| of Prayers ★ | Ritual Altars in Map allow rerolling Favours (1-3) additional times | 13 | 1 div | 5 div |
| of Undertaking | Map has 1 additional random Modifiers | 12 | 10 c | 0.81 div |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 20 | 5 c | 7.5 c |
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 21 | 4.9 c | 11 c |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 39 | 3 c | 5 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 44 | 3 c | 5 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 42 | 2 c | 5 c |
| Summoner's | Map contains 1 additional Summoning Circles | 49 | 2 c | 4 c |
| of the Devoted | Map contains 1 additional Shrines | 37 | 2 c | 3 c |
| Crystallised | Map contains 1 additional Essences | 48 | 1.5 c | 5 c |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 88 | 1.5 c | 2 c |
| of the Cult ★ | Revived Monsters from Ritual Altars in Map have (25-40)% increased chance to be Rare | 153 | 1.1 c | 1.6 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 91 | 1 c | 2 c |
| of the Occult ★ | Favours Rerolled at Ritual Altars in Map have (3-6)% chance to cost no Tribute | 96 | 1 c | 2 c |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 82 | 1 c | 1.6 c |
| of Omens ★ | Ritual Favours in Map have (35-70)% increased chance to be Omens | 185 | 1 c | 1.1 c |
| of Devotion ★ | Deferring Favours at Ritual Altars in Map costs (30-20)% reduced Tribute | 171 | 1 c | 1.1 c |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 104 | 1 c | 1.1 c |
| of the Foundling ★ | Revived Monsters from Ritual Altars in Map have (35-70)% increased chance to be Magic | 198 | 10 ex | 1.8 c |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 170 | 10 ex | 1.1 c |
| Breeding | (5-7)% increased Pack Size in Map | 201 | 10 ex | 1 c |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 219 | 10 ex | 1 c |
| Treasurer's | Map contains (2-3) additional Rare Chests | 197 | 10 ex | 1 c |
| of the Appeal ★ | Favours Deferred at Ritual Altars in Map reappear (25-40)% sooner | 161 | 10 ex | 1 c |
| Teeming | Map has (30-40)% increased Magic Monsters | 209 | 10 ex | 12 ex |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 284 | 10 ex | 12 ex |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 367 | 10 ex | 10 ex |
| Collector's | (8-12)% increased Rarity of Items found in Map | 342 | 10 ex | 10 ex |
| Abounding | Map has (15-20)% increased Monster Rarity | 289 | 10 ex | 10 ex |
| Bountiful | (25-35)% increased Gold found in Map | 366 | 10 ex | 10 ex |
| Elevated | (12-18)% increased Experience gain in Map | 329 | 10 ex | 10 ex |
| of Sacrifice ★ | Monsters Sacrificed at Ritual Altars in Map grant (18-30)% increased Tribute | 356 | 10 ex | 10 ex |
| of the Dogma ★ | Rerolling Favours at Ritual Altars in Map costs (30-20)% reduced Tribute | 377 | 10 ex | 10 ex |

### Temple Tablet

Listed: 1817. Base floor (median of 10 cheapest, any mods): **1 ex**. Newest 47: median ask 6 c, rarity {'Normal': 19, 'Magic': 18, 'Rare': 10}, uses {10: 47}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 7 (thin) | 1 div | 1 div |
| of Undertaking | Map has 1 additional random Modifiers | 8 (thin) | 1 div | 1 div |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 15 | 10 c | 0.72 div |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 20 | 3.8 c | 4.6 c |
| Crystallised | Map contains 1 additional Essences | 27 | 3 c | 5 c |
| Summoner's | Map contains 1 additional Summoning Circles | 23 | 3 c | 5 c |
| TowerIncursionTokenChance ★ | (5-10)% chance to gain an additional Crystal from Vaal Beacons in Map | 62 | 2 c | 3.8 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 21 | 2 c | 2.9 c |
| TowerIncursionExtraPacks ★ | 1 extra packs of Monsters around Vaal Beacons in Map | 64 | 2 c | 2.5 c |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 42 | 1.5 c | 2.5 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 30 | 1.5 c | 1.8 c |
| of the Devoted | Map contains 1 additional Shrines | 23 | 1 c | 4 c |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 47 | 1 c | 2 c |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 59 | 1 c | 1.3 c |
| Breeding | (5-7)% increased Pack Size in Map | 93 | 1 c | 1 c |
| Teeming | Map has (30-40)% increased Magic Monsters | 95 | 1 c | 1 c |
| TowerIncursionExtraPacksChance ★ | (30-60)% chance for an extra packs of Monsters around Vaal Beacons in Map | 159 | 1 c | 1 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 52 | 10 ex | 1 c |
| Collector's | (8-12)% increased Rarity of Items found in Map | 154 | 10 ex | 1 c |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 91 | 10 ex | 1 c |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 175 | 10 ex | 10 ex |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 81 | 9 ex | 1 c |
| Treasurer's | Map contains (2-3) additional Rare Chests | 94 | 8 ex | 1 c |
| TowerIncursionBossChance ★ | (10-25)% chance to add a Vaal Beacon Unique Monster to the Map | 108 | 8 ex | 1 c |
| Abounding | Map has (15-20)% increased Monster Rarity | 164 | 8 ex | 12 ex |
| TowerIncursionPackSize ★ | (10-30)% increased Pack Size for Monsters around Vaal Beacons in Map | 211 | 8 ex | 9.5 ex |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 163 | 7 ex | 1 c |
| TowerIncursionRareChestChance ★ | (30-60)% increased chance Vaal Beacon Chests are Rare in Map | 101 | 6 ex | 12 ex |
| Elevated | (12-18)% increased Experience gain in Map | 169 | 5 ex | 1 c |
| TowerIncursionSecondaryEncounters ★ | (25-50)% increased chance Vaal Beacons summon additional Monsters in Map | 170 | 5 ex | 12 ex |
| Bountiful | (25-35)% increased Gold found in Map | 206 | 4 ex | 5 ex |

### Unique tablets

| Unique | Listed | Quick sale | Median of 10 cheapest |
|---|---|---|---|
| Clear Skies | 448 | 1 ex | 1.5 ex |
| Cruel Hegemony | 233 | 6 ex | 1 c |
| Forgotten By Time | 0 | – | – |
| Freedom of Faith | 543 | 1 ex | 5 ex |
| Mastered Domain | 332 | 2 ex | 4 ex |
| Season of the Hunt | 221 | 3 ex | 4 ex |
| The Grand Project | 16 | 6 div | 6.9 div |
| Unforeseen Consequences | 46 | 7.5 c | 0.51 div |
| Visions of Paradise | 18 | 1.2 div | 1.6 div |
| Wraeclast Besieged | 524 | 4 ex | 5 ex |
