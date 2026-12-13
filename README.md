# Bannerfall Tactics

![make.fun competition](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)
![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/rsronihasan5/best-turn-based-tactics-game-20261213-1600-entry/rank.svg)
![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/rsronihasan5/best-turn-based-tactics-game-20261213-1600-entry/reward.svg)

A complete, original turn-based tactics game for the [make.fun](https://make.fun/c/best-turn-based-tactics-game-20261213-1600) "best turn-based tactics game" bounty. Eight banners, one river kingdom, every tile a decision.

## Play

Serve `game/` with any static HTTP server and open `index.html` in a desktop browser — fully offline, no network requests, keyboard + mouse.

```sh
python3 -m http.server 8080 --directory game
# open http://localhost:8080
```

## What's inside

- **Grid battles that end**: 14×9 maps, movement in blue, attack range in red, a turn-order strip, and an enemy force with a declared plan.
- **Terrain is a second army**: forest, hill, mountain, river, bridge, fort, village, gate, sand, road and throne — each with movement cost, defence, avoid and healing.
- **Ten unit classes** with distinct silhouettes: Banner Lord, Oath Knight, Longbow Archer, River Cavalier (Canto), Ember Mage, Dawn Cleric, Sky Lancer, Lock Thief, Gate Warden, Mist Shaman — plus brigands and the Usurper.
- **Weapon triangle** (sword > axe > lance > sword), bows double fliers, tomes strike Resistance.
- **Telegraphed enemy intent**: red arrows show who each foe will strike; press T for the full threat zone. Eight rival commanders with readable styles.
- **Forecasts that never lie**: damage, hit, crit, doubling, counterattack — and exactly why a shot might miss.
- **Eight-map campaign**: rout, defend, visit, seize, escape and boss objectives; weather per battle; turn limits.
- **Between battles**: war-market shop, recruits, stat boosters, Banner Seal promotion at level 10, roster with support bonds, field codex, achievements and S/A/B/C battle ranks.
- **Supports and morale**, levelling with growth rolls, procedural WebAudio (no audio files), localStorage save, pause/help/settings.

## Controls

Click a blue hero → click a blue tile to move → click a red foe for the forecast → STRIKE. Keys: arrows/WASD cursor, Enter select, E end turn, T threat, H help, M sound, Esc cancel/pause.

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` via the kit's `buildDossier` in `vendor/makefun-game.ts`. Two runs write identical bytes.

## Screenshots

1. `1-cover.jpg` — mid-siege battle: grid, ranges, forecast, enemy intent arrows, turn order.
2. `2-campaign.jpg` — the river campaign map with eight banners.
3. `3-shop.jpg` — the war market: supplies, seals and recruits.
4. `4-codex.jpg` — field codex: classes, terrain legend, weapon triangle.

MIT licensed. Built for [make.fun](https://make.fun).
