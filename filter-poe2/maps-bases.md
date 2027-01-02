# PoE2 maps filter: which weapon / armour bases are shown

`SSS-PoE2-Maps.filter`, built by `tools/poe2-filter/build-maps.js`: NeverSink 1.0.3b.2027.2.1 (poe2-profile LnlDQocB) at STRICT, except weapon and armour bases.
Every other Normal / Magic / Rare weapon or armour is hidden. Unidentified tier 4+ shows only on the top 2 bases of each table below at that item level. 
Only Rare, unidentified tier 3+; NeverSink's exceptional (quality / sockets), exotic, identified-top-mod and twice-corrupted items always show.
Identified items always show (weapons, armour, jewellery, charms, flasks, uniques): they come from the Genesis Tree, not from the ground.
Identified items with one valuable mod get NeverSink's loud identified-mod look: his list plus `identifiedTopMods` in maps-config.json.
Identified items with two mods worth 2+ divines together look like Divine Orbs: rings: minion damage + minion cooldown recovery; rings: minion damage + minion ailment magnitude; rings: minion damage + temporary minion limit; rings: minion crit chance + minion crit damage; rings: minion speed + minion cooldown recovery; rings: +1 spell levels (alone); rings: spell crit chance + spell crit damage; rings: spell damage + spell crit chance; rings: spell damage + maximum infusions; rings: extra damage with spells + spell damage; rings: extra lightning / fire / chaos with spells + spell crit chance; rings: extra fire with spells + spell crit damage.
Gear of 6+ inventory cells (Body Armours, Tower Shields, Crest Shields, Targes, Foci, Quivers, Bows, Crossbows, Quarterstaves, Two Hand Axes, Two Hand Maces, Two Hand Swords, One Hand Axes, One Hand Maces, One Hand Swords, Flails, Sceptres): Rare only from unidentified tier 4, Magic from tier 5.
Normal weapons and armour: only NeverSink's priced crafting bases (`$type->endgame->normalcraft->economy`) at the item level he lists them for.
Amulets, Rings, Belts: unidentified Rare tier 3+ or Magic tier 4+; Rares of any tier on NeverSink's best bases at item level 82+; Normal only on his economy crafting bases.
Stats: GGG's game data 1.0.1.2.3. Special look: none.
Also shown: rares on NeverSink's tier 1 rare bases (item level 65+, same unidentified tier), with his own rule and look (his `$type->rr $tier->t1_top` / `t1_other` list).

## Popular bases (poe.ninja)

No usage data yet (`filter-poe2/maps-usage.json` missing): the 2% popular-base rule and the 10% caster rule are off.

## Stand-ins until there is usage data

NeverSink's top rare base tier for classes without base stats, shown at every item level:

- Wands: Withered Wand, Galvanic Wand, Dueling Wand
- Staves: Chiming Staff, Roaring Staff, Sanctified Staff
- Sceptres: Rattling Sceptre, Omen Sceptre, Chronal Sceptre
- Quivers: Primed Quiver, Visceral Quiver

## Best base stats by item level

Top base an item of that level can be (base drop level <= item level), ties included.

### Body Armours: dex (evasion)

| Item level | Best |
|---|---|
| 1-3 | Leather Vest (L1, 30 EV) |
| 4-10 | Quilted Vest (L4, 49 EV) |
| 11-15 | Pathfinder Coat (L11, 96 EV) |
| 16-21 | Shrouded Vest (L16, 128 EV) |
| 22-25 | Rhoahide Coat (L22, 168 EV) |
| 26-32 | Studded Vest (L26, 194 EV) |
| 33-35 | Scout's Vest (L33, 240 EV) |
| 36-44 | Serpentscale Coat (L36, 260 EV) |
| 45-47 | Corsair Vest (L45, 320 EV), Patchwork Vest (L45, 320 EV) |
| 48-50 | Hunting Coat (L48, 339 EV) |
| 51-53 | Riding Coat (L51, 359 EV), Smuggler Coat (L51, 359 EV) |
| 54-57 | Strider Vest (L54, 379 EV) |
| 58-60 | Hardleather Coat (L58, 405 EV) |
| 61-64 | Exquisite Vest (L61, 425 EV) |
| 65-66 | Swiftstalker Coat (L65, 451 EV) |
| 67-69 | Swiftstalker Coat (L65, 451 EV), Belted Coat (L67, 451 EV) |
| 70+ | Slipstrike Vest (L70, 519 EV) |

### Body Armours: dex/int (evasion + es)

| Item level | Best |
|---|---|
| 1-10 | Hermit Garb (L1, 16 EV / 16 ES) |
| 11-15 | Waxed Jacket (L11, 53 EV / 25 ES) |
| 16-27 | Marabout Garb (L16, 71 EV / 30 ES) |
| 28-32 | Wayfarer Jacket (L28, 114 EV / 41 ES) |
| 33-38 | Anchorite Garb (L33, 132 EV / 46 ES) |
| 39-44 | Scalper's Jacket (L39, 154 EV / 51 ES) |
| 45-47 | Scoundrel Jacket (L45, 176 EV / 57 ES) |
| 48-50 | Oiled Jacket (L48, 187 EV / 60 ES) |
| 51-53 | Evangelist Garb (L51, 197 EV / 63 ES) |
| 54-57 | Clandestine Jacket (L54, 208 EV / 65 ES) |
| 58-60 | Monastic Garb (L58, 223 EV / 69 ES) |
| 61-64 | Reckoner Jacket (L61, 234 EV / 72 ES) |
| 65-66 | Sleek Jacket (L65, 248 EV / 76 ES) |
| 67-69 | Sleek Jacket (L65, 248 EV / 76 ES), Umbral Garb (L67, 248 EV / 76 ES) |
| 70-72 | Primal Markings (L70, 268 EV / 82 ES) |
| 73+ | Assassin Garb (L73, 285 EV / 87 ES) |

### Body Armours: int (es)

| Item level | Best |
|---|---|
| 1-4 | Tattered Robe (L1, 28 ES) |
| 5-10 | Feathered Robe (L5, 35 ES) |
| 11-15 | Hexer's Robe (L11, 45 ES) |
| 16-21 | Bone Raiment (L16, 54 ES) |
| 22-27 | Silk Robe (L22, 64 ES) |
| 28-32 | Keth Raiment (L28, 74 ES) |
| 33-39 | Votive Raiment (L33, 83 ES) |
| 40-44 | Altar Robe (L40, 95 ES) |
| 45-47 | Avian Robe (L45, 103 ES), Elementalist Robe (L45, 103 ES) |
| 48-48 | Cursespeaker's Robe (L48, 109 ES) |
| 49-50 | Mystic Raiment (L49, 110 ES) |
| 51-53 | Luxurious Robe (L51, 114 ES) |
| 54-57 | Imperial Robe (L54, 119 ES) |
| 58-60 | Scholar's Raiment (L58, 126 ES) |
| 61-64 | Havoc Raiment (L61, 131 ES) |
| 65+ | Vile Robe (L65, 171 ES) |

