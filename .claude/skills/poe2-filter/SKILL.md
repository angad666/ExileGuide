---
name: poe2-filter
description: Build, update, change or explain the user's Path of Exile 2 loot filter (SSS-PoE2.filter) - NeverSink's newest PoE2 filter at the user's chosen strictness plus top-2 dagger / quarterstaff / Evasion-ES / ES base highlights by area level. Use for any PoE2 filter request ("update my poe2 filter", "change strictness", "highlight X", "why is base Y highlighted", "is the daily update running"), on any PC with this repo. Every update must be committed and pushed.
---

# PoE2 loot filter (ExileGuide repo)

The user plays PoE2 with **daggers and quarterstaffs** (a Dex/Int character). Their filter =
NeverSink's newest PoE2 filter at a strictness they choose + our highlight block for the best bases.
Everything lives in this repo (`github.com/angad666/ExileGuide`, branch `main`), so any PC with a clone can run it.

## The user's standing rules (do not change without them asking)

1. **Weapons**: daggers and quarterstaffs with the **top 2 physical DPS** bases available at the character's level
   get a special highlight (orange border, purple background; rares also get a beam, sound 3 and a star icon).
2. **Armour**: the **top 2** bases per slot (body, helmet, gloves, boots) for **Evasion/ES hybrid** (`dex_int_armour`)
   and for **pure Energy Shield** (`int_armour`) get a highlight (cyan border, dark blue background; rares loudest).
   Chosen 2026-12-11: hybrid + pure ES only. NOT pure evasion, NOT off-hands (bucklers/foci).
3. Highlights apply to **Normal, Magic and Rare** items (text keeps the rarity colour). Uniques follow NeverSink.
4. **Everything else copies NeverSink's most recent PoE2 filter** at the user's strictness: currently **REGULAR**
   (2026-12-11). "Most recent" = newest release across FilterBlade (economy-updated and base folders), his GitHub
   releases/head, and his pathofexile.com profile; tie -> FilterBlade's economy-updated copy.
5. **Only bases verified in game**: listed on poe2db.tw as droppable (no `not_for_sale` etc.) AND present in GGG's
   official trade data (`pathofexile.com/api/trade2/data/items`) or official GGG patch notes. **GGG's "Item Filter
   Information" posts override both** (`filter-poe2/ggg/post-*.txt`, fetched automatically, see below): removed bases are out, renamed bases
   renamed, and for a class that is new in the patch (e.g. Daggers in 1.0) only GGG's list counts. New bases GGG
   lists that poe2db has no stats for yet are highlighted provisionally at every area level ("NEW-UNRANKED" rules)
   until poe2db has them and they can be ranked. Runeforged /
   Runemastered bases are excluded (crafted from a base + Verisium, not drops; poe2db lists several stat variants).
6. **Updates once a day**, and **every update is committed and pushed** to git.

"At my level" is done with an AreaLevel ladder: for each area level, the top bases whose drop level <= area level
(a base cannot drop above the area level, and the character is about the area level, so they can equip it).
Ties for 2nd place are all highlighted (e.g. several endgame robes with the same ES).

## Files

| Path | What |
|---|---|
| `filter-poe2/config.json` | the rules above: strictness, groups (class, tag, metric, top N), styles, output name |
| `filter-poe2/bases.json` | base data from poe2db + trade check (one base per line), `verified` = usable |
| `filter-poe2/neversink-soft.filter` + `neversink-source.json` | the NeverSink SOFT filter used, and where it came from |
| `filter-poe2/SSS-PoE2.filter` | **the output** (also copied to `Documents\My Games\Path of Exile 2\`) |
| `filter-poe2/highlights.md` | which bases are highlighted in which area level band: show this to the user |
| `filter-poe2/ggg/post-<id>.txt` | GGG's item filter posts (class splits, new, renamed, removed items), fetched by `fetch-ggg-posts.js` |
| `filter-poe2/stats-overrides.json` | base stats from another source while poe2db lacks/has stale data (self-expiring, see its _readme) |
| `tools/poe2-filter/ggg.js` | applies posts + overrides: base eligibility + cleans NeverSink's part (removed names out, renames, split classes) |
| `tools/poe2-filter/fetch-bases.js` | poe2db class pages (Daggers, Quarterstaves, Body_Armours, Helmets, Gloves, Boots, Shields, Bucklers, Foci) + detail pages (DropLevel, Tags) + trade data |
| `tools/poe2-filter/fetch-neversink.js` | picks the newest NeverSink PoE2 filter |
| `tools/poe2-filter/build.js` | applies strictness (`tools/neversink-strictness.js`, FilterBlade's own tag logic), inserts the `[[SSS]]` block just before NeverSink's `[[0600]]` hiding rules, writes + installs |
| `tools/poe2-filter/daily.js` | pull -> fetch-bases -> fetch-neversink -> build -> commit `filter-poe2/` -> push; log `user/poe2-filter-update.log` |
| `tools/poe2-filter/schedule.ps1`, `Schedule PoE2 Filter Update.cmd` | Windows scheduled task "ExileGuide daily PoE2 filter update" (09:15) |
| `PoE2 Filter Update.cmd` | run the daily update now (`-NoPush` on a PC that is not the publisher) |

## GGG item filter posts (automatic) and the official JSON APIs

Before a patch GGG posts "Item Filter Information" (class splits, new, renamed, removed items) on pathofexile2.com.
`fetch-ggg-posts.js` (run by daily.js) reads them from pathofexile2.com's own JSON API, no login or browser needed:
- `https://pathofexile2.com/internal-api/community/posts?tags[]=announcement` (News; also `tags[]=patch-notes`;
  the bracket form is required, `tags=x` is a 400) -> `/internal-api/community/posts/<id>` = ProseMirror JSON.
- `https://pathofexile2.com/internal-api/item-filters/ladder?sortBy=followers` and `/internal-api/item-filters/<id>`:
  public online filters incl. NeverSink's profile (owner `NeverSink#3349`: 0toosoft=SOFT `LnlDQocB`, 1regular `2gQ1Mofj`,
  2semistr `ER174xSj`, 3strict `XjNoVxsq`, 4verystr `nN3jOauR`, 5uberstr `A2Oe47SM`, 6uberplu `4pQrzmUJ`); the `filter`
  field is the text. fetch-neversink.js uses the SOFT one as source `poe2-profile`.
- Found by watching the site's requests in Chrome and reading its JS bundle (web.poecdn.com/dist/js). No GGG endpoint
  has base item stats (no PoE2 item-data page; trade2 `data/items` is names only and lagged 1.0). The PoE2 trade API
  will have listings once a 1.0 league is live: a normal-rarity, 0-quality listing of a base shows its base stats
  (a possible fallback if poe2db stays behind). The gem "metadata" in GGG's post is plain text (game file paths), not links.
- poe2db had no 1.0-only bases on launch day; poe2wiki.net had a few (bot check for scripts, readable in Chrome; its
  cargo API `/api.php?action=cargoquery` works from a page on the wiki). Such stats go in `stats-overrides.json`.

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

- Every BaseType we write is `verified` in bases.json (an unknown BaseType or Class stops the game loading the filter).
- A group with no verified bases fails the build (poe2db layout change -> fix the parser in fetch-bases.js).
- Outside the `[[SSS]]` block the output must equal NeverSink's filter at the strictness:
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
  (Kris Knife, Arcane Dirk) and stale stats (Moon Dagger). GGG's posts override it (ggg.js).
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
