// Emberfall Spire — card, enemy and relic definitions.
// Every number the game balances on lives here so the engine stays generic.

'use strict';

const CARDS = {
  // ---- starter deck ----
  ember_strike: { name: 'Ember Strike', cost: 1, type: 'attack', rarity: 'starter', art: '🗡️',
    text: 'Deal <b>6</b> damage.', fx: { dmg: 6 }, up: { dmg: 9 }, upText: 'Deal <b>9</b> damage.' },
  ash_guard: { name: 'Ash Guard', cost: 1, type: 'skill', rarity: 'starter', art: '🛡️',
    text: 'Gain <b>5</b> Block.', fx: { block: 5 }, up: { block: 8 }, upText: 'Gain <b>8</b> Block.' },
  kindle: { name: 'Kindle', cost: 0, type: 'skill', rarity: 'starter', art: '✨',
    text: 'Draw <b>1</b> card. Gain <b>1</b> Energy.', fx: { draw: 1, energy: 1 },
    up: { draw: 2, energy: 1 }, upText: 'Draw <b>2</b> cards. Gain <b>1</b> Energy.' },

  // ---- common attacks ----
  twin_sparks: { name: 'Twin Sparks', cost: 1, type: 'attack', rarity: 'common', art: '⚡',
    text: 'Deal <b>4</b> damage twice.', fx: { dmg: 4, hits: 2 },
    up: { dmg: 6, hits: 2 }, upText: 'Deal <b>6</b> damage twice.' },
  cinder_throw: { name: 'Cinder Throw', cost: 1, type: 'attack', rarity: 'common', art: '☄️',
    text: 'Deal <b>7</b> damage. Apply <b>2</b> Burn.', fx: { dmg: 7, burn: 2 },
    up: { dmg: 9, burn: 3 }, upText: 'Deal <b>9</b> damage. Apply <b>3</b> Burn.' },
  sweeping_flame: { name: 'Sweeping Flame', cost: 1, type: 'attack', rarity: 'common', art: '🌊',
    text: 'Deal <b>6</b> damage to ALL enemies.', fx: { dmg: 6, aoe: true },
    up: { dmg: 9, aoe: true }, upText: 'Deal <b>9</b> damage to ALL enemies.' },
  poker_jab: { name: 'Poker Jab', cost: 0, type: 'attack', rarity: 'common', art: '📌',
    text: 'Deal <b>4</b> damage.', fx: { dmg: 4 }, up: { dmg: 7 }, upText: 'Deal <b>7</b> damage.' },
  molten_arc: { name: 'Molten Arc', cost: 2, type: 'attack', rarity: 'common', art: '🌋',
    text: 'Deal <b>14</b> damage.', fx: { dmg: 14 }, up: { dmg: 19 }, upText: 'Deal <b>19</b> damage.' },
  backdraft: { name: 'Backdraft', cost: 1, type: 'attack', rarity: 'common', art: '💨',
    text: 'Deal <b>5</b> damage. Draw <b>1</b> card.', fx: { dmg: 5, draw: 1 },
    up: { dmg: 8, draw: 1 }, upText: 'Deal <b>8</b> damage. Draw <b>1</b> card.' },

  // ---- common skills ----
  smoke_screen: { name: 'Smoke Screen', cost: 1, type: 'skill', rarity: 'common', art: '🌫️',
    text: 'Gain <b>6</b> Block. Apply <b>1</b> Weak to ALL enemies.',
    fx: { block: 6, weakAll: 1 }, up: { block: 9, weakAll: 1 },
    upText: 'Gain <b>9</b> Block. Apply <b>1</b> Weak to ALL enemies.' },
  stoke: { name: 'Stoke the Fire', cost: 1, type: 'skill', rarity: 'common', art: '🔥',
    text: 'Draw <b>2</b> cards.', fx: { draw: 2 }, up: { draw: 3 }, upText: 'Draw <b>3</b> cards.' },
  coal_wall: { name: 'Coal Wall', cost: 2, type: 'skill', rarity: 'common', art: '🧱',
    text: 'Gain <b>14</b> Block.', fx: { block: 14 }, up: { block: 19 }, upText: 'Gain <b>19</b> Block.' },
  expose: { name: 'Expose Weakness', cost: 1, type: 'skill', rarity: 'common', art: '🎯',
    text: 'Apply <b>2</b> Vulnerable.', fx: { vuln: 2 }, up: { vuln: 3 }, upText: 'Apply <b>3</b> Vulnerable.' },
  second_wind: { name: 'Second Wind', cost: 1, type: 'skill', rarity: 'common', art: '🍃',
    text: 'Heal <b>4</b> HP. Exhaust.', fx: { heal: 4, exhaust: true },
    up: { heal: 7, exhaust: true }, upText: 'Heal <b>7</b> HP. Exhaust.' },

  // ---- uncommon ----
  furnace_fists: { name: 'Furnace Fists', cost: 2, type: 'attack', rarity: 'uncommon', art: '👊',
    text: 'Deal <b>8</b> damage. Gain <b>1</b> Strength.', fx: { dmg: 8, strength: 1 },
    up: { dmg: 11, strength: 1 }, upText: 'Deal <b>11</b> damage. Gain <b>1</b> Strength.' },
  wildfire: { name: 'Wildfire', cost: 2, type: 'attack', rarity: 'uncommon', art: '🔥',
    text: 'Deal <b>9</b> damage to ALL enemies. Apply <b>2</b> Burn to ALL.',
    fx: { dmg: 9, aoe: true, burnAll: 2 }, up: { dmg: 12, aoe: true, burnAll: 3 },
    upText: 'Deal <b>12</b> damage to ALL enemies. Apply <b>3</b> Burn to ALL.' },
  ember_dance: { name: 'Ember Dance', cost: 1, type: 'attack', rarity: 'uncommon', art: '💃',
    text: 'Deal <b>3</b> damage <b>3</b> times.', fx: { dmg: 3, hits: 3 },
    up: { dmg: 4, hits: 3 }, upText: 'Deal <b>4</b> damage <b>3</b> times.' },
  ironbark: { name: 'Ironbark Stance', cost: 1, type: 'power', rarity: 'uncommon', art: '🌳',
    text: 'At the start of your turn, gain <b>3</b> Block.', fx: { power: 'ironbark', amount: 3 },
    up: { power: 'ironbark', amount: 4 }, upText: 'At the start of your turn, gain <b>4</b> Block.' },
  battle_fury: { name: 'Battle Fury', cost: 1, type: 'power', rarity: 'uncommon', art: '😤',
    text: 'Gain <b>2</b> Strength.', fx: { strength: 2 },
    up: { strength: 3 }, upText: 'Gain <b>3</b> Strength.' },
  flare_up: { name: 'Flare Up', cost: 0, type: 'skill', rarity: 'uncommon', art: '🌟',
    text: 'Gain <b>2</b> Energy. Exhaust.', fx: { energy: 2, exhaust: true },
    up: { energy: 3, exhaust: true }, upText: 'Gain <b>3</b> Energy. Exhaust.' },
  ash_phoenix: { name: 'Ash Phoenix', cost: 2, type: 'skill', rarity: 'uncommon', art: '🦅',
    text: 'Heal <b>8</b> HP. Draw <b>1</b> card. Exhaust.', fx: { heal: 8, draw: 1, exhaust: true },
    up: { heal: 12, draw: 1, exhaust: true }, upText: 'Heal <b>12</b> HP. Draw <b>1</b> card. Exhaust.' },
  sapping_heat: { name: 'Sapping Heat', cost: 1, type: 'attack', rarity: 'uncommon', art: '🌡️',
    text: 'Deal <b>8</b> damage. Apply <b>2</b> Weak.', fx: { dmg: 8, weak: 2 },
    up: { dmg: 11, weak: 2 }, upText: 'Deal <b>11</b> damage. Apply <b>2</b> Weak.' },

  // ---- rare ----
  meteor_call: { name: 'Meteor Call', cost: 3, type: 'attack', rarity: 'rare', art: '🌠',
    text: 'Deal <b>24</b> damage to ALL enemies.', fx: { dmg: 24, aoe: true },
    up: { dmg: 32, aoe: true }, upText: 'Deal <b>32</b> damage to ALL enemies.' },
  heart_of_flame: { name: 'Heart of Flame', cost: 2, type: 'power', rarity: 'rare', art: '❤️‍🔥',
    text: 'At the start of your turn, gain <b>1</b> Energy and draw <b>1</b> card.',
    fx: { power: 'heart', amount: 1 }, up: { power: 'heart', amount: 1, drawNow: 2 },
    upText: 'Draw <b>2</b> cards. At the start of your turn, gain <b>1</b> Energy and draw <b>1</b> card.' },
  executioner: { name: 'Executioner', cost: 2, type: 'attack', rarity: 'rare', art: '🪓',
    text: 'Deal <b>16</b> damage. Double damage if the enemy is below half HP.',
    fx: { dmg: 16, execute: true }, up: { dmg: 21, execute: true },
    upText: 'Deal <b>21</b> damage. Double damage if the enemy is below half HP.' },
  phoenix_rebirth: { name: 'Phoenix Rebirth', cost: 3, type: 'skill', rarity: 'rare', art: '🔆',
    text: 'Heal <b>16</b> HP. Gain <b>12</b> Block. Exhaust.',
    fx: { heal: 16, block: 12, exhaust: true }, up: { heal: 22, block: 16, exhaust: true },
    upText: 'Heal <b>22</b> HP. Gain <b>16</b> Block. Exhaust.' },
  inferno_blade: { name: 'Inferno Blade', cost: 2, type: 'attack', rarity: 'rare', art: '⚔️',
    text: 'Deal <b>11</b> damage twice. Apply <b>3</b> Burn.',
    fx: { dmg: 11, hits: 2, burn: 3 }, up: { dmg: 14, hits: 2, burn: 4 },
    upText: 'Deal <b>14</b> damage twice. Apply <b>4</b> Burn.' },
};