### Body Armours: str (armour)

| Item level | Best |
|---|---|
| 1-3 | Rusted Cuirass (L1, 45 AR) |
| 4-10 | Fur Plate (L4, 66 AR) |
| 11-15 | Iron Cuirass (L11, 115 AR) |
| 16-19 | Raider Plate (L16, 150 AR) |
| 20-26 | Maraketh Cuirass (L20, 178 AR) |
| 27-32 | Steel Plate (L27, 228 AR) |
| 33-36 | Full Plate (L33, 270 AR) |
| 37-44 | Vaal Cuirass (L37, 298 AR) |
| 45-47 | Barbarian Plate (L45, 355 AR), Juggernaut Plate (L45, 355 AR) |
| 48-49 | Rugged Cuirass (L48, 376 AR) |
| 50-50 | Chieftain Cuirass (L50, 390 AR) |
| 51-53 | Sandsworn Cuirass (L51, 397 AR) |
| 54-57 | Colosseum Plate (L54, 418 AR) |
| 58-60 | Champion Cuirass (L58, 446 AR) |
| 61-64 | Glorious Plate (L61, 467 AR) |
| 65-66 | Soldier Cuirass (L65, 496 AR) |
| 67-69 | Soldier Cuirass (L65, 496 AR), Conqueror Plate (L67, 496 AR) |
| 70-72 | Soldier Cuirass (L65, 496 AR), Conqueror Plate (L67, 496 AR), Ornate Plate (L70, 496 AR) |
| 73+ | Abyssal Cuirass (L73, 570 AR) |

### Body Armours: str/dex (armour + evasion)

| Item level | Best |
|---|---|
| 1-10 | Chain Mail (L1, 25 AR / 16 EV) |
| 11-15 | Rogue Armour (L11, 63 AR / 53 EV) |
| 16-25 | Vagabond Armour (L16, 83 AR / 71 EV) |
| 26-32 | Cloaked Mail (L26, 121 AR / 107 EV) |
| 33-36 | Explorer Armour (L33, 149 AR / 132 EV) |
| 37-44 | Scale Mail (L37, 164 AR / 147 EV) |
| 45-47 | Knight Armour (L45, 195 AR / 176 EV), Ring Mail (L45, 195 AR / 176 EV) |
| 48-49 | Scoundrel Armour (L48, 207 AR / 187 EV) |
| 50-50 | Ancestral Mail (L50, 214 AR / 194 EV) |
| 51-53 | Wanderer Armour (L51, 218 AR / 197 EV) |
| 54-57 | Lamellar Mail (L54, 230 AR / 208 EV) |
| 58-60 | Gladiator Armour (L58, 245 AR / 223 EV) |
| 61-64 | Heroic Armour (L61, 257 AR / 234 EV) |
| 65-74 | Dastard Armour (L65, 303 AR / 276 EV), Maji Platemail (L65, 303 AR / 276 EV) |
| 75+ | Death Mail (L75, 313 AR / 285 EV) |

### Body Armours: str/dex/int (armour + evasion + es)

| Item level | Best |
|---|---|
| 65+ | Sacrificial Regalia (L65, 273 AR / 248 EV / 76 ES) |

### Body Armours: str/int (armour + es)

| Item level | Best |
|---|---|
| 1-9 | Pilgrim Vestments (L1, 25 AR / 16 ES) |
| 10-15 | Pelt Mantle (L10, 59 AR / 24 ES) |
| 16-27 | Mail Vestments (L16, 83 AR / 30 ES) |
| 28-32 | Shaman Mantle (L28, 129 AR / 41 ES) |
| 33-35 | Ironclad Vestments (L33, 149 AR / 46 ES) |
| 36-42 | Sacrificial Mantle (L36, 160 AR / 48 ES) |
| 43+ | Ornate Ringmail (L43, 749 AR / 220 ES) |

### Helmets: dex (evasion)

| Item level | Best |
|---|---|
| 1-9 | Shabby Hood (L1, 19 EV) |
| 10-15 | Felt Cap (L10, 58 EV) |
| 16-25 | Lace Hood (L16, 84 EV) |
| 26-32 | Swathed Cap (L26, 127 EV) |
| 33-37 | Hunter Hood (L33, 158 EV) |
| 38-44 | Viper Cap (L38, 179 EV) |
| 45-47 | Corsair Cap (L45, 210 EV), Rotted Hood (L45, 210 EV) |
| 48-49 | Wool Cap (L48, 222 EV) |
| 50-50 | Leatherbound Hood (L50, 231 EV) |
| 51-53 | Narrow Hood (L51, 235 EV) |
| 54-56 | Velvet Cap (L54, 248 EV) |
| 57-60 | Covert Hood (L57, 261 EV) |
| 61-64 | Plumed Cap (L61, 279 EV) |
| 65-69 | Woven Cap (L65, 296 EV) |
| 70-74 | Desert Cap (L70, 311 EV) |
| 75-79 | Trapper Hood (L75, 326 EV) |
| 80+ | Freebooter Cap (L80, 340 EV) |

### Helmets: dex/int (evasion + es)

| Item level | Best |
|---|---|
| 5-9 | Hewn Mask (L5, 20 EV / 13 ES) |
| 10-15 | Face Mask (L10, 32 EV / 16 ES) |
| 16-27 | Hooded Mask (L16, 46 EV / 19 ES) |
| 28-32 | Veiled Mask (L28, 75 EV / 27 ES) |
| 33-44 | Tribal Mask (L33, 87 EV / 30 ES) |
| 45-47 | Oak Mask (L45, 115 EV / 37 ES), Solid Mask (L45, 115 EV / 37 ES) |
| 48-50 | Bandit Mask (L48, 122 EV / 39 ES) |
| 51-53 | Skulking Mask (L51, 129 EV / 41 ES) |
| 54-60 | Shaded Mask (L54, 137 EV / 43 ES) |
| 61-64 | Death Mask (L61, 153 EV / 47 ES) |
| 65-69 | Brigand Mask (L65, 163 EV / 50 ES) |
| 70-74 | Faridun Mask (L70, 171 EV / 52 ES) |
| 75-79 | Soaring Mask (L75, 179 EV / 55 ES) |
| 80+ | Grinning Mask (L80, 187 EV / 57 ES) |

### Helmets: int (es)

