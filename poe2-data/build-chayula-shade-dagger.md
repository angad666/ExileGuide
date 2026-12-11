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
4. Wither and Decay explosions finish the rest.

## Ascendancy: Acolyte of Chayula (8 points)

| Trial | Points | Nodes | Why |
|---|---|---|---|
| 1st | 2 | Damage as Chaos (Gain 4% of Damage as Extra Chaos) → **Grasp of the Void** | Grants **Void Illusion**: "creates a short-lived Shade whenever you dodge roll". Free Shades for your ambush echoes. |
| 2nd | 2 | Chaos Damage (11%) → **Herald of the Dreamer** | Grants **Herald of Chayula**: Decay on attack hits, Chaos explosions on kills; Dreamer's Wrath explodes living targets. |
| 3rd | 2 | Chaos Resistance (+7%) → **Chayula's Gift** | +10% maximum Chaos Resistance, 20% of Physical damage taken as Chaos, Chaos Resistance doubled: the build's main layer of defence. |
| 4th | 2 | Chaos Damage (11%) → **Archon of Chayula** | Builds Glory from your Chaos damage, then you become the Dreamer's Archon for a burst window. |

Skip the **Order of the Keepers / Shared Teachings** branch: "The Keeper will use socketed **Quarterstaff** Skills", so it does nothing for daggers.
Alternative 4th trial: Skill Speed → **Waking Dream** → Skill Speed → **Lucid Dreaming** ("Remnants you create have 50% increased effect", so each Engulf remnant gives more Darkness). That costs 4 points, so it replaces Archon *and* Chayula's Gift.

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

## Passive tree route (122 points)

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
- **Withering Disintegration** (keystone)
- Perandus Heirloom and **Blighted Blade** (50% chance to Wither on Hit with Ambushing dagger skills)

## Gear

- **Weapon: daggers.** Your loot filter already highlights the top 2 physical-DPS dagger bases for your area level, and plays the divine sound for the best one. Endgame: **Storm Dagger** (15–86, 85.8 pDPS) or **Hexed Blade** (17.5% crit). Look for physical damage, extra Chaos damage, crit, and attack speed.
- **Armour: Evasion/Energy Shield hybrid bases.** Your filter highlights these too. Monk's start area is Evasion/ES nodes, and Chayula's Gift handles Chaos.
- **Resistances:** Chayula's Gift doubles Chaos Resistance and raises its maximum by 10%. Physical taken as Chaos makes Chaos Resistance a defence layer, so don't neglect it.
- **Prospero's Coin is not available** to this build. It belongs to the Assassin ascendancy (its Prospero's Blade notable grants contracts and the coin).

## What to verify in game (I could not)

1. **Dark Torture vs Shade echoes:** its text says attacks "count as Attacking from Stealth". Echoes need "Ambushing with a Melee Attack". Check that Shades echo a Dark Torture Shadow Assault while you're *not* in Stealth. If they don't, ambush from real Stealth (Shroud, Void Illusion, Duplicity) instead.
2. **Withering Presence** has no effect while you're in Stealth (no Presence), so Withering Touch and Blighted Blade must keep Wither stacked.
3. **Gem tiers and levels** come from the files (crafting level and level requirement). When each uncut gem tier drops in 1.0's campaign isn't in the files I read.
4. **Point budget:** the route assumes about 122 points. If 1.0 gives fewer, drop Phase F first, then Perandus Heirloom.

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

### Phase B: Stealth & Shade core: Darkness, +2 Shade Limit, Ambush crits (≈ level 17–38, +26 points, 44 total)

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

### Phase C: Spectral Shades: Shade damage becomes Chaos (≈ level 39–52, +21 points, 65 total)

| # | Node | Effect |
|---|---|---|
| 45 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 46 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 47 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 48 | Shade Damage | 12% increased damage with Shades |
| 49 | Shade Damage | 12% increased damage with Shades |
| 50 | Shade Damage | 12% increased damage with Shades |
| 51 | **Veil Beyond Death** (Notable) | Your Shades are Spectral |
| 52 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 53 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 54 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 55 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 56 | Shade Damage | 12% increased damage with Shades |
| 57 | Shade Damage | 12% increased damage with Shades |
| 58 | **Whispers from the Dark** (Notable) | Enemies within 2 metres of your Shades are Haunted |
| 59 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 60 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 61 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 62 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 63 | Shade Life | Shades have 15% increased maximum Life |
| 64 | Shade Life | Shades have 15% increased maximum Life |
| 65 | **Substitution** (Notable) | You Recoup 10% of damage taken by your Shades as Life // Shades have 25% increased maximum Life |

### Phase D: Chaos conversion & Darkness payoff (≈ level 53–68 (end of campaign), +24 points, 89 total)

