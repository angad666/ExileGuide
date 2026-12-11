# Acolyte of Chayula: Shade Dagger (PoE2 1.0.0.1)

![Build flowchart](build-chayula-shade-dagger.png)

Monk → Acolyte of Chayula, wielding daggers. The build revolves around Stealth, Shades and Darkness, scales Chaos damage, and uses Wither to amplify it.
Everything here was read from GGG's 1.0.0.1 game files and their official passive tree export (`grindinggear/poe2-skilltree-export`, "1.0.0 preview").
Game wording is quoted where it matters. **No DPS has been calculated (no Path of Building for 1.0 yet), and the build is untested in game.**

## How the build works (the game's own rules)

- **Stealth:** while in Stealth, enemies lose track of you. Dealing or taking a Hit, or using a Skill, breaks Stealth.
- **Ambushing:** an Attack used from Stealth that breaks it.
- **Darkness:** "Ambushing Attacks expend all of your Darkness to deal **2% more damage per Darkness** expended." You have 30 maximum Darkness by default, so a full ambush is +60% more damage, and every point of maximum Darkness adds 2% more.
- **Shades:** "spectral clones of you". Enemies target them as if they were you. "Ambushing with a Melee Attack will cause your Shades to **Echo that Attack**." Your Shade Limit starts at 3 and lasts 6 seconds.
- **Veil Beyond Death** (tree notable) makes your Shades **Spectral**: "100% of Physical damage converted to Chaos damage". Every Shade echo becomes Chaos damage, which is what Chayula scales.
- **Wither:** "5% increased Damage Over Time Taken", stacking up to 10 times. With the keystone **Withering Disintegration**, "Withered you inflict also increases **Chaos Hit Damage Taken**. You deal no Damage over Time." That turns Wither into up to +50% Chaos Hit damage taken. The build deals no damage over time, so the downside costs nothing.
- **Decay:** Herald of Chayula makes your attack Hits inflict Decay. Killing Blows then consume the Decay "to cause explosions of Chaos damage". Those explosions are Hits, so Withering Disintegration boosts them too.
- **Engulfed in Darkness** (from Blade of Night's Grasp of Darkness): the target is Blinded. Impaling it "grants the Impaler 1 Darkness". Engulfed targets explode on death and leave a **Remnant that grants 3 Darkness**.
- **Dark Torture** (support, tier 5): "Melee Attacks... spend Darkness to **count as Attacking from Stealth**". Once you have this, you can ambush without entering Stealth, as long as you keep generating Darkness.

**Damage loop:**
1. Engulf enemies with Blade of Night.
2. Collect the Darkness remnants, and impale Engulfed enemies, to fill Darkness.
3. Ambush with Shadow Assault: your Shades echo the attack as Chaos damage, and the ambush spends your Darkness for up to +70% or more damage.
4. Purple Flames of Chayula (Breach Remnants) stack up to +70% extra Chaos damage, Wither raises the Chaos Hit damage enemies take, Decay explosions clear packs, and Threads of Chaos makes all that Chaos damage build Freeze.

## Ascendancy: Acolyte of Chayula (8 points, your choice)

You chose 6 points for the Breach branch (Into the Breach, Purple Flames with Remnant effect, Chaos-damage Freeze) and 2 for Herald of Chayula.

| Trial | Points | Nodes | What it does (game text) |
|---|---|---|---|
| 1st | 2 | Skill Speed (4%) → **Waking Dream** | Grants **Into the Breach**: "Create a Breach around you, allowing you to see nearby **Flames of Chayula**." |
| 2nd | 2 | Skill Speed (4%) → **Lucid Dreaming**, choosing **Purple** | "Remnants you create have **50% increased effect**", "can be collected from 50% further away", and "All Flames of Chayula that you manifest are **Purple**". A Purple Flame grants a stacking buff of **7% of damage as extra Chaos damage**, up to 10 stacks (+70%). Flames are Remnants, so the +50% effect should apply to them. |
| 3rd | 2 | Chaos Damage (11%) → **Herald of the Dreamer** | Grants **Herald of Chayula**: attack Hits inflict Decay, and Killing Blows consume it for Chaos explosions. Dreamer's Wrath explodes living targets. |
| 4th | 2 | Chaos Damage (11%) → **Threads of Chaos**, choosing **Freeze** | "Chaos Damage from Hits also **Contributes to Freeze Buildup**". Your ambushes, Spectral Shade echoes and Herald explosions all freeze. |

The order puts damage first: Purple Flames come before Herald because +70% extra Chaos is the bigger early boost. Swap trials 2 and 3 if you want Herald's clear sooner.

**What this gives up:**
- Chayula's Gift: Chaos Resistance doubled, +10% maximum, 20% of Physical taken as Chaos. Get Chaos Resistance from gear and Distant Dreamer (+10%) instead.
- Grasp of the Void (a Shade on every dodge roll). You still get Shades from Shroud, Shadow Assault, Shadow Extraction and Duplicity.
- Archon of Chayula.

Skip the **Order of the Keepers** branch either way: "The Keeper will use socketed **Quarterstaff** Skills".

**Remnant synergy:** Flames of Chayula and Blade of Night's Darkness remnants are both Remnants. The tree route picks up:
- **Oath of the Brotherhood**: "Collect all Remnants in your Presence when Stealth breaks", Remnants +20% effect.
- **Empowering Remnants**: "15% chance for Remnants you create to grant their effects twice".
- **Vigorous / Arcane Remnants**: regenerate 2% of maximum Life / Mana per second if you've collected a Remnant recently.
- **Remnant Attraction**: 10% chance for an extra Remnant, +50% pickup range.

Each ambush can scoop up Flames and Darkness in one go.

## Skills and supports by level

Dagger skills need both Dexterity and Intelligence (most are 50/50), which the Monk start covers. Put tree attribute nodes into Dex/Int.
A support's "tier" is the uncut support gem level you need.

| Level | Get | Use it as |
|---|---|---|
| 1 | Equip a dagger: **Dagger Stab** (the default dagger attack). First uncut gems: **Ethereal Knives** (tier 1) and **Shroud** (tier 1) | Ethereal Knives clears early. Used from Stealth it "does not break Stealth" and throws spectral knives that inflict **Spectral Impales** (they explode for Chaos damage). Shroud dashes you into Stealth and leaves a Shade. |
| 1 | Supports: **Conceal** on Shroud (grants Darkness when you enter Stealth), **Withering Touch** on Ethereal Knives | |
| 7 | **Blade of Night** (tier 3): your main skill from here on | Cleaves and Engulfs enemies (Blind, Darkness remnants). When Ambushing, it dashes and hits a wide swathe. |
| 10 | **Withering Presence** (tier 4, Spirit aura): Withers enemies in your Presence | You have no Presence while in Stealth, so it works between ambushes |
| 11+ | **Herald of Chayula** (from your 2nd trial) + **Deadly Herald** support (tier 3) | |
| 15 | **Shadow Assault** (tier 5): boss and single-target skill | "Strike rapidly three times", and the Final Strike creates a dashing Shade. Your other Shades teleport to the target and repeat the dash. When Ambushing, it skips straight to the Final Strike. |
| 15 | **Whispers of the Damned** (tier 5): a warcry that "does not break Stealth" | Links Chaos damage across enemies and Empowers your next attacks with extra Chaos |
| 23 | **Shadow Extraction** (tier 7) | Consumes Engulfed in Darkness to create a Shade that backstabs. Use it after Blade of Night on packs. |
| 23 | Option: **Whirling Blades** (tier 7) | When Ambushing, it "throws additional knives based on the amount of Darkness expended", and it Impales (Engulfed enemies give Darkness on Impale) |
| 27 | **Grim Bargain** (tier 8, Spirit buff) | "Gain Darkness regeneration when you Critically Hit, and your Darkness is more powerful" |
| 32 | **Duplicity** (tier 9) | Defensive bait: the next Hit lands on a Shade, and you teleport behind the enemy in Stealth, Engulfing the pack |
| 32 | **Despair** (tier 9 curse): lowers Chaos Resistance | Optional, if you have a free socket and mana |
| 53 | **Eclipse** (tier 13): endgame burst | Builds Glory from gaining Darkness. While active, "every Attack you make counts as being used from Stealth and your Shades cannot expire", while Darkness drains. |
| 53 | Option: **Nightmare** (tier 13) | Turns your Shades into free-acting invulnerable demons for a while (they stop copying your skills) |
| 59 | **Cloak of Darkness** (tier 14) | "Any Darkness that you consume will be converted into Guard": each ambush also shields you |

### Support links (5 supports each in maps)

| Skill | Supports (in order of priority) |
|---|---|
| **Shadow Assault** (bosses) | **Dark Torture** (T5: ambush without Stealth) · **Crescendo II** (T4: Final Strike twice) · **Chaos Attunement** (T3: gain Chaos) · **Withering Touch** (T1) · **Culling Strike II** (T5) |
| **Blade of Night** (clear) | **Withering Touch** · **Remnant Potency** (T3: stronger Darkness remnants) · **Abundant Remnants II** (T4: more remnants) · **Chaos Attunement** · **Dark Torture** |
| **Shroud** (stealth + mobility) | **Conceal** (T1: Darkness on Stealth) · **Volatile Shades** (T1: Shades explode on death) · **Beguiling Shades** (T3: sacrifice a Shade to avoid detection) · **Resilient Shades II** (T5) · **Explosive Retreat** (T2) |
| **Herald of Chayula** | **Deadly Herald** (T3) |
| **Ethereal Knives** (early / utility) | **Withering Touch** · **Excision** (T3: extract an extra Impale) · **Impale** (T4) |

## Passive tree route (125 points)

The route was planned with shortest paths over GGG's official 1.0 tree from the Monk/Shadow start, applying Monk's own start-node values.
It spends 47 points on attribute nodes: the Shade and Stealth cluster sits 13–17 nodes from the start, past attribute rings.
Use them for Dexterity and Intelligence. You can respec any you don't need.
Levels are estimates: about 1 point per level, plus campaign quest points.

**Key notables:**
- Distracted Target
- A Debt to Darkness (+5 maximum Darkness)
- Dissimulation and Deceptive Coin (**+2 Shade Limit**, so 5 Shades)
- Silent Steps (+40% ambush crit damage)
- **Veil Beyond Death** (Spectral Shades)
- Whispers from the Dark (Haunted: lower detection range, Ailments deal more)
- Substitution (Recoup 10% of damage your Shades take, as Life)
- Madness in the Bones and Distant Dreamer (Physical as extra Chaos)
- Commandments of Silence (up to +30% Chaos damage from spent Darkness)
- Lingering Horror and Pure Chaos (11% of Damage as extra Chaos)
- Remnant Attraction and Empowering Remnants (more and doubled Remnants, for Flames and Darkness)
- Vigorous Remnants and Arcane Remnants (regenerate 2% of maximum Life and Mana per second after collecting a Remnant): sustain from every Flame and Darkness pickup
- **Withering Disintegration** (the 1.0 Wither keystone)
- Perandus Heirloom and **Blighted Blade** (50% chance to Wither on Hit with Ambushing dagger skills)

## Gear

- **Weapon: daggers.** Your loot filter already highlights the top 2 physical-DPS dagger bases for your area level, and plays the divine sound for the best one. Endgame: **Storm Dagger** (15–86, 85.8 pDPS) or **Hexed Blade** (17.5% crit). Look for physical damage, extra Chaos damage, crit, and attack speed.
- **Armour: Evasion/Energy Shield hybrid bases.** Your filter highlights these too. Monk's start area is Evasion/ES nodes.
- **Resistances:** without Chayula's Gift, cap Chaos Resistance from gear plus the tree's Chaos Resistance nodes (Distant Dreamer +10%).
- **Prospero's Coin is not available** to this build. It belongs to the Assassin ascendancy (its Prospero's Blade notable grants contracts and the coin).