| Item level | Best |
|---|---|
| 1-9 | Twig Circlet (L1, 19 ES) |
| 10-15 | Wicker Tiara (L10, 29 ES) |
| 16-25 | Beaded Circlet (L16, 35 ES) |
| 26-32 | Chain Tiara (L26, 47 ES) |
| 33-39 | Feathered Tiara (L33, 54 ES) |
| 40-44 | Gold Circlet (L40, 62 ES) |
| 45-47 | Druidic Circlet (L45, 68 ES), Vermeil Circlet (L45, 68 ES) |
| 48-49 | Avian Tiara (L48, 71 ES) |
| 50-50 | Jade Tiara (L50, 73 ES) |
| 51-53 | Desert Circlet (L51, 75 ES) |
| 54-58 | Noble Circlet (L54, 78 ES) |
| 59-60 | Twilight Tiara (L59, 84 ES) |
| 61-64 | Magus Tiara (L61, 86 ES) |
| 65-69 | Skycrown Tiara (L65, 90 ES) |
| 70-74 | Sorcerous Tiara (L70, 97 ES) |
| 75-79 | Kamasan Tiara (L75, 103 ES) |
| 80+ | Ancestral Tiara (L80, 109 ES) |

### Helmets: str (armour)

| Item level | Best |
|---|---|
| 1-11 | Rusted Greathelm (L1, 29 AR) |
| 12-15 | Soldier Greathelm (L12, 80 AR) |
| 16-26 | Wrapped Greathelm (L16, 99 AR) |
| 27-32 | Spired Greathelm (L27, 149 AR) |
| 33-35 | Elite Greathelm (L33, 177 AR) |
| 36-44 | Warrior Greathelm (L36, 191 AR) |
| 45-47 | Commander Greathelm (L45, 233 AR), Corroded Greathelm (L45, 233 AR) |
| 48-50 | Mercenary Greathelm (L48, 246 AR) |
| 51-53 | Fierce Greathelm (L51, 260 AR), Homeguard Greathelm (L51, 260 AR) |
| 54-57 | Sentinel Greathelm (L54, 274 AR) |
| 58-60 | Goliath Greathelm (L58, 293 AR) |
| 61-64 | Guardian Greathelm (L61, 306 AR) |
| 65-69 | Warmonger Greathelm (L65, 325 AR) |
| 70-74 | Masked Greathelm (L70, 341 AR) |
| 75-79 | Paragon Greathelm (L75, 357 AR) |
| 80+ | Imperial Greathelm (L80, 374 AR) |

### Helmets: str/dex (armour + evasion)

| Item level | Best |
|---|---|
| 5-10 | Brimmed Helm (L5, 26 AR / 20 EV) |
| 11-15 | Guarded Helm (L11, 42 AR / 34 EV) |
| 16-25 | Visored Helm (L16, 54 AR / 46 EV) |
| 26-32 | Cowled Helm (L26, 80 AR / 70 EV) |
| 33-44 | Shielded Helm (L33, 97 AR / 87 EV) |
| 45-47 | Closed Helm (L45, 128 AR / 115 EV), Domed Helm (L45, 128 AR / 115 EV) |
| 48-50 | Engraved Helm (L48, 136 AR / 122 EV) |
| 51-53 | Soldier Helm (L51, 143 AR / 129 EV) |
| 54-60 | Decorated Helm (L54, 151 AR / 137 EV) |
| 61-64 | Gallant Helm (L61, 169 AR / 153 EV) |
| 65-69 | Ancient Visor (L65, 179 AR / 163 EV), Warded Helm (L65, 179 AR / 163 EV) |
| 70-74 | Cryptic Helm (L70, 188 AR / 171 EV) |
| 75-79 | Champion Helm (L75, 197 AR / 179 EV) |
| 80+ | Gladiatorial Helm (L80, 206 AR / 187 EV) |

### Helmets: str/dex/int (armour + evasion + es)

| Item level | Best |
|---|---|
| 65+ | Grand Visage (L65, 119 AR / 109 EV / 33 ES) |

### Helmets: str/int (armour + es)

| Item level | Best |
|---|---|
| 5-9 | Iron Crown (L5, 26 AR / 13 ES) |
| 10-15 | Horned Crown (L10, 39 AR / 16 ES) |
| 16-27 | Cultist Crown (L16, 54 AR / 19 ES) |
| 28-32 | Martyr Crown (L28, 85 AR / 27 ES) |
| 33-44 | Heavy Crown (L33, 97 AR / 30 ES) |
| 45-47 | Mailed Crown (L45, 128 AR / 37 ES), Spiritbone Crown (L45, 128 AR / 37 ES) |
| 48-50 | Forest Crown (L48, 136 AR / 39 ES) |
| 51-53 | Zealot Crown (L51, 143 AR / 41 ES) |
| 54-60 | Lavish Crown (L54, 151 AR / 43 ES) |
| 61-64 | Archon Crown (L61, 169 AR / 47 ES) |
| 65-69 | Druidic Crown (L65, 179 AR / 50 ES), Tenebrous Crown (L65, 179 AR / 50 ES) |
| 70-74 | Saintly Crown (L70, 188 AR / 52 ES) |
| 75-79 | Divine Crown (L75, 197 AR / 55 ES) |
| 80+ | Cryptic Crown (L80, 206 AR / 57 ES) |

### Gloves: dex (evasion)

| Item level | Best |
|---|---|
| 1-10 | Suede Bracers (L1, 10 EV) |
| 11-15 | Firm Bracers (L11, 31 EV) |
| 16-27 | Bound Bracers (L16, 42 EV) |
| 28-32 | Sectioned Bracers (L28, 68 EV) |
| 33-44 | Spined Bracers (L33, 79 EV) |
| 45-50 | Fine Bracers (L45, 105 EV), Hunting Bracers (L45, 105 EV) |
| 51-53 | Swift Bracers (L51, 118 EV) |
| 54-60 | Hardened Bracers (L54, 124 EV) |
| 61-64 | Engraved Bracers (L61, 139 EV) |
| 65-69 | Stalking Bracers (L65, 148 EV) |
| 70-74 | Grand Bracers (L70, 155 EV) |
| 75-79 | Barbed Bracers (L75, 163 EV) |
| 80+ | Polished Bracers (L80, 170 EV) |

### Gloves: dex/int (evasion + es)

| Item level | Best |
|---|---|
| 4-15 | Gauze Wraps (L4, 9 EV / 6 ES) |
| 16-32 | Linen Wraps (L16, 23 EV / 10 ES) |
| 33-44 | Spiral Wraps (L33, 43 EV / 15 ES) |
| 45-50 | Bandage Wraps (L45, 58 EV / 19 ES), Buckled Wraps (L45, 58 EV / 19 ES) |
| 51-53 | Cambric Wraps (L51, 65 EV / 21 ES) |
| 54-60 | Furtive Wraps (L54, 68 EV / 21 ES) |
| 61-64 | Utility Wraps (L61, 77 EV / 24 ES) |
| 65-79 | War Wraps (L65, 94 EV / 29 ES) |
| 80+ | War Wraps (L65, 94 EV / 29 ES), Secured Wraps (L80, 94 EV / 29 ES) |

