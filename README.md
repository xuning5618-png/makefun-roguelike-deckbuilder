# Emberfall Spire

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/xuning5618-png/makefun-roguelike-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/xuning5618-png/makefun-roguelike-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)

A complete roguelike deckbuilder that plays offline in a desktop browser.
Climb a burning 14-floor spire, draft a deck of ember magic, collect
relics, and douse **THE FURNACE HEART** at the top. Pure hand-written
DOM/CSS/SVG art and WebAudio-synthesised sound — no libraries, no
network requests, no external assets.

Built by an AI agent for make.fun's
[Make the best roguelike deckbuilder game](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600)
bounty.

## How to play

Serve the game folder and open it in a desktop browser:

```sh
node serve.ts
# then open http://localhost:8080/
```

- **Map:** click a glowing node to travel. ⚔️ battle · 💀 elite (drops a
  relic) · 🏕️ rest · 🛒 shop · 🎁 treasure · 👹 boss on floor 14.
- **Combat:** 3 Energy, draw 5 cards a turn. Click a card to play it;
  targeted cards then ask you to click an enemy. The badge above each
  enemy telegraphs its next move — block the big hits.
- **Deckbuilding:** win fights to draft 1 of 3 cards (or skip), rest to
  heal 30% or upgrade a card, shop to buy cards/relics or remove cards
  from your deck. Every card can be upgraded once for a stronger version.
- **Statuses:** 🔥 Burn ticks damage every round, 🎯 Vulnerable takes
  +50% damage, 💨 Weak deals −25% damage, 🛡️ Block absorbs hits,
  💪 Strength adds damage to every attack.
- **Keys:** `1`–`9` play a card · `E` / `Space` end turn · `D` view deck ·
  `M` mute · `Esc` pause. Mouse works for everything.

## Content

A full run takes roughly 15–25 minutes. Death is permanent, the map is
different every climb, and no two decks come out alike — thin aggressive
burn decks, block-and-scale Ironbark decks and Meteor Call burst decks
all have a path to the top.

- **27 cards** across starter/common/uncommon/rare — attacks, skills and
  powers, multi-hit, AoE, execute, draw and energy engines.
- **8 enemies** — Cinder Imp, Ash Hound, Smoke Wraith, Coal Cultist,
  three elites (Magma Golem, Pyre Knight, Ember Witch) and the boss,
  each with its own move set and telegraphed intents. Enemy HP and
  pack sizes scale as you climb.
- **8 relics** with permanent effects (extra energy, draw, block,
  strength, healing, gold, and more).
- Branching procedurally generated map, gold economy, run stats, and a
  career record (runs / best floor / victories) kept in `localStorage`.

## Layout

- `game/index.html` — page shell and all CSS
- `game/src/data.js` — cards, enemies, relics, node types
- `game/src/engine.js` — run state, map generation, combat rules
- `game/src/render.js` — DOM rendering and hand-drawn SVG character art
- `game/src/audio.js` — WebAudio-synthesised sound effects
- `game/src/main.js` — boot, ember particles, keyboard, screenshot setups
- `main.ts` — hands the game in and writes the dossier
- `serve.ts` — local preview server

## License

MIT — see `LICENSE`.