## Notable uniques and rare crafting (ideas, not a gear plan)

**Uniques.** Text from poe2wiki, with each mod checked against the 1.0 game files:
- **Cospri's Will** (Assassin Garb, body armour, L73): "Withered you inflict has infinite Duration", (150–200)% increased Evasion and Energy Shield, +(23–29)% Chaos Resistance. Wither never falls off, so Withering Disintegration stays at its maximum.
- **Ming's Heart** (Amethyst Ring, L20): Gain (30–40)% of Damage as Extra Chaos Damage, but 20% reduced maximum Life and 30% reduced Global Defences.
- **Palm of the Dreamer** (Shrine Sceptre, L65): Gain 27% of Damage as Extra Chaos Damage. Only if your off hand can take a Sceptre: check in game.
- **New in 1.0, items not named on any site yet:** +(1–2) to Shade Limit; (20–30)% increased Damage with Ambushing Skills; (20–30)% chance to inflict Withered on Hit.

**Bases with useful implicits:**
- Phantom Kris (L49) and Spectral Kris (L76): +(5–7) to Maximum Darkness.
- Engraved Knife (L27) and Ornate Knife (L77): "Damage of Ambushing Hits with this weapon is Lucky".
- Reckoner Jacket (L61): Gain 1 Tailwind when you enter Stealth.
- Oneiric Ring (L47): (11–23)% increased Chaos Damage.
- Amethyst Ring: +(7–13)% Chaos Resistance.