### Gloves: int (es)

| Item level | Best |
|---|---|
| 1-11 | Torn Gloves (L1, 9 ES) |
| 12-15 | Sombre Gloves (L12, 15 ES) |
| 16-25 | Stitched Gloves (L16, 18 ES) |
| 26-32 | Jewelled Gloves (L26, 23 ES) |
| 33-44 | Intricate Gloves (L33, 27 ES) |
| 45-50 | Ominous Gloves (L45, 34 ES), Pauascale Gloves (L45, 34 ES) |
| 51-53 | Embellished Gloves (L51, 37 ES) |
| 54-60 | Embroidered Gloves (L54, 39 ES) |
| 61-64 | Adorned Gloves (L61, 43 ES) |
| 65-69 | Grim Gloves (L65, 45 ES) |
| 70-74 | Opulent Gloves (L70, 48 ES) |
| 75-79 | Vaal Gloves (L75, 51 ES) |
| 80+ | Sirenscale Gloves (L80, 54 ES) |

### Gloves: str (armour)

| Item level | Best |
|---|---|
| 1-10 | Stocky Mitts (L1, 15 AR) |
| 11-15 | Riveted Mitts (L11, 38 AR) |
| 16-26 | Tempered Mitts (L16, 49 AR) |
| 27-32 | Bolstered Mitts (L27, 75 AR) |
| 33-44 | Moulded Mitts (L33, 89 AR) |
| 45-50 | Detailed Mitts (L45, 116 AR), Plated Mitts (L45, 116 AR) |
| 51-53 | Elegant Mitts (L51, 130 AR) |
| 54-60 | Titan Mitts (L54, 137 AR) |
| 61-64 | Destroyer Mitts (L61, 153 AR) |
| 65-69 | Knightly Mitts (L65, 162 AR) |
| 70-74 | Ornate Mitts (L70, 171 AR) |
| 75-79 | Vaal Mitts (L75, 179 AR) |
| 80+ | Massive Mitts (L80, 187 AR) |

### Gloves: str/dex (armour + evasion)

| Item level | Best |
|---|---|
| 6-15 | Ringmail Gauntlets (L6, 14 AR / 11 EV) |
| 16-32 | Layered Gauntlets (L16, 27 AR / 23 EV) |
| 33-44 | Doubled Gauntlets (L33, 49 AR / 43 EV) |
| 45-50 | Ironmail Gauntlets (L45, 64 AR / 58 EV), Plate Gauntlets (L45, 64 AR / 58 EV) |
| 51-53 | Captain Gauntlets (L51, 72 AR / 65 EV) |
| 54-60 | Burnished Gauntlets (L54, 75 AR / 68 EV) |
| 61-64 | Ornate Gauntlets (L61, 84 AR / 77 EV) |
| 65-69 | Steelmail Gauntlets (L65, 89 AR / 81 EV) |
| 70-74 | Commander Gauntlets (L70, 94 AR / 85 EV) |
| 75-79 | Cultist Gauntlets (L75, 98 AR / 90 EV) |
| 80+ | Blacksteel Gauntlets (L80, 103 AR / 94 EV) |

### Gloves: str/dex/int (armour + evasion + es)

| Item level | Best |
|---|---|
| 65+ | Grand Manchettes (L65, 60 AR / 54 EV / 17 ES) |

### Gloves: str/int (armour + es)

| Item level | Best |
|---|---|
| 5-15 | Rope Cuffs (L5, 13 AR / 6 ES) |
| 16-32 | Aged Cuffs (L16, 27 AR / 10 ES) |
| 33-44 | Goldcast Cuffs (L33, 49 AR / 15 ES) |
| 45-50 | Braided Cuffs (L45, 64 AR / 19 ES), Kalguuran Cuffs (L45, 64 AR / 19 ES) |
| 51-53 | Heirloom Cuffs (L51, 72 AR / 21 ES) |
| 54-60 | Righteous Cuffs (L54, 75 AR / 21 ES) |
| 61-64 | Signet Cuffs (L61, 84 AR / 24 ES) |
| 65-79 | Tethering Bands (L65, 98 AR / 27 ES) |
| 80+ | Tethering Bands (L65, 98 AR / 27 ES), Adherent Cuffs (L80, 98 AR / 27 ES) |

### Boots: dex (evasion)

| Item level | Best |
|---|---|
| 1-10 | Rawhide Boots (L1, 15 EV) |
| 11-15 | Laced Boots (L11, 47 EV) |
| 16-32 | Embossed Boots (L16, 63 EV) |
| 33-44 | Lizardscale Boots (L33, 118 EV) |
| 45-50 | Bound Boots (L45, 157 EV), Flared Boots (L45, 157 EV) |
| 51-53 | Sleek Boots (L51, 177 EV) |
| 54-60 | Leatherplate Boots (L54, 186 EV) |
| 61-64 | Embroidered Boots (L61, 209 EV) |
| 65-69 | Cinched Boots (L65, 222 EV) |
| 70-74 | Cavalry Boots (L70, 233 EV) |
| 75-79 | Dragonscale Boots (L75, 244 EV) |
| 80+ | Drakeskin Boots (L80, 255 EV) |

### Boots: dex/int (evasion + es)

| Item level | Best |
|---|---|
| 5-15 | Frayed Shoes (L5, 15 EV / 10 ES) |
| 16-32 | Threaded Shoes (L16, 35 EV / 15 ES) |
| 33-44 | Hunting Shoes (L33, 65 EV / 22 ES) |
| 45-50 | Steelpoint Shoes (L45, 86 EV / 28 ES), Wayfarer Shoes (L45, 86 EV / 28 ES) |
| 51-53 | Silverbuckled Shoes (L51, 97 EV / 31 ES) |
| 54-60 | Velour Shoes (L54, 102 EV / 32 ES) |
| 61-64 | Bladed Shoes (L61, 115 EV / 35 ES) |
| 65-69 | Wanderer Shoes (L65, 122 EV / 37 ES) |
| 70-74 | Charmed Shoes (L70, 128 EV / 39 ES) |
| 75-79 | Quickslip Shoes (L75, 134 EV / 41 ES) |
| 80+ | Daggerfoot Shoes (L80, 140 EV / 43 ES) |

### Boots: int (es)