const STARTER_DECK = [
  'ember_strike', 'ember_strike', 'ember_strike', 'ember_strike', 'ember_strike',
  'ash_guard', 'ash_guard', 'ash_guard', 'ash_guard', 'kindle',
];

// Enemy move sets: each move is {kind, dmg?, hits?, block?, strength?, weak?, vuln?, label}
// The engine picks moves with light pattern rules so intents feel fair.
const ENEMIES = {
  cinder_imp: { name: 'Cinder Imp', hp: [24, 30], art: 'imp', tier: 'normal',
    moves: [
      { kind: 'attack', dmg: 6, label: 'Scratch' },
      { kind: 'attack', dmg: 4, hits: 2, label: 'Double Scratch' },
      { kind: 'buff', strength: 1, label: 'Stoke Up' },
    ] },
  ash_hound: { name: 'Ash Hound', hp: [30, 38], art: 'hound', tier: 'normal',
    moves: [
      { kind: 'attack', dmg: 8, label: 'Bite' },
      { kind: 'attack', dmg: 5, weak: 1, label: 'Ash Breath' },
      { kind: 'attack', dmg: 11, label: 'Lunge' },
    ] },
  smoke_wraith: { name: 'Smoke Wraith', hp: [34, 42], art: 'wraith', tier: 'normal',
    moves: [
      { kind: 'attack', dmg: 7, label: 'Chill Touch' },
      { kind: 'debuff', weak: 2, label: 'Smother' },
      { kind: 'attack', dmg: 5, hits: 2, label: 'Twin Wisps' },
      { kind: 'buff', block: 10, label: 'Dissolve' },
    ] },
  coal_cultist: { name: 'Coal Cultist', hp: [40, 48], art: 'cultist', tier: 'normal',
    moves: [
      { kind: 'buff', strength: 2, label: 'Dark Ritual' },
      { kind: 'attack', dmg: 7, label: 'Censer Swing' },
      { kind: 'attack', dmg: 9, vuln: 1, label: 'Brand' },
    ] },
  magma_golem: { name: 'Magma Golem', hp: [78, 88], art: 'golem', tier: 'elite',
    moves: [
      { kind: 'attack', dmg: 13, label: 'Slam' },
      { kind: 'buff', block: 14, strength: 1, label: 'Harden' },
      { kind: 'attack', dmg: 8, hits: 2, label: 'Ember Fists' },
      { kind: 'attack', dmg: 18, label: 'Eruption' },
    ] },
  pyre_knight: { name: 'Pyre Knight', hp: [70, 80], art: 'knight', tier: 'elite',
    moves: [
      { kind: 'attack', dmg: 11, vuln: 1, label: 'Flaming Brand' },
      { kind: 'attack', dmg: 6, hits: 3, label: 'Tri-Slash' },
      { kind: 'buff', block: 12, strength: 1, label: 'Raise Shield' },
    ] },
  ember_witch: { name: 'Ember Witch', hp: [62, 72], art: 'witch', tier: 'elite',
    moves: [
      { kind: 'debuff', weak: 2, vuln: 1, label: 'Hex' },
      { kind: 'attack', dmg: 12, label: 'Firebolt' },
      { kind: 'attack', dmg: 7, hits: 2, label: 'Twin Flames' },
      { kind: 'buff', strength: 2, label: 'Cackle' },
    ] },
  furnace_heart: { name: 'THE FURNACE HEART', hp: [165, 165], art: 'heart', tier: 'boss',
    moves: [
      { kind: 'attack', dmg: 15, label: 'Heartbeat Slam' },
      { kind: 'attack', dmg: 8, hits: 3, label: 'Ember Storm' },
      { kind: 'buff', block: 18, strength: 2, label: 'Stoke the Core' },
      { kind: 'debuff', weak: 2, vuln: 2, label: 'Searing Gaze' },
      { kind: 'attack', dmg: 24, label: 'MELTDOWN' },
    ] },
};

