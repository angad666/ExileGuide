# Prospero's Coin: modifiers (PoE2 1.0.0.1)

![Prospero's Coin modifiers](prospero-coin-mods.png)

Read from GGG's game files for patch 1.0.0.1 (patch-poe2.poecdn.com): the 2 Prospero's Coin bases (class `Coin`, `Metadata/Items/AssassinCoins/AssassinCoin1` and `AssassinCoin2`, Assassin ascendancy) take mods from their own mod domain (40), which only coins use. Text is the game's own English stat descriptions; ranges are the rolls stored in the files.

- **168 mods can roll** (71 prefixes, 97 suffixes), every one with the same spawn weight (1), so each is equally likely within its slot.
- Prefixes come in 2 tiers. The files don't say which coin or item level gets which tier: every coin mod has level 0 and the same spawn tag.
- Suffixes have 1 tier. Many are other ascendancies' notables: the files name some outright (`AssassinDeadeyePointBlank`, `ascendancy_lich_...` for Price of Power), and others carry notable names (Pyromantic Pact, Now and Again, Crimson Power, Sanguine Tides, Vitality Siphon, Sacred Flow...).
- 3 more have spawn weight 0 and never roll: AssassinGainVampiricBoostPerDuration and DummyStatDisplayNothing (23 tiers) show no text; AssassinCoinBlackenedHeart (1% increased Magnitude of Unholy Might Buffs you grant per 100 maximum Mana) is switched off.

## Prefixes

| Mod | Tier 1 | Tier 2 |
|---|---|---|
| AllDefences | (10-16)% increased Global Armour, Evasion and Energy Shield | (14-25)% increased Global Armour, Evasion and Energy Shield |
| GlobalEvasionRatingPercent | (15-20)% increased Evasion Rating | (18-30)% increased Evasion Rating |
| GlobalEnergyShieldPercent | (15-20)% increased maximum Energy Shield | (18-30)% increased maximum Energy Shield |
| BlindEffect | (15-20)% increased Blind Effect | (18-30)% increased Blind Effect |
| MaximumLifeIncreasePercent | (3-5)% increased maximum Life | (4-7)% increased maximum Life |
| MaximumManaIncreasePercent | (3-5)% increased maximum Mana | (4-7)% increased maximum Mana |
| AttackDamage | (15-20)% increased Attack Damage | (18-30)% increased Attack Damage |
| ElementalDamagePercent | (15-20)% increased Elemental Damage | (18-30)% increased Elemental Damage |
| PhysicalDamagePercent | (15-20)% increased Global Physical Damage | (18-30)% increased Global Physical Damage |
| ChaosDamageForJewel | (13-21)% increased Chaos Damage | (19-31)% increased Chaos Damage |
| AmbushDamage | (15-25)% increased Damage with Ambushing Skills | (20-35)% increased Damage with Ambushing Skills |
| ImpaleEffect | (12-18)% increased Impale Magnitude | (16-25)% increased Impale Magnitude |
| GlobalCooldownRecovery | (10-12)% increased Cooldown Recovery Rate | (12-15)% increased Cooldown Recovery Rate |
| AdditionalMaximumImpale | You can apply +(2-3) Maximum Impales on targets | You can apply +(3-4) Maximum Impales on targets |
| ImpaleSurpassingChanceExtraction | (12-15)% Surpassing chance to extract an additional Impale | (15-25)% Surpassing chance to extract an additional Impale |
| IncreasedAccuracyPercent | (15-25)% increased Accuracy Rating | (20-35)% increased Accuracy Rating |
| ElementalPenetration | Damage Penetrates (6-10)% Elemental Resistances | Damage Penetrates (9-15)% Elemental Resistances |
| CriticalStrikeChance | (6-12)% increased Critical Hit Chance | (10-20)% increased Critical Hit Chance |
| CriticalStrikeMultiplier | (12-20)% increased Critical Damage Bonus | (18-28)% increased Critical Damage Bonus |
| ManaCostEfficiency | (10-15)% increased Mana Cost Efficiency | (14-20)% increased Mana Cost Efficiency |
| CurseEffectiveness | (6-8)% increased Curse Magnitudes | (8-10)% increased Curse Magnitudes |
| LifeLeechAmount | (10-15)% increased amount of Life Leeched | (14-20)% increased amount of Life Leeched |
| BeltFlaskRecovery | (15-25)% increased Life and Mana Recovery from Flasks | (20-35)% increased Life and Mana Recovery from Flasks |
| AilmentEffect | (10-15)% increased Magnitude of Ailments you inflict | (14-25)% increased Magnitude of Ailments you inflict |
| DamagingAilmentDuration | (10-15)% increased Duration of Damaging Ailments on Enemies | (14-25)% increased Duration of Damaging Ailments on Enemies |
| FasterAilmentDamageForJewel | Damaging Ailments deal damage (5-10)% faster | Damaging Ailments deal damage (8-15)% faster |
| MarkEffect | (15-25)% increased Effect of your Mark Skills | (20-35)% increased Effect of your Mark Skills |
| ProjectileSpeed | (12-18)% increased Projectile Speed | (15-22)% increased Projectile Speed |
| RemnantEffect | Remnants you create have (10-15)% increased effect | Remnants you create have (13-18)% increased effect |
| RemnantPickupRadiusIncrease | Remnants can be collected from (15-25)% further away | Remnants can be collected from (22-35)% further away |
| AreaOfEffect | (6-10)% increased Area of Effect | (8-12)% increased Area of Effect |
| DamageVsRareOrUnique | (15-25)% increased Damage with Hits against Rare and Unique Enemies | (20-30)% increased Damage with Hits against Rare and Unique Enemies |
| IncreasedBlockChance | (5-10)% increased Block chance | (8-15)% increased Block chance |
| ExertedAttackDamage | Empowered Attacks deal (15-25)% increased Damage | Empowered Attacks deal (20-30)% increased Damage |
| EnergyGeneration | Meta Skills gain (8-15)% increased Energy | Meta Skills gain (12-20)% increased Energy |
| EnergyShieldDelay | (6-10)% faster start of Energy Shield Recharge | (9-14)% faster start of Energy Shield Recharge |
| ElectrocuteDamageIncrease | (15-25)% increased Electrocute Buildup | (20-35)% increased Electrocute Buildup |
| FreezeDamageIncrease | (15-25)% increased Freeze Buildup | (20-35)% increased Freeze Buildup |
| StunDamageIncrease | (15-25)% increased Stun Buildup | (20-35)% increased Stun Buildup |
| PinBuildup | (15-25)% increased Pin Buildup | (20-35)% increased Pin Buildup |
| IncreasedAilmentThreshold | (15-25)% increased Elemental Ailment Threshold | (20-40)% increased Elemental Ailment Threshold |
| IncreasedStunThreshold | (15-25)% increased Stun Threshold | (20-40)% increased Stun Threshold |
| WarcrySpeed | (15-25)% increased Warcry Speed | (20-40)% increased Warcry Speed |
| WitheredEffect | (10-15)% increased Withered Magnitude | (14-25)% increased Withered Magnitude |
| SkillEffectDuration | (8-15)% increased Skill Effect Duration | (12-20)% increased Skill Effect Duration |
| LifeRecoupForJewel | (4-8)% of Damage taken Recouped as Life | (7-12)% of Damage taken Recouped as Life |
| LifeRegenerationRate | (10-15)% increased Life Regeneration rate | (13-19)% increased Life Regeneration rate |
| ManaRegeneration | (10-15)% increased Mana Regeneration Rate | (13-19)% increased Mana Regeneration Rate |
| MaximumLifeOnKillPercent | Recover (1-2)% of maximum Life on Kill | Recover (2-3)% of maximum Life on Kill |
| MaximumManaOnKillPercent | Recover (1-2)% of maximum Mana on Kill | Recover (2-3)% of maximum Mana on Kill |
| MaximumDarkness | +(3-5) to Maximum Darkness | +(4-7) to Maximum Darkness |
| MovementSpeedWhileStealth | (4-5)% increased Movement Speed while in Stealth | (5-7)% increased Movement Speed while in Stealth |
| MovementVelocity | (2-4)% increased Movement Speed | (4-6)% increased Movement Speed |
| Strength | +(10-20) to Strength | +(15-25) to Strength |
| Dexterity | +(10-20) to Dexterity | +(15-25) to Dexterity |
| Intelligence | +(10-20) to Intelligence | +(15-25) to Intelligence |
| DamageWithShades | (15-25)% increased damage with Shades | (20-35)% increased damage with Shades |
| ShadeLife | Shades have (15-25)% increased maximum Life | Shades have (20-35)% increased maximum Life |
| ShadeDuration | (15-25)% increased Shade duration | (20-35)% increased Shade duration |
| FreezeDuration | (5-10)% increased Freeze Duration on Enemies | (8-12)% increased Freeze Duration on Enemies |
| ElectrocuteDuration | (5-10)% increased Electrocution Duration | (8-12)% increased Electrocution Duration |
| PinDuration | (5-10)% increased Pin Duration | (8-12)% increased Pin Duration |
| EvasionAppliesToDeflection | Gain Deflection Rating equal to (8-15)% of Evasion Rating | Gain Deflection Rating equal to (12-18)% of Evasion Rating |
| DamageasExtraFire | Gain (4-6)% of Damage as Extra Fire Damage | Gain (5-8)% of Damage as Extra Fire Damage |
| DamageasExtraCold | Gain (4-6)% of Damage as Extra Cold Damage | Gain (5-8)% of Damage as Extra Cold Damage |
| DamageasExtraLightning | Gain (4-6)% of Damage as Extra Lightning Damage | Gain (5-8)% of Damage as Extra Lightning Damage |
| FireResistance | +(6-10)% to Fire Resistance | +(8-15)% to Fire Resistance |
| ColdResistance | +(6-10)% to Cold Resistance | +(8-15)% to Cold Resistance |
| LightningResistance | +(6-10)% to Lightning Resistance | +(8-15)% to Lightning Resistance |
| ChaosResistance | +(3-7)% to Chaos Resistance | +(7-11)% to Chaos Resistance |
| GloryGeneration | (15-25)% increased Glory generation | (20-35)% increased Glory generation |

## Suffixes

| Mod | Roll |
|---|---|
| IgnoreArmourChance | Hits have (35-50)% chance to ignore Enemy Monster Physical Damage Reduction |
| DeflectionAndEnergyShieldFasterStart | Gain Deflection Rating equal to (10-15)% of Evasion Rating / (8-12)% faster start of Energy Shield Recharge |
| MaximumDarkness | +(4-5) to Maximum Darkness |
| AdditionalShadeLimit | +1 to Shade Limit |
| AssassinCoinReaper | Consume all Power Charges when you enter Stealth to gain equivalent Reaper's Touch |
| AssassinDeadeyePointBlank | Projectiles deal 0% more Hit damage to targets in the first 3.5 metres of their movement, scaling up with distance travelled to reach (7-10)% after 7 metres |
| MeleeSplash | Strikes deal Splash Damage |
| GloryOnKill | Generate 1 Glory when you kill an enemy |
| WarcriesExertAnAdditionalAttack | Warcries Empower an additional Attack |
| IntimidateOnKillChance | Intimidate enemies in your Presence on kill |
| ParryBaseDuration | Parried Debuff lasts for an additional +1 second |
| AssassinCoinMasterAtArmsIgniteDuration | (15-20)% more Ignite duration |
| GlobalCooldownRecovery | (15-20)% increased Cooldown Recovery Rate |
| LeechBloodLossOnKill | (15-20)% of Blood Loss on enemies Leeched as Life on Killing Blow |
| PhysicalDamageLucky | Physical Damage with Hits is Lucky |
| FinalStrikesRepeat | Final Strikes can be performed twice in succession |
| AttackRepeatChance | Repeatable Attacks have (10-15)% chance to Repeat an additional time |
| AdditionalChainChance | Projectiles have (30-50)% additional chance to Chain |
| EmpoweredAttacksImpale | Hits with Empowered Attacks Impale |
| CorruptedBloodFromAmbushGlobal | Ambushing Hits inflict Corrupted Blood equal to (15-25)% of Damage |
| BlockPercent | +(8-10)% to Block chance |
| MaximumSpiritPercentage | 8% increased Spirit |
| SurpassingChanceBranchingFissure | Fissures Branch an additional time |
| DeflectGrantsFrenzyCharge | Deflecting grants a Frenzy Charge if you haven't Deflected Recently |
| LightningDamageElectrocuteAndCannotShock | Lightning damage from Hits does not Contribute to Shock Chance / Lightning damage from Hits Contributes to Electrocution Buildup |
| RingIgniteProliferation | Ignites you inflict spread to other Enemies that / stay within 1.5 metres for 0.5 seconds |
| ColdDamageTakenPerFreezeConsume | Enemies take (4-5)% increased Cold Damage for each time you have Consumed Freeze from them in the past 8 seconds |
| GuardOnBlockBasedOnDamagePrevention | Gain Guard for 4 seconds equal to (10-12)% of Damage Blocked |
| UniqueSkillsGainXGloryEvery2Seconds | Skills which require Glory generate 3 Glory every 2 seconds |
| AssassinCoinFarShot | Projectiles deal (7-10)% more Hit damage to targets in the first 3.5 metres of their movement, scaling down with distance travelled to reach 0% after 7 metres |
| AdditionalProjectileChance | +(40-50)% Surpassing chance to fire an additional Projectile |
| TailwindOnEnteringStealth | Gain 1 Tailwind when you enter Stealth |
| MarkEffect | (25-30)% increased Effect of your Mark Skills |
| AssassinCoinBullseye | Apply (2-3) Critical Weakness to Enemies when Consuming a Mark on them |
| AdditionalFrenzyChargeChance | (20-30)% chance when you gain a Frenzy Charge to gain an additional Frenzy Charge |
| AssassinCoinThrillingChase | Benefits from consuming Frenzy Charges for your Skills have (15-20)% chance to be doubled |
| AssassinCoinSustainablePractices | (15-20)% of Evasion Rating also grants Elemental Damage reduction |
| AssassinCoinOverwhelmingToxicity | Targets can be affected by +1 of your Poisons at the same time / 20% less Poison Duration |
| SlowPotency | (25-40)% reduced Slowing Potency of Debuffs on You |
| MovementVelocityPenaltyWhilePerformingAction | (10-15)% reduced Movement Speed Penalty from using Skills while moving |
| FlaskDuration | (60-80)% increased Flask Effect Duration |
| PhysicalDamageTakenAsFirePercent | (6-10)% of Physical Damage from Hits taken as Fire Damage |
| LightningDamageTakenAsFire | (18-30)% of Lightning Damage from Hits taken as Fire Damage |
| ColdDamageTakenAsFire | (18-30)% of Cold Damage from Hits taken as Fire Damage |
| AssassinCoinPyromanticPact | pyromantic_pact_all_damage_%_to_gain_as_fire_to_grant_to_non_channelling_spells_per_100_current_mana [1,1] / pyromantic_pact_max_mana_permyriad_to_add_to_non_channelled_spell_mana_cost [2,2] |
| AssassinCoinSunderTheFlesh | +(1.5-3)% to Spell Critical Hit Chance / Maximum base Critical Hit Chance for Spells is 15% |
| AssassinCoinVitalitySiphon | (5-7.5)% of Spell Damage Leeched as Life |
| LifeCost | (30-50)% of Skill Mana Costs Converted to Life Costs |
| AssassinCoinWhispersoftheFlesh | Targets Cursed by you have (50-100)% reduced Life Regeneration Rate |
| AssassinCoinGraspingWounds | (6-10)% of Life Loss from Hits is prevented, then that much Life is lost over 4 seconds instead |
| AssassinCoinCrimsonPower | Gain additional maximum Life equal to (15-30)% of the Item Energy Shield on Equipped Body Armour |
| AssassinCoinSanguineTides | 50% increased amount of Life Leeched / Leech Life 30% slower |
| AssassinCoinRupturetheSoul | Cursed Enemies killed by you, or by Allies in your Presence, have a 6% chance to explode, dealing a quarter of their maximum Life as Chaos damage |
| CurseDuration | Curse Skills have 100% increased Skill Effect Duration |
| AssassinCoinPriceofPower | Spells which do not already consume Power Charges consume a Power Charge if able to deal (10-15)% more Damage |
| DamageBypassEnergyShieldPercent | (12-18)% of Damage taken bypasses Energy Shield |
| AssassinCoinSoullessFormManaRecoveryBasedOnLife | Regenerate Mana equal to 0.33% of maximum Life per second |
| AssassinCoinForcedOutcome | Gain 10% increased Critical Hit Chance each second, up to 40%. This Critical Hit Chance is lost whenever you Critically Hit |
| DamageRemovedFromManaBeforeLife | (15-30)% of Damage is taken from Mana before Life |
| AdditionalTotems | +1 to maximum number of Summoned Totems |
| TotemCostEfficiency | (50-100)% increased Mana Cost Efficiency of Skills used by Totems |
| AdditionalTotemAndCostEfficiency | +1 to maximum number of Summoned Totems / (20-50)% increased Cost Efficiency of Skills used by Totems |
| AssassinCoinSacredFlow | +(12-18) to Spirit for each of your empty Charm slots |
| MaximumRage | +(6-10) to Maximum Rage |
| AssassinCoinReactiveGrowth | base_max_adaptations [3,3] / Adapt to the highest Elemental Damage Type of each Hit you take / (4-5)% less Damage taken of each Elemental Damage Type per matching Adaptation |
| DamageAsExtraRandomElement | Gain (10-15)% of Physical Damage as Extra Damage of a random Element |
| DamageAsExtraRandomElementAndExposureEffect | Gain 10% of Physical Damage as Extra Damage of a random Element / (10-20)% increased Exposure Effect |
| AssassinCoinForceofWill | (8-10)% increased Effect of Arcane Surge on you per ten percent missing Mana |
| AssassinCoinRefractedInfusion | (30-50)% chance when collecting an Elemental Infusion to gain another different Elemental Infusion |
| PhysicalDamageCanShock | Physical Damage from Hits also Contributes to Shock Chance |
| PhysicalDamageCanChill | Physical Damage from Hits also Contributes to Chill Magnitude |
| RemnantPickRangeAndEffect | Remnants can be collected from 50% further away / Remnants you create have (20-30)% increased effect |
| RemnantEffect | Remnants you create have (40-50)% increased effect |
| FireSkillLimit | +1 to Limit for Fire Skills |
| ColdSkillLimit | +1 to Limit for Cold Skills |
| LightningSkillLimit | +1 to Limit for Lightning Skills |
| AssassinCoinApexoftheMoment | Enemies in your Presence are Slowed by 10% |
| AssassinCoinNowandAgainEcho | Cascadable Spells have (12-15)% chance to Echo |
| AssassinCoinNowandAgainRepeat | Cascadable Spells have (8-10)% chance to Echo / Repeatable Spells have (8-10)% chance to Repeat an additional time |
| BlindEffect | (25-35)% increased Blind Effect |
| MinionStunBuildup | Minions cause (50-100)% increased Stun Buildup |
| EnergyShieldRecoveryRate | (16-25)% increased Energy Shield Recovery rate |
| AllFlaskChargeGeneration | Flasks gain 1 charges per Second |
| AssassinCoinTheFourthTeachingRechargeRate | (14-20)% more Energy Shield Recharge Rate while on Low Energy Shield |
| AssassinCoinTheFourthTeachingBaseRechargeTime | -0.3 seconds to base Energy Shield Recharge delay |
| AssassinCoinSacredRituals | (15-20)% of your current Energy Shield is added to your Armour for / determining your Physical Damage Reduction from Armour |
| ElementalDamageRemovedFromManaBeforeLife | (30-50)% of Elemental Damage is taken from Mana before Life |
| LifeFlaskAppliesToMana | (80-100)% of Mana Recovery from Flasks also applies to Life |
| ManaFlaskAppliesToLife | (40-50)% of Life Recovery from Flasks also applies to Mana |
| CharmSlots | Has 1 Charm Slot |
| LifeRecoveryPerMissingLife | (5-6)% increased Life Recovery rate per 5% missing Unreserved Life |
| CorruptedBloodImmunity | Corrupted Blood cannot be inflicted on you |
| AssassinRingEffect | (10-12)% increased bonuses gained from Equipped Rings and Amulets |
| ReservationEfficiencyPerIdol | (1-2)% increased Reservation Efficiency of Skills per Idol in your Equipment |
| CompanionDamagePerIdol | Companions deal (6-8)% increased damage per Idol in your Equipment |
| AssassinCoinCathasBalance | Companions gain added Attack damage equal to (20-25)% of your main hand Weapon's damage |
| AssassinCoinPenetrate | Attacks using your Weapons have Added Physical Damage equal / to (8-11)% of the Accuracy Rating on the Weapon |

Raw stat IDs are shown where the game has no English line for them (Pyromantic Pact: damage gained as fire per 100 current mana, extra mana cost; Reactive Growth: max 3 adaptations).

Regenerate: tools in the session scratchpad are not kept; the method is fetch-gamedata.js plus the Mods / Stats / ModType tables and data/statdescriptions/stat_descriptions.csd + passive_skill_stat_descriptions.csd.