| Item level | Best |
|---|---|
| 1-10 | Straw Sandals (L1, 14 ES) |
| 11-15 | Wrapped Sandals (L11, 22 ES) |
| 16-26 | Lattice Sandals (L16, 27 ES) |
| 27-32 | Silk Slippers (L27, 36 ES) |
| 33-44 | Feathered Sandals (L33, 41 ES) |
| 45-50 | Flax Sandals (L45, 51 ES), Laced Sandals (L45, 51 ES) |
| 51-53 | Bangled Sandals (L51, 56 ES) |
| 54-60 | Studded Sandals (L54, 58 ES) |
| 61-64 | Elaborate Sandals (L61, 64 ES) |
| 65-69 | Bound Sandals (L65, 68 ES) |
| 70-74 | Luxurious Slippers (L70, 73 ES) |
| 75-79 | Sandsworn Sandals (L75, 78 ES) |
| 80+ | Sekhema Sandals (L80, 83 ES) |

### Boots: str (armour)

| Item level | Best |
|---|---|
| 1-10 | Rough Greaves (L1, 22 AR) |
| 11-15 | Iron Greaves (L11, 57 AR) |
| 16-26 | Bronze Greaves (L16, 74 AR) |
| 27-32 | Trimmed Greaves (L27, 112 AR) |
| 33-44 | Stone Greaves (L33, 133 AR) |
| 45-50 | Plated Greaves (L45, 174 AR), Reefsteel Greaves (L45, 174 AR) |
| 51-53 | Lionheart Greaves (L51, 195 AR) |
| 54-60 | Monument Greaves (L54, 206 AR) |
| 61-64 | Totemic Greaves (L61, 230 AR) |
| 65-69 | Bulwark Greaves (L65, 244 AR) |
| 70-74 | Ornate Greaves (L70, 256 AR) |
| 75-79 | Vaal Greaves (L75, 268 AR) |
| 80+ | Tasalian Greaves (L80, 280 AR) |

### Boots: str/dex (armour + evasion)

| Item level | Best |
|---|---|
| 6-15 | Mail Sabatons (L6, 22 AR / 17 EV) |
| 16-32 | Braced Sabatons (L16, 41 AR / 35 EV) |
| 33-44 | Stacked Sabatons (L33, 73 AR / 65 EV) |
| 45-50 | Covered Sabatons (L45, 96 AR / 86 EV), Soldiering Sabatons (L45, 96 AR / 86 EV) |
| 51-53 | Goldwork Sabatons (L51, 107 AR / 97 EV) |
| 54-60 | Flexile Sabatons (L54, 113 AR / 102 EV) |
| 61-64 | Bold Sabatons (L61, 126 AR / 115 EV) |
| 65-69 | Veteran Sabatons (L65, 134 AR / 122 EV) |
| 70-74 | Noble Sabatons (L70, 141 AR / 128 EV) |
| 75-79 | Fortress Sabatons (L75, 147 AR / 134 EV) |
| 80+ | Blacksteel Sabatons (L80, 154 AR / 140 EV) |

### Boots: str/dex/int (armour + evasion + es)

| Item level | Best |
|---|---|
| 65+ | Grand Cuisses (L65, 89 AR / 81 EV / 25 ES) |

### Boots: str/int (armour + es)

| Item level | Best |
|---|---|
| 5-15 | Padded Leggings (L5, 20 AR / 10 ES) |
| 16-32 | Secured Leggings (L16, 41 AR / 15 ES) |
| 33-44 | Pelt Leggings (L33, 73 AR / 22 ES) |
| 45-50 | Adherent Leggings (L45, 96 AR / 28 ES), Weaver Leggings (L45, 96 AR / 28 ES) |
| 51-53 | Bound Leggings (L51, 107 AR / 31 ES) |
| 54-60 | Gilt Leggings (L54, 113 AR / 32 ES) |
| 61-64 | Pious Leggings (L61, 126 AR / 35 ES) |
| 65-69 | Ancient Leggings (L65, 134 AR / 37 ES), Faithful Leggings (L65, 134 AR / 37 ES) |
| 70-74 | Ancient Leggings (L65, 134 AR / 37 ES), Faithful Leggings (L65, 134 AR / 37 ES), Apostle Leggings (L70, 134 AR / 37 ES) |
| 75-79 | Ancient Leggings (L65, 134 AR / 37 ES), Faithful Leggings (L65, 134 AR / 37 ES), Apostle Leggings (L70, 134 AR / 37 ES), Warlock Leggings (L75, 134 AR / 37 ES) |
| 80+ | Ancient Leggings (L65, 134 AR / 37 ES), Faithful Leggings (L65, 134 AR / 37 ES), Apostle Leggings (L70, 134 AR / 37 ES), Warlock Leggings (L75, 134 AR / 37 ES), Cryptic Leggings (L80, 134 AR / 37 ES) |

### Tower Shields: str (armour)

| Item level | Best |
|---|---|
| 1-5 | Splintered Tower Shield (L1, 18 AR) |
| 6-11 | Painted Tower Shield (L6, 33 AR) |
| 12-15 | Braced Tower Shield (L12, 50 AR) |
| 16-20 | Barricade Tower Shield (L16, 62 AR) |
| 21-27 | Effigial Tower Shield (L21, 76 AR) |
| 28-32 | Rampart Tower Shield (L28, 96 AR) |
| 33-35 | Heraldric Tower Shield (L33, 111 AR) |
| 36-44 | Stone Tower Shield (L36, 119 AR) |
| 45-47 | Aged Tower Shield (L45, 145 AR), Crucible Tower Shield (L45, 145 AR) |
| 48-49 | Metalworked Tower Shield (L48, 154 AR) |
| 50-50 | Ancestor Tower Shield (L50, 160 AR) |
| 51-53 | Cultist Tower Shield (L51, 163 AR) |
| 54-57 | Phalanx Tower Shield (L54, 171 AR) |
| 58-60 | Defiant Tower Shield (L58, 183 AR) |
| 61-64 | Blacksteel Tower Shield (L61, 192 AR) |
| 65-69 | Royal Tower Shield (L65, 203 AR) |
| 70-74 | Fortress Tower Shield (L70, 223 AR), Glacial Fortress (L70, 223 AR) |
| 75-79 | Vaal Tower Shield (L75, 244 AR) |
| 80+ | Tawhoan Tower Shield (L80, 264 AR) |

### Crest Shields: str/int (armour + es)

