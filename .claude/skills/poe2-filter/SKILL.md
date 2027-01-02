---
name: poe2-filter
description: Build, update, change or explain the user's Path of Exile 2 loot filter (SSS-PoE2.filter) - NeverSink's newest PoE2 filter at the user's chosen strictness plus highlights for the user's build (leveling filter: life + ES caster) by item level. Use for any PoE2 filter request ("update my poe2 filter", "change strictness", "highlight X", "why is base Y highlighted", "is the daily update running"), on any PC with this repo. Every update must be committed and pushed.
---

# PoE2 loot filter (ExileGuide repo)

The leveling filter (SSS-PoE2) is set up for a **life + Energy Shield stacking caster** since 2027-01-02 (before that:
daggers and Evasion/ES, a Dex/Int Monk). Their filter =
NeverSink's newest PoE2 filter at a strictness they choose + our highlight block for the best bases.
Everything lives in this repo (`github.com/angad666/ExileGuide`, branch `main`), so any PC with a clone can run it.

## Which filter a change request is for

**Every filter change the user asks for goes into the maps filter only** (`maps-config.json` -> SSS-PoE2-Maps), unless they
mention the leveling filter (`config.json` -> SSS-PoE2). User, 2026-12-24: "all changes are for the mapping filter unless i
mention the leveling filter". Shared code or data (build.js, craft-bases.json, ggg.js) must not change SSS-PoE2 as a side effect.

## Leveling filter: life + ES caster (2027-01-02, replaces rules 1 and 2 below)

User: "setup the leveling filter for a life and ES stacking caster". In `config.json`:
- `groups`: top 2 **pure ES** bases (`int_armour`, metric `es`) for body, helmet, gloves, boots and **foci**, item level ladder,
  armour style (cyan). No hybrids: flat life rolls on every armour type, and the "increased ES + life" prefix rolls on pure ES
  body / helmet / gloves, so the pure ES base is best for both (mods.json, 2027-01-02).
- `classRules` (new, rendered after the ladders; no base stat to rank; area level <= 64 only): **wands** of any base (Rare loud,
  Magic quiet), **staves** (Rare and Magic quiet), **Lunar / Bloodstone Amulet** (ES / life implicit) and **Vitalic / Pearl Ring**
  (% life / cast speed implicit) in all rarities, Rare loud. Normal wands / staves keep NeverSink's look.
- The user has not named an element. Wands / staves with a granted element skill only roll spell mods of that element
  (`no_<element>_spell_mods` tags in bases.json); once they name one, add `bases` to the two weapon rules to drop the others.