**Key rare mods** (best tier in 1.0; P = prefix, S = suffix, number = minimum item level):

| Slot | Mods |
|---|---|
| Dagger | **+1 to Shade Limit** (S, 55) · **+(7–10) to Maximum Darkness** (S, 75) · (170–179)% increased Physical Damage (P, 82) · Adds (26–39) to (44–66) Physical (P, 75) · +4 to Level of all Melee Skills (S, 81) · (26–28)% Attack Speed (S, 77) · Crit Chance and Crit Damage (S, 73) |
| Amulet | +(47–50) Spirit (P, 54) · +3 to Level of all Melee Skills (S, 75) · Crit Chance and Crit Damage · Chaos Resistance |
| Rings | (35–40)% increased Chaos Damage (P, 75) · Added Physical to Attacks · Chaos Resistance · Life · Dex/Int |
| Gloves | Added Physical to Attacks (P, 75) · +2 to Level of all Melee Skills (S, 41) · (14–16)% Attack Speed (S, 60) · Crit Chance |
| Body Armour | +(57–61) Spirit (P, 78) · (101–110)% increased Evasion and Energy Shield (P, 75) · +(225–250) Life (P, 80) |
| Boots / Helmet | 35% Movement Speed (P, 82) · Life · Crit Chance (helmet) · resistances |