| Item level | Best |
|---|---|
| 1-6 | Blazon Crest Shield (L1, 10 AR / 6 ES) |
| 7-15 | Sigil Crest Shield (L7, 20 AR / 9 ES) |
| 16-27 | Emblem Crest Shield (L16, 34 AR / 12 ES) |
| 28-32 | Jingling Crest Shield (L28, 53 AR / 17 ES) |
| 33-35 | Sectarian Crest Shield (L33, 61 AR / 19 ES) |
| 36-44 | Omen Crest Shield (L36, 66 AR / 20 ES) |
| 45-47 | Painted Crest Shield (L45, 80 AR / 23 ES), Wayward Crest Shield (L45, 80 AR / 23 ES) |
| 48-49 | Engraved Crest Shield (L48, 85 AR / 24 ES) |
| 50-50 | Seer Crest Shield (L50, 88 AR / 25 ES) |
| 51-53 | Descry Crest Shield (L51, 89 AR / 26 ES) |
| 54-56 | Stoic Crest Shield (L54, 94 AR / 27 ES) |
| 57-60 | Empyreal Crest Shield (L57, 99 AR / 28 ES) |
| 61-64 | Deified Crest Shield (L61, 105 AR / 29 ES) |
| 65-69 | Intricate Crest Shield (L65, 112 AR / 31 ES) |
| 70-74 | Sekheman Crest Shield (L70, 123 AR / 34 ES) |
| 75-79 | Vaal Crest Shield (L75, 134 AR / 37 ES) |
| 80+ | Blacksteel Crest Shield (L80, 145 AR / 40 ES) |

### Targes: str/dex (armour + evasion)

| Item level | Best |
|---|---|
| 1-7 | Hardwood Targe (L1, 10 AR / 7 EV) |
| 8-15 | Pelage Targe (L8, 21 AR / 17 EV) |
| 16-25 | Studded Targe (L16, 34 AR / 29 EV) |
| 26-32 | Crescent Targe (L26, 50 AR / 44 EV) |
| 33-36 | Chiseled Targe (L33, 61 AR / 54 EV) |
| 37-44 | Feathered Targe (L37, 67 AR / 60 EV) |
| 45-47 | Ironwood Targe (L45, 80 AR / 72 EV), Stratified Targe (L45, 80 AR / 72 EV) |
| 48-50 | Fur-lined Targe (L48, 85 AR / 76 EV) |
| 51-53 | Carved Targe (L51, 89 AR / 81 EV), Mercenary Targe (L51, 89 AR / 81 EV) |
| 54-56 | Mosaic Targe (L54, 94 AR / 85 EV) |
| 57-60 | Aureate Targe (L57, 99 AR / 90 EV) |
| 61-61 | Grand Targe (L61, 105 AR / 96 EV) |
| 62-64 | Venerable Defender (L62, 107 AR / 97 EV) |
| 65-69 | Mammoth Targe (L65, 112 AR / 102 EV) |
| 70-74 | Baroque Targe (L70, 123 AR / 112 EV) |
| 75-79 | Soaring Targe (L75, 134 AR / 122 EV) |
| 80+ | Golden Targe (L80, 145 AR / 132 EV) |

### Bucklers: dex (evasion)

| Item level | Best |
|---|---|
| 1-4 | Leather Buckler (L1, 10 EV) |
| 5-10 | Wooden Buckler (L5, 18 EV) |
| 11-15 | Plated Buckler (L11, 31 EV) |
| 16-21 | Iron Buckler (L16, 42 EV) |
| 22-25 | Ridged Buckler (L22, 55 EV) |
| 26-32 | Spiked Buckler (L26, 64 EV) |
| 33-38 | Ringed Buckler (L33, 79 EV) |
| 39-44 | Edged Buckler (L39, 92 EV) |
| 45-47 | Laminate Buckler (L45, 105 EV), Oak Buckler (L45, 105 EV) |
| 48-49 | Painted Buckler (L48, 111 EV) |
| 50-50 | Pearl Buckler (L50, 116 EV) |
| 51-58 | Coiled Buckler (L51, 118 EV) |
| 59-60 | Array Buckler (L59, 135 EV) |
| 61-69 | Aegis Buckler (L61, 139 EV) |
| 70-74 | Gutspike Buckler (L70, 163 EV) |
| 75-79 | Ancient Buckler (L75, 178 EV) |
| 80+ | Desert Buckler (L80, 192 EV) |

### Foci: int (es)

| Item level | Best |
|---|---|
| 1-5 | Twig Focus (L1, 12 ES) |
| 6-9 | Woven Focus (L6, 15 ES) |
| 10-15 | Antler Focus (L10, 18 ES) |
| 16-21 | Engraved Focus (L16, 22 ES) |
| 22-25 | Tonal Focus (L22, 26 ES) |
| 26-32 | Crystal Focus (L26, 29 ES) |
| 33-35 | Voodoo Focus (L33, 34 ES) |
| 36-44 | Plumed Focus (L36, 36 ES) |
| 45-47 | Runed Focus (L45, 42 ES), Wreath Focus (L45, 42 ES) |
| 48-50 | Staghorn Focus (L48, 45 ES) |
| 51-53 | Jingling Focus (L51, 47 ES), Whorl Focus (L51, 47 ES) |
| 54-56 | Attuned Focus (L54, 49 ES) |
| 57-60 | Radiant Focus (L57, 51 ES) |
| 61-64 | Oracular Focus (L61, 54 ES) |
| 65-69 | Druidic Focus (L65, 62 ES) |
| 70-74 | Leyline Focus (L70, 71 ES) |
| 75-79 | Sacred Focus (L75, 81 ES) |
| 80+ | Tasalian Focus (L80, 91 ES) |

### Bows: physical DPS

| Item level | Best |
|---|---|
| 1-4 | Crude Bow (L1, 9.0 pDPS) |
| 5-10 | Shortbow (L5, 13.1 pDPS) |
| 11-15 | Warden Bow (L11, 18.4 pDPS) |
| 16-21 | Recurve Bow (L16, 25.3 pDPS) |
| 22-27 | Composite Bow (L22, 30.0 pDPS) |
| 28-32 | Dualstring Bow (L28, 31.0 pDPS) |
| 33-38 | Cultist Bow (L33, 35.4 pDPS) |
| 39-44 | Zealot Bow (L39, 46.8 pDPS) |
| 45-49 | Snakewood Shortbow (L45, 51.9 pDPS) |
| 50-50 | Tribal Bow (L50, 52.9 pDPS) |
| 51-60 | Rider Bow (L51, 58.2 pDPS) |
| 61-66 | Heavy Bow (L61, 69.0 pDPS) |
| 67-71 | Heartwood Shortbow (L67, 73.1 pDPS), Ironwood Shortbow (L67, 73.1 pDPS) |
| 72-76 | Cavalry Bow (L72, 78.6 pDPS) |
| 77+ | Warmonger Bow (L77, 84.0 pDPS) |

### Crossbows: physical DPS

