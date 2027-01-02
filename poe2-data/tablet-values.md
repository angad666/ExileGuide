# PoE2 tablet values (Conquerors of Wraeclast)

## Sell, farm, travel (2027-01-02, use these)

Instant Buyout, 10-use tablets, 1 div = 342 ex = 18.3 chaos. Use them in this order. Good mods: Monster Effectiveness, Monster Rarity,
number of Rare Monsters, Item Rarity, Waystones found.

**Sell** = best league mod + 2 good mods, or a jackpot (1 additional random modifier) + 1 good mod. Ritual's reroll Favours always sells.
**Farm** = best league mod + 1 good mod (Irradiated has no league mod: Effectiveness + 1 good mod). Breach has its own rules below.

### Abyss

Sell:

```
"abyss t" "m mod|l dep" "l dep|d eff|r rar|f rare|[me]s fo" "m mod|r rar|f rare|[me]s fo" "m mod|d eff|f rare|[me]s fo" "m mod|d eff|r rar|[me]s fo" "m mod|d eff|r rar|f rare|es fo" "m mod|d eff|r rar|f rare|ms fo"
```

Farm:

```
"abyss t" "l dep" "d eff|r rar|f rare|[me]s fo"
```

### Breach

User rules (2027-01-02, not priced on trade): increased Quantity of Hiveblood + Wombgifts is a combo to sell; Hiveblood alone is worth farming.

Sell (Hiveblood + Wombgifts, or the additional modifier + 1 good mod or Hiveblood):

```
"breach t" "hiveb|m mod" "hiveb|rs have 1\d|r rar|f rare m|[me]s fo" "gifts f|m mod" "gifts f|hiveb|rs have 1\d|r rar|f rare m|[me]s fo"
```

Farm (Hiveblood):

```
"breach t" "hiveb"
```

### Delirium

Sell:

```
"delirium t" "m mod|ror sh" "ror sh|d eff|r rar|f rare|[me]s fo" "m mod|r rar|f rare|[me]s fo" "m mod|d eff|f rare|[me]s fo" "m mod|d eff|r rar|[me]s fo" "m mod|d eff|r rar|f rare|es fo" "m mod|d eff|r rar|f rare|ms fo"
```

Farm:

```
"delirium t" "ror sh" "d eff|r rar|f rare|[me]s fo"
```

### Expedition

Sell:

```
"expedition t" "m mod|l verisium r" "l verisium r|d eff|d mons|f rare|[me]s fo" "m mod|d mons|f rare|[me]s fo" "m mod|d eff|f rare|[me]s fo" "m mod|d eff|d mons|[me]s fo" "m mod|d eff|d mons|f rare|es fo" "m mod|d eff|d mons|f rare|ms fo"
```

Farm:

```
"expedition t" "l verisium r" "d eff|d mons|f rare|[me]s fo"
```

### Irradiated

Sell:

```
"irradiated t" "m mod" "d eff|r rar|f rare|[me]s fo"
```

Farm:

```
"irradiated t" "d eff" "r rar|f rare|[me]s fo"
```

### Overseer

Sell:

```
"overseer t" "m mod|l azm|l stro" "l azm|l stro|d eff|r rar|f rare|[me]s fo" "m mod|r rar|f rare|[me]s fo" "m mod|d eff|f rare|[me]s fo" "m mod|d eff|r rar|[me]s fo" "m mod|d eff|r rar|f rare|es fo" "m mod|d eff|r rar|f rare|ms fo"
```

Farm:

```
"overseer t" "l azm|l stro" "d eff|r rar|f rare|[me]s fo"
```

### Ritual

Sell:

```
"tual t" "m mod|w re|omens" "omens|w re|d eff|r rar|f rare|[me]s fo" "m mod|w re|r rar|f rare|[me]s fo" "m mod|w re|d eff|f rare|[me]s fo" "m mod|w re|d eff|r rar|[me]s fo" "m mod|w re|d eff|r rar|f rare|es fo" "m mod|w re|d eff|r rar|f rare|ms fo"
```

Farm:

```
"ritual t" "omens" "d eff|r rar|f rare|[me]s fo"
```

### Temple

Sell:

```
"temple t" "m mod|l cry" "l cry|d eff|r rar|f rare|[me]s fo" "m mod|r rar|f rare|[me]s fo" "m mod|d eff|f rare|[me]s fo" "m mod|d eff|r rar|[me]s fo" "m mod|d eff|r rar|f rare|es fo" "m mod|d eff|r rar|f rare|ms fo"
```

Farm:

```
"temple t" "l cry" "d eff|r rar|f rare|[me]s fo"
```

### Travel

Irradiated with Waystones found, or Temple with the additional Crystal:

```
"irradiated t|l cry" "es fo|temple t"
```

### Magic tablets worth regal + exalt (all types)

```
"y: magic" "m mod|w re|hiveb|l dep|ror sh|l verisium r|omens|l cry|l azm|l stro" "m mod|w re|hiveb|l dep|ror sh|l verisium r|omens|l cry|overseer t"
```