Daggers are the only items that roll Shade Limit and Maximum Darkness as normal affixes.

## Jewels

**4 jewel sockets** sit one point off the route (node IDs 25809, 36130, 42747, 47055). Each costs 1 extra passive point.

| Jewel | Mods worth rolling (1.0 game files, single tier each; P = prefix, S = suffix) |
|---|---|
| **Emerald** (Dex) | **(10–15)% increased Damage with Ambushing Skills** (P) · **(10–15)% Shade duration** (S) · **Shades have (10–15)% increased maximum Life** (S) · (12–18)% Crit Damage Bonus (S) · (2–4)% Attack Speed (S) · (12–18)% Evasion (P) · (8–12)% Impale Magnitude (P) |
| **Sapphire** (Int) | **(8–12)% increased Chaos Damage** (P) · **(9–12)% increased Damage with Daggers** (P) · **(6–9)% increased Withered Magnitude** (P) · **(12–18)% increased Freeze Buildup** (S, for Threads of Chaos) · (12–18)% maximum Energy Shield (P) · Shade duration / Shade Life (S) · Crit Damage Bonus (S) |
| Abyssal hybrid mods (Abyss group, Ruby / Emerald / Sapphire) | **(4–8)% increased Chaos Damage + (3–6)% increased Withered Magnitude** · (5–10)% Evasion + (4–8)% Attack Damage · (5–10)% Energy Shield + (4–8)% Attack Damage |
| **Against the Darkness** (unique Time-Lost Diamond, radius) | 2 random radius mods, among them Gain (2–4)% of Damage as Extra Chaos Damage and +(2–3)% Chaos Resistance (text from poe2wiki) |

