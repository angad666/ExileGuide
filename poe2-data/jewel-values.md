# Jewel values, regexes and crafts (Conquerors of Wraeclast)

Researched **2026-12-24** (desktop session, 26 trade searches, about the 10 cheapest listings each).
**Instant Buyout asks, not confirmed sales.** Rates that day: 1 div = 23.6 chaos = ~291 ex.
Jewels sell on mod combinations, not single mods. P = prefix, S = suffix; a rare jewel has up to 2P + 2S.

## Sell as is

| Base | Mods | Ask | Listed |
|---|---|---|---|
| Sapphire | Minion attack/cast speed (S) + minion crit damage (S) | ~236c, corrupted from 47c | 720 |
| Sapphire | the same pair + minion damage (P) | 331-473c | – |
| Sapphire | the same pair + Effect of Suffixes (Potent Liquid Ferocity) | 709-945c | 182 |
| Sapphire | Dagger damage (P) + crit damage (S) + mana on kill (S, even 1%) | 24-47c | 332 |
| Sapphire | Energy shield (P) + elemental damage (P) + 2% mana on kill (S) | 24-47c | 325 |
| Sapphire | Energy shield + elemental damage + Exposure (S, liquid only) | 20-25c | 567 |
| Sapphire | Energy shield + elemental damage only, uncorrupted | 8-10c | 5,277 |
| Emerald | Attack damage (P) + crit damage (S) + attack speed (S) | 24-47c | 589 |
| Emerald | Attack speed + projectile damage + bow damage | 8-15c, heavy undercutting | – |
| Emerald | Projectile damage + elemental damage + Blind | 5-9c | – |
| Ruby | +2 maximum Rage (P) + Rage on melee hit (S) | 20-47c (+1 Rage: 10-15c) | 951 |
| Ruby | Attack damage + crit damage + Debilitate (S, liquid only) | 20-26c, many from one crafter | 336 |
| Ruby | Elemental damage + crit damage + Debilitate | 10-20c | – |

Low value: spell damage + crit 0.1c (10,000+ listed), with cast speed ~5c, with energy shield ~2c; minion damage + minion
attack/cast speed without minion crit 5-6c.

## Regexes

Sell as is (230 characters). Covers every row above except the two Emerald projectile combos; also hits some unpriced
elemental + crit + third-mod mixes.

```
"daggers|k dam|tal dam|have.*e bonus|rage on m" "^\d.*e bonus|d maximum e|k and cast|m rage" "a on kill|k speed|debil|exposure on|tal dam|k and cast|m rage" "a on kill|k speed|debil|exposure on|d maximum e|have.*e bonus|rage on m"
```

Dagger or attack damage + crit damage (crafting starter, 49 characters):

```
"daggers|k dam" "^\d+% .*cal damage b" !corrupted
```

Energy shield + elemental damage (sells, and is a crafting starter):

```
"tal dam" "d maximum e" !corrupted
```

Minion pair (includes corrupted):

```
"k and cast" "ns have.*cal damage b"
```

+2 Rage pair:

```
"2 to max.*rage" "rage on m" !corrupted
```

**Tested offline only** (219 saved listings, and again against sample mod text on 2026-12-25). Not confirmed in game: `^`,
`!corrupted`, and whether 230 characters fit in the search box; if not, use the four short ones.
In 100,000 simulated random jewels per base the sell regex hit ~0.6% of Rubies and Sapphires and ~0.02% of Emeralds.

## Liquid emotion crafts

A regular liquid removes one random mod and adds a guaranteed one; use uncorrupted jewels. "Ancient" liquids are for Time-Lost jewels.

| Start | Add | Total cost | Finished ask |
|---|---|---|---|
| Sapphire: dagger + crit damage | Liquid Disgust (mana on kill) | ~2.5c | 24-47c |
| Emerald: attack + crit damage | Liquid Paranoia (attack speed) | ~1.5c | 24-47c |
| Ruby: attack + crit damage | Potent Liquid Melancholy (Debilitate) | ~1.7c | 20-26c |
| Sapphire: energy shield + elemental damage | Potent Liquid Melancholy (Exposure) | ~10c | 20-25c |

- Odds are **assumed**, nobody has tested these: ~50% for the first three on a full jewel with one junk suffix. The last looks
  safest on a full 2P + 2S jewel, because both good mods are prefixes and the added mod is a suffix.
- Gamble: Potent Liquid Ferocity (56.5c) adds 40-60% Effect of Suffixes or Prefixes, side not controllable. Minion pair ~236c ->
  709-945c, but the wrong side deletes one of the two mods.
- Skip: Concentrated Fear (20c), Suffering (61c). Not priced: Isolation (200c), Contempt (4c).
- Make ~10 of each cheap type and see what sells within a day before scaling.

## Mod text and rolls (poe2db)

- P: (8-12)% increased Attack Damage [Ruby, Emerald]; (9-12)% increased Damage with Daggers [Sapphire]; (8-12)% increased
  Elemental Damage [all]; (12-18)% increased maximum Energy Shield [Sapphire]; +(1-2) to Maximum Rage [Ruby]; Minions deal
  (8-12)% increased Damage [Sapphire].
- S: (12-18)% increased Critical Damage Bonus [all]; (2-4)% increased Attack Speed [Emerald]; Recover (1-2)% of maximum Mana on
  Kill [Sapphire]; Minions have (2-4)% increased Attack and Cast Speed [Sapphire]; Minions have (16-24)% increased Critical
  Damage Bonus [Sapphire]; Gain 1 Rage on Melee Hit [Ruby].
- Critical Hit Chance does not roll on jewels in 1.0. Only mana on kill 2% and +2 Rage were priced as separate rolls.

## Caveats

One-day snapshot; cheap listings can be stale or bait, and wide margins often mean slow sales. Demand evidence is small (99
poe.ninja characters, 141 jewels, plus a few Mobalytics guides). The raw listings were not kept.
