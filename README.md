# Exile Guide: PoE1 campaign overlay

A step-by-step overlay for the Path of Exile 1 campaign. It follows you through the acts by reading `Client.txt` and shows, for the build you choose:

- **The current step**: where to go next, quest items and bosses, plus the directional hints from the speedrun route.
- **Gem actions at each quest hand-in**: which reward to **take** and which gems to **buy**, from which NPC, at what cost, with a vendor search string.
- **Links for your level**: each socket group, with a mark for gems you have and where to get the ones you don't.
- **Passive tree for your level**: the next notables, keystones and masteries to take (with the small nodes on the way), respecs at stage changes, and the ascendancy nodes for your next lab. It follows what you actually allocate, read from `Client.txt`.
- **Gear for your level**: weapon and item progression from the build's PoB item sets, plus your own milestones (movement-speed boots, weapon recipe, resist checks).
- **After Act 10, chapters to 4 voidstones**: early maps, white / yellow / red maps, then one chapter per voidstone, with the crafting steps, the order of upgrades and the search strings for each. The links and gear panels switch to the PoB set for that chapter.

The route and quest/vendor data come from [exile-leveling](https://github.com/HeartofPhos/exile-leveling) (MIT licence) in `data/exile-leveling/`. It is still the 3.29 data (exile-leveling had no 3.30 update on 11 Nov 2026); the 3.30 patch notes only add Arcane Link to campaign vendors and change gem prices (level 28-33 gems cost an Alteration, 34-37 an Alchemy), and the overlay uses the new prices.

## Start it

The app lives in **OneDrive\ExileGuide**, so every PC you sign in to has the same overlay, build, route progress and run timer.

- **First time on a PC**: open `OneDrive\ExileGuide`, run **`Create Desktop Shortcut.cmd`** once, then start it from the desktop shortcut (or **`Start Exile Guide.cmd`**). The first start tells OneDrive to keep the folder downloaded on that PC and finds that PC's `Client.txt` (Steam libraries, the standalone client, common folders). If it can't, set the path in Settings.
- **Switching PCs**: just start it on the other PC. Progress and the timer are saved on every change and picked up by the other PC (an overlay left open on the old PC follows along within a few seconds and never writes older progress back).
- **Per-PC settings** (the `Client.txt` path, the overlay position and size, lock and visibility) are in `user/devices/<PC name>.json`. A window position that isn't on any screen of this PC resets to the top right.

Double-click **`Start Exile Guide.cmd`** in the `PoE1-Speedrun` folder. The overlay appears at the top right, and a gold **›** icon appears in the tray. Right-click the icon for **Build & Settings**, the **Gem plan** and the **Route**.

Run PoE in **Windowed Fullscreen** (borderless), because overlays can't draw over exclusive fullscreen. Keep **local chat on**, since the zone and level-up lines come from it.

## Set up from GitHub (new PC without OneDrive)

1. Install [Node.js](https://nodejs.org) (LTS), then: `git clone https://github.com/angad666/ExileGuide.git` and `cd ExileGuide`, `npm install` (downloads Electron).
2. Run `Start Exile Guide.cmd`. Your progress, timer and per-PC settings live in `user/`, which is not in the repo; copy that folder over if you want to keep them.
3. `Build Loot Filter.cmd` builds the filter into `DocumentsMy GamesPath of Exile`.

## Hotkeys (change them in Settings)

| Key | Does |
|---|---|
| F2 / F1 | Next / previous step |
| Shift+F2 / Shift+F1 | Skip to the next zone / back one zone |
| F3 | Search menu at the mouse: this act's gem buys, then build and general strings. Press 1-9 or click to paste. Esc or F3 closes it |
| F4 | Paste the current gem search into the open vendor (Ctrl+F, Ctrl+A, Ctrl+V) |
| F6 | Cycle build stage (for example the 61 crit swap) |
| F7 | Compact overlay (step only) / full overlay |
| F8 | Lock (click-through) / unlock (drag to move, resize from the edges, buttons) |
| Shift+F8 | Timer: start if idle, pause / resume, or undo an accidental finish |
| F10 | Hide / show |
| F11 | Open Build & Settings |

F5 and F9 are left free for Awakened PoE Trade (`/hideout` and `/exit`). Windows reserves F12. The F3 menu replaces `PoE1 Vendor Regex.ahk`, so don't run both.

The F3 menu's general strings (shop sweep, links, movement speed, flasks) are edited on the Settings tab, and build strings on the Build tab, one per line as `Label => "search"`.

## Run timer

The timer sits under the overlay's header. It shows the run time, the current act's time, the goal for the end of this act, and how far ahead (green) or behind (red) you were at the last split. The run time turns red once you pass the current act's goal.

- **Starts** when you enter The Twilight Strand on a new run. Shift+F8 starts it by hand if it isn't running.
- **Splits** at Brutus (F2 on the Brutus step, or entering Prisoner's Gate), then at the end of each act when you enter the next act's first zone.
- **Finishes** when you press F2 on the Kitava step in Act 10, or when you go from The Feeding Trough to Oriath Docks. If that fires by mistake (for example, you died and went to town), Shift+F8 undoes it.
- **Pauses** on Shift+F8, and starts again by itself on your next zone change. It also pauses in the Labyrinth, because the goal times don't include labs. You can turn that off in Settings.
- **Pauses when you close the game**, so a run can be spread over several sessions and PCs. The overlay checks every 10 seconds whether Path of Exile is running and backdates the pause to when the game was last seen. If the overlay wasn't running when the game closed, it uses the last Client.txt write instead (or, for a run from another PC, that PC's last zone change, once the run has been idle for 10 minutes). Your next zone change after logging in resumes it.
- The timer uses real (wall-clock) time, so restarting the overlay doesn't lose it. Runs are saved in `user/timer.json`.
- In **Settings → Run timer**, choose the comparison (Goal 7h, 5h, 4h, 3h15, your PB, or nothing), reset the timer, and see recent runs. To edit the goal times, change `timer.goals` in `user/settings.json`.

## How it follows you

- **Entering a zone** jumps to the first step for that zone, but only when it's the next zone on the route. Up to 8 zones ahead is allowed for non-town areas, so skipping a zone still works. A town that isn't next on the route is ignored, so extra town trips and deaths don't move the guide.
- **Going ahead of the route** (for example the bandits before the Weaver) doesn't mark the skipped quest work as done. Skipped bosses, quest items, trials, hand-ins and gem rewards in zones you haven't been to show in an orange **Not done yet** box for the rest of the act. Entering one of those zones takes the route back there, follows it through (Weaver, then the town hand-in), and returns to where you were when you rejoin the route. A skipped town hand-in shows in a green **Also hand in here** box on your next visit to that town. Skipped something on purpose? Unlock (F8) and click ✕ on the box.
- **In town**, every gem reward and purchase of the visit is listed under the current step at once (with its search string for F4), so a buy that comes after a hand-in can't be missed.
- **Level ups** set the stage (links and gear). A stage you picked with F6 stays until your level reaches the next stage.
- **A new character** entering the Twilight Strand restarts the route.
- Inside a zone, press F2 as you finish each step. Progress is saved per build in `user/progress.json`.

## Loot filter

`Build Loot Filter.cmd` writes **`SSS-Slayer-3.30.filter`** to `Documents\My Games\Path of Exile` (OneDrive Documents, so every PC has it). In game: Options → Game → Item Filter → SSS-Slayer-3.30.

It combines three parts:
**Since 19 Nov 2026 the filter follows NeverSink's VERY-STRICT for everything except item bases, with uniques one level stricter (his UBER-STRICT uniques, since 20 Nov: his lowest shown unique tier is hidden and the "any 5-link unique" rule is off) and essences and Timeless splinters two levels stricter (his UBER-PLUS-STRICT, since 21 Nov: only his top essence tiers show, Shrieking-level ones without sound; Timeless splinters only in stacks of 5+ (Maraketh) or 25+ (others)) and all other currency one level stricter (his UBER-STRICT currency, since 21 Nov: his lowest currency tier, cheap lifeforce, single Simulacrum Splinters, Sulphur and Rogue's Markers are hidden, oils, resonators and small stacks are silent; single Regal and Vaal Orbs are kept as at VERY-STRICT) and divination cards one level stricter (his UBER-STRICT cards, since 29 Nov: his t4c cards are hidden and stacks of 3+ low cards no longer show; `STRICTNESS_STEPS` in tools/build-filter.js).** Every build downloads the economy-updated NeverSink filter that FilterBlade serves (`NeverSink_AutoEcoUpdate_tmpstandard`, re-tiered by the economy every few hours without a GitHub release; its version looks like `8.21.0g.2026.322.23`) and turns it into VERY-STRICT with the rules' own strictness tags, exactly as FilterBlade does (`tools/neversink-strictness.js`; checked against NeverSink's GitHub files at every strictness). `--strictness STRICT` (or any other level) builds another strictness. Our own rules only cover item bases: the price rules of the build block and the gear tightening below. Gold is also hidden (asked for separately). The last download is kept as `filter/neversink-economy-soft.filter` for `--offline` builds or when FilterBlade can't be reached; without it the build takes NeverSink's GitHub master, and as a last resort `filter/base.filter` (below), which is now only that fallback.