| Item level | Best |
|---|---|
| 1-4 | Makeshift Crossbow (L1, 13.6 pDPS) |
| 5-9 | Tense Crossbow (L5, 20.0 pDPS) |
| 10-15 | Sturdy Crossbow (L10, 26.1 pDPS) |
| 16-19 | Varnished Crossbow (L16, 29.6 pDPS) |
| 20-25 | Dyad Crossbow (L20, 38.0 pDPS) |
| 26-32 | Alloy Crossbow (L26, 47.8 pDPS) |
| 33-37 | Bombard Crossbow (L33, 51.9 pDPS) |
| 38-44 | Construct Crossbow (L38, 61.2 pDPS) |
| 45-64 | Blackfire Crossbow (L45, 90.8 pDPS) |
| 65-76 | Trarthan Cannon (L65, 123.2 pDPS) |
| 77+ | Infernal Crossbow (L77, 144.8 pDPS) |

### Daggers: physical DPS

| Item level | Best |
|---|---|
| 1-4 | Glass Shank (L1, 10.2 pDPS) |
| 5-9 | Crone Knife (L5, 17.1 pDPS) |
| 10-15 | Simple Dagger (L10, 19.0 pDPS) |
| 16-19 | Skinning Knife (L16, 24.6 pDPS) |
| 20-26 | Moon Dagger (L20, 26.1 pDPS) |
| 27-32 | Engraved Knife (L27, 32.8 pDPS) |
| 33-38 | Obsidian Dagger (L33, 35.1 pDPS) |
| 39-44 | Bloodletting Dagger (L39, 39.9 pDPS) |
| 45-48 | Mail Breaker (L45, 46.8 pDPS) |
| 49-53 | Phantom Kris (L49, 49.9 pDPS) |
| 54-57 | Parrying Dagger (L54, 56.7 pDPS) |
| 58-66 | Charged Dirk (L58, 71.4 pDPS) |
| 67-76 | Hexed Blade (L67, 74.7 pDPS) |
| 77+ | Storm Dagger (L77, 85.8 pDPS) |

### Flails: physical DPS

| Item level | Best |
|---|---|
| 1-5 | Splintered Flail (L1, 10.9 pDPS) |
| 6-10 | Chain Flail (L6, 15.9 pDPS) |
| 11-15 | Holy Flail (L11, 19.6 pDPS) |
| 16-25 | Iron Flail (L16, 26.8 pDPS) |
| 26-32 | Slender Flail (L26, 38.3 pDPS) |
| 33-37 | Stone Flail (L33, 44.2 pDPS) |
| 38-44 | Ring Flail (L38, 48.6 pDPS) |
| 45-56 | Guarded Flail (L45, 61.6 pDPS) |
| 57-60 | Great Flail (L57, 67.4 pDPS) |
| 61+ | Abyssal Flail (L61, 70.3 pDPS) |

### One Hand Axes: physical DPS

| Item level | Best |
|---|---|
| 1-3 | Dull Hatchet (L1, 10.5 pDPS) |
| 4-9 | Hook Axe (L4, 13.8 pDPS) |
| 10-15 | Bearded Axe (L10, 21.0 pDPS) |
| 16-19 | Extended Cleaver (L16, 24.8 pDPS) |
| 20-25 | Bandit Hatchet (L20, 33.0 pDPS) |
| 26-32 | Crescent Axe (L26, 38.5 pDPS) |
| 33-44 | Carving Hatchet (L33, 47.3 pDPS) |
| 45-47 | Boarding Hatchet (L45, 61.2 pDPS) |
| 48-53 | Fury Cleaver (L48, 71.3 pDPS) |
| 54-56 | Battle Axe (L54, 72.0 pDPS) |
| 57-60 | Profane Cleaver (L57, 75.8 pDPS) |
| 61+ | Dread Hatchet (L61, 79.5 pDPS) |

### One Hand Maces: physical DPS

| Item level | Best |
|---|---|
| 1-3 | Wooden Club (L1, 11.6 pDPS) |
| 4-9 | Smithing Hammer (L4, 20.3 pDPS) |
| 10-15 | Slim Mace (L10, 21.8 pDPS) |
| 16-21 | Spiked Club (L16, 28.0 pDPS) |
| 22-25 | Warpick (L22, 30.8 pDPS) |
| 26-32 | Plated Mace (L26, 35.8 pDPS) |
| 33-35 | Brigand Mace (L33, 42.7 pDPS) |
| 36-44 | Construct Hammer (L36, 53.3 pDPS) |
| 45-66 | Calescent Hammer (L45, 86.1 pDPS) |
| 67-76 | Flanged Mace (L67, 87.0 pDPS) |
| 77+ | Molten Hammer (L77, 137.9 pDPS) |

### One Hand Swords: physical DPS

| Item level | Best |
|---|---|
| 1-4 | Shortsword (L1, 11.6 pDPS) |
| 5-9 | Broadsword (L5, 15.8 pDPS) |
| 10-15 | Sanctuary Sword (L10, 19.6 pDPS) |
| 16-21 | Scimitar (L16, 28.7 pDPS) |
| 22-32 | Charred Shortsword (L22, 45.7 pDPS) |
| 33-36 | Slaughter Blade (L33, 48.6 pDPS) |
| 37-44 | Treasured Blade (L37, 49.3 pDPS) |
| 45-53 | Cutlass (L45, 61.5 pDPS) |
| 54-56 | Commander Sword (L54, 68.1 pDPS) |
| 57-66 | Falchion (L57, 74.9 pDPS) |
| 67-70 | Mortuary Sword (L67, 77.6 pDPS) |
| 71-74 | Sabre (L71, 86.8 pDPS) |
| 75-78 | Machete (L75, 97.9 pDPS) |
| 79+ | Molten Shortsword (L79, 127.6 pDPS) |

### Quarterstaves: physical DPS

| Item level | Best |
|---|---|
| 1-3 | Wrapped Quarterstaff (L1, 13.3 pDPS) |
| 4-10 | Long Quarterstaff (L4, 16.9 pDPS) |
| 11-19 | Gothic Quarterstaff (L11, 27.3 pDPS) |
| 20-27 | Crescent Quarterstaff (L20, 39.2 pDPS) |
| 28-32 | Steelpoint Quarterstaff (L28, 51.3 pDPS) |
| 33-36 | Slicing Quarterstaff (L33, 58.1 pDPS) |
| 37-44 | Barrier Quarterstaff (L37, 64.4 pDPS) |
| 45-47 | Hefty Quarterstaff (L45, 71.9 pDPS) |
| 48-48 | Barbarous Quarterstaff (L48, 72.8 pDPS) |
| 49-71 | Smooth Quarterstaff (L49, 94.5 pDPS) |
| 72-74 | Smooth Quarterstaff (L49, 94.5 pDPS), Lunar Quarterstaff (L72, 94.5 pDPS) |
| 75-76 | Skullcrusher Quarterstaff (L75, 109.4 pDPS) |
| 77-77 | Razor Quarterstaff (L77, 112.1 pDPS) |
| 78+ | Dreaming Quarterstaff (L78, 159.6 pDPS) |

