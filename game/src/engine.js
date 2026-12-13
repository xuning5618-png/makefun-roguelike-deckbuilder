// Emberfall Spire — run state, map generation and combat rules.
// The renderer reads this state; every visible side effect is also pushed
// onto Game.events so the UI can animate damage, block, healing, etc.
'use strict';

const Game = {
  screen: 'title',          // title | map | combat | panel
  paused: false,
  run: null,                // { hp, maxHp, gold, deck:[{id,up}], relics:[], floor, map, pos, kills }
  combat: null,             // active combat state
  panel: null,              // { kind, ... } reward/rest/shop/chest/end/deck
  events: [],
  best: JSON.parse(localStorage.getItem('emberfall-best') || '{"floor":0,"wins":0,"runs":0}'),

  emit(type, data) { this.events.push(Object.assign({ type }, data || {})); },
  drainEvents() { const e = this.events; this.events = []; return e; },

  saveBest() { localStorage.setItem('emberfall-best', JSON.stringify(this.best)); },

  // ---------- run setup ----------
  newRun() {
    this.best.runs += 1;
    this.saveBest();
    this.run = {
      hp: 72, maxHp: 72, gold: 99,
      deck: STARTER_DECK.map(id => ({ id, up: false })),
      relics: [], floor: 0, kills: 0, pos: null, startedAt: Date.now(),
    };
    this.run.map = this.generateMap();
    this.combat = null;
    this.panel = null;
    this.screen = 'map';
    this.emit('runStart');
  },

  // 15 floors: row 0 is the gate, rows 1..13 branch, row 14 is the boss.
  generateMap() {
    const rows = [];
    const ROWS = 15;
    rows.push([{ type: 'start', col: 3, next: [] }]);
    for (let r = 1; r < ROWS - 1; r++) {
      const count = r === 1 ? 3 : 3 + Math.floor(Math.random() * 2); // 3-4 nodes
      const cols = new Set();
      while (cols.size < count) cols.add(Math.floor(Math.random() * 7));
      const row = [...cols].sort((a, b) => a - b).map(col => ({
        type: this.rollNodeType(r), col, next: [],
      }));
      rows.push(row);
    }
    rows.push([{ type: 'boss', col: 3, next: [] }]);
    // Guarantee a rest before the boss and one treasure mid-climb.
    rows[ROWS - 2][0].type = 'rest';
    rows[7][Math.floor(Math.random() * rows[7].length)].type = 'treasure';
    // Link each node to 1-2 nearest nodes in the row above.
    for (let r = 0; r < ROWS - 1; r++) {
      for (const node of rows[r]) {
        const above = rows[r + 1]
          .map((n, i) => ({ i, d: Math.abs(n.col - node.col) }))
          .sort((a, b) => a.d - b.d);
        node.next.push(above[0].i);
        if (above.length > 1 && Math.random() < 0.55 && above[1].d <= 2) node.next.push(above[1].i);
      }
      // Make sure every node above is reachable from somewhere.
      rows[r + 1].forEach((n, i) => {
        if (!rows[r].some(node => node.next.includes(i))) {
          const nearest = rows[r].slice().sort((a, b) =>
            Math.abs(a.col - n.col) - Math.abs(b.col - n.col))[0];
          nearest.next.push(i);
        }
      });
    }
    return rows;
  },

  rollNodeType(row) {
    const roll = Math.random();
    if (row <= 2) return roll < 0.82 ? 'battle' : 'treasure';
    if (roll < 0.52) return 'battle';
    if (roll < 0.66) return 'elite';
    if (roll < 0.78) return 'rest';
    if (roll < 0.9) return 'shop';
    return 'treasure';
  },

  reachable() {
    if (!this.run.pos) return this.run.map[1].map((_, i) => ({ row: 1, idx: i }));
    const { row, idx } = this.run.pos;
    if (row >= this.run.map.length - 1) return [];
    return this.run.map[row][idx].next.map(i => ({ row: row + 1, idx: i }));
  },

  enterNode(row, idx) {
    const node = this.run.map[row][idx];
    this.run.pos = { row, idx };
    this.run.floor = row;
    if (row > this.best.floor) { this.best.floor = row; this.saveBest(); }
    Sound.click();
    if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
      this.startCombat(node.type);
    } else if (node.type === 'rest') {
      this.panel = { kind: 'rest' }; this.screen = 'panel';
    } else if (node.type === 'shop') {
      this.panel = { kind: 'shop', stock: this.makeShopStock(), removePrice: 75 };
      this.screen = 'panel';
    } else if (node.type === 'treasure') {
      const relic = this.randomRelic();
      this.panel = { kind: 'chest', relic }; this.screen = 'panel';
    }
    this.emit('screen');
  },

  // ---------- helpers ----------
  shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  },
  pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; },
  hasRelic(id) { return this.run.relics.includes(id); },

  randomRelic() {
    const pool = Object.keys(RELICS).filter(id => !this.hasRelic(id));
    return pool.length ? this.pick(pool) : null;
  },
  gainRelic(id) {
    if (!id || this.hasRelic(id)) return;
    this.run.relics.push(id);
    if (id === 'coal_heart') { this.run.maxHp += 12; this.run.hp += 12; }
    Sound.relic();
    this.emit('relic', { id });
  },

  cardPool() {
    return Object.keys(CARDS).filter(id => CARDS[id].rarity !== 'starter');
  },
  randomCardReward() {
    const roll = Math.random();
    const rarity = roll < 0.62 ? 'common' : roll < 0.9 ? 'uncommon' : 'rare';
    const pool = this.cardPool().filter(id => CARDS[id].rarity === rarity);
    return this.pick(pool.length ? pool : this.cardPool());
  },
  makeShopStock() {
    const cards = [];
    const seen = new Set();
    while (cards.length < 3) {
      const id = this.randomCardReward();
      if (seen.has(id)) continue;
      seen.add(id);
      const base = { common: 48, uncommon: 72, rare: 150 }[CARDS[id].rarity] || 60;
      cards.push({ id, price: base + Math.floor(Math.random() * 16), sold: false });
    }
    const relic = this.randomRelic();
    return { cards, relic: relic ? { id: relic, price: 145 + Math.floor(Math.random() * 30), sold: false } : null };
  },

  // ---------- combat ----------
  startCombat(kind) {
    const floor = this.run.floor;
    let enemyIds;
    if (kind === 'boss') enemyIds = ['furnace_heart'];
    else if (kind === 'elite') enemyIds = [this.pick(['magma_golem', 'pyre_knight', 'ember_witch'])];
    else if (floor <= 3) enemyIds = [this.pick(['cinder_imp', 'ash_hound'])];
    else if (floor <= 7) {
      enemyIds = Math.random() < 0.45
        ? [this.pick(['cinder_imp', 'ash_hound']), this.pick(['smoke_wraith', 'coal_cultist'])]
        : [this.pick(['smoke_wraith', 'coal_cultist', 'ash_hound'])];
    } else {
      enemyIds = Math.random() < 0.6
        ? [this.pick(['smoke_wraith', 'coal_cultist']), this.pick(['ash_hound', 'cinder_imp', 'coal_cultist'])]
        : [this.pick(['coal_cultist', 'smoke_wraith'])];
    }
    const scale = 1 + Math.max(0, floor - 4) * 0.045; // gentle HP ramp
    const enemies = enemyIds.map(id => {
      const def = ENEMIES[id];
      const hp = Math.round((def.hp[0] + Math.random() * (def.hp[1] - def.hp[0])) * (kind === 'boss' ? 1 : scale));
      return {
        id, name: def.name, art: def.art, hp, maxHp: hp, block: 0,
        strength: 0, vuln: 0, weak: 0, burn: 0, move: null, lastMove: -1, alive: true,
      };
    });
    this.combat = {
      kind, enemies, turn: 0, energy: 3, maxEnergy: 3,
      drawPile: this.shuffle(this.run.deck.map(c => ({ ...c }))),
      hand: [], discard: [], exhaustPile: [],
      playerBlock: 0, strength: 0, vuln: 0, weak: 0, powers: [],
      firstAttackUsed: false, over: false, busy: false,
    };
    if (this.hasRelic('ember_charm')) this.combat.strength += 1;
    if (this.hasRelic('ash_cloak')) this.combat.playerBlock += 8;
    enemies.forEach(e => this.rollIntent(e));
    this.screen = 'combat';
    this.beginPlayerTurn(true);
  },

  rollIntent(enemy) {
    const moves = ENEMIES[enemy.id].moves;
    let idx = Math.floor(Math.random() * moves.length);
    // Avoid the same move three times running; boss cycles its big hits.
    if (idx === enemy.lastMove && Math.random() < 0.7) idx = (idx + 1) % moves.length;
    enemy.lastMove = idx;
    enemy.move = moves[idx];
  },

  intentText(enemy) {
    const m = enemy.move;
    if (!m) return '';
    if (m.kind === 'attack') {
      const dmg = Math.max(0, m.dmg + enemy.strength - (enemy.weak > 0 ? Math.ceil((m.dmg + enemy.strength) * 0.25) : 0));
      return `⚔️ ${dmg}${m.hits ? '×' + m.hits : ''}`;
    }
    if (m.kind === 'buff') return '⬆️ Buff';
    return '🌀 Debuff';
  },

  drawCards(n) {
    const c = this.combat;
    for (let i = 0; i < n; i++) {
      if (c.hand.length >= 10) return;
      if (!c.drawPile.length) {
        if (!c.discard.length) return;
        c.drawPile = this.shuffle(c.discard);
        c.discard = [];
        this.emit('reshuffle');
      }
      c.hand.push(c.drawPile.pop());
      Sound.draw();
    }
  },

  beginPlayerTurn(first) {
    const c = this.combat;
    c.turn += 1;
    c.energy = c.maxEnergy;
    if (first && this.hasRelic('ember_crown')) c.energy += 1;
    if (!first) c.playerBlock = 0;
    for (const p of c.powers) {
      if (p.kind === 'ironbark') { c.playerBlock += p.amount; this.emit('playerBlock', { amount: p.amount }); }
      if (p.kind === 'heart') { c.energy += 1; this.drawCards(1); }
    }
    let draw = 5;
    if (first && this.hasRelic('iron_lantern')) draw += 1;
    this.drawCards(draw);
    Sound.turnStart();
    this.emit('turnStart', { turn: c.turn });
  },

  cardFx(card) {
    const def = CARDS[card.id];
    return card.up && def.up ? def.up : def.fx;
  },

  canPlay(card) {
    return this.combat && !this.combat.over && !this.combat.busy &&
      CARDS[card.id].cost <= this.combat.energy;
  },

  needsTarget(card) {
    const fx = this.cardFx(card);
    const targeted = fx.dmg && !fx.aoe || fx.burn || fx.vuln || fx.weak;
    return !!targeted && this.combat.enemies.filter(e => e.alive).length > 1;
  },

  // Returns false if the play was refused.
  playCard(handIndex, targetIndex) {
    const c = this.combat;
    const card = c.hand[handIndex];
    if (!card || !this.canPlay(card)) { Sound.denied(); return false; }
    const def = CARDS[card.id];
    const fx = this.cardFx(card);
    c.energy -= def.cost;
    c.hand.splice(handIndex, 1);
    Sound.playCard();
    this.emit('cardPlayed', { id: card.id });

    const alive = c.enemies.filter(e => e.alive);
    let target = c.enemies[targetIndex];
    if (!target || !target.alive) target = alive[0];

    if (fx.dmg) {
      const targets = fx.aoe ? alive : [target];
      for (const t of targets) {
        const hits = fx.hits || 1;
        for (let h = 0; h < hits; h++) {
          if (!t.alive) break;
          let dmg = fx.dmg + c.strength;
          if (def.type === 'attack' && !c.firstAttackUsed && this.hasRelic('obsidian_shard')) dmg += 8;
          if (fx.execute && t.hp <= t.maxHp / 2) dmg *= 2;
          if (t.vuln > 0) dmg = Math.floor(dmg * 1.5);
          if (c.weak > 0) dmg = Math.floor(dmg * 0.75);
          this.damageEnemy(t, dmg);
        }
      }
      if (def.type === 'attack') c.firstAttackUsed = true;
      if (fx.dmg >= 14) Sound.bigAttack(); else Sound.attack();
    }
    if (fx.burn && target.alive) { target.burn += fx.burn; this.emit('status', { who: target, text: `🔥 Burn ${target.burn}` }); }
    if (fx.burnAll) alive.forEach(t => { if (t.alive) t.burn += fx.burnAll; });
    if (fx.vuln && target.alive) { target.vuln += fx.vuln; this.emit('status', { who: target, text: `🎯 Vuln ${target.vuln}` }); }
    if (fx.weak && target.alive) { target.weak += fx.weak; this.emit('status', { who: target, text: `💨 Weak ${target.weak}` }); }
    if (fx.weakAll) alive.forEach(t => { if (t.alive) t.weak += fx.weakAll; });
    if (fx.block) { c.playerBlock += fx.block; Sound.block(); this.emit('playerBlock', { amount: fx.block }); }
    if (fx.strength) { c.strength += fx.strength; this.emit('status', { who: 'player', text: `💪 +${fx.strength} Str` }); }
    if (fx.power) { c.powers.push({ kind: fx.power, amount: fx.amount || 1 }); this.emit('status', { who: 'player', text: '✨ Power!' }); }
    if (fx.energy) c.energy += fx.energy;
    if (fx.heal) this.healPlayer(fx.heal);
    if (fx.draw) this.drawCards(fx.draw);
    if (fx.drawNow) this.drawCards(fx.drawNow);

    if (fx.exhaust || def.type === 'power') c.exhaustPile.push(card);
    else c.discard.push(card);

    this.checkCombatEnd();
    this.emit('combat');
    return true;
  },

  damageEnemy(enemy, dmg) {
    let remaining = dmg;
    if (enemy.block > 0) {
      const absorbed = Math.min(enemy.block, remaining);
      enemy.block -= absorbed;
      remaining -= absorbed;
      if (absorbed > 0) this.emit('enemyBlock', { enemy, amount: absorbed });
    }
    if (remaining > 0) {
      enemy.hp -= remaining;
      this.emit('enemyHit', { enemy, amount: remaining });
    }
    if (enemy.hp <= 0 && enemy.alive) {
      enemy.hp = 0;
      enemy.alive = false;
      this.run.kills += 1;
      Sound.enemyDie();
      this.emit('enemyDie', { enemy });
    }
  },

  healPlayer(amount) {
    const before = this.run.hp;
    this.run.hp = Math.min(this.run.maxHp, this.run.hp + amount);
    if (this.run.hp > before) { Sound.heal(); this.emit('playerHeal', { amount: this.run.hp - before }); }
  },

  damagePlayer(dmg) {
    const c = this.combat;
    let remaining = dmg;
    if (c.playerBlock > 0) {
      const absorbed = Math.min(c.playerBlock, remaining);
      c.playerBlock -= absorbed;
      remaining -= absorbed;
      if (absorbed > 0) this.emit('playerBlocked', { amount: absorbed });
    }
    if (remaining > 0) {
      this.run.hp -= remaining;
      Sound.hurt();
      this.emit('playerHit', { amount: remaining });
    }
    if (this.run.hp <= 0) {
      this.run.hp = 0;
      c.over = true;
      this.panel = { kind: 'defeat' };
      Sound.defeat();
      this.emit('defeat');
    }
  },

  // Enemy phase runs with small delays so the player can follow it.
  endTurn(done) {
    const c = this.combat;
    if (!c || c.over || c.busy) return;
    c.busy = true;
    c.discard.push(...c.hand);
    c.hand = [];
    this.emit('combat');
    const queue = c.enemies.filter(e => e.alive);
    const step = () => {
      if (c.over) { c.busy = false; if (done) done(); return; }
      const enemy = queue.shift();
      if (!enemy) {
        // End-of-round upkeep: burn ticks, statuses decay.
        for (const e of c.enemies) {
          if (e.alive && e.burn > 0) {
            Sound.burnTick();
            this.damageEnemy(e, e.burn);
            e.burn = Math.max(0, e.burn - 1);
          }
          if (e.vuln > 0) e.vuln -= 1;
          if (e.weak > 0) e.weak -= 1;
          if (e.alive) this.rollIntent(e);
        }
        if (c.vuln > 0) c.vuln -= 1;
        if (c.weak > 0) c.weak -= 1;
        c.busy = false;
        if (!this.checkCombatEnd()) this.beginPlayerTurn(false);
        this.emit('combat');
        if (done) done();
        return;
      }
      if (enemy.alive) this.enemyAct(enemy);
      this.emit('combat');
      setTimeout(step, 620);
    };
    setTimeout(step, 420);
  },

  enemyAct(enemy) {
    const m = enemy.move;
    enemy.block = 0;
    if (m.kind === 'attack') {
      this.emit('enemyLunge', { enemy });
      const hits = m.hits || 1;
      for (let h = 0; h < hits; h++) {
        let dmg = m.dmg + enemy.strength;
        if (enemy.weak > 0) dmg = Math.floor(dmg * 0.75);
        if (this.combat.vuln > 0) dmg = Math.floor(dmg * 1.5);
        this.damagePlayer(Math.max(0, dmg));
        if (this.combat.over) return;
      }
      Sound.attack();
      if (m.weak) this.combat.weak += m.weak;
      if (m.vuln) this.combat.vuln += m.vuln;
    } else if (m.kind === 'buff') {
      if (m.block) { enemy.block += m.block; this.emit('enemyBlock', { enemy, amount: m.block }); }
      if (m.strength) { enemy.strength += m.strength; this.emit('status', { who: enemy, text: `💪 +${m.strength} Str` }); }
      Sound.block();
    } else if (m.kind === 'debuff') {
      if (m.weak) this.combat.weak += m.weak;
      if (m.vuln) this.combat.vuln += m.vuln;
      this.emit('status', { who: 'player', text: '🌀 Hexed!' });
      Sound.hurt();
    }
  },

  checkCombatEnd() {
    const c = this.combat;
    if (!c || c.over) return true;
    if (c.enemies.every(e => !e.alive)) {
      c.over = true;
      this.combatWon();
      return true;
    }
    return false;
  },

  combatWon() {
    const kind = this.combat.kind;
    let gold = kind === 'boss' ? 120 : kind === 'elite'
      ? 42 + Math.floor(Math.random() * 20)
      : 16 + Math.floor(Math.random() * 14) + this.run.floor;
    if (this.hasRelic('lucky_coin')) gold = Math.round(gold * 1.3);
    this.run.gold += gold;
    Sound.coin();
    if (this.hasRelic('phoenix_feather')) this.healPlayer(6);
    if (kind === 'boss') {
      this.best.wins += 1;
      this.saveBest();
      this.panel = { kind: 'victory', gold };
      Sound.victory();
    } else {
      const choices = [];
      const seen = new Set();
      while (choices.length < 3) {
        const id = this.randomCardReward();
        if (seen.has(id)) continue;
        seen.add(id);
        choices.push(id);
      }
      this.panel = {
        kind: 'reward', gold, choices,
        relic: kind === 'elite' ? this.randomRelic() : null,
      };
    }
    this.emit('combatWon', { gold });
  },

  // ---------- panel actions ----------
  takeRewardCard(id) {
    if (id) this.run.deck.push({ id, up: false });
    if (this.panel && this.panel.relic) this.gainRelic(this.panel.relic);
    this.panel = null;
    this.combat = null;
    this.screen = 'map';
    this.emit('screen');
  },
  takeChest() {
    if (this.panel && this.panel.relic) this.gainRelic(this.panel.relic);
    this.panel = null;
    this.screen = 'map';
    this.emit('screen');
  },
  restHeal() {
    this.healPlayer(Math.round(this.run.maxHp * 0.3));
    this.panel = null;
    this.screen = 'map';
    this.emit('screen');
  },
  restUpgrade(index) {
    const card = this.run.deck[index];
    if (card && !card.up) { card.up = true; Sound.relic(); }
    this.panel = null;
    this.screen = 'map';
    this.emit('screen');
  },
  buyShopCard(i) {
    const item = this.panel.stock.cards[i];
    if (!item || item.sold || this.run.gold < item.price) { Sound.denied(); return false; }
    this.run.gold -= item.price;
    item.sold = true;
    this.run.deck.push({ id: item.id, up: false });
    Sound.coin();
    this.emit('screen');
    return true;
  },
  buyShopRelic() {
    const item = this.panel.stock.relic;
    if (!item || item.sold || this.run.gold < item.price) { Sound.denied(); return false; }
    this.run.gold -= item.price;
    item.sold = true;
    this.gainRelic(item.id);
    this.emit('screen');
    return true;
  },
  removeCard(index) {
    const price = this.panel.removePrice;
    if (this.run.gold < price || this.run.deck.length <= 5) { Sound.denied(); return false; }
    this.run.gold -= price;
    this.run.deck.splice(index, 1);
    this.panel.removePrice += 25;
    Sound.coin();
    this.emit('screen');
    return true;
  },
  leavePanel() {
    this.panel = null;
    this.combat = null;
    this.screen = 'map';
    this.emit('screen');
  },

  runStats() {
    const secs = Math.round((Date.now() - this.run.startedAt) / 1000);
    return {
      floor: this.run.floor, kills: this.run.kills,
      deckSize: this.run.deck.length, relics: this.run.relics.length,
      gold: this.run.gold,
      time: `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`,
    };
  },
};