1. `filter/base.filter`: plain NeverSink 8.21.0e **SEMI-STRICT** (since early maps, 14 Nov 2026; 8.21.0d and 8.21.0e taken from his master branch on 15 Nov before he tagged them; the older ones are kept as `filter/base-8.21.0a.filter` and `filter/base-8.21.0d.filter`). The levelling base, NeverSink SOFT with Tytykiller's FilterBlade changes (two-hand axe and claw leveling upgrades, socket-colour sounds, per-orb currency sounds, caster gear hidden), is kept as `filter/base-8.21.0a-soft-tytykiller.filter`: copy it over `base.filter` to level a new character with it. The build step tightens semi-strict further (`TIGHTEN` in `tools/build-filter.js`, `--no-tighten` to skip): fated items follow the same rules as other rares (NeverSink's fatedoverride rule is switched off); no tier-3 ilvl 84-86 crafting bases, and no white/magic utility flasks below NeverSink's ilvl 82+ flask tiers; gold is hidden. `filter/base-8.20.0b.filter` is the original FilterBlade export (3.29).
2. `filter/sss-block.filter`: price rules, put first so they win over semi-strict's hiding. No build-specific rules since 15 Nov 2026 (the build's gearing is done): links, uniques, currency, Threads and the campaign follow NeverSink. **No crafting bases**: in maps, a white, magic or rare item shows when its base sells for 10c or more as a white item (rarity doesn't matter, a Scouring Orb makes any of them a white base; the floor was 2c until 17 Nov 2026, `MIN` in `tools/value-bases.js`) AND NeverSink ranks the base 1, his best bases, in his tiered-gear rules (poe.ninja alone lets thin, high-variance markets through). The rules are generated on every build by `tools/value-bases.js` from poe.ninja's base-type prices (league Covens, plain and per influence; item level is ignored: a base's price is that of its busiest item level on poe.ninja and it shows at any item level, while item level 86+ is priced at 86 and shown in gold; a price needs 10+ listings; the last prices are cached in `filter/base-prices.json`, `--offline` uses them, `--price-league` picks another league). White + sound + beam = 10c+ (a grey "over MIN" look returns only if `MIN` is set below 10c); the same looks in gold = item level 86+. Before those, magic and rare items at Unidentified Item Tier 5 on a rank 1 base worth 10c+, and rares at Item Tier 4+ on a rank 1 or 2 base worth 10c+, show with a white frame on dark blue (worth identifying). Every other white, magic or unidentified rare armour, weapon or jewellery item hides in maps, influenced and fated ones too (6-sockets, 5-link rares, fractured and synthesised items excepted).
3. 3.30 fixes: item names that no longer exist (all Scarabs, Templar/Fruiting/Deceptive Astrolabes, Mortal fragments, the Djinn/Mirage coins, Fragmented/Skittering Delirium Orb) are taken out of `BaseType ==` lists, because a filter that names an unknown item fails to load. Custom sounds whose `.mp3` is missing play a built-in sound.

**Uber Strict for mapping**: run `Build Loot Filter UberStrict.cmd` and pick **NeverSink-UberStrict-3.30** in game. It downloads NeverSink's **online** 5-UBER-STRICT filter (NeverSink-5uberstr-softcore) from pathofexile.com with `tools/fetch-online-filter.js`. That is the version FilterBlade keeps re-tiered from the economy; his GitHub releases are only updated at release time. The page needs your login: the first time, or when the session has expired, run `"Build Loot Filter UberStrict.cmd" --sessid <POESESSID>` from a terminal. The ID is saved in `user/poesessid.txt` (not in git) and only sent to pathofexile.com. Run the .cmd again whenever you want NeverSink's latest tiering.

When the login has expired (the POESESSID lasts about a day), `tools/fetch-online-filter.js` builds the same filter from FilterBlade instead: NeverSink's economy-updated SOFT filter (no login, re-tiered every few hours) at the online filter's strictness, applied the way FilterBlade does it (`tools/neversink-strictness.js`). Checked against the online Uber Strict and Uber Plus Strict filters: the same 919 rules, and the only differences in which rules were on were tiers the economy had emptied or filled in the meantime. `--source filterblade` skips the login. Older alternatives: `tools/build-strict-base.js` gets the GitHub release (`--type` for another strictness), and `tools/economy-update.js` can add a promotion-only poe.ninja re-tier on top. Neither is used by the .cmd any more, because the online filter's own economy tiering replaces both.

**Bases** (`tools/base-rules.js`, list in `filter/bases-report.txt`):
- **What shows:** NeverSink's Tier 1 bases, meaning his crafting `t1_<ilvl>` lists plus his exotic-bases `t1` list. Each copy shows only where poe.ninja prices a plain copy at that item level at **10c+**, with 10+ listings.
- **i86 premium:** an i86 copy worth 1.5×+ its lower copies gets a premium style: black on yellow, sound, beam and minimap diamond. Other copies that qualify get yellow on dark yellow.
- **Missing prices:** a level with no listings takes the nearest lower level's price. poe.ninja tracks levels 82–86 only, so a base that qualifies at every tracked level shows at any item level.
- **The rest of the bases are hidden:** NeverSink's base-only rules (crafting tiers, exotic tiers 1–4 and i84–86) are switched off. Items shown for their mods or properties keep his rules: 6-links, influence, fractures, high quality, memory strands and enchants.
- **Unidentified tier 4–5 only on the best bases:** gear with an unidentified item tier of 4 or 5 shows only on NeverSink's rank 1 bases (his `t5r1`/`t4r1` list, 35 bases), and exotic bases only on his exotic `t1` list. His `t5r2`, `t4r2` and `any5` rules are switched off. Fractured or veiled tiered items, and jewels, flasks and heist gear, keep his rules.
- **Uniques one level stricter:** the build also downloads NeverSink's online 6-Uber-Plus-Strict filter (`Gg4zsE`, `filter/base-uberplus.filter`). `tools/stricter-rules.js` then swaps in his Uber-Plus-Strict version of every unique rule, so tier 3 replica and foulborn uniques are hidden, and quality and single-corrupted uniques are off. Tier 1–2 and multi-special uniques still show. The boss-only unique rule (`t3boss`) is exempt (`--except "uniques t3boss"`): Uber-Plus-Strict would hide Doppelgänger Guise, Oriath's End and the other Maven, Sirus and pinnacle-boss uniques.
- **Options:** `--min`, `--listings` and `--premium` change the thresholds, `--keep-rest` leaves NeverSink's base rules on, and `--keep-tiered` leaves his unidentified-tier rules as they are.

Optional: `--port` carries Tytykiller's changes from `filter/base.filter` over to it with the updater's merge. Show/Hide still follows Uber Strict, and only his Hide and levelling-only extra rules are kept (`--extras all|none` to change that). Add the build block by running `tools/build-filter.js --base filter/base-uberstrict.filter` without `--block none`.

The filter goes to Windows' own Documents folder (read from the registry), so it works whether Documents is in OneDrive or not.

**Playing 3.29 before the launch**: run `Build Loot Filter 3.29.cmd` and pick **SSS-Slayer-3.29** in game. It is the same filter without the 3.30 clean-up, and with the 3.30-only items (Threads) left out, because 3.29 refuses a filter that names an item it doesn't know. Switch to SSS-Slayer-3.30 when 3.30 is live.

**Sounds**: the base filter's custom sounds (Tytykiller's pack) are not installed, so those rules play built-in alert sounds. To use a sound pack later, put the .mp3 files in `filter/sounds/` and run `Build Loot Filter.cmd` again.

**Daily automatic update:** run `Schedule Daily Filter Update.cmd` once, on one PC only (the OneDrive folder is shared). It adds a Windows scheduled task, "ExileGuide daily loot filter update", that runs at 09:00, or as soon as the PC is on after that. The task takes NeverSink's newest master version and rebuilds the filter with fresh poe.ninja prices (`tools/daily-filter-update.js`, started by the overlay's `electron.exe` with no window). Add `-At 18:30` for another time, or `-Remove` to stop it. `Daily Filter Update.cmd` does the same run by hand. The output goes to `user/filter-update.log`. Reload the filter in game to use the new one.

