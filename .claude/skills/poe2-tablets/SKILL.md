---
name: poe2-tablets
description: Value Path of Exile 2 Precursor Tablets - say which mods on which tablet base (Abyss, Breach, Delirium, Expedition, Irradiated, Overseer, Ritual, Temple; unique tablets are deliberately not covered) are worth money, check a tablet the user pasted or copied in game, and refresh the tablet price research from the trade API. Use for "is this tablet worth anything", "what tablet mods should I keep", "price my tablets", "rerun the tablet research", on any PC with this repo.
---

# PoE2 tablet values (ExileGuide repo)

The user wants to **never undervalue a tablet by mistake**. Most tablets sell for 1 ex to a few chaos; a few mods
on a few bases make a tablet worth 0.5-5+ div. A stash regex can't capture base-specific mods, so the answer is
this lookup.

## Files

- `poe2-data/tablet-values.md`: the human-readable answer: what is worth money, per base, and the full price tables.
  Read it first for any general question.
- `poe2-data/tablet-values.json`: the same numbers for `check.py` (base floor, per-mod quick-sale and median floor, listing counts, white prices, high rolls).
- `poe2-data/tablet-mods.json`: every mod each base can roll (from poe2db) with its trade-API stat id.
- `tools/tablet-research/check.py`: checks one tablet. Clipboard by default; `-` reads stdin; or a file path.
- `tools/tablet-research/sample.py` + `analyze.py`: refresh the research (below).

- `tools/tablet-research/combos.py`: prices mod COMBINATIONS (best league mod + good mods, jackpots) in ~25 searches.
- `tools/tablet-research/regex.py`: builds and tests the stash regexes: sell and farm per tablet type, travel, magic bases.
- `tools/tablet-research/magic.py`: keep a magic tablet (regal + exalt) or alchemy it? Expected values; update its prices after combos.py.

**User rules (2027-01-02):** sell = best league mod + 2 good mods, or a jackpot (1 additional random modifier; Ritual: reroll
Favours) + 1 good mod. Farm = best league mod + 1 good mod. Travel = Irradiated with Waystones found, or Temple with the additional
Crystal. Breach: sell Hiveblood + Wombgift
quantity, farm Hiveblood alone (user's word, not priced). Good = Effectiveness, Monster Rarity, Rare Monsters, Item Rarity, Waystones found. If a base's best mod is worth far more
than the second best, don't price tablets without it. Use as few trade searches as possible.

## Checking a tablet

If the user pastes tablet text, pipe it in:
`python tools/tablet-research/check.py - <<'EOF'` … `EOF`. If they say "check the one on my clipboard",
run it without arguments (reads the Windows clipboard). Relay the verdict and the HIGH/worth lines.
Notes:
- Prices are for the mod alone on that base. A rare with two or more "worth" mods is worth more than either:
  tell them to price-check the combination on trade (or with the Exiled Exchange 2 overlay).
- Ctrl+Alt+C copies the affix names, which separates Overseer's "of the Devoted" (+1 Shrine) from "of Worship" (+1-2).
  With plain Ctrl+C the checker assumes the pricier one.
- "thin market" = under 10 listed: the price is a handful of asks, maybe price-fixers. Say so.

## Refreshing the prices (normal case: combos.py)

1. `python tools/tablet-research/combos.py <new outdir>` (resumable, ~25 searches, 15-35 min because GGG locks fetching for 10 minutes
   every ~15-20 fetches). To find a base's best mod again (new patch or league), remove that base from `BEST` first.
2. Check `BEST`, `GOOD` and the tokens in `regex.py`, run `python tools/tablet-research/regex.py <outdir>/combos.json`, and update the top
   section of `poe2-data/tablet-values.md`. Commit and push.

Trade search lessons (2027-01-02): filter uses with `pseudo.pseudo_number_of_uses_remaining`; always set the price option
`exalted_chaos_divine` (the site ranks Orb of Chance asks far too cheap, so they crowd out the real cheapest); collapse by account;
logged-out queries have a complexity limit (about 9 counted mods + uses).

## Full per-mod research (sample.py, rarely needed)

1. Check the league name (`LEAGUE` in `sample.py` and `analyze.py`).
2. `python tools/tablet-research/sample.py <outdir>`: about 270 trade searches, **Instant Buyout only** (status
   "securable": user rule). It paces at 30 s per search and 15 s per fetch and slows 1.5x after every 429, and it is
   resumable (re-run with the same outdir). Expect 3-6 hours. GGG adds hidden 10-minute IP lockouts (no rate-limit
   headers) that trip sooner the more often they are hit, even well under the published limits, so slow is faster.
   The limit is per IP: the user's trade overlay and the other PC share it. White and unique tablets are not
   searched (user, 2026-12-21).
3. `python tools/tablet-research/analyze.py <outdir> > <outdir>/report.md`: fetches poe.ninja rates, writes
   `<outdir>/tablet-values.json`.
4. Copy `tablet-values.json` to `poe2-data/`, update the summary in `poe2-data/tablet-values.md` from the report,
   commit and push (`main`).

New league or patch: rebuild `tablet-mods.json` from poe2db (`https://poe2db.tw/us/<Base>_Tablet`, the JSON in
`new ModsView(...)`) and match mod texts to `https://www.pathofexile.com/api/trade2/data/stats`. Several mods share
wording (e.g. "Map contains an additional Shrine" exists as two stat ids); after a sample run, compare the pool's ids
with the `stat` the fetched listings carry and fix any that differ, then re-sample those.