Highlights magic tablets with the best league mod of their type (Breach: Hiveblood) or a jackpot. Alchemy the rest: it works on magic tablets and gives 4 new
random mods. Keeping good mods alone (even Effectiveness) gains at most ~1.4x (Expedition) and usually under 1.15x over alchemy.
Expected values: `tools/tablet-research/magic.py`. Mod weights are not public, so it compares two assumptions; the one call that depends on
them is Ritual with Omens (keep, as long as reroll Favours is a rare mod).

Tested on 526 real listings and 40,000 random tablets (`tools/tablet-research/regex.py`): none missed. Extras: Overseer's two mods read
exactly like the cheap Azmeri's / of the Antiquarian mods, and Abyss "of Escalation" counts as Effectiveness. Not tested in game.

### Prices behind them (median of the 10 cheapest, one per seller)

| Base | Best league mod | Alone | + 2 good mods | Additional modifier + 1 good |
|---|---|---|---|---|
| Overseer | 1-2 additional Azmeri Spirits | 2 div | 3 div | 0.44 div |
| Overseer | 1-2 additional Strongboxes | 1 div | 1.1 div | |
| Expedition | Surpassing chance for an additional Verisium Remnant | 1.3 div | 1.4 div (**4 div** with Effectiveness) | ~0.3 div |
| Abyss | chance to lead to an Abyssal Depths | 0.7 div | 0.8 div (**1.3 div** with Effectiveness) | **3.1 div** |
| Temple | additional Crystal from Vaal Beacons | 0.7 div | 0.7 div | 0.44 div |
| Ritual | Favours are Omens | 0.5 div | 0.55 div | ~0.35 div |
| Delirium | increased Mirror Shards | 0.4 div | 0.44 div | **2 div** |
| Irradiated | none | | 3 good: 1 c (0.3 div with Effectiveness) | **1.5 div** |
| Breach | each league mod alone ~0.05 div; Hiveblood + Wombgifts sells (user, not priced) | | | ~0.4 div |

- **Ritual: reroll Favours + 1 good mod: 9 div.**
- Abyss, Delirium and Overseer were ranked on 2027-01-02. Expedition, Ritual and Temple keep their 2026-12-21 ranking: a mod that rose since would be missed.
- Asking prices, not sales. "~" marks a handful of listings.

---

# Older research (2026-12-21)

Superseded above for prices and for which mods matter; kept for the per-mod tables. `check.py` still uses these older prices.

Researched **2026-12-21** from the PoE2 trade API, **Instant Buyout listings only**. Prices use 10-use tablets where at least three
of the 20 cheapest have 10 uses; otherwise all 20, marked "part-used". Asks over 10 div are ignored as fake. Unique tablets are
not covered. 1 div = 297 ex = 25 chaos (poe.ninja).

Your sell line is **4 chaos** (≈ 47 ex): the checker calls a mod "worth listing" from there, and "HIGH" from 0.5 div.

To check a tablet: copy it in game (Ctrl+C, or Ctrl+Alt+C for affix names) and run
`python tools/tablet-research/check.py`, or paste it to Claude.

## Stash highlight: tablets worth about 0.5 div or more

```
"inhabited|random modi|allow rerol|delirium"
```

Lights up every Delirium tablet (all ~0.4-0.9 div) and the three mods that are worth about 0.5 div or more on at least one other base:
**Exiled** (1 additional Rogue Exile), **of Undertaking** (1 additional random map modifier) and Ritual's **of Prayers** (rerolling Favours).
Exiled and Undertaking are only ~1-5 c on some bases (see below), so run the checker on what it highlights.
Checked against 6,000 Instant Buyout listings: it matches only these mods (and Delirium tablets).

## Stash highlight: everything in one regex

```
"delirium t|inhabited|random modi|l rare modi|allow rerol|abyssal dep|additional verisium r|2 additional az|additional cry|(6\d|70)% increased chance to be o"
```

All the per-type regexes below merged (158 characters), plus every Delirium tablet. One regex can't tie a mod to a base, so it also lights up
Exiled on Breach, Expedition, Ritual and Temple (~1-3 c) and of Contest on Breach, Expedition and Irradiated (3 c).
Checked 2026-12-27 against every mod and roll in `tablet-values.json` (mod texts, not in game).

## Stash highlight per tablet type

Each is two terms (both must match): the base, then the mods worth clearly more than a typical tablet of that base.
Checked against the 2026-12-21 Instant Buyout sample: each matches exactly the tablets of its base with those mods (no other bases, nothing missed).

| Base | Highlights | Regex |
|---|---|---|
| Abyss | Exiled (~0.7 div), of Undertaking (~0.6 div), of the Depths (8 c) | `"abyss t" "inhabited\|random modi\|abyssal dep"` |
| Breach | of Undertaking (4 c), the only Breach mod over 3 c | `"breach t" "random modi"` |
| Delirium | of Shattering (~0.85 div), of Undertaking, Exiled (~0.7 div), of Contest (~0.6 div), Simulacrum Splinters 25%+ (~0.6 div) | `"delirium t" "mirror sh\|random modi\|inhabited\|l rare modi\|(2[5-9]\|30)% increased stack"` |
| Expedition | of Remnants (7 c), of Undertaking (4 c) | `"expedition t" "additional verisium r\|random modi"` |
| Irradiated | of Undertaking (1+ div), Exiled (4 c) | `"irradiated t" "random modi\|inhabited"` |
| Overseer | Exiled (~0.67 div), of Wisps at 2 Spirits (8 c), of Undertaking (7 c), of Contest (5 c) | `"overseer t" "inhabited\|2 additional az\|random modi\|l rare modi"` |
| Ritual | of Prayers (2+ div), Omens 60%+ (6 c), of Contest (5 c), of Undertaking (4 c) | `"ritual t" "allow rerol\|(6\d\|70)% increased chance to be o\|l rare modi\|random modi"` |
| Temple | additional Vaal Beacon Crystal (10 c), of Undertaking (5 c), of Contest (5 c) | `"temple t" "additional cry\|random modi\|l rare modi"` |