**When NeverSink releases an update** (he patches often early in a league): run `Update Loot Filter.cmd`, then reload the filter in game. It says when his master branch already has a newer, untagged version; `Update Loot Filter.cmd --to master` takes that one. With the plain semi-strict base it just takes NeverSink's new semi-strict file. With a FilterBlade export as the base, `tools/update-base-filter.js` downloads the plain NeverSink filter the base was made from and the newest release, works out Tytykiller's changes (16 rules switched off, 56 edited, 95 extra FilterBlade rules) and applies them to the new version, then rebuilds. Where both changed the same line it says so: unique tier lists follow NeverSink, everything else keeps Tytykiller's change. The previous base is kept as `filter/base-<version>.filter`. The 3.29 build uses `filter/base-8.20.0b.filter`.

## PoE2 loot filter

**`SSS-PoE2.filter`** in `Documents\My Games\Path of Exile 2` (in game: Options → Game → Item Filter → SSS-PoE2). Kept in git as `filter-poe2/SSS-PoE2.filter`.

- **Everything except our highlights is NeverSink's newest PoE2 filter at REGULAR** (`strictness` in `filter-poe2/config.json`). Each run takes the newest release from FilterBlade (economy-updated and plain folders) and his GitHub (releases and head); when two have the same release, the economy-updated one wins. The strictness is applied from his rules' tags the way FilterBlade does it.
- **Top-2 highlights, by area level:** daggers and quarterstaffs with the best physical DPS (orange frame), and the best Evasion/ES-hybrid and pure Energy Shield body armours, helmets, gloves and boots (cyan frame). Normal, magic and rare items are highlighted; rares also get a beam, a sound and a minimap icon. In each zone, the top bases that can drop at that area level light up, so the list moves up as you level. `filter-poe2/highlights.md` lists every band.
- **Only bases confirmed in game:** a base must be droppable on poe2db.tw and listed in GGG's trade data. Runeforged bases are left out because they are crafted, not dropped. GGG's own item filter posts override both; the daily job reads them from pathofexile2.com's JSON API into `filter-poe2/ggg/`. Bases GGG removed are left out, renamed ones get their new names, and new ones show provisionally until they have stats.
- **Stats from the game itself:** base damage, attack speed, armour, evasion and energy shield come from GGG's own game files for the live patch (`tools/poe2-filter/fetch-gamedata.js`), read from GGG's patch server: about 140 MB once per patch, not the whole game. They replace poe2db's numbers, which lag a patch. Any item name the game doesn't have is kept out of the filter. This needs `npm install` once on each PC. The same lists clean NeverSink's part, so the game can load the filter before he updates for a patch.
- **Daily:** `Schedule PoE2 Filter Update.cmd` (one PC only) adds the task "ExileGuide daily PoE2 filter update" (09:15, or as soon as the PC is on). The task pulls, rebuilds, installs, commits `filter-poe2/` and pushes. `PoE2 Filter Update.cmd` runs the same thing now; on other PCs, `-NoPush` only builds and installs. Log: `user/poe2-filter-update.log`. Reload the filter in game after an update.
- **Changing it:** ask Claude (skill `.claude/skills/poe2-filter`), or edit `filter-poe2/config.json` and run `node tools/poe2-filter/build.js`.

