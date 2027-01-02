# Conquerors of Wraeclast: army picker

Goal: from screenshots of the enemy army and Reserve Troops, give the line-up that wins with the fewest units lost.

## Workflow
1. Identify icons against `portraits.png` (all 77 troops). Gold chevron = Veteran (+50% Life and Damage); Elite = +100%.
2. Check: sum of enemy count x Power must equal the Enemy Power on screen. If it does not, an icon or count is misread.
3. Write `battles/<date>-<name>.json` (copy an existing one). Reserve persists between battles minus losses; ask for a new screenshot when stale.
4. Run 4 seeds in parallel: `node solve.mjs battles/x.json 15 <seed>` (no stack splitting, user preference). If a past suggested battle has real losses, add it to `calibrate.mjs`.
5. Polish the best few with `node refine.mjs battles/x.json "I1,..,I4,II1,..,II4" 45` (parallel); it also prints losses per stack and which enemy to kill. Set `requiredPower` in the battle file.
6. Stress-test the finalists: `node evaluate.mjs <output folder> battles/x.json <file prefix>`. `ROBUST=1` before solve/refine/siege makes half the rule sets use double enemy damage; prefer line-ups that still win there.
7. Update `reserve-latest.json` from every reserve or army screenshot. Castle upgrades and recruiting also change stacks, so only count losses for troops that fought.
8. User goal (2027-01-01): losing units is the worst outcome, then keep army Power low, because enemy Power follows the average Power of the last 5 armies (user; guides report about half that average, unconfirmed). `solve.mjs` ignores Power, so run `lowpower.mjs` at several Power caps in parallel and report losses next to Power. Part of a stack can be fielded (user confirmed 2027-01-01), so use `part`, and min front stacks 2: one-front armies scored well but lost far more on unseen conditions. The user protects small armies better, but their damage is delayed. Compare the results with `node finalists.mjs <output folder> battles/x.json`, then polish the best shapes with START for about 18 s.
9. Prefer a line-up that several seeds agree on. Report slots by which enemy they face, columns face straight across (best fit).

## Rules (game files 1.0.1 via exalted.gg, `army-data-1.0.1.json`)
- 8 slots: row I front, row II back. Adjacent = 4 neighbours. Aligned = whole row and column.
- Fire/Lightning/Cold: x2 vs vulnerable, x0.5 vs resistant. Nearly all Humans are fire-vulnerable; most Beasts lightning-vulnerable.
- Effective against a tag: x2. Butcher>Human, Hedge/Royal Knight>Undead, Spearfighter>Gargantuan, Tortoise>Lightweight, Spearwoman/Spearfisher/Trawler/Cultist Archer>Beast.
- Shields: 75% less from Ranged only. Thrown weapons (Javelineer, Corpse Strider, Spearfisher) count as Melee. Quadrilla/Ancestral Warrior/Demolisher in row I break the shield opposite.
- Ancestral Guide in row II: only the stack directly in front is Intangible (90% less physical); nine real battles fit this best. Does not help vs fire/lightning/cold.
- Wardrum Kin / Hornbearer: aligned +50% damage. Soothsayer: in front +100% damage. Officer/Adventurer/Seraph: adjacent +50% Life.
- Vampiric: +20% Life and Damage per other Vampiric stack (player army only since 1.0.1).
- After a win the dead are gone; after a loss, "Reattempt" restores all troops.

## Unverified, varied in the solver
How many melee can fight at once, share of ranged that fires, how long Daze lasts. Loss counts are for comparing line-ups, not predictions. Not modelled: Necromancers raising the dead, the siege weapon being attacked, the player fighting. Only calibrate from a battle the user says was fought with the suggested line-up.

Front stacks below 500,000 total Life (`MINLIFE`) are penalised: at the Dig Site 94 Osseodons stood in front of 2,570 Guides, and the reserve then showed 2,222 fewer Guides. Cause unproven (an upgrade is possible).

## Results fought with a suggested line-up (2026-12-27 unless dated)
| Battle | Enemy Power | Estimated | Real |
|---|---|---|---|
| Ezomyte | 47,238 | 175 | 269 |
| Vulnerable Colony | 72,797 | 1,000 | 488 + unknown Osseodons |
| Siege | 47,749 | 390 | 353 |
| Rathmire Castle (siege) | 49,057 | 170 | 281 |
| Morukoa Castle (siege) | 47,649 | 330 | 786 |
| Treacherous Dig Site | 48,244 | 140 | 3,128 (906 without the Guides) |
| Gemling Sanctum | 47,009 | 470 | 65 |
| Dried Cistern (siege) | 45,951 | 675 (970 for the slots actually used) | 603 |
| Necromancer's Gathering | 41,831 | 415 | 553 |
| Rathmire Castle (siege, 2026-12-28, slot unconfirmed) | 41,192 | 300 | 34 |
| Lazarin Castle (siege, 2026-12-28, slot unconfirmed) | 37,846 | 400 | 181 |
| Desert Forum (2027-01-01, main army 73,224, two empty front slots) | 58,039 | 189 | 111 |
| Desert Forum 2 (2027-01-01, main army 75,685) | 60,824 | 308 | 426 (244 of 286 Shieldbearers) |
| Coastal Warcamp (2027-01-01, main army 89,787) | 59,730 | 345 | 640 (362 Demolishers, 278 of 500 Hornbearers) |
| Morukoa Castle (2027-01-01, siege, main army 71,547) | 41,191 | 360 | 274, all Jade Warriors |
| Rathmire Castle (2027-01-01, siege, main army 82,532) | 41,674 | 193 | 133 (72 Devastators, 61 veteran Gargoyles) |
| Lazarin Castle (2027-01-01, siege, main army 84,182, assumed) | 43,923 | 298 | 58 (47 Devastators, 11 Demolishers) |
| Fortified Penitentiary (2027-01-02, main army 79,560, Jade Warriors in slot 3 instead of 2) | 57,678 | 264 | 128 (73 Devastators, 37 Jade Warriors, 18 Demolishers) |
| Desert Forum (2027-01-02, main army 89,909) | 87,976 | 347 | 699 (458 of 845 Tormentors, 241 Demolishers) |

Hornbearers and Wardrum Kin are short-range: at Coastal Warcamp 278 of 500 Hornbearers died in row II behind an empty front slot, while ranged stacks behind empty slots lost nothing in three fights. Put them behind a filled front slot. Ranged stacks are not fully safe there either: on 2027-01-02, 458 of 845 Tormentors died behind an empty front slot facing 2,391 Swordsmen.

## Siege battles
Siege weapon uses a slot, usually back 2 or 3: `node siege.mjs battles/x.json "<8-unit start>" 5 15` (and 6).

Then `node both.mjs <folder with siege.mjs output> battles/x.json` ranks line-ups that keep the same front row for both siege slots (preferred: nothing to mix up).

With the Power goal (rule 8), use `SIEGE=1 node lowpower.mjs ...` and `SIEGE=1 node finalists.mjs ...`: one army for both siege slots, with troops in front of them.

## Screenshots
Delete each army and enemy screenshot after its counts are saved and the line-up is worked out. Delete by exact file name, and leave screenshots of anything else.