The files mark Diamond and Time-Lost jewels as special (not normal drops).

## What to verify in game (I could not)

1. **Dark Torture vs Shade echoes:** its text says attacks "count as Attacking from Stealth". Echoes need "Ambushing with a Melee Attack". Check that Shades echo a Dark Torture Shadow Assault while you're *not* in Stealth. If they don't, ambush from real Stealth (Shroud, Void Illusion, Duplicity) instead.
2. **Withering Presence** has no effect while you're in Stealth (no Presence), so Withering Touch and Blighted Blade must keep Wither stacked.
3. **Gem tiers and levels** come from the files (crafting level and level requirement). When each uncut gem tier drops in 1.0's campaign isn't in the files I read.
4. **Point budget:** the route uses 125 points. If 1.0 gives fewer, drop Phase F (Remnant Attraction, Empowering Remnants) first. Perandus Heirloom can't go: it's on the only path to Blighted Blade.
5. **Into the Breach and Flames:** check how often Flames of Chayula appear while the Breach is up, and that Lucid Dreaming's Remnant effect raises the Purple Flame buff.

## Full route

### Phase A: Leveling core: speed, Evasion/ES, Distracted Target (≈ level 1–16, +18 points, 18 total)

| # | Node | Effect |
|---|---|---|
| 1 | Attack Damage | 10% increased Attack Damage |
| 2 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 3 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 4 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 5 | **Flow Like Water** (Notable) | 8% increased Skill Speed // +5 to Dexterity and Intelligence |
| 6 | Evasion and Energy Shield | 12% increased Evasion Rating // 12% increased maximum Energy Shield |
| 7 | **Mindful Awareness** (Notable) | 24% increased Evasion Rating // 24% increased maximum Energy Shield |
| 8 | Evasion and Energy Shield | 12% increased Evasion Rating // 12% increased maximum Energy Shield |
| 9 | **Step Like Mist** (Notable) | 4% increased Movement Speed // 15% increased Mana Regeneration Rate // +5 to Dexterity and Intelligence |
| 10 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 11 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 12 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 13 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 14 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 15 | Damage vs Blinded | 15% increased Damage with Hits against Blinded Enemies |
| 16 | Critical vs Blinded | 15% increased Damage with Hits against Blinded Enemies |
| 17 | Critical vs Blinded | 15% increased Damage with Hits against Blinded Enemies |
| 18 | **Distracted Target** (Notable) | 20% increased Damage with Hits against Blinded Enemies // 20% increased Damage with Ambushing Skills |

### Phase B: Stealth & Shade core: Darkness, +2 Shade Limit, Ambush crits, Remnant sustain (≈ level 17–44, +36 points, 54 total)

| # | Node | Effect |
|---|---|---|
| 19 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 20 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 21 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 22 | Ambush Damage | 15% increased Damage with Ambushing Skills |
| 23 | Ambush Damage | 15% increased Damage with Ambushing Skills |
| 24 | Ambush Damage and Maximum Darkness | 8% increased Damage with Ambushing Skills // +2 to Maximum Darkness |
| 25 | **A Debt to Darkness** (Notable) | +5 to Maximum Darkness // 20% increased Shade duration |
| 26 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 27 | Shade Life | Shades have 15% increased maximum Life |
| 28 | Shade Life | Shades have 15% increased maximum Life |
| 29 | Shade Duration | 15% increased Shade duration |
| 30 | **Dissimulation** (Notable) | 15% increased Light Radius // +1 to Shade Limit // Shades have 25% increased maximum Life |
| 31 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 32 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 33 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 34 | Shade Life | Shades have 15% increased maximum Life |
| 35 | Shade Duration | 15% increased Shade duration |
| 36 | Shade Duration | 15% increased Shade duration |
| 37 | **Deceptive Coin** (Notable) | +1 to Shade Limit // 25% chance for Damage of Enemies Hitting you to be Unlucky |
| 38 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 39 | Critical Damage | 15% increased Critical Damage Bonus |
| 40 | Ambush Damage | 15% increased Damage with Ambushing Skills |
| 41 | **Oath of the Brotherhood** (Notable) | Collect all Remnants in your Presence when Stealth breaks // Remnants you create have 20% increased effect |
| 42 | Ambush Damage | 15% increased Damage with Ambushing Skills |
| 43 | Ambush Damage | 15% increased Damage with Ambushing Skills |
| 44 | **Silent Steps** (Notable) | 40% increased Critical Damage Bonus with Ambushing Skills // 8% increased Movement Speed while in Stealth |
| 45 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 46 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 47 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 48 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 49 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 50 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 51 | Remnant Pickup Range | Remnants can be collected from 20% further away |
| 52 | Remnant Pickup Range | Remnants can be collected from 20% further away |
| 53 | **Vigorous Remnants** (Notable) | Regenerate 2% of maximum Life per second if you have collected a Remnant Recently |
| 54 | **Arcane Remnants** (Notable) | Regenerate 2% of maximum Mana per second if you have collected a Remnant Recently |