## Passive tree

The **Tree** panel (under Links) comes from the build's PoB trees, one per stage, checked against the 3.30 tree (`data/passive-tree.json`, from GGG's [skilltree-export](https://github.com/grindinggear/skilltree-export)).

- **Next to take**: PoB saves a tree as a set of nodes, not an order, so the overlay orders them: from the previous stage's tree, the nearest notable / keystone / jewel socket / mastery first, with the small nodes on the way ("via 3× Dexterity"). A mastery shows the effect to pick.
- **Points**: `allocated/total` for the stage's tree, and **N to spend** when you have unspent points (your level − 1 + quest points received).
- **Respec first**: when a new stage drops nodes (the level-61 crit swap drops the 2H nodes), the nodes to refund are listed until you've refunded them, plus mastery effects to switch.
- **Ascendancy**: the nodes for your next lab, in the build's order (`ascendancyOrder` in the build JSON; Impact, Bane of Legends, Brutal Fervour, Headsman for the included build).
- **How it knows**: Client.txt logs every "Successfully allocated passive skill" and every passive point a quest gives. The overlay counts these (Atlas and other trees are ignored) and catches up on what you did while it was closed. Without that data it follows your level.
- Turn the panel off in Settings (Show passive tree panel).

## Builds

Builds are JSON files in `builds/`. You can switch, edit, duplicate or import them from **Build & Settings**.

- **Import from PoB**: paste a pobb.in, pastebin or poe.ninja link, or a raw code. Each PoB **skill set** and **item set** becomes a stage, and numbers in the title set its levels (`lvl 1-12`, `12-28`, `61 Crit Swap`). Untitled or unnumbered sets count as post-campaign. Check the levels after importing, then **Save & apply**.
- **Stages**: one link group per line (`Label: Gem, Gem, Gem`), one gear item per line (`Slot: [rare] Base | 6S 6L | mod; mod`), plus notes.
- **Extra gems**: gems you want that aren't in a link (`Gem name @ level`).
- **Route notes**: your own reminders on a zone's first visit, at a quest hand-in, or when the route reaches a level. They can carry a search string that F4 pastes.
- **Gear milestones**: lines shown in the Gear panel for a level range.
- **Post-campaign route** (`endgame` in the build JSON): lines in the route format, appended after Act 10. `#section Name` starts a header, `#chapter Name` starts a chapter (Shift+F1/F2 move between chapters), `#stage Title` makes the links/gear panels show that stage from there on (if your level is within 5 of it), `#sub` adds a hint line, and `{copy|"search"}` adds a search string that F4 pastes and the F3 menu lists. `{generic|..}`, `{kill|..}` and `{arena|..}` highlight words.
- **Gem plan tab**: per gem, override the level it's needed at, pin it to a quest (take or buy it there), or skip it (for example if you'll find it as a drop).