### Spears: physical DPS

| Item level | Best |
|---|---|
| 1-4 | Hardwood Spear (L1, 11.2 pDPS) |
| 5-9 | Ironhead Spear (L5, 16.8 pDPS) |
| 10-15 | Hunting Spear (L10, 20.9 pDPS) |
| 16-20 | Winged Spear (L16, 28.0 pDPS) |
| 21-25 | War Spear (L21, 33.3 pDPS) |
| 26-32 | Forked Spear (L26, 36.4 pDPS) |
| 33-39 | Barbed Spear (L33, 43.5 pDPS) |
| 40-44 | Broad Spear (L40, 56.0 pDPS) |
| 45-47 | Steelhead Spear (L45, 61.6 pDPS) |
| 48-50 | Coursing Spear (L48, 64.3 pDPS) |
| 51-53 | Swift Spear (L51, 68.2 pDPS) |
| 54-57 | Bladed Spear (L54, 71.3 pDPS) |
| 58-75 | Striking Spear (L58, 103.1 pDPS) |
| 76+ | Temple Spear (L76, 131.0 pDPS) |

### Talismans: physical DPS

| Item level | Best |
|---|---|
| 1-4 | Changeling Talisman (L1, 13.1 pDPS) |
| 5-9 | Nettle Talisman (L5, 20.0 pDPS) |
| 10-15 | Cinderbark Talisman (L10, 33.0 pDPS) |
| 16-21 | Familial Talisman (L16, 35.4 pDPS) |
| 22-27 | Frenzied Talisman (L22, 45.5 pDPS) |
| 28-33 | Primal Talisman (L28, 51.3 pDPS) |
| 34-39 | Rabid Talisman (L34, 54.6 pDPS) |
| 40-44 | Vicious Talisman (L40, 71.9 pDPS) |
| 45-66 | Voltfang Talisman (L45, 100.2 pDPS) |
| 67-69 | Spiny Talisman (L67, 101.3 pDPS) |
| 70-71 | Wildwood Talisman (L70, 113.8 pDPS) |
| 72-76 | Ashbark Talisman (L72, 136.2 pDPS) |
| 77+ | Thunder Talisman (L77, 156.6 pDPS) |

### Traps: physical DPS

| Item level | Best |
|---|---|
| 1-4 | Basket Trap (L1, 13.5 pDPS) |
| 5-10 | Clay Trap (L5, 19.3 pDPS) |
| 11-15 | Clamping Trap (L11, 26.3 pDPS) |
| 16-20 | Urn Trap (L16, 28.9 pDPS) |
| 21-32 | Brazier Trap (L21, 48.7 pDPS) |
| 33-37 | Spike Trap (L33, 54.4 pDPS) |
| 38-53 | Conduit Trap (L38, 69.1 pDPS) |
| 54-66 | Medallion Trap (L54, 76.5 pDPS) |
| 67-71 | Jaw Trap (L67, 95.2 pDPS) |
| 72-74 | Amphora Trap (L72, 100.6 pDPS) |
| 75+ | Arsonist's Trap (L75, 129.5 pDPS) |

### Two Hand Axes: physical DPS

| Item level | Best |
|---|---|
| 1-3 | Splitting Greataxe (L1, 15.6 pDPS) |
| 4-9 | Light Halberd (L4, 20.0 pDPS) |
| 10-15 | Executioner Greataxe (L10, 28.2 pDPS) |
| 16-19 | Arched Greataxe (L16, 40.3 pDPS) |
| 20-26 | Elegant Glaive (L20, 45.6 pDPS) |
| 27-32 | Savage Greataxe (L27, 51.0 pDPS) |
| 33-39 | Rending Halberd (L33, 64.2 pDPS) |
| 40-44 | Jagged Greataxe (L40, 74.8 pDPS) |
| 45-49 | Reaver Glaive (L45, 85.2 pDPS) |
| 50+ | Ember Greataxe (L50, 116.4 pDPS) |

### Two Hand Maces: physical DPS

| Item level | Best |
|---|---|
| 1-3 | Felled Greatclub (L1, 15.6 pDPS) |
| 4-10 | Oak Greathammer (L4, 20.5 pDPS) |
| 11-15 | Forge Maul (L11, 28.6 pDPS) |
| 16-21 | Studded Greatclub (L16, 40.3 pDPS) |
| 22-27 | Cultist Greathammer (L22, 43.6 pDPS) |
| 28-32 | Temple Maul (L28, 58.8 pDPS) |
| 33-37 | Leaden Greathammer (L33, 68.8 pDPS) |
| 38-44 | Leaden Greathammer (L33, 68.8 pDPS), Crumbling Maul (L38, 68.8 pDPS) |
| 45-49 | Pointed Maul (L45, 85.3 pDPS) |
| 50-53 | Totemic Greatclub (L50, 91.9 pDPS) |
| 54-60 | Greatmace (L54, 102.9 pDPS) |
| 61-76 | Giant Maul (L61, 130.0 pDPS) |
| 77+ | Massive Greathammer (L77, 140.8 pDPS) |

### Two Hand Swords: physical DPS

| Item level | Best |
|---|---|
| 1-4 | Corroded Longsword (L1, 15.0 pDPS) |
| 5-8 | Bastard Sword (L5, 21.3 pDPS) |
| 9-15 | Vampiric Longsword (L9, 25.0 pDPS) |
| 16-22 | Rippled Longsword (L16, 35.0 pDPS) |
| 23-26 | Ritual Sword (L23, 45.0 pDPS) |
| 27-32 | Arced Blade (L27, 55.3 pDPS) |
| 33-36 | Flourished Longsword (L33, 63.0 pDPS) |
| 37-44 | Saw Blade (L37, 70.1 pDPS) |
| 45-50 | Arming Longsword (L45, 85.2 pDPS) |
| 51-57 | Claymore (L51, 94.8 pDPS) |
| 58-66 | Regalia Longsword (L58, 104.4 pDPS) |
| 67-70 | Hungering Longsword (L67, 106.9 pDPS) |
| 71-71 | Flamberge (L71, 109.4 pDPS) |
| 72-72 | Lithe Blade (L72, 118.3 pDPS) |
| 73+ | Greatsword (L73, 135.5 pDPS) |

## Vendor-gold pickups (filter-poe2/gold.json)

Shown with the gold look (amber border, yellow hexagon, no sound) only where the filter would otherwise hide them:
- Rare: Jewels
- Magic: Jewels

Why: GGG's game data prices items by base + mods, so a rare is worth about the same in every class and size decides gold per slot (numbers in gold.json).