### Phase C: Spectral Shades: Shade damage becomes Chaos (≈ level 45–58, +21 points, 75 total)

| # | Node | Effect |
|---|---|---|
| 55 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 56 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 57 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 58 | Shade Damage | 12% increased damage with Shades |
| 59 | Shade Damage | 12% increased damage with Shades |
| 60 | Shade Damage | 12% increased damage with Shades |
| 61 | **Veil Beyond Death** (Notable) | Your Shades are Spectral |
| 62 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 63 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 64 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 65 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 66 | Shade Damage | 12% increased damage with Shades |
| 67 | Shade Damage | 12% increased damage with Shades |
| 68 | **Whispers from the Dark** (Notable) | Enemies within 2 metres of your Shades are Haunted |
| 69 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 70 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 71 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 72 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 73 | Shade Life | Shades have 15% increased maximum Life |
| 74 | Shade Life | Shades have 15% increased maximum Life |
| 75 | **Substitution** (Notable) | You Recoup 10% of damage taken by your Shades as Life // Shades have 25% increased maximum Life |

### Phase D: Chaos conversion & Darkness payoff (≈ level 59–72 (end of campaign), +19 points, 94 total)

| # | Node | Effect |
|---|---|---|
| 76 | Chaos Damage and Resistance | 5% increased Chaos Damage // +3% to Chaos Resistance |
| 77 | Chaos Resistance | +5% to Chaos Resistance |
| 78 | Chaos Damage and Resistance | 5% increased Chaos Damage // +3% to Chaos Resistance |
| 79 | **Distant Dreamer** (Notable) | Gain 5% of Damage as Extra Chaos Damage // +10% to Chaos Resistance // 50% reduced effect of Withered on you |
| 80 | Chaos Damage and Duration | 7% increased Chaos Damage // 5% increased Skill Effect Duration |
| 81 | Chaos Damage and Duration | 7% increased Chaos Damage // 5% increased Skill Effect Duration |
| 82 | Chaos Damage and Duration | 7% increased Chaos Damage // 5% increased Skill Effect Duration |
| 83 | **Lingering Horror** (Notable) | 29% increased Chaos Damage // 15% increased Skill Effect Duration |
| 84 | Minion Life and Minion Revive Speed | Minions have 8% increased maximum Life // Minions Revive 8% faster |
| 85 | Minion Revive Speed | Minions Revive 10% faster |
| 86 | Minion Revive Speed | Minions Revive 10% faster |
| 87 | Physical Damage | 10% increased Physical Damage |
| 88 | **Madness in the Bones** (Notable) | Gain 8% of Physical Damage as extra Chaos Damage |
| 89 | Mana Regeneration while Stealthed | 20% increased Mana Regeneration rate while in Stealth |
| 90 | Movement Speed while Stealthed | 3% increased Movement Speed while in Stealth |
| 91 | **Teachings of the Brotherhood** (Notable) | -1 second to Energy Shield Recharge Delay when you enter Stealth // 40% increased Mana Regeneration rate while in Stealth |
| 92 | Ambush Damage | 15% increased Damage with Ambushing Skills |
| 93 | Ambush Damage | 15% increased Damage with Ambushing Skills |
| 94 | **Commandments of Silence** (Notable) | 1% Increased Blind Effect per Darkness spent in the last 8 seconds up to 30% // 1% Increased Chaos Damage per Darkness spent in the last 8 seconds up to 30% |