const RELICS = {
  ember_charm: { name: 'Ember Charm', art: '🧿', text: 'Start each combat with 1 Strength.' },
  phoenix_feather: { name: 'Phoenix Feather', art: '🪶', text: 'Heal 6 HP after every combat.' },
  iron_lantern: { name: 'Iron Lantern', art: '🏮', text: 'Draw 1 extra card on the first turn of combat.' },
  coal_heart: { name: 'Coal Heart', art: '🖤', text: 'Gain 12 Max HP. Heal 12 HP.' },
  lucky_coin: { name: 'Lucky Coin', art: '🪙', text: 'Gain 30% more Gold from combats.' },
  obsidian_shard: { name: 'Obsidian Shard', art: '🔪', text: 'Your first Attack each combat deals 8 extra damage.' },
  ash_cloak: { name: 'Ash Cloak', art: '🧥', text: 'Start each combat with 8 Block.' },
  ember_crown: { name: 'Ember Crown', art: '👑', text: 'Gain 1 Energy on the first turn of combat.' },
};

// One-line flavour shown under an enemy the first time you meet it.
const ENEMY_FLAVOR = {
  cinder_imp: 'It giggles every time something catches fire. Especially you.',
  ash_hound: 'Its bark is mostly coughing. Its bite is not.',
  smoke_wraith: 'You can see through it. That does not help.',
  coal_cultist: 'He has been chanting at the furnace for years. It finally answered.',
  magma_golem: 'Slow, patient, and roughly the temperature of a kiln.',
  pyre_knight: 'Sworn to guard a fire that no longer needs guarding.',
  ember_witch: 'She collects last words. Yours would complete the set.',
  furnace_heart: 'The spire was built around it. Or it grew inside the spire. Either way: it beats.',
};

const NODE_TYPES = {  battle: { art: '⚔️', label: 'Battle' },
  elite: { art: '💀', label: 'Elite — tougher, drops a relic' },
  rest: { art: '🏕️', label: 'Rest site — heal or upgrade' },
  shop: { art: '🛒', label: 'Shop' },
  treasure: { art: '🎁', label: 'Treasure — free relic' },
  boss: { art: '👹', label: 'THE FURNACE HEART' },
  start: { art: '🚪', label: 'Spire gate' },
};