### How the gem plan is chosen

1. The level a gem is needed at is the first stage that uses it, or the gem's own level requirement if that's higher.
2. At each quest hand-in, the free reward goes to the gem you need soonest. If no needed gem is due yet, it takes the next one you'll need, which costs nothing.
3. A gem is bought when the route gets within 3 levels of when you need it. It's bought earlier if the next vendor that sells it would come too late. For example, Nessa stops selling Ruthless after Mercy Mission.
4. After *Fallen from Grace* (Act 6), Lilly Roth sells every gem in every town. Late gems are bought at the town where they become due, so you don't spend currency early.

The included build, `static-strike-slayer.json`, is Alohaa's Static Strike Slayer levelling PoB updated on 6 Nov 2026 (https://pobb.in/2FlZU8rRPp3F) plus his guide sheet, the 3.30 patch-note changes and the route to 4 voidstones. `node scripts/make-default-build.js` rebuilds it (from the saved copy in `test/fixtures`, or from a newer PoB link given as an argument).

## Development

- `npm test`: engine tests. They cover route parsing, the PoB import, the gem plan, and a replay of a real `Client.txt` run.
- `npm start`: run from a terminal. In a VS Code terminal, clear `ELECTRON_RUN_AS_NODE` first (`$env:ELECTRON_RUN_AS_NODE=''`).
- To capture the windows as PNGs: set `EXILEGUIDE_SNAPSHOT=<dir>` and optionally `EXILEGUIDE_STEP=<n>` and `EXILEGUIDE_LEVEL=<n>`.
- To update the passive tree after a patch: download `data.json` of the new tag from https://github.com/grindinggear/skilltree-export and run `node scripts/make-tree-data.js <data.json> <version>`.
- To update the route and gem data after a patch, download the newest `common/data/json/*.json` and `common/data/routes/*.txt` from exile-leveling into `data/exile-leveling/`.