### Phase E: Wither engine: Withering Disintegration, Blighted Blade, dagger nodes (≈ level 73–92 (maps), +20 points, 114 total)

| # | Node | Effect |
|---|---|---|
| 95 | Chaos Damage | 13% increased Chaos Damage |
| 96 | Chaos Damage | 13% increased Chaos Damage |
| 97 | Chaos Damage | 13% increased Chaos Damage |
| 98 | Chaos Damage | 13% increased Chaos Damage |
| 99 | **Pure Chaos** (Notable) | Gain 11% of Damage as Extra Chaos Damage |
| 100 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 101 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 102 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 103 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 104 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 105 | **Withering Disintegration** (Keystone) | Withered you inflict also increases Chaos Hit Damage Taken You deal no Damage over Time |
| 106 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 107 | Dagger Damage | 12% increased Damage with Daggers |
| 108 | Dagger Speed | 3% increased Attack Speed with Daggers |
| 109 | Dagger Speed | 3% increased Attack Speed with Daggers |
| 110 | Dagger Speed | 3% increased Attack Speed with Daggers |
| 111 | **Perandus Heirloom** (Notable) | +0.4 metres to Melee Strike Range with Daggers // 20% increased Projectile Speed while wielding a Dagger |
| 112 | Dagger Critical Damage | 20% increased Critical Damage Bonus with Daggers |
| 113 | Dagger Critical Damage | 20% increased Critical Damage Bonus with Daggers |
| 114 | **Blighted Blade** (Notable) | 50% chance to Wither on Hit for 4 seconds with Ambushing Dagger Skills |

### Phase F: Remnants: more and doubled Flames of Chayula / Darkness remnants (≈ level 93+, +11 points, 125 total)

| # | Node | Effect |
|---|---|---|
| 115 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 116 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 117 | Remnant Pickup Range | Remnants can be collected from 20% further away |
| 118 | Remnant Pickup Range | Remnants can be collected from 20% further away |
| 119 | **Remnant Attraction** (Notable) | 10% chance to create an additional Remnant // Remnants can be collected from 50% further away |
| 120 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 121 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 122 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 123 | Remnant Pickup Range | Remnants can be collected from 20% further away |
| 124 | Remnant Pickup Range | Remnants can be collected from 20% further away |
| 125 | **Empowering Remnants** (Notable) | 15% chance for Remnants you create to grant their effects twice |

Node IDs (for planners): 10364, 55342, 17248, 53960, 49220, 21336, 62984, 15975, 48198, 8975, 61196, 56045, 11604, 17088, 11871, 53471, 11836, 32721, 16387, 51741, 57821, 60184, 2802, 162, 47569, 31765, 31840, 14715, 63084, 5207, 24958, 41877, 33463, 46442, 53065, 7207, 19206, 16705, 34621, 535, 20677, 4346, 4519, 13724, 58329, 31950, 8569, 47177, 11672, 40783, 63009, 37593, 63739, 46124, 59538, 47976, 14446, 64705, 1022, 17236, 36776, 42379, 3463, 4328, 24165, 55901, 64340, 21877, 49996, 32183, 12253, 41017, 13864, 18255, 44322, 41886, 9663, 19359, 52245, 39987, 18913, 12419, 56063, 15358, 10320, 14548, 34520, 23738, 25226, 12080, 10451, 35965, 2024, 49819, 58022, 5186, 6800, 32438, 55149, 61403, 48736, 3251, 10131, 46554, 59451, 722, 3419, 20429, 28797, 632, 56366, 35755, 54058, 4423, 25557, 4059, 18744, 60324, 1506, 57710, 8616, 46819, 13909, 62679, 40985