| # | Node | Effect |
|---|---|---|
| 66 | Chaos Damage and Resistance | 5% increased Chaos Damage // +3% to Chaos Resistance |
| 67 | Chaos Resistance | +5% to Chaos Resistance |
| 68 | Chaos Damage and Resistance | 5% increased Chaos Damage // +3% to Chaos Resistance |
| 69 | **Distant Dreamer** (Notable) | Gain 5% of Damage as Extra Chaos Damage // +10% to Chaos Resistance // 50% reduced effect of Withered on you |
| 70 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 71 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 72 | Physical Damage | 10% increased Physical Damage |
| 73 | Physical as Extra Chaos Damage | Gain 3% of Physical Damage as extra Chaos Damage |
| 74 | Physical Damage | 10% increased Physical Damage |
| 75 | **Madness in the Bones** (Notable) | Gain 8% of Physical Damage as extra Chaos Damage |
| 76 | Mana Regeneration while Stealthed | 20% increased Mana Regeneration rate while in Stealth |
| 77 | Movement Speed while Stealthed | 3% increased Movement Speed while in Stealth |
| 78 | **Teachings of the Brotherhood** (Notable) | -1 second to Energy Shield Recharge Delay when you enter Stealth // 40% increased Mana Regeneration rate while in Stealth |
| 79 | Ambush Damage | 15% increased Damage with Ambushing Skills |
| 80 | Ambush Damage | 15% increased Damage with Ambushing Skills |
| 81 | **Commandments of Silence** (Notable) | 1% Increased Blind Effect per Darkness spent in the last 8 seconds up to 30% // 1% Increased Chaos Damage per Darkness spent in the last 8 seconds up to 30% |
| 82 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 83 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 84 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 85 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 86 | Chaos Damage and Duration | 7% increased Chaos Damage // 5% increased Skill Effect Duration |
| 87 | Chaos Damage and Duration | 7% increased Chaos Damage // 5% increased Skill Effect Duration |
| 88 | Chaos Damage and Duration | 7% increased Chaos Damage // 5% increased Skill Effect Duration |
| 89 | **Lingering Horror** (Notable) | 29% increased Chaos Damage // 15% increased Skill Effect Duration |

### Phase E: Wither engine: Withering Disintegration, Blighted Blade, dagger nodes (≈ level 69–88 (maps), +20 points, 109 total)

| # | Node | Effect |
|---|---|---|
| 90 | Chaos Damage | 13% increased Chaos Damage |
| 91 | Chaos Damage | 13% increased Chaos Damage |
| 92 | Chaos Damage | 13% increased Chaos Damage |
| 93 | Chaos Damage | 13% increased Chaos Damage |
| 94 | **Pure Chaos** (Notable) | Gain 11% of Damage as Extra Chaos Damage |
| 95 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 96 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 97 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 98 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 99 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 100 | **Withering Disintegration** (Keystone) | Withered you inflict also increases Chaos Hit Damage Taken You deal no Damage over Time |
| 101 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 102 | Dagger Damage | 12% increased Damage with Daggers |
| 103 | Dagger Speed | 3% increased Attack Speed with Daggers |
| 104 | Dagger Speed | 3% increased Attack Speed with Daggers |
| 105 | Dagger Speed | 3% increased Attack Speed with Daggers |
| 106 | **Perandus Heirloom** (Notable) | +0.4 metres to Melee Strike Range with Daggers // 20% increased Projectile Speed while wielding a Dagger |
| 107 | Dagger Critical Damage | 20% increased Critical Damage Bonus with Daggers |
| 108 | Dagger Critical Damage | 20% increased Critical Damage Bonus with Daggers |
| 109 | **Blighted Blade** (Notable) | 50% chance to Wither on Hit for 4 seconds with Ambushing Dagger Skills |

### Phase F: Optional: more Chaos damage + defences (or spend these on Life/ES you find) (≈ level 89+ (optional), +13 points, 122 total)

| # | Node | Effect |
|---|---|---|
| 110 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 111 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 112 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 113 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 114 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 115 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 116 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 117 | Attribute (+5 Dex or Int) | pick Dexterity or Intelligence for gem requirements |
| 118 | Chaos Damage | 13% increased Chaos Damage |
| 119 | Chaos Damage | 13% increased Chaos Damage |
| 120 | Chaos Damage | 13% increased Chaos Damage |
| 121 | Chaos Damage | 13% increased Chaos Damage |
| 122 | **Spiral into Insanity** (Notable) | 29% increased Chaos Damage // 20% increased Armour, Evasion and Energy Shield |

Node IDs (for planners): 10364, 55342, 17248, 53960, 49220, 21336, 62984, 15975, 48198, 8975, 61196, 56045, 11604, 17088, 11871, 53471, 11836, 32721, 16387, 51741, 57821, 60184, 2802, 162, 47569, 31765, 31840, 14715, 63084, 5207, 24958, 41877, 33463, 46442, 53065, 7207, 19206, 16705, 34621, 535, 20677, 4346, 4519, 13724, 59538, 47976, 14446, 64705, 1022, 17236, 36776, 42379, 3463, 4328, 24165, 55901, 64340, 21877, 49996, 32183, 12253, 41017, 13864, 18255, 44322, 41886, 9663, 19359, 52245, 25557, 55668, 58002, 45086, 34520, 23738, 25226, 12080, 10451, 35965, 2024, 49819, 58329, 31950, 8569, 47177, 39987, 18913, 12419, 56063, 58022, 5186, 6800, 32438, 55149, 61403, 48736, 3251, 10131, 46554, 59451, 722, 3419, 20429, 28797, 632, 56366, 35755, 54058, 4423, 11672, 39037, 57710, 56935, 39886, 47555, 53697, 3041, 858, 58387, 52454, 46604, 2138