Every Delirium tablet is worth ~0.4-0.6 div anyway; that regex picks out the best of them.
Overseer's of Wisps with 1 Spirit reads the same as the cheap Azmeri's mod, so only the 2-Spirit roll is highlighted.

## By base

Quick sale = 3rd-cheapest ask; median = median of the 10 cheapest. A "wall" means many sellers ask the same price, so a
tablet of that base sells for about that whatever its ordinary mods.

| Base | White tablet | Typical tablet (most mods) | Worth more |
|---|---|---|---|
| **Delirium** | **~0.5-0.6 div** (1,678 listed; part-used ~0.35-0.5 div) | **~0.4-0.56 div** for any mod | of Shattering (more Mirror Shards) **~0.85 div**; of Undertaking ~0.7 div; Exiled ~0.7 div; of Contest ~0.6 div; Simulacrum Splinters ≥25% ~0.6 div; Unique Bosses ≥25% ~0.5 div |
| **Ritual** | ~6 c | 2-3 c | **of Prayers: 2+ div** (even 1-2-use tablets ask 2 div; 3 rerolls also ~2 div); of Contest 5 c; Omens ≥60% 6 c; of Undertaking 4 c |
| **Irradiated** | ~5 c | 1-2 c | **of Undertaking: 1+ div** (the cheapest are 1-2-use tablets at 1-1.4 div); Exiled 4 c |
| **Abyss** | ~5 c | 3-4 c (wall at 4 c) | **Exiled ~0.7 div**; **of Undertaking ~0.6 div**; of the Depths 8 c |
| **Overseer** | 1.4-3 div, but only 8 listed (thin, don't count on it) | 10 ex – 3 c | **Exiled ~0.67 div**; of Wisps (1-2 additional Azmeri Spirits) 8 c; of Undertaking 7 c; of Contest 5 c; of the Exile 4 c |
| **Temple** | 7 ex – 1 c | ~1 c | additional Crystal from Vaal Beacons 10 c; of Undertaking 5 c; of Contest 5 c |
| **Expedition** | ~1 c | under 4 c | of Remnants 7 c; of Undertaking 4 c |
| **Breach** | ~2 c | 1-3 c | of Undertaking 4 c. Nothing else reaches 4 c |

### High rolls

| Base | Mod | Min roll | Listed | Quick sale | Median | Any roll (quick / median) |
|---|---|---|---|---|---|---|
| Delirium | of the Simulacrum: increased Stack size of Simulacrum Splinters (15-30%) | 25% | 2,952 | 0.6 div | 0.6 div | 0.4 div / 0.44 div |
| Delirium | of Phobia: more likely to spawn Unique Bosses (15-30%) | 25% | 2,697 | 0.5 div | 0.58 div | 0.48 div / 0.51 div |
| Ritual | of Prayers: rerolling Favours (1-3) additional times | 3 | 1,665 | 2 div | 2.1 div | 2 div / 2 div |
| Ritual | of Omens: Favours have increased chance to be Omens (35-70%) | 60% | 6,317 | 6 c | 6.5 c | 3 c / 3 c |

## How this differs from the first (in-person) research

The morning run searched in-person listings, a much smaller and older market. On Instant Buyout:
- Every base has 10,000+ listings, and plain tablets are worth more (a Delirium tablet ~0.5 div rather than ~10 ex).
- The "1 additional Essence / Shrine / Strongbox / Spirit / Summoning Circle" mods that looked worth 0.5-2 div on Breach and Delirium
  are not special any more: 3-4 c on Abyss, under 4 c on Breach, and on Delirium no better than any other mod.
- Exiled and of Undertaking stay valuable; of Prayers is the top mod either way.

## What the numbers mean (and don't)

- They are **asks for a tablet with that mod**, not sale prices: estimates. A rare with two valuable mods is worth more than
  either: price-check the combination.
- "Part-used" in the tables: fewer than three of the 20 cheapest had 10 uses, so the price comes from part-used tablets and a
  full one is worth more (notably of Prayers and Irradiated of Undertaking).
- Uses: scale down for part-used tablets.

## Refreshing

See `.claude/skills/poe2-tablets/SKILL.md`. `sample.py <outdir>` (resumable; about 270 searches; paced at 30 s per search and
15 s per fetch, slowing after any lockout, because GGG's hidden lockouts get stricter the more often they trip), then
`analyze.py <outdir>`, copy `tablet-values.json` here and update this summary. White tablets and unique tablets are no
longer searched (user, 2026-12-21).

## Full price tables (2026-12-21, Instant Buyout)

★ = mod only this base can roll. "part-used" = priced from part-used tablets (see above).

### Abyss Tablet

Listed: 10000. Base floor (median of 10 cheapest, any mods): **3 c**. Newest 50: median ask 7 c, rarity {'Magic': 21, 'Rare': 20, 'Normal': 9}, uses {10: 50}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 3482 | 0.71 div | 0.71 div |
| of Undertaking | Map has 1 additional random Modifiers | 1033 | 0.56 div | 0.66 div |
| of the Depths ★ | Abysses in Map have (10-20)% increased chance to lead to an Abyssal Depths | 10000 | 8 c | 8 c |
| of the Devoted | Map contains 1 additional Shrines | 2160 | 4 c | 4 c |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 3110 | 4 c | 4 c |
| Summoner's | Map contains 1 additional Summoning Circles | 3883 | 4 c | 4 c |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 1844 | 4 c | 4 c |
| of Champions ★ | (2-3) additional Rare Monsters are spawned from Abysses in Map | 10000 | 4 c | 4 c |
| of Escalation ★ | Abyssal Monsters have (8-12)% increased Effectiveness for each closed Pit, up to 100% | 10000 | 4 c | 4 c |
| of Hollows ★ | Map contains 1 additional Abysses | 6996 | 4 c | 4 c |
| of Schisms ★ | Map has (20-40)% chance to contain four additional Abysses | 10000 | 4 c | 4 c |
| of Dark Power ★ | (20-30)% increased chance for Abyssal monsters in Map to have Abyssal Modifiers | 10000 | 4 c | 4 c |
| of Ossification ★ | (20-30)% increased chance for Desecrated Currency from Abysses in Map | 10000 | 4 c | 4 c |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 10000 | 3 c | 4 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 4890 | 3 c | 4 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 4090 | 3 c | 4 c |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 4818 | 3 c | 4 c |
| of Treasures ★ | Abyss Pits in Map are twice as likely to have Rewards | 10000 | 3 c | 4 c |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 4948 | 3 c | 3.9 c |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 4923 | 3 c | 3.8 c |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 8989 | 3 c | 3.2 c |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 10000 | 3 c | 3 c |
| Collector's | (8-12)% increased Rarity of Items found in Map | 10000 | 3 c | 3 c |
| Breeding | (5-7)% increased Pack Size in Map | 10000 | 3 c | 3 c |
| Teeming | Map has (30-40)% increased Magic Monsters | 10000 | 3 c | 3 c |
| Abounding | Map has (15-20)% increased Monster Rarity | 10000 | 3 c | 3 c |
| Bountiful | (25-35)% increased Gold found in Map | 10000 | 3 c | 3 c |
| Elevated | (12-18)% increased Experience gain in Map | 10000 | 3 c | 3 c |
| Treasurer's | Map contains (2-3) additional Rare Chests | 10000 | 3 c | 3 c |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 10000 | 3 c | 3 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 2368 | 3 c | 3 c |
| Crystallised | Map contains 1 additional Essences | 3769 | 3 c | 3 c |
| of the Horde ★ | Abysses in Map spawn (20-30)% increased Monsters | 10000 | 3 c | 3 c |

White (Normal), 2824 listed: quick sale **5 c**, median of 10 cheapest 5.1 c.

### Breach Tablet

Listed: 10000. Base floor (median of 10 cheapest, any mods): **1 c**. Newest 50: median ask 10 c, rarity {'Rare': 37, 'Magic': 9, 'Normal': 4}, uses {4: 1, 8: 1, 10: 48}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| of Undertaking | Map has 1 additional random Modifiers | 1348 | 4 c | 4.5 c |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 1612 | 3 c | 3 c |
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 1241 | 2 c | 2 c |
| of the Form ★ | (30-60)% increased Quantity of Wombgifts found in Map | 10000 | 2 c | 2 c |
| of the Flow ★ | (30-60)% increased Quantity of Hiveblood found in Map | 10000 | 1.9 c | 2 c |
| of the Invasion ★ | Unstable Breaches in Map spawn (1-2) additional Rare Monsters when Stabilised | 10000 | 1 c | 1.5 c |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 10000 | 1 c | 1 c |
| Collector's | (8-12)% increased Rarity of Items found in Map | 10000 | 1 c | 1 c |
| Breeding | (5-7)% increased Pack Size in Map | 10000 | 1 c | 1 c |
| Teeming | Map has (30-40)% increased Magic Monsters | 10000 | 1 c | 1 c |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 10000 | 1 c | 1 c |
| Abounding | Map has (15-20)% increased Monster Rarity | 10000 | 1 c | 1 c |
| Bountiful | (25-35)% increased Gold found in Map | 10000 | 1 c | 1 c |
| Elevated | (12-18)% increased Experience gain in Map | 10000 | 1 c | 1 c |
| Treasurer's | Map contains (2-3) additional Rare Chests | 10000 | 1 c | 1 c |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 10000 | 1 c | 1 c |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 9005 | 1 c | 1 c |
| of the Devoted | Map contains 1 additional Shrines | 2082 | 1 c | 1 c |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 4895 | 1 c | 1 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 2238 | 1 c | 1 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 4595 | 1 c | 1 c |
| Crystallised | Map contains 1 additional Essences | 2877 | 1 c | 1 c |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 4674 | 1 c | 1 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 3285 | 1 c | 1 c |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 1983 | 1 c | 1 c |
| Summoner's | Map contains 1 additional Summoning Circles | 3074 | 1 c | 1 c |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 4568 | 1 c | 1 c |
| of the Flesh ★ | Wombgifts have (10-30)% chance to drop one Level higher in Map | 10000 | 1 c | 1 c |
| of the Commander ★ | Unstable Breaches in Map have (20-50)% increased chance to contain Vruun, Marshal of Xesht | 10000 | 1 c | 1 c |
| of the Hand ★ | (5-20)% increased Effectiveness of Rare Breach Monsters in Map | 10000 | 1 c | 1 c |
| of the Horde ★ | Breaches in Map have (5-15)% increased Pack Size | 10000 | 1 c | 1 c |

White (Normal), 2588 listed: quick sale **2 c**, median of 10 cheapest 2.5 c.

### Delirium Tablet

Listed: 10000. Base floor (median of 10 cheapest, any mods): **9 c**. Newest 50: median ask 0.87 div, rarity {'Rare': 47, 'Normal': 2, 'Magic': 1}, uses {6: 1, 8: 1, 10: 48}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| of Shattering ★ | Delirium Fog in Map spawns (12-26)% increased Mirror Shards | 2111 | 0.83 div | 0.87 div |
| of Undertaking | Map has 1 additional random Modifiers | 307 | 0.68 div | 0.83 div |
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 345 | 0.68 div | 0.71 div |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 502 | 0.6 div | 0.6 div |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 7174 | 0.56 div | 0.56 div |
| Breeding | (5-7)% increased Pack Size in Map | 3971 | 0.56 div | 0.56 div |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 4066 | 0.56 div | 0.56 div |
| of the Devoted | Map contains 1 additional Shrines | 545 | 0.56 div | 0.56 div |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 1287 | 0.56 div | 0.56 div |
| of the Antiquarian | Map contains 1 additional Strongboxes | 650 | 0.56 div | 0.56 div |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 1311 | 0.56 div | 0.56 div |
| Crystallised | Map contains 1 additional Essences | 890 | 0.56 div | 0.56 div |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 1311 | 0.56 div | 0.56 div |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 955 | 0.56 div | 0.56 div |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 657 | 0.56 div | 0.56 div |
| Summoner's | Map contains 1 additional Summoning Circles | 857 | 0.56 div | 0.56 div |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 1338 | 0.56 div | 0.56 div |
| of Eternity ★ | Delirium Fog in Map lasts (6-12) additional seconds before dissipating | 3021 | 0.56 div | 0.56 div |
| of the Unending ★ | Delirium Fog in Map dissipates (30-20)% slower | 2992 | 0.56 div | 0.56 div |
| of Madness ★ | Delirium Fog in Map applies (15-30)% increased Deliriousness to Players | 3534 | 0.56 div | 0.56 div |
| of Persecution ★ | Delirium Monsters in Map have (15-30)% increased Pack Size | 6201 | 0.56 div | 0.56 div |
| of Freeze Time ★ | Slaying Rare Monsters in Map pauses the Delirium Mirror Timer for (3-5) seconds | 1668 | 0.56 div | 0.56 div |
| of Mirrors ★ | Delirium Fog in Map spawns (15-30)% increased Fracturing Mirrors | 4538 (part-used) | 0.52 div | 0.54 div |
| of Phobia ★ | Delirium Encounters in Map are (15-30)% more likely to spawn Unique Bosses | 7061 (part-used) | 12 c | 0.51 div |
| Treasurer's | Map contains (2-3) additional Rare Chests | 3485 | 11 c | 0.56 div |
| Abounding | Map has (15-20)% increased Monster Rarity | 6120 | 11 c | 0.52 div |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 3682 | 11 c | 12 c |
| Teeming | Map has (30-40)% increased Magic Monsters | 3917 | 11 c | 11 c |
| Bountiful | (25-35)% increased Gold found in Map | 6547 | 11 c | 11 c |
| Elevated | (12-18)% increased Experience gain in Map | 6188 | 11 c | 11 c |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 2567 | 11 c | 11 c |
| Collector's | (8-12)% increased Rarity of Items found in Map | 7567 (part-used) | 10 c | 11 c |
| of the Simulacrum ★ | (15-30)% increased Stack size of Simulacrum Splinters found in Map | 7355 (part-used) | 10 c | 11 c |

White (Normal), 1678 listed: quick sale **0.59 div**, median of 10 cheapest 0.59 div.

### Expedition Tablet

Listed: 10000. Base floor (median of 10 cheapest, any mods): **3 ex**. Newest 47: median ask 4.7 ex, rarity {'Rare': 47}, uses {10: 47}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| of Remnants ★ | Expeditions have +(30-40)% Surpassing chance to contain an additional Verisium Remnant | 10000 (part-used) | 7 c | 8.5 c |
| of Undertaking | Map has 1 additional random Modifiers | 5053 | 4 c | 4 c |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 5499 | 3 c | 3 c |
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 5030 | 1 c | 1 c |
| of Ancient Fiends ★ | Verisium Remnants have +(25-35)% chance to add an additional Runic Modifier in Map | 10000 | 5 ex | 5 ex |
| Collector's | (8-12)% increased Rarity of Items found in Map | 10000 | 3 ex | 3 ex |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 10000 | 3 ex | 3 ex |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 10000 | 3 ex | 3 ex |
| of the Devoted | Map contains 1 additional Shrines | 6684 | 3 ex | 3 ex |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 10000 | 3 ex | 3 ex |
| of the Antiquarian | Map contains 1 additional Strongboxes | 6846 | 3 ex | 3 ex |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 10000 | 3 ex | 3 ex |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 10000 | 3 ex | 3 ex |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 5534 | 3 ex | 3 ex |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 10000 | 3 ex | 3 ex |
| of Sentinels ★ | Expeditions contain (1-2) Additional Verisium Sentries in Map | 8951 | 3 ex | 3 ex |
| of Power ★ | (15-25)% increased Expedition Monster Rarity in Map | 10000 | 3 ex | 3 ex |
| of Preservation ★ | Expeditions contain 1 Additional Bosses encased in ice in Map | 10000 | 3 ex | 3 ex |
| of Treasure ★ | Expeditions contain (1-2) buried Strongboxes in Map | 10000 | 3 ex | 3 ex |
| of the Past ★ | Expeditions contain (1-2) Vaal Relics in Map | 10000 | 3 ex | 3 ex |
| of Twins ★ | Expeditions have +(30-40)% Surpassing chance to Duplicate Runic Monsters in Map | 10000 | 3 ex | 3 ex |
| Crystallised | Map contains 1 additional Essences | 10000 | 2 ex | 3 ex |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 10000 | 2 ex | 3 ex |
| Summoner's | Map contains 1 additional Summoning Circles | 10000 | 2 ex | 3 ex |
| of Knowledge ★ | (15-25)% increased Quantity of Expedition Logbooks dropped by Runic Monsters in Map | 10000 | 2 ex | 3 ex |
| of Ancient Evil ★ | The first (1-2) unearthed Runic Monsters will be Rare Monsters in Map | 10000 | 2 ex | 3 ex |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 10000 | 2 ex | 2.5 ex |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 10000 | 2 ex | 2 ex |
| Breeding | (5-7)% increased Pack Size in Map | 10000 | 2 ex | 2 ex |
| Teeming | Map has (30-40)% increased Magic Monsters | 10000 | 2 ex | 2 ex |
| Abounding | Map has (15-20)% increased Monster Rarity | 10000 | 2 ex | 2 ex |
| Bountiful | (25-35)% increased Gold found in Map | 10000 | 2 ex | 2 ex |
| Treasurer's | Map contains (2-3) additional Rare Chests | 10000 | 2 ex | 2 ex |
| of the Demolition ★ | (5-10)% increased Expedition Explosive Area of Effect in Map | 10000 | 2 ex | 2 ex |
| of Runes ★ | Map contains (15-25)% increased number of Runic Monster Markers | 10000 | 2 ex | 2 ex |
| of Verisium ★ | Monsters from Verisium Remnants drop (15-25)% increased Verisium | 10000 | 2 ex | 2 ex |
| Elevated | (12-18)% increased Experience gain in Map | 10000 | 1 ex | 2 ex |

White (Normal), 4698 listed: quick sale **1 c**, median of 10 cheapest 1 c.

### Irradiated Tablet

Listed: 10000. Base floor (median of 10 cheapest, any mods): **1.5 c**. Newest 50: median ask 6 c, rarity {'Rare': 7, 'Normal': 25, 'Magic': 18}, uses {10: 50}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| of Undertaking | Map has 1 additional random Modifiers | 4099 (part-used) | 1 div | 1.4 div |
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 2207 | 4 c | 4.1 c |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 10000 | 3 c | 3 c |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 6460 | 3 c | 3 c |
| Collector's | (8-12)% increased Rarity of Items found in Map | 10000 | 2 c | 2 c |
| Breeding | (5-7)% increased Pack Size in Map | 10000 | 2 c | 2 c |
| Teeming | Map has (30-40)% increased Magic Monsters | 10000 | 2 c | 2 c |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 10000 | 2 c | 2 c |
| Abounding | Map has (15-20)% increased Monster Rarity | 10000 | 2 c | 2 c |
| Bountiful | (25-35)% increased Gold found in Map | 10000 | 2 c | 2 c |
| Elevated | (12-18)% increased Experience gain in Map | 10000 | 2 c | 2 c |
| Treasurer's | Map contains (2-3) additional Rare Chests | 10000 | 2 c | 2 c |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 10000 | 2 c | 2 c |
| of the Devoted | Map contains 1 additional Shrines | 7548 | 2 c | 2 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 8602 | 2 c | 2 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 10000 | 2 c | 2 c |
| Crystallised | Map contains 1 additional Essences | 3275 | 2 c | 2 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 4080 | 2 c | 2 c |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 7636 | 2 c | 2 c |
| Summoner's | Map contains 1 additional Summoning Circles | 3266 | 2 c | 2 c |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 10000 | 2 c | 2 c |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 10000 | 1.9 c | 1.9 c |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 10000 | 1 c | 2 c |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 10000 | 1 c | 2 c |

White (Normal), 3283 listed: quick sale **4.6 c**, median of 10 cheapest 5 c.

### Overseer Tablet

Listed: 10000. Base floor (median of 10 cheapest, any mods): **6 ex**. Newest 50: median ask 10 c, rarity {'Rare': 28, 'Magic': 22}, uses {1: 1, 10: 49}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 1382 | 0.67 div | 0.68 div |
| of Wisps ★ | Map contains (1-2) additional Azmeri Spirits | 2503 | 8 c | 8 c |
| of Undertaking | Map has 1 additional random Modifiers | 992 | 7 c | 8 c |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 1272 | 5 c | 5 c |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 2825 | 4 c | 4 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 2002 | 3 c | 5 c |
| of Compartments ★ | Map contains (1-2) additional Strongboxes | 2111 | 1.7 c | 2.8 c |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 4259 | 1 c | 1 c |
| of Pathways ★ | (18-30)% increased Quantity of Waystones dropped by Map Bosses | 7631 | 1 c | 1 c |
| of Treasure ★ | (35-60)% increased Rarity of Items dropped by Map Bosses | 10000 | 1 c | 1 c |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 9746 | 1 c | 1 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 2516 | 1 c | 1 c |
| Crystallised | Map contains 1 additional Essences | 2093 | 1 c | 1 c |
| Summoner's | Map contains 1 additional Summoning Circles | 1833 | 1 c | 1 c |
| of Crystals ★ | Map contains (1-2) additional Essences | 1969 | 1 c | 1 c |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 3936 | 11 ex | 1 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 3448 | 11 ex | 1 c |
| of the Devoted | Map contains 1 additional Shrines | 1808 | 11 ex | 1 c |
| of Worship ★ | Map contains (1-2) additional Shrines | 1521 | 11 ex | 1 c |
| of Hoards ★ | (13-20)% increased Quantity of Items dropped by Map Bosses | 10000 | 11 ex | 1 c |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 7716 | 11 ex | 11 ex |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 3639 | 11 ex | 11 ex |
| of Conquering ★ | Map Bosses grant (40-80)% increased Experience | 10000 | 10 ex | 11 ex |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 10000 | 10 ex | 10 ex |
| Collector's | (8-12)% increased Rarity of Items found in Map | 10000 | 10 ex | 10 ex |
| Breeding | (5-7)% increased Pack Size in Map | 7297 | 10 ex | 10 ex |
| Teeming | Map has (30-40)% increased Magic Monsters | 7052 | 10 ex | 10 ex |
| Abounding | Map has (15-20)% increased Monster Rarity | 10000 | 10 ex | 10 ex |
| Bountiful | (25-35)% increased Gold found in Map | 10000 | 10 ex | 10 ex |
| Elevated | (12-18)% increased Experience gain in Map | 10000 | 10 ex | 10 ex |
| Treasurer's | Map contains (2-3) additional Rare Chests | 7006 | 10 ex | 10 ex |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 6837 | 10 ex | 10 ex |

White (Normal), 8 listed: quick sale **2 div**, median of 10 cheapest 2 div.

### Ritual Tablet

Listed: 10000. Base floor (median of 10 cheapest, any mods): **2 c**. Newest 49: median ask 4 c, rarity {'Rare': 41, 'Magic': 8}, uses {8: 1, 10: 48}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| of Prayers ★ | Ritual Altars in Map allow rerolling Favours (1-3) additional times | 4312 (part-used) | 2 div | 2 div |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 1910 | 5 c | 5.7 c |
| of Undertaking | Map has 1 additional random Modifiers | 1733 | 4 c | 4 c |
| of Devotion ★ | Deferring Favours at Ritual Altars in Map costs (30-20)% reduced Tribute | 10000 | 3 c | 4 c |
| Treasurer's | Map contains (2-3) additional Rare Chests | 10000 | 3 c | 3 c |
| of the Devoted | Map contains 1 additional Shrines | 3367 | 3 c | 3 c |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 6083 | 3 c | 3 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 2943 | 3 c | 3 c |
| Crystallised | Map contains 1 additional Essences | 3669 | 3 c | 3 c |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 6194 | 3 c | 3 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 3899 | 3 c | 3 c |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 2725 | 3 c | 3 c |
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 1598 | 3 c | 3 c |
| Summoner's | Map contains 1 additional Summoning Circles | 3617 | 3 c | 3 c |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 5909 | 3 c | 3 c |
| of Sacrifice ★ | Monsters Sacrificed at Ritual Altars in Map grant (18-30)% increased Tribute | 10000 | 3 c | 3 c |
| of the Dogma ★ | Rerolling Favours at Ritual Altars in Map costs (30-20)% reduced Tribute | 10000 | 3 c | 3 c |
| of the Occult ★ | Favours Rerolled at Ritual Altars in Map have (3-6)% chance to cost no Tribute | 8641 | 3 c | 3 c |
| of the Foundling ★ | Revived Monsters from Ritual Altars in Map have (35-70)% increased chance to be Magic | 10000 | 3 c | 3 c |
| of the Cult ★ | Revived Monsters from Ritual Altars in Map have (25-40)% increased chance to be Rare | 10000 | 3 c | 3 c |
| of Omens ★ | Ritual Favours in Map have (35-70)% increased chance to be Omens | 10000 | 3 c | 3 c |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 10000 | 2.5 c | 3 c |
| Abounding | Map has (15-20)% increased Monster Rarity | 10000 | 2.5 c | 2.7 c |
| Breeding | (5-7)% increased Pack Size in Map | 10000 | 2 c | 3 c |
| Teeming | Map has (30-40)% increased Magic Monsters | 10000 | 2 c | 3 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 6063 | 2 c | 3 c |
| of the Appeal ★ | Favours Deferred at Ritual Altars in Map reappear (25-40)% sooner | 10000 | 2 c | 3 c |
| Elevated | (12-18)% increased Experience gain in Map | 10000 | 2 c | 2.5 c |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 10000 | 2 c | 2.5 c |
| Bountiful | (25-35)% increased Gold found in Map | 10000 | 2 c | 2.3 c |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 10000 | 2 c | 2 c |
| Collector's | (8-12)% increased Rarity of Items found in Map | 10000 | 2 c | 2 c |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 10000 | 2 c | 2 c |

White (Normal), 2865 listed: quick sale **5.9 c**, median of 10 cheapest 5.9 c.

### Temple Tablet

Listed: 10000. Base floor (median of 10 cheapest, any mods): **12 ex**. Newest 50: median ask 2 c, rarity {'Rare': 26, 'Magic': 5, 'Normal': 19}, uses {3: 1, 10: 49}.

| Mod | Text | Listed | Quick sale (3rd cheapest) | Median of 10 cheapest |
|---|---|---|---|---|
| TowerIncursionTokenChance ★ | (5-10)% chance to gain an additional Crystal from Vaal Beacons in Map | 4118 (part-used) | 10 c | 10 c |
| of Undertaking | Map has 1 additional random Modifiers | 914 | 5 c | 5 c |
| of Contest | Unique Monsters have 1 additional Rare Modifiers | 1520 | 5 c | 5 c |
| Exiled | Map is inhabited by 1 additional Rogue Exiles | 664 | 1 c | 3 c |
| Challenger's | Monsters have (10-15)% increased Effectiveness | 10000 | 1 c | 1 c |
| Breeding | (5-7)% increased Pack Size in Map | 6888 | 1 c | 1 c |
| Teeming | Map has (30-40)% increased Magic Monsters | 7025 | 1 c | 1 c |
| Brimming | Map has (25-35)% increased number of Rare Monsters | 7121 | 1 c | 1 c |
| Abounding | Map has (15-20)% increased Monster Rarity | 10000 | 1 c | 1 c |
| Bountiful | (25-35)% increased Gold found in Map | 10000 | 1 c | 1 c |
| Elevated | (12-18)% increased Experience gain in Map | 10000 | 1 c | 1 c |
| Treasurer's | Map contains (2-3) additional Rare Chests | 6893 | 1 c | 1 c |
| of the Cartographer | (30-40)% increased Quantity of Waystones found in Map | 8571 | 1 c | 1 c |
| of Shrines | Map has (70-100)% increased chance to contain Shrines | 6474 | 1 c | 1 c |
| of the Devoted | Map contains 1 additional Shrines | 1435 | 1 c | 1 c |
| of Strongboxes | Map has (70-100)% increased chance to contain Strongboxes | 3358 | 1 c | 1 c |
| of the Antiquarian | Map contains 1 additional Strongboxes | 1586 | 1 c | 1 c |
| of the Essence | Map has (70-100)% increased chance to contain Essences | 3456 | 1 c | 1 c |
| Crystallised | Map contains 1 additional Essences | 1489 | 1 c | 1 c |
| of Spirits | Map has (70-100)% increased chance to contain Azmeri Spirits | 3359 | 1 c | 1 c |
| Azmeri's | Map contains 1 additional Azmeri Spirits | 1608 | 1 c | 1 c |
| of the Exile | Map has (70-100)% increased chance to contain Rogue Exiles | 1322 | 1 c | 1 c |
| Summoner's | Map contains 1 additional Summoning Circles | 1499 | 1 c | 1 c |
| of the Summoning | Map has (70-100)% increased chance to contain a Summoning Circle | 3331 | 1 c | 1 c |
| TowerIncursionPackSize ★ | (10-30)% increased Pack Size for Monsters around Vaal Beacons in Map | 10000 | 1 c | 1 c |
| TowerIncursionExtraPacks ★ | 1 extra packs of Monsters around Vaal Beacons in Map | 4141 | 1 c | 1 c |
| TowerIncursionExtraPacksChance ★ | (30-60)% chance for an extra packs of Monsters around Vaal Beacons in Map | 10000 | 1 c | 1 c |
| TowerIncursionSecondaryEncounters ★ | (25-50)% increased chance Vaal Beacons summon additional Monsters in Map | 10000 | 1 c | 1 c |
| TowerIncursionBossChance ★ | (10-25)% chance to add a Vaal Beacon Unique Monster to the Map | 7975 | 1 c | 1 c |
| TowerIncursionRareChestChance ★ | (30-60)% increased chance Vaal Beacon Chests are Rare in Map | 7282 | 1 c | 1 c |
| Collector's | (8-12)% increased Rarity of Items found in Map | 10000 | 11 ex | 1 c |

White (Normal), 4632 listed: quick sale **7 ex**, median of 10 cheapest 1.1 c.