- Dagger, Evasion and Evasion/ES groups are gone; the old config is `git show 91d7d0d:filter-poe2/config.json`.
- Styles, best / 2nd best and rarity weighting (rule 2's second half) still apply. The maps filter is not affected.

## The user's standing rules (do not change without them asking)

1. (until 2027-01-02, see above) **Weapons**: daggers with the **top 2 physical DPS** bases available at the character's level
   get a special highlight (orange border, purple background, star icon). Quarterstaffs are NOT highlighted (user, 2026-12-12; NeverSink's rules still apply to them).
2. (which bases: until 2027-01-02, see above; the styling still applies) **Armour**: the **top 2** bases per slot (body, helmet, gloves, boots) for **Evasion/ES hybrid** (`dex_int_armour`)
   and for **pure Energy Shield** (`int_armour`) get a highlight (cyan border, dark blue background, diamond icon).
   Chosen 2026-12-11: hybrid + pure ES only, NOT off-hands (bucklers/foci). **Body armours** (2026-12-13): pure
   **Evasion** (`dex_armour`, metric `evasion`, group `body-evasion`) instead of pure ES; helmets/gloves/boots keep pure ES.
   **Best vs 2nd best are styled differently** (2026-12-11): the zone's best base (ties share it) is loud, with a beam,
   a big icon and **NeverSink's lower-tier currency sound (`PlayAlertSound 2 300`, his B/C/D tier: Chaos, Exalted,
   Regal...) on every rarity** (was the Divine Orb sound 6 until the user dropped it 2026-12-12); the 2nd best is smaller and darker (circle icon, sound 3/5 and a short beam on rares only).
   **Rarity weighting** (2026-12-13, user: rares a bit more, normals a bit less): rares are brightest (2nd-best rares
   get a full beam, sound 3/5 at 300 and a size-1 star/diamond); normals are quieter (best normal: size 40, short
   beam, sound at 200, size-1 icon; 2nd normal size 33, faint background). Magic sits in between (unchanged).
   `styles.<weapon|armour>.<best|second>.<Rarity>` in config.json; rules are named `... BEST ...` / `... 2ND ...`.
3. Highlights apply to **Normal, Magic and Rare** items (text keeps the rarity colour). Uniques follow NeverSink.
4. **Untiered uniques** (2026-12-12): unique gear on a base NeverSink's unique tier lists don't have yet (1.0's
   swords etc.) would hit his pink "unknown item" safety rule; build.js puts one `SSS-UNTIERED-UNIQUE` rule (his tier 3
   unique look, `untieredUniques` in config.json) right above that rule, for the classes of his final hide rule.
   This is the only change to NeverSink's part besides GGG's patch fixes.
4. **Everything else copies NeverSink's most recent PoE2 filter** at the user's strictness: currently **SEMI-STRICT**
   (2026-12-13; was REGULAR from 2026-12-11). "Most recent" = newest release across FilterBlade (economy-updated and base folders), his GitHub
   releases/head, and his pathofexile.com profile; same release -> the newest economy build (FilterBlade folder or his
   profile, 2026-12-15: the profile had today's 349.1 while FilterBlade still had 348.21); exact tie -> FilterBlade's economy copy.
5. **Only bases verified in game**: listed on poe2db.tw as droppable (no `not_for_sale` etc.) AND present in GGG's
   official trade data (`pathofexile.com/api/trade2/data/items`) or official GGG patch notes. **GGG's "Item Filter
   Information" posts override both** (`filter-poe2/ggg/post-*.txt`, fetched automatically, see below): removed bases are out, renamed bases
   renamed, and for a class that is new in the patch (e.g. Daggers in 1.0) only GGG's list counts. New bases GGG
   lists that have no stats yet are highlighted provisionally at every item level ("NEW-UNRANKED" rules)
   until they can be ranked. **Stats come from GGG's own game data** (`filter-poe2/gamedata.json`, read from GGG's
   patch CDN by `fetch-gamedata.js`) and beat poe2db's; a name that is not in the game's item list
   (`filter-poe2/gamedata-names.txt`) is never used and is taken out of NeverSink's part. Runeforged /
   Runemastered bases are excluded (crafted from a base + Verisium, not drops; poe2db lists several stat variants).
6. **Updates once a day**, and **every update is committed and pushed** to git.

"At my level" is done with an **ItemLevel** ladder (since 2026-12-12): for each item level, the top bases whose drop
level <= item level, i.e. the best bases an item of that level could have rolled. Items drop at about the area level
(the character is about the area level, so they can equip it), but monsters can drop items a level or more above the
zone: an AreaLevel ladder missed a Face Mask (drop level 10) that dropped in an area level 9 zone.
PoE2 rule (poe2wiki.net/wiki/Item, checked 2026-12-12): drops are at the monster level (= area level), +1 item level
from rare monsters, +2 from unique monsters; chests at the area level. Do not use PoE1's numbers (magic +1, rare/unique +2).
Ties for 2nd place are all highlighted (e.g. several endgame robes with the same ES).

## Vendor-gold pickups (maps filter only, 2026-12-15)

**Since 2026-12-27 only Jewels** (Rare, Magic): Daggers, Rings, Amulets and Belts were dropped, see maps rule 8. The rest of this section is the original research.

The user asked to optimise gold per inventory slot, and wants gold-only items to look different from everything else.
`filter-poe2/gold.json` lists Class + Rarity pairs (Rare Amulets, Rings, Jewels, Belts, Daggers; Magic Amulets, Jewels);
`tools/poe2-filter/gold.js` (run when the filter's config has `vendorGold: true`: only maps-config.json; SSS-PoE2 is the levelling filter and gets none) puts a `Show # SSS-GOLD ...` rule with the gold look
(amber border, dark brown background, yellow hexagon, no sound) in front of every final Hide rule that would catch them,
with that rule's conditions narrowed to the gold classes. So only items the filter would hide get the gold look; items it
already shows keep theirs. Hide rules with Continue, or with BaseType but no Class (currency, fragments), are skipped.
Research (GGG's game data 1.0.0.4.2, `Data/Balance/GoldBaseTypePrices` + `GoldModPrices`, read with poe-tool-dev/dat-schema
layouts; 1.0 has no item-level or tag multiplier tables): a price per base + a value per mod (top tiers 2000-5000), rares
4-6 mods, so a rare is worth about 6-10k on the vendor's scale in every class and size decides gold per slot. Per slot at
item level 80: rare amulet 8.4k, jewel 6.6k, ring 5.5k, magic amulet 3.8k, rare belt 3.0k, rare dagger 2.7k, 2x2 armour
1.8k, body armour 1.5k, 2x3 one-hand weapons 1.3k, 2H 1.0k. Targets = >= 2.5k per slot. Rare wands (2.1k) were tried and dropped on 2026-12-15: the user found them not worth it in game. The user's guess "3-slot one-hand
weapons" holds only for daggers (and wands, which have no base price): other one-hand weapons are 2x3 in PoE2.

## Crafting starter bases (both filters, 2026-12-15)

**Off in both filters since 2026-12-27** (`enabled: false` in craft-bases.json; user: "my starting bases are exceptional now").
NeverSink's exceptional rules show those. The rest of this section describes the block if it is switched back on.

The user wants to craft a physical dagger (impale + physical/chaos, Ethereal Knives and Whirling Blades) and asked the
filter to "highlight the best starter base candidates". `filter-poe2/craft-bases.json` (bases + why, item levels, mods,
styles) -> `tools/poe2-filter/craft.js` -> a `[[SSS-CRAFT]]` block put in front of the `[[SSS]]` / `[[SSS-MAPS]]` block by
both build.js and build-maps.js, so it wins over the ladders and the maps filter's hide rules. Never corrupted/mirrored.
- Bases: **Storm Dagger** (top pDPS, Electrified Impale implicit), **Hexed Blade** (2nd pDPS, 17.5% crit), **Cinquedea**
  (Extracts an additional Impale). Winged Dagger (projectiles chain +1) is not in GGG's 1.0 dagger list: left out.
- Normal/Magic/Rare at item level >= 82 (Merciless, the top % phys tier, needs 82): loud red star + sound 2 300.
  Item level 75-81 (Flaring = top added phys, Tyrannical): quieter red circle, no sound. Rares are highlighted
  like normal and magic ones whatever their mods (user, 2026-12-16). The user keeps these 3 bases (2026-12-16) even
  though NeverSink rates Crescent Dagger and Ritual Dagger T1 and Hexed Blade / Cinquedea lower.
- Magic / identified Rare, item level >= 75, with `HasExplicitMod` Merciless / Tyrannical / Flaring / Dictator's / Emperor's: loud.
- Mod tiers come from RePoE's export of GGG's game data (`repoe-fork.github.io/poe2/mods.json`, 1.0.0.4).

## Second filter: SSS-PoE2-Maps (for maps)

Asked 2026-12-14 (character level 65, in maps). A separate filter next to SSS-PoE2 (which stays as it is):
`filter-poe2/SSS-PoE2-Maps.filter`, rules in `filter-poe2/maps-config.json`, built by `tools/poe2-filter/build-maps.js`
(daily.js runs it after build.js), report `filter-poe2/maps-bases.md` (show it to the user). The user's rules:

1. **Everything except weapon / armour bases = NeverSink's newest filter at STRICT** (same source, GGG patch fixes and
   untiered-unique rule as the main filter). His rules above [[0600]] (exotic bases, exceptional quality/sockets,
   recombinator mods, rare decorators) stay: they are about the item, not the base. Jewellery follows NeverSink.
2. **Best bases of every class are shown** (Normal, Magic, Rare), top 1 on the ItemLevel ladder, ties included. A base is best if:
   - it has the **highest base stats for its item level**: armour per class and defence type (str = armour, dex = evasion,
     int = ES; hybrids: each stat relative to the best of its kind in the group, averaged; metric `defence`); martial
     weapons by **physical DPS**; caster weapons (wands, staves, sceptres) by **poe.ninja: bases >= 10% of that class's users use**;
   - or it is **worn by >= 2% of characters on poe.ninja** (an important implicit can make a lower base popular).
3. **Special look** (the main filter's loud cyan armour style): **pure Evasion body armours** and **Evasion/ES hybrid**
   body armours (added 2026-12-15), helmets, gloves, boots, and **daggers** (2026-12-16). Every other shown base: a quiet look
   without sound. The user (2026-12-16): build bases are just highlighted differently; every other class / defence type
   follows the same rules, because all bases can be sold.
4. **NeverSink's tier 1 rare bases are shown** (2026-12-16, `neverSinkT1Rares` in maps-config.json): his
   `$type->rr $tier->t1_top` (item level 82+) and `t1_other` (65-81) rules are copied, with his look, into [[SSS-MAPS]]
   in front of the hide rules. Before this the maps filter hid his T1 rares on non-best bases (e.g. Akoyan Spear,
   Crescent Dagger, Falconer's Jacket). His T2 and lower stay hidden like any other non-best base.
4b. **Narrowed 2026-12-16 (user)**: **Normal** items only on the **top base of each ladder** (its last band: the best base
   of the class / defence type), and only from the T1 item level up ("whites are also only relevant if they can roll t1
   mods"). **Daggers** (`buildWeapons`, "there should be more daggers"): every dagger base from drop level 61 (Cinquedea,
   Hexed Blade and all endgame daggers) in the special look, all rarities. **Untiered Normal / Magic / Rare** weapons and armour (Normal, identified, or
   unidentified with no tier shown: `UnidentifiedItemTier <= 1`; shown tiers are 2-5) are hidden below the item level
   where every top mod tier can roll (`t1ItemLevel` in maps-config.json: 82, wands / staves 80; from RePoE's 1.0.0.4
   mods). A `[[SSS-MAPS-T1GATE]]` hide block in front of [[SSS-CRAFT]] does it, so it also covers the craft daggers
   (their 75-81 band now only shows tiered unid ones) and NeverSink's T1 rares. **Unidentified tier 3+ skips the
   gate** (tier 2 is gated too since 2026-12-17, `t1ItemLevel.unidTierMax` = 2) (the item-level ladder still applies to them). NeverSink's rules above [[0600]] and the vendor-gold pickups
   (which gold.js puts in front of the gate) still show. Jewellery unchanged (NeverSink).
5. **Every other Normal / Magic / Rare weapon or armour is hidden.** **Unidentified tier 4-5** (`minUnidTier`) shows
   only on the **top 2 bases of each class / defence type** on the item-level ladder (user, 2026-12-17: "t4 and 5
   shouldn't show on any base, only the top 2 of each offence/defence class"; before that tier 4+ went on to NeverSink's
   [[0800]] rules on any base). Look: special on build bases, else `unid`. Daggers still show every base from drop level
   61 (buildWeapons), any tier.

6. **Stricter, 2026-12-20** (user: "I want to see less skill and support gems. also hide some normals, magics and
   rares which won't sell for much or aren't worth crafting on"):
   - **Off-build bases** (`offBuild` in maps-config.json: every base not in the special look, i.e. all weapons but
     daggers and all armour but Evasion / Evasion-ES): the best-base, stand-in and NeverSink T1 rare rules show only
     **Rares, unidentified tier 3+**. Normal, Magic, identified and untiered rares there are hidden. Build bases
     (special look), the daggers, the crafting block and the unid tier 4-5 top-2 rules are unchanged.
   - **Gems** (`gems`, `[[SSS-MAPS-GEMS]]` block in front of NeverSink's [[2200]], area level 65+): uncut skill gems
     below level 19 and uncut support gems below level 5 hidden; level 5 support gems shown quietly (no sound or icon).
     poe.ninja that day: skill 20 = 70c, 19 = 2.1c, 18 and below <= 0.6c; support gems 0.4-0.5c at every level
     (1 chaos ~ 14 exalted). Spirit, lineage and corrupted gems stay NeverSink's.
   - **Jewellery and charms** (jewellery replaced by rule 8 on 2026-12-27; `stricterRules`, applied by build.js `prepare` through `applyStrictness` steps):
     NeverSink's `$type->endgame->jewellery` / `charms` (Normal / Magic) two levels stricter, i.e. UBER-STRICT for them.
   - **Uniques and currency one NeverSink tier stricter** (same day, user: "by 1 tier ... I mean NeverSink tier", i.e.
     his item tiers, not prices): `hideTiers` in maps-config.json (build.js `hideTiers()`, after the strictness) turns the
     lowest tier still shown at STRICT into Hide rules: uniques `hideable`; currency `e` + `supplymagic` (both his %H3
     bottom layer: Lesser Jeweller's, Transmutation, Augmentation); essence `e`; catalysts, omens, liquid emotions `d`;
     splinters `t5` (single Breach splinters; single **Simulacrum Splinters stay shown** in his t5 look, user: "they're
     rare", via the entry's `keep` list). Wombgifts left alone. A pattern that matches no live rule
     fails the build. If the strictness changes, re-pick the lowest shown tiers.

   - **Lowest currency tiers are silent** (2027-01-01, user: "remove sounds from the lowest tier currencies"): `muteTiers` in
     maps-config.json (build.js `muteTiers()`): currency and essence `d`, catalysts / omens / liquid emotions `c` show with
     their normal look but no alert or drop sound. Splinters keep theirs. The same day the user had these tiers hidden
     and then undid it: keep them visible.

7. **Djinn Barya and Inscribed Ultimatum hidden** (2026-12-24, user: "hide ultimatums and djinn barya from the filter"; maps
   filter only) at every item level, incl. NeverSink's Magic/Rare/Unique Ultimatum reward rule: `hideTiers` entries
   `trialkeysanctum` / `trialkeyultimatum`. The four "Test of ... Barya" are separate items (`trialspecial`) and still show.

8. **No build looks; weapons, armour and jewellery only when worth picking up and ID'ing** (2026-12-27, user: "the filter
   currently has special highlights for my items/build. I don't need that anymore as my starting bases are exceptional
   now. Update the filter so that only items worth picking up and ID'ing show", then: "that only applies to weapons,
   armour and jewellery"). This overrides rules 3 and 4b and the build-base exceptions in 5 and 6:
   - `special` and `buildWeapons` empty, `t1ItemLevel` null, crafting block off: every class follows `offBuild`. Weapons
     and armour show only unidentified: Rare tier 3+ on the best base / NeverSink's T1 bases, Rare and Magic tier 4+ on the top 2.
   - **Rings, amulets, belts** (`jewellery`, `[[SSS-MAPS-JEWELLERY]]` in front of [[0600]]): unidentified Rare tier 3+ or
     Magic tier 4+ on any base (NeverSink's [[0800]] look); unidentified Rares of any tier only on his best bases at item
     level 82+ (`rr->jewelleryeg t1`); Normal only on his economy crafting bases ([[0700]]).
   - Always shown, because NeverSink's rules above [[0600]] come first: exceptional (extra sockets, quality 21+),
     exotic bases, identified top mods, twice corrupted. 
   - **Identified items always show** (`showIdentified`, same day, user: "the filter hides every identified item I birthed from
     the breach tree, ensure it shows all ID'd items"): the Breach Genesis Tree births identified items. Magic / Rare weapons,
     armour, jewellery (`[[SSS-MAPS-IDENTIFIED]]` first in front of [[0600]]), charms and flasks (in front of [[1200]]) and uniques of
     the hidden lowest tier; `styles.identified`, no sound. Never hide identified gear in this filter again.
   - **Valuable single mods** (`identifiedTopMods`, `[[SSS-MAPS-TOPMODS]]`, same day): identified items with one of these mods get
     NeverSink's loud identified-mod look, on top of his `$type->exoticmods` list (which still names the caster / minion suffixes 1.0
     replaced with prefixes). Ordinary gear: extrapolate from his mods on other bases, never by trade searches (user). Genesis Tree
     ring / belt mods: priced with `tools/genesis-research` (one search per mod, slow; `jobs.json`, `analyze.py`); pool = 1 chaos or more.
     Mod names, tiers and item types come from RePoE `repoe-fork.github.io/poe2/mods.json`; names match partly, so check for clashes.
   - **Valuable mod pairs on Genesis Tree rings** (`identifiedPairs`, `[[SSS-MAPS-PAIRS]]` in front of the single-mod rules, 2026-12-31,
     user: "highlight identified items from the tree that have 2 high value mods"; "should appear like divines"): identified rings with
     both mods of a pair whose cheapest listings start at 2+ divines (or +1 spell levels alone) copy the look of NeverSink's Divine Orb
     rule. Priced with `tools/genesis-research` "all" jobs. Mark: the 2nd cheapest
     seller asks 2+ divines. Extra damage with spells pairs and tier 2 rolls added 2027-01-01 (`jobs-pairs.json`; one element per job,
     a 4-stat group is refused as too complex; a third number in a stat is the maximum, to price one tier). poe.ninja ring mod usage: builds page `?items=Rare+Ring`, "Ring Mods".
   - **Gold piles hidden**, every size (2026-12-28, user: "hide gold from the filter"): `$type->gold` in `hideTiers`. Maps filter only.
   - **Usage first, bag size second** (`itemUsage`, 2026-12-28, user: "I dont want to waste too much time analysing a base when
     people wont actually use it"): shares of characters wearing a rare of each type, read by hand in the user's Chrome from
     poe.ninja/poe2/builds (search "Rare " in the Items panel; Columns -> Armour / Evasion for defence types). Worn by 1% or
     less (quarterstaves, traps, spears, bucklers, axes, flails): unidentified hidden. 2-4% (one-hand maces / swords, two-hand
     maces, talismans), about 5% but bulky (crossbows, shields) and armour/ES hybrid armour: Rare tier 5 only. Helmets, gloves,
     boots: Rare tier 4+, Magic tier 5 (his expedition screenshots: 6 gear drops = 36 of 60 bag cells). Everything else: normal rules + bulky. **Never script
     poe.ninja's builds data** (its docs/api page forbids it); to refresh, re-read the page in the browser and edit the shares.
     The page has item types only, no base names. Exceptional, exotic, priced white and identified items still show.
   - **Bulky gear stricter** (`bulky`, 2026-12-28, user: "my bags are still getting too full every map"): classes of 6+ inventory cells
     show unidentified only as Rare tier 4+ / Magic tier 5+. Measure pickups per map from the game's `logs/Client.txt`
     ("N Items identified" after each return to the hideout: mean 10-11 before this change).
   - **White bases worth crafting on** (`economyWhites`, same day, user: "plain whites of bases worth putting a perfect
     transmute and aug on are also fine to see"): Normal weapons / armour on NeverSink's priced crafting list
     (`normalcraft->economy`, item level 79-82+) show in his look. Not his broad `normalcraft->any t1ideallevel` list.
   - Currency, gems, uniques, charms, jewels etc. unchanged. SSS-PoE2 (levelling) keeps its ladders, only the crafting block went
     (user, same day: "keep the levelling filter as is").

Checks: outside the [[SSS-MAPS]] block, the unid block and the untiered-unique rule, the output equals
`applyStrictness(neversink-soft.filter, 'STRICT')` with GGG's fixes (2026-12-14: identical except the two names the game
lacks). Claws are in the game files but not in GGG's trade data (not droppable in 1.0): left out automatically.

**poe.ninja usage (open, 2026-12-14):** poe.ninja's PoE2 build overview only counts "Rare Wand", "Magic Body Armour" etc.,
not base types; bases are only in each character's data, served from `poe.ninja/api/protected/...` endpoints
(search `/api/protected/poe2/builds/<version>/search?overview=<league>`, character
`/api/protected/characters/poe2/builds/<version>/character?account=&name=&overview=`; league "Conquerors of Wraeclast",
overview `conquerors-of-wraeclast`). Scripted access to those was refused by the permission check; the user has to allow it.
Until `filter-poe2/maps-usage.json` exists (format in build-maps.js `popular()`), the 2% rule is off and caster weapons /
quivers use NeverSink's top rare base tier (`$type->rr $tier->t1_top`) for their class as a stand-in.

## Files

| Path | What |
|---|---|
| `filter-poe2/config.json` | the rules above: strictness, groups (class, tag, metric, top N), styles, output name |
| `filter-poe2/bases.json` | base data from poe2db + trade check (one base per line), `verified` = usable |
| `filter-poe2/neversink-soft.filter` + `neversink-source.json` | the NeverSink SOFT filter used, and where it came from |
| `filter-poe2/SSS-PoE2.filter` | **the output** (also copied to `Documents\My Games\Path of Exile 2\`) |
| `filter-poe2/highlights.md` | which bases are highlighted in which item level band: show this to the user |
| `filter-poe2/ggg/post-<id>.txt` | GGG's item filter posts (class splits, new, renamed, removed items), fetched by `fetch-ggg-posts.js` |
| `filter-poe2/gamedata.json` | exact stats of every base in our classes for the live patch, from GGG's game files (one base per line) |
| `filter-poe2/gamedata-names.txt` | every item name in the live patch (BaseItemTypes): the build drops any BaseType not in it |
| `filter-poe2/stats-overrides.json` | stopgap stats from another source while neither game data nor poe2db has them (see its _readme; empty since 2026-12-11) |
| `tools/poe2-filter/fetch-gamedata.js` | patch version from `patch.pathofexile2.com:13060` -> `https://patch-poe2.poecdn.com/<ver>/Bundles2/_.index.bin` (~140 MB, cached in `user/poe2-gamedata/<ver>/`) -> only the bundles with BaseItemTypes / WeaponTypes / ArmourTypes / ItemClasses / Tags (~1.5 MB) -> decoded with `pathofexile-dat` (npm devDependency: run `npm install` on a new PC). Re-runs only when the patch changes (`--force` to redo) |
| `tools/poe2-filter/ggg.js` | applies posts + overrides: base eligibility + cleans NeverSink's part (removed names out, renames, split classes) |
| `tools/poe2-filter/fetch-bases.js` | poe2db class pages (Daggers, Quarterstaves, Body_Armours, Helmets, Gloves, Boots, Bucklers, Foci; `Shields` dropped 2026-12-12: since 1.0 it is only an index page) + detail pages (DropLevel, Tags) + trade data |
| `tools/poe2-filter/fetch-neversink.js` | picks the newest NeverSink PoE2 filter |
| `tools/poe2-filter/build.js` | applies strictness (`tools/neversink-strictness.js`, FilterBlade's own tag logic), inserts the `[[SSS]]` block just before NeverSink's `[[0600]]` hiding rules, writes + installs |
| `filter-poe2/maps-config.json`, `SSS-PoE2-Maps.filter`, `maps-bases.md` | the maps filter: rules, output, which bases show and why (see the section above) |
| `filter-poe2/craft-bases.json`, `tools/poe2-filter/craft.js` | crafting starter bases in both filters (see "Crafting starter bases") |
| `filter-poe2/gold.json`, `tools/poe2-filter/gold.js` | vendor-gold pickups for the maps filter (see "Vendor-gold pickups") |
| `tools/poe2-filter/build-maps.js` | builds the maps filter; reuses `prepare` / `finish` / `ladder` exported by build.js |
| `tools/poe2-filter/daily.js` | pull -> fetch-ggg-posts -> fetch-gamedata -> fetch-bases -> fetch-neversink -> build -> build-maps -> commit `filter-poe2/` -> push; log `user/poe2-filter-update.log` |
| `tools/poe2-filter/schedule.ps1`, `Schedule PoE2 Filter Update.cmd` | Windows scheduled task "ExileGuide daily PoE2 filter update" (09:15) |
| `PoE2 Filter Update.cmd` | run the daily update now (`-NoPush` on a PC that is not the publisher) |

## GGG item filter posts (automatic) and the official JSON APIs

Before a patch GGG posts "Item Filter Information" (class splits, new, renamed, removed items) on pathofexile2.com.
`fetch-ggg-posts.js` (run by daily.js) reads them from pathofexile2.com's own JSON API, no login or browser needed:
- `https://pathofexile2.com/internal-api/community/posts?tags[]=announcement` (News; also `tags[]=patch-notes`;
  the bracket form is required, `tags=x` is a 400; the list is **oldest first**, 20 per page:
  only `limit` (max 40) + `offset` page through it, fixed in the fetcher 2026-12-25, `page`/`perPage` are ignored) -> `/internal-api/community/posts/<id>` = ProseMirror JSON.
- `https://pathofexile2.com/internal-api/item-filters/ladder?sortBy=followers` and `/internal-api/item-filters/<id>`:
  public online filters incl. NeverSink's profile (owner `NeverSink#3349`: 0toosoft=SOFT `LnlDQocB`, 1regular `2gQ1Mofj`,
  2semistr `ER174xSj`, 3strict `XjNoVxsq`, 4verystr `nN3jOauR`, 5uberstr `A2Oe47SM`, 6uberplu `4pQrzmUJ`); the `filter`
  field is the text. fetch-neversink.js uses the SOFT one as source `poe2-profile`.
- Found by watching the site's requests in Chrome and reading its JS bundle (web.poecdn.com/dist/js). No web API
  has base item stats (trade2 `data/items` is names only and lagged 1.0). The "metadata" paths in GGG's posts
  (`Metadata/Items/...`) are the row IDs of the game's data tables: that is what `fetch-gamedata.js` reads.
- **Game data (the authoritative stats)**: the standalone patch server answers bytes `[1,7]` on
  `patch.pathofexile2.com:13060` with length-prefixed UTF-16 URLs at an odd offset (`https://patch-poe2.poecdn.com/1.0.0.1/`).
  It refuses connections while GGG swaps patches (ECONNRESET), then serves the new one. Right after a patch the CDN
  gives ~100 KB/s per connection: fetch-gamedata downloads in parallel 2 MB ranges. Table layouts are hard-coded from
  poe-tool-dev/dat-schema; WeaponTypes/ArmourTypes row lengths must match exactly (BaseItemTypes grew 5 bytes at the
  end in 1.0, fine) or it fails and keeps the last gamedata.json. Speed is ms per attack (aps = 1000/Speed),
  CritChance is crit x100. The files also keep removed bases (Waxing Quarterstaff) and unique-only bases, so
  eligibility still comes from poe2db + GGG's posts. GGG's 1.0 preload torrent (`web.poecdn.com/public/tmp/PoE2-1.0.0-Preload.torrent`,
  one 152.6 GB Content.ggpk + webseed) is the other early source; the CDN is far smaller.
- poe2wiki.net has 1.0 data too (bot check for scripts, readable in Chrome; its cargo API `/api.php?action=cargoquery`
  works from a page on the wiki). Its `drop_enabled` said 0 for Arcing, Barbarous, Reaching, Warding Quarterstaff
  on launch day (poe2db and trade still list them; not acted on).

Renames that GGG only mentions in ordinary patch notes (no Item Filter Information post) can be added by hand as a
post file in the same format: `filter-poe2/ggg/post-12865.txt` (1.0.0c, 2026-12-17: Crimson Copper / Leather / Silver
-> Sanguar Resin / Thread / Oil). Check the new names in `gamedata-names.txt` first. NeverSink's 1.0.1a already had
them, so it was a no-op that day; it is there for the gap between a patch and his update.

1.0.1 (2026-12-23, post 24252, no Item Filter Information post): checked 2026-12-25 against game data 1.0.1.2.2. NeverSink
1.0.3 already tiers Bat Idol, Bloodbound Essence, Essence of the Sanguar and the two Enriched amulets; the newly droppable
uniques Goldshaper, Gatecrasher and Zalatl's Ire show through SSS-UNTIERED-UNIQUE. Nothing had to be added by hand.

Why it matters: an unknown BaseType or Class can stop the game loading the filter. On 1.0 launch day (2026-12-11)
NeverSink's 1.0.0 still named 88 removed items (611 times) and the old "Shields" class (86 times; now Tower Shields,
Crest Shields, Targes), and 18 of our highlighted bases had been removed. NeverSink replied on the post that he was
starting on it; until his update, build.js removes/renames those names in his part (a no-op once he has).

## "Update my PoE2 filter"

From the repo root (in Git Bash prefix `env -u ELECTRON_RUN_AS_NODE` if node misbehaves):

```
node tools/poe2-filter/daily.js
```

That pulls, refreshes, builds, installs and pushes. Then report to the user:
- NeverSink version and source used, and the candidates (`filter-poe2/neversink-source.json`); whether he released
  something new since the last run (`git log -p -- filter-poe2/neversink-source.json`).
- Base changes printed by fetch-bases (new/removed verified bases, stat changes), and any change in
  `filter-poe2/highlights.md` (`git diff HEAD~1 -- filter-poe2/highlights.md`).
- That the push happened (commit hash), and to **reload the filter in game** (Options -> Game -> Item Filter).

If you change code or config by hand instead: run `fetch-bases.js` / `fetch-neversink.js` as needed, then
`node tools/poe2-filter/build.js`, then commit `filter-poe2/` (+ code) and **push**. Never leave an update unpushed.

## Changing the rules

- **Strictness**: set `strictness` in `config.json` to SOFT, REGULAR, SEMI-STRICT, STRICT, VERY-STRICT,
  UBER-STRICT or UBER-PLUS-STRICT, rebuild, push. Update rule 4 above with the new value and date.
- **More/other bases**: add a group to `config.json` `groups`: `class` (in-game Class name, e.g. "Bucklers", "Foci"),
  optional `tag` (poe2db tag: `dex_armour` evasion, `int_armour` ES, `dex_int_armour` EV/ES, `str_armour`...),
  `metric` (`physDps`, `es`, `evasion`, `armour`, `evasionEs`), `top`, `style` (`weapon`/`armour` or a new style).
  New classes must also be in `CLASSES` in `fetch-bases.js`. Update the standing rules above when the user changes them.
- **Look**: `styles` in config.json (PoE2 filter syntax: SetFontSize <=45, PlayEffect <Colour> [Temp],
  MinimapIcon <0-2> <Colour> <Shape>, PlayAlertSound <1-16> <vol>).

## Checks before pushing (build.js enforces the first two)

- Every BaseType we write is `verified` in bases.json (an unknown BaseType or Class stops the game loading the filter),
  and every BaseType in a live rule of the whole output is in `gamedata-names.txt` (exact for `==`, substring otherwise).
- A group with no verified bases fails the build (poe2db layout change -> fix the parser in fetch-bases.js).
- Outside the `[[SSS]]` block and the `SSS-UNTIERED-UNIQUE` rule the output must equal NeverSink's filter at the strictness:
  `applyStrictness(neversink-soft.filter, strictness)` from `tools/neversink-strictness.js` vs the output minus
  its 4 header lines and the block. (Validated 2026-12-11 on 0.10.4a: same rules as GitHub's per-strictness files;
  his GitHub non-SOFT files were older 0.10.4 copies.)

## Sources and their quirks (as of 2026-12-11, PoE2 1.0 launch day)

- **FilterBlade** (`filterblade.min.js`: `datafiles` + `Poe2` + `/filters/<branch>/NeverSink's filter 2 - 0-SOFT.filter`):
  only SOFT is served (other strictness files 403); strictness is applied client-side from the rules' `%H/%D/%HS/%DS/%RH` tags.
  Branches: `NeverSink_AutoEcoUpdate_tmpstandard` (economy, re-tiered every ~4 h, version `X.2026.<day>.<hour>`),
  `NeverSink_AutoEcoUpdate_tmphardcore`, `NeverSink` (plain release). On 1.0 launch day the plain folder had 1.0.0
  while economy and GitHub were still 0.10.4a.
- **GitHub** `NeverSinkDev/NeverSink-Filter-for-PoE2`: releases lag FilterBlade.
- **His profile** (NeverSink#3349): www.pathofexile.com pages are behind Cloudflare (403), but the same online filters
  come from `pathofexile2.com/internal-api/item-filters/...` (see above): source `poe2-profile` in fetch-neversink.js.
  On launch day it was 0.10.4a.2026.345.5 (economy), so FilterBlade's plain 1.0.0 was still the newest release.
- **poe2db.tw**: class page = list of base cards; detail page = name/value cards (DropLevel, Tags, Type). poe2db also
  had pre-release 1.0 data on launch day: bases GGG removed (Runner Vest, Waxing Quarterstaff...), pre-release names
  (Kris Knife, Arcane Dirk) and stale stats (1.0 retuned many bases, e.g. Mail Breaker 19-44 @1.5 -> 17-35 @1.8).
  GGG's posts and game data override it (ggg.js). Five bases poe2db + trade still had are not in the 1.0 game at all
  (Wyrm Quarterstaff, Armoured Vest, Plated Raiment, Armoured Cap, Steeltoe Boots), nor are Fist of Kalguur and
  Fragments of the Past (NeverSink rules): gamedata-names.txt catches those.
- **pathofexile2.com/community/post/<id>**: GGG's PoE2 news posts (JSON via internal-api, see above).
- NeverSink 1.0.0 had no rules for the new 1.0 classes (Daggers, Claws, Flails, One Hand Swords...): unmatched items
  are shown with the game's default look, so our block is the only dagger styling.

## Daily automation

- Publisher PC: DESKTOP-7J6LUQS (task "ExileGuide daily PoE2 filter update", 09:15, run-if-missed, windowless
  electron.exe, interactive logon only). Check: `schtasks /query /tn "ExileGuide daily PoE2 filter update" /v /fo list`
  and `user/poe2-filter-update.log`. Only ONE PC should publish; others run `PoE2 Filter Update.cmd -NoPush`
  (or `git pull` and copy `filter-poe2/SSS-PoE2.filter` to their PoE2 Documents folder).
- `user/` is git-ignored (logs, per-PC state). If a push fails the commit stays local and the next run pushes it.
- The scheduled task needs `npm install` (electron) in the repo, and git credentials for push on that PC.
