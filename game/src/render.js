// Emberfall Spire — DOM rendering for every screen, plus hand-drawn SVG art.
'use strict';

const $ = sel => document.querySelector(sel);

// ---------- character art (inline SVG, drawn for this game) ----------
function artSVG(kind, size) {
  const s = size || 190;
  const arts = {
    hero: `<svg width="${s}" height="${s}" viewBox="0 0 200 200">
      <ellipse cx="100" cy="188" rx="52" ry="10" fill="rgba(0,0,0,.45)"/>
      <path d="M100 34 L138 150 L128 186 L72 186 L62 150 Z" fill="#7a2436"/>
      <path d="M100 34 L138 150 L124 152 L100 70 L76 152 L62 150 Z" fill="#93293f"/>
      <circle cx="100" cy="52" r="27" fill="#f2c49b"/>
      <path d="M70 52 Q72 16 100 14 Q128 16 130 52 L118 44 Q100 30 82 44 Z" fill="#3a1c4a"/>
      <circle cx="90" cy="54" r="3.4" fill="#241408"/><circle cx="110" cy="54" r="3.4" fill="#241408"/>
      <path d="M92 68 Q100 74 108 68" stroke="#8a4a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="140" y="52" width="9" height="96" rx="4" transform="rotate(14 144 100)" fill="#5a3a1c"/>
      <path d="M162 8 Q186 34 168 58 Q158 44 152 52 Q142 30 162 8Z" fill="#ff8a3c"/>
      <path d="M163 24 Q176 40 166 54 Q158 42 156 46 Q152 32 163 24Z" fill="#ffd75e"/>
      <circle cx="100" cy="104" r="13" fill="#ffb347" stroke="#ffe2a8" stroke-width="3"/>
      <path d="M94 104 Q100 92 106 104 Q100 112 94 104Z" fill="#c74a12"/>
    </svg>`,
    imp: `<svg width="${s}" height="${s}" viewBox="0 0 200 200">
      <ellipse cx="100" cy="188" rx="46" ry="9" fill="rgba(0,0,0,.45)"/>
      <path d="M62 92 Q40 60 26 66 Q44 88 54 108Z" fill="#8a2c14"/>
      <path d="M138 92 Q160 60 174 66 Q156 88 146 108Z" fill="#8a2c14"/>
      <ellipse cx="100" cy="128" rx="46" ry="56" fill="#c74a2a"/>
      <ellipse cx="100" cy="142" rx="30" ry="38" fill="#e87a4a"/>
      <circle cx="100" cy="66" r="36" fill="#d95a34"/>
      <path d="M72 44 Q58 14 40 12 Q58 34 64 52Z" fill="#5c1d0d"/>
      <path d="M128 44 Q142 14 160 12 Q142 34 136 52Z" fill="#5c1d0d"/>
      <circle cx="86" cy="62" r="6" fill="#ffe9a8"/><circle cx="114" cy="62" r="6" fill="#ffe9a8"/>
      <circle cx="86" cy="63" r="2.8" fill="#241408"/><circle cx="114" cy="63" r="2.8" fill="#241408"/>
      <path d="M78 84 Q100 98 122 84 L114 96 L104 88 L96 97 L86 88Z" fill="#fff3dd"/>
      <path d="M100 8 Q118 30 106 48 Q98 36 92 42 Q86 24 100 8Z" fill="#ffb347"/>
    </svg>`,
    hound: `<svg width="${s}" height="${s}" viewBox="0 0 200 200">
      <ellipse cx="100" cy="190" rx="62" ry="9" fill="rgba(0,0,0,.45)"/>
      <path d="M150 108 Q186 88 182 52 Q196 92 162 124Z" fill="#4a2438"/>
      <ellipse cx="102" cy="132" rx="58" ry="40" fill="#5c3049"/>
      <rect x="58" y="152" width="15" height="36" rx="7" fill="#4a2438"/>
      <rect x="128" y="152" width="15" height="36" rx="7" fill="#4a2438"/>
      <circle cx="52" cy="104" r="34" fill="#6e3a56"/>
      <path d="M30 82 L16 40 L48 66Z" fill="#4a2438"/><path d="M66 76 L70 34 L88 68Z" fill="#4a2438"/>
      <ellipse cx="30" cy="118" rx="20" ry="14" fill="#8a5570"/>
      <circle cx="18" cy="112" r="6" fill="#24101c"/>
      <path d="M16 126 L24 138 L32 126 L40 138 L46 124" stroke="#fff3dd" stroke-width="4" fill="none"/>
      <circle cx="56" cy="98" r="6" fill="#ffb347"/><circle cx="56" cy="99" r="2.8" fill="#241408"/>
      <path d="M84 96 Q100 74 122 92 Q104 88 96 104 Q88 106 84 96Z" fill="#ff8a3c"/>
      <path d="M104 108 Q118 90 134 104 Q118 102 112 116Z" fill="#ffb347"/>
    </svg>`,
    wraith: `<svg width="${s}" height="${s}" viewBox="0 0 200 200">
      <ellipse cx="100" cy="192" rx="44" ry="8" fill="rgba(0,0,0,.4)"/>
      <path d="M100 18 Q148 30 146 92 Q144 140 158 178 L132 158 L116 184 L100 160 L84 184 L68 158 L42 178 Q56 140 54 92 Q52 30 100 18Z" fill="#7a8aa8" opacity=".92"/>
      <path d="M100 18 Q148 30 146 92 Q120 66 100 66 Q80 66 54 92 Q52 30 100 18Z" fill="#93a5c4"/>
      <ellipse cx="82" cy="78" rx="8" ry="13" fill="#16202e"/>
      <ellipse cx="118" cy="78" rx="8" ry="13" fill="#16202e"/>
      <circle cx="82" cy="74" r="3" fill="#9ad6ff"/><circle cx="118" cy="74" r="3" fill="#9ad6ff"/>
      <ellipse cx="100" cy="112" rx="11" ry="17" fill="#16202e"/>
      <path d="M56 118 Q28 128 22 152 Q44 146 58 134Z" fill="#7a8aa8"/>
      <path d="M144 118 Q172 128 178 152 Q156 146 142 134Z" fill="#7a8aa8"/>
    </svg>`,
    cultist: `<svg width="${s}" height="${s}" viewBox="0 0 200 200">
      <ellipse cx="100" cy="190" rx="48" ry="9" fill="rgba(0,0,0,.45)"/>
      <path d="M100 30 L142 186 L58 186Z" fill="#2e1a3e"/>
      <path d="M100 30 L142 186 L112 186 L100 84 L88 186 L58 186Z" fill="#3f2454"/>
      <circle cx="100" cy="58" r="25" fill="#e8c39a"/>
      <path d="M70 62 Q70 22 100 20 Q130 22 130 62 L118 50 Q100 38 82 50Z" fill="#241233"/>
      <circle cx="90" cy="58" r="3.4" fill="#241408"/><circle cx="110" cy="58" r="3.4" fill="#241408"/>
      <path d="M88 76 Q100 70 112 76" stroke="#8a4a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="100" cy="118" r="17" fill="none" stroke="#ffb347" stroke-width="4"/>
      <path d="M100 104 Q112 118 100 132 Q88 118 100 104Z" fill="#ff8a3c"/>
      <rect x="146" y="86" width="7" height="84" rx="3" fill="#5a3a1c"/>
      <circle cx="150" cy="74" r="15" fill="#3a3a44" stroke="#ffb347" stroke-width="3"/>
      <path d="M150 60 Q160 72 152 82 Q146 72 142 76 Q142 66 150 60Z" fill="#ffd75e"/>
    </svg>`,
    golem: `<svg width="${s}" height="${s}" viewBox="0 0 200 200">
      <ellipse cx="100" cy="192" rx="64" ry="9" fill="rgba(0,0,0,.5)"/>
      <path d="M52 84 L30 150 L52 160 L66 104Z" fill="#4a3430"/>
      <path d="M148 84 L170 150 L148 160 L134 104Z" fill="#4a3430"/>
      <path d="M58 66 L142 66 L156 186 L44 186Z" fill="#5c4038"/>
      <path d="M58 66 L142 66 L148 116 L52 116Z" fill="#6e4c40"/>
      <path d="M70 92 L96 128 L84 168 M118 84 L106 124 L128 158" stroke="#ff8a3c" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="72" y="22" width="56" height="48" rx="12" fill="#6e4c40"/>
      <circle cx="88" cy="46" r="6" fill="#ffd75e"/><circle cx="112" cy="46" r="6" fill="#ffd75e"/>
      <path d="M82 62 L118 62" stroke="#ff8a3c" stroke-width="5" stroke-linecap="round"/>
      <path d="M100 2 Q114 16 106 26 Q98 16 94 20 Q92 10 100 2Z" fill="#ffb347"/>
    </svg>`,
    knight: `<svg width="${s}" height="${s}" viewBox="0 0 200 200">
      <ellipse cx="100" cy="192" rx="52" ry="9" fill="rgba(0,0,0,.5)"/>
      <path d="M64 96 L52 186 L148 186 L136 96 Q100 80 64 96Z" fill="#5a5f6e"/>
      <path d="M64 96 Q100 80 136 96 L132 130 Q100 118 68 130Z" fill="#767c8e"/>
      <path d="M100 108 Q116 128 100 148 Q84 128 100 108Z" fill="#ff8a3c"/>
      <path d="M68 34 Q100 12 132 34 L128 84 Q100 98 72 84Z" fill="#8a90a4"/>
      <rect x="78" y="52" width="44" height="9" rx="4" fill="#1c1f2a"/>
      <circle cx="90" cy="56" r="3" fill="#ffb347"/><circle cx="110" cy="56" r="3" fill="#ffb347"/>
      <path d="M100 14 Q128 -8 150 6 Q124 12 112 28Z" fill="#c74a2a"/>
      <path d="M140 110 L182 58 L190 66 L154 124Z" fill="#c8cede"/>
      <path d="M182 58 Q196 40 188 24 Q178 40 174 52Z" fill="#ffb347"/>
      <path d="M34 104 Q58 94 62 118 Q60 156 40 172 Q22 148 26 120Z" fill="#7a2436" stroke="#ffb347" stroke-width="3"/>
    </svg>`,
    witch: `<svg width="${s}" height="${s}" viewBox="0 0 200 200">
      <ellipse cx="100" cy="190" rx="48" ry="9" fill="rgba(0,0,0,.45)"/>
      <path d="M100 66 L146 186 L54 186Z" fill="#3a1450"/>
      <path d="M100 66 L146 186 L116 186 L100 112 L84 186 L54 186Z" fill="#4e1e6e"/>
      <circle cx="100" cy="76" r="24" fill="#a8d8a8"/>
      <path d="M48 62 Q100 40 152 62 Q100 74 48 62Z" fill="#241233"/>
      <path d="M76 54 L96 4 L128 50 Q100 40 76 54Z" fill="#2e1a3e"/>
      <circle cx="90" cy="76" r="3.6" fill="#16202e"/><circle cx="110" cy="76" r="3.6" fill="#16202e"/>
      <path d="M86 92 Q100 102 116 90" stroke="#2e5c2e" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <rect x="148" y="70" width="7" height="110" rx="3" transform="rotate(10 151 125)" fill="#5a3a1c"/>
      <circle cx="162" cy="58" r="17" fill="#b98cff" opacity=".85"/>
      <circle cx="156" cy="52" r="6" fill="#e6d8ff"/>
      <path d="M70 130 Q58 118 62 104 Q76 112 78 126Z" fill="#ff8a3c"/>
    </svg>`,
    heart: `<svg width="${s}" height="${s}" viewBox="0 0 200 200">
      <ellipse cx="100" cy="194" rx="58" ry="9" fill="rgba(0,0,0,.55)"/>
      <path d="M100 186 Q30 128 34 74 Q38 30 74 30 Q94 30 100 50 Q106 30 126 30 Q162 30 166 74 Q170 128 100 186Z" fill="#a81f2e"/>
      <path d="M100 172 Q48 126 50 80 Q52 46 76 44 Q92 44 100 62 Q108 44 124 44 Q148 46 150 80 Q152 126 100 172Z" fill="#c72c3c"/>
      <path d="M62 70 L88 104 L76 140 M138 66 L112 102 L126 138 M100 62 L100 118" stroke="#ff8a3c" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="78" cy="88" r="8" fill="#ffd75e"/><circle cx="122" cy="88" r="8" fill="#ffd75e"/>
      <circle cx="78" cy="89" r="3.4" fill="#3a0a10"/><circle cx="122" cy="89" r="3.4" fill="#3a0a10"/>
      <path d="M100 6 Q126 34 110 58 Q100 42 90 50 Q80 28 100 6Z" fill="#ff8a3c"/>
      <path d="M101 24 Q114 40 104 54 Q96 42 93 46 Q90 32 101 24Z" fill="#ffd75e"/>
    </svg>`,
  };
  return arts[kind] || arts.imp;
}

// ---------- shared bits ----------
function cardHTML(card, opts) {
  const o = opts || {};
  const def = CARDS[card.id];
  const text = card.up && def.upText ? def.upText : def.text;
  const name = def.name + (card.up ? '+' : '');
  const cant = o.cant ? ' cant' : '';
  const sel = o.selected ? ' selected' : '';
  const sold = o.sold ? ' sold' : '';
  const style = o.style ? ` style="${o.style}"` : '';
  const data = o.data ? ` ${o.data}` : '';
  return `<div class="card ${def.type} ${def.rarity}${cant}${sel}${sold}"${style}${data}>
    <div class="cost">${def.cost}</div>
    <div class="cname">${name}</div>
    <div class="cart">${def.art}</div>
    <div class="ctype">${def.type.toUpperCase()}${def.rarity === 'rare' ? ' · RARE' : def.rarity === 'uncommon' ? ' · UNCOMMON' : ''}</div>
    <div class="ctext">${text}</div>
    ${o.keyHint ? `<div class="key-hint">[${o.keyHint}]</div>` : ''}
  </div>`;
}

function statusChips(f) {
  const chips = [];
  if (f.block > 0) chips.push(`<span class="status-chip">🛡️ ${f.block}</span>`);
  if (f.strength) chips.push(`<span class="status-chip">💪 ${f.strength > 0 ? '+' : ''}${f.strength}</span>`);
  if (f.vuln > 0) chips.push(`<span class="status-chip">🎯 Vuln ${f.vuln}</span>`);
  if (f.weak > 0) chips.push(`<span class="status-chip">💨 Weak ${f.weak}</span>`);
  if (f.burn > 0) chips.push(`<span class="status-chip">🔥 Burn ${f.burn}</span>`);
  return chips.join('');
}

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('on'), 2400);
}

// ---------- HUD ----------
function renderHUD() {
  const run = Game.run;
  $('#hud-hp-text').textContent = run ? `${run.hp}/${run.maxHp}` : '72/72';
  $('#hud-gold-text').textContent = run ? run.gold : 99;
  $('#hud-floor-text').textContent = run ? `Floor ${run.floor}/14` : 'Floor 0/14';
  $('#hud-deck-text').textContent = run ? `Deck ${run.deck.length}` : 'Deck 10';
  $('#hud-relics').innerHTML = run
    ? run.relics.map(id => `<span class="relic-chip" title="${RELICS[id].name} — ${RELICS[id].text}">${RELICS[id].art}</span>`).join('')
    : '';
}

// ---------- title ----------
function renderTitle() {
  const best = Game.best;
  $('#scr-title').innerHTML = `
    <div id="title-art">🔥</div>
    <h1 class="game-title">EMBERFALL SPIRE</h1>
    <div class="tagline">Climb the burning tower. Build your deck. Douse the Furnace Heart.</div>
    <div class="title-menu">
      <button class="big-btn" id="btn-start">⚔️ BEGIN THE CLIMB</button>
      <button class="ghost-btn" id="btn-how">📖 How to play</button>
    </div>
    <div class="howto" id="howto" style="display:none">
      <b>Goal:</b> climb 14 floors and defeat <b>THE FURNACE HEART</b> at the top.<br>
      <b>Map:</b> click a glowing node to travel — battles, elites, rest sites, shops and treasure.<br>
      <b>Combat:</b> you have <b>3 Energy</b> and draw <b>5 cards</b> each turn. Click a card to play it
      (attack cards then ask for a target when several enemies stand). The badge above each enemy
      shows its next move — block the big hits!<br>
      <b>Deckbuilding:</b> win fights to draft new cards, rest to heal or upgrade, shop to buy and thin your deck.
      Relics grant permanent powers. <b>Burn</b> ticks every round, <b>Vulnerable</b> takes +50% damage,
      <b>Weak</b> deals −25% damage.<br>
      <b>Keys:</b> 1–9 play a card · E / Space end turn · D view deck · M mute · Esc pause.
    </div>
    <div id="best-line">${best.runs ? `Runs: ${best.runs} · Best floor: ${best.floor}/14 · Victories: ${best.wins}` : 'No climbs yet — the spire awaits.'}</div>`;
  $('#btn-start').onclick = () => { Sound.unlock(); Sound.click(); Game.newRun(); render(); };
  $('#btn-how').onclick = () => {
    const h = $('#howto');
    h.style.display = h.style.display === 'none' ? 'block' : 'none';
    Sound.click();
  };
}

// ---------- map ----------
function renderMap() {
  const run = Game.run;
  const rows = run.map;
  const W = 880, H = 646, topPad = 24;
  const x = col => 70 + col * ((W - 140) / 6);
  const y = row => H - topPad - row * ((H - topPad * 2) / (rows.length - 1));
  const reach = new Set(Game.reachable().map(r => `${r.row}:${r.idx}`));
  let lines = '';
  rows.forEach((row, r) => {
    row.forEach((node, i) => {
      node.next.forEach(nIdx => {
        const n = rows[r + 1][nIdx];
        const hot = run.pos && run.pos.row === r && run.pos.idx === i;
        lines += `<line x1="${x(node.col)}" y1="${y(r)}" x2="${x(n.col)}" y2="${y(r + 1)}"
          stroke="${hot ? '#ffd75e' : 'rgba(255,190,120,.4)'}" stroke-width="${hot ? 3.5 : 2.5}"
          stroke-dasharray="7 6" stroke-linecap="round"/>`;
      });
    });
  });
  let nodes = '';
  rows.forEach((row, r) => {
    row.forEach((node, i) => {
      const done = run.pos && r < run.pos.row || (run.pos && r === run.pos.row && i !== run.pos.idx);
      const current = run.pos && r === run.pos.row && i === run.pos.idx;
      const can = reach.has(`${r}:${i}`);
      nodes += `<div class="map-node${done ? ' done' : ''}${current ? ' current' : ''}${can ? ' reachable' : ''}"
        style="left:${x(node.col)}px;top:${y(r)}px" data-row="${r}" data-idx="${i}"
        title="${NODE_TYPES[node.type].label}">${NODE_TYPES[node.type].art}</div>`;
    });
  });
  $('#scr-map').innerHTML = `
    <div id="map-wrap">
      <div id="map-title">🗼 THE SPIRE — FLOOR ${run.floor} OF 14</div>
      <div id="map-sub">${run.pos ? 'Choose your next step upward. The Furnace Heart waits at the top.' : 'The gate creaks open. Choose your first step.'}</div>
      <div id="map-svg" style="width:${W}px;height:${H}px">
        <svg width="${W}" height="${H}" style="position:absolute;inset:0">${lines}</svg>
        ${nodes}
      </div>
      <div class="map-legend">
        ⚔️ Battle &nbsp; 💀 Elite (relic!)<br>
        🏕️ Rest &nbsp; 🛒 Shop &nbsp; 🎁 Treasure<br>
        👹 Boss — floor 14
      </div>
    </div>`;
  document.querySelectorAll('.map-node.reachable').forEach(el => {
    el.onclick = () => { Game.enterNode(+el.dataset.row, +el.dataset.idx); render(); };
  });
}

// ---------- combat ----------
let selectedCard = -1;

function renderCombat() {
  const c = Game.combat;
  const run = Game.run;
  if (!c) return;
  const enemySlots = c.enemies.length === 1 ? [880] : c.enemies.length === 2 ? [720, 1010] : [620, 850, 1080];
  const enemiesHTML = c.enemies.map((e, i) => {
    const intent = e.alive ? `<div class="intent ${e.move.kind}">${Game.intentText(e)} · ${e.move.label}</div>` : '';
    const flavor = c.turn === 1 && e.alive && ENEMY_FLAVOR[e.id]
      ? `<div style="font-size:13.5px;color:#e8cfae;font-style:italic;margin-top:3px;max-width:230px">${ENEMY_FLAVOR[e.id]}</div>` : '';
    return `<div class="fighter enemy${e.alive ? '' : ' dead'}${selectedCard >= 0 && e.alive ? ' targetable' : ''}"
        id="enemy-${i}" style="left:${enemySlots[i]}px" data-enemy="${i}">
      ${intent}
      <div class="art">${artSVG(e.art, e.id === 'furnace_heart' ? 215 : 185)}</div>
      <div class="name">${e.name}</div>
      <div class="hpbar"><div class="fill" style="width:${Math.max(0, e.hp / e.maxHp * 100)}%"></div>
        <div class="hptext">${e.hp}/${e.maxHp}</div></div>
      <div class="status-row">${statusChips(e)}</div>
      ${flavor}
    </div>`;
  }).join('');
  const playerChips = statusChips({
    block: c.playerBlock, strength: c.strength, vuln: c.vuln, weak: c.weak, burn: 0,
  }) + c.powers.map(p => `<span class="status-chip">${p.kind === 'ironbark' ? '🌳' : '❤️‍🔥'} ${p.kind === 'ironbark' ? 'Ironbark' : 'Heart'}</span>`).join('');
  const handHTML = c.hand.map((card, i) => {
    const n = c.hand.length;
    const rot = (i - (n - 1) / 2) * 4.2;
    const lift = Math.abs(i - (n - 1) / 2) * 7;
    return cardHTML(card, {
      cant: !Game.canPlay(card),
      selected: i === selectedCard,
      keyHint: i + 1,
      style: `transform:rotate(${rot}deg) translateY(${lift}px);z-index:${i}`,
      data: `data-hand="${i}"`,
    });
  }).join('');
  const hint = selectedCard >= 0
    ? '🎯 Now click an enemy to strike it! (click the card again to cancel)'
    : c.turn === 1
      ? '💡 Click a card to play it. Watch the intent badge above each enemy — block the big hits!'
      : `Turn ${c.turn} — spend your energy, then end your turn.`;
  $('#scr-combat').innerHTML = `
    <div id="combat-field">
      <div class="ground"></div>
      <div class="fighter" id="player-fighter" style="left:120px">
        <div class="art">${artSVG('hero', 195)}</div>
        <div class="name">You, the Ember Knight</div>
        <div class="hpbar"><div class="fill" style="width:${Math.max(0, run.hp / run.maxHp * 100)}%"></div>
          <div class="hptext">${run.hp}/${run.maxHp}</div></div>
        <div class="status-row">${playerChips}</div>
      </div>
      ${enemiesHTML}
      <div id="turn-banner"></div>
    </div>
    <div id="hint-bar">${hint}</div>
    <div id="hand-zone">
      <div id="energy-orb"><div>${c.energy}/${c.maxEnergy}<small>ENERGY</small></div></div>
      <div class="pile" id="pile-draw"><div><span class="count">${c.drawPile.length}</span>DRAW</div></div>
      <div id="hand">${handHTML}</div>
      <div class="pile" id="pile-discard"><div><span class="count">${c.discard.length}</span>DISCARD</div></div>
      <button id="end-turn" ${c.busy || c.over ? 'disabled' : ''}>END TURN ▸</button>
    </div>`;
  document.querySelectorAll('#hand .card').forEach(el => {
    el.onclick = () => onCardClicked(+el.dataset.hand);
  });
  document.querySelectorAll('.fighter.enemy').forEach(el => {
    el.onclick = () => {
      if (selectedCard >= 0) {
        const idx = selectedCard;
        selectedCard = -1;
        Game.playCard(idx, +el.dataset.enemy);
        afterAction();
      }
    };
  });
  $('#end-turn').onclick = () => { selectedCard = -1; Game.endTurn(() => render()); render(); };
  $('#pile-draw').onclick = () => showPile('Draw pile', c.drawPile, true);
  $('#pile-discard').onclick = () => showPile('Discard pile', c.discard, false);
}

function onCardClicked(i) {
  const c = Game.combat;
  if (!c || c.busy || c.over) return;
  if (selectedCard === i) { selectedCard = -1; render(); return; }
  const card = c.hand[i];
  if (!Game.canPlay(card)) { Sound.denied(); toast('Not enough Energy!'); return; }
  if (Game.needsTarget(card)) { selectedCard = i; Sound.click(); render(); return; }
  selectedCard = -1;
  Game.playCard(i, 0);
  afterAction();
}

function afterAction() {
  render();
  if (Game.panel && (Game.panel.kind === 'reward' || Game.panel.kind === 'victory' || Game.panel.kind === 'defeat')) {
    setTimeout(() => { Game.screen = 'panel'; render(); }, 900);
  }
}

// ---------- panels ----------
function panelShell(title, sub, body, foot) {
  return `<div class="panel-wrap"><div class="panel">
    <h2>${title}</h2><div class="sub">${sub}</div>${body}
    <div class="foot">${foot || ''}</div></div></div>`;
}

function renderPanel() {
  const p = Game.panel;
  const run = Game.run;
  const el = $('#scr-panel');
  if (!p) { el.innerHTML = ''; return; }

  if (p.kind === 'reward') {
    el.innerHTML = panelShell('⚔️ VICTORY!',
      `You looted <b style="color:#ffd75e">🪙 ${p.gold} gold</b>${p.relic ? ` and found a relic: <b style="color:#ffd75e">${RELICS[p.relic].art} ${RELICS[p.relic].name}</b> — ${RELICS[p.relic].text}` : ''}.<br>Choose a card to add to your deck:`,
      `<div class="choice-row">${p.choices.map(id => cardHTML({ id, up: false }, { data: `data-reward="${id}"` })).join('')}</div>`,
      `<button class="ghost-btn" id="btn-skip" style="width:260px">Skip card</button>`);
    el.querySelectorAll('[data-reward]').forEach(cardEl => {
      cardEl.onclick = () => { Sound.click(); Game.takeRewardCard(cardEl.dataset.reward); render(); };
    });
    $('#btn-skip').onclick = () => { Game.takeRewardCard(null); render(); };
  }

  else if (p.kind === 'chest') {
    el.innerHTML = panelShell('🎁 TREASURE!',
      p.relic
        ? `Inside the chest: <b style="color:#ffd75e">${RELICS[p.relic].art} ${RELICS[p.relic].name}</b><br>${RELICS[p.relic].text}`
        : 'The chest is empty — you already carry every relic in the spire.',
      `<div style="font-size:110px;margin-top:18px">${p.relic ? RELICS[p.relic].art : '📭'}</div>`,
      `<button class="big-btn" id="btn-take" style="width:300px">Take it</button>`);
    $('#btn-take').onclick = () => { Game.takeChest(); render(); };
  }

  else if (p.kind === 'rest') {
    const healAmt = Math.round(run.maxHp * 0.3);
    el.innerHTML = panelShell('🏕️ REST SITE',
      'A quiet alcove, warm but not burning. Catch your breath, Ember Knight.',
      `<div class="choice-row">
        <button class="option-btn" id="btn-rest-heal"><span class="big-ico">🛏️</span><b>Rest</b><br>Heal ${healAmt} HP (${run.hp} → ${Math.min(run.maxHp, run.hp + healAmt)})</button>
        <button class="option-btn" id="btn-rest-up"><span class="big-ico">🔨</span><b>Smith</b><br>Upgrade a card in your deck</button>
      </div>`);
    $('#btn-rest-heal').onclick = () => { Game.restHeal(); toast(`Healed ${healAmt} HP`); render(); };
    $('#btn-rest-up').onclick = () => {
      Game.panel = { kind: 'upgrade' };
      render();
    };
  }

  else if (p.kind === 'upgrade') {
    el.innerHTML = panelShell('🔨 SMITH',
      'Choose a card to upgrade. Upgraded cards hit harder and guard better.',
      `<div class="deck-grid">${run.deck.map((card, i) =>
        cardHTML(card, { data: `data-up="${i}"`, sold: card.up })).join('')}</div>`,
      `<button class="ghost-btn" id="btn-back" style="width:240px">← Back</button>`);
    el.querySelectorAll('[data-up]').forEach(cardEl => {
      cardEl.onclick = () => { Game.restUpgrade(+cardEl.dataset.up); toast('Card upgraded!'); render(); };
    });
    $('#btn-back').onclick = () => { Game.panel = { kind: 'rest' }; render(); };
  }

  else if (p.kind === 'shop') {
    const stock = p.stock;
    const cardItems = stock.cards.map((item, i) => `
      <div class="shop-item${item.sold ? ' sold' : ''}">
        ${cardHTML({ id: item.id, up: false }, { data: `data-buy="${i}"` })}
        <div><span class="price-tag${run.gold < item.price ? ' cant' : ''}">🪙 ${item.price}</span></div>
      </div>`).join('');
    const relicItem = stock.relic ? `
      <div class="shop-item${stock.relic.sold ? ' sold' : ''}">
        <button class="option-btn" id="btn-buy-relic" style="width:196px;height:206px;padding:12px">
          <span class="big-ico">${RELICS[stock.relic.id].art}</span>
          <b>${RELICS[stock.relic.id].name}</b><br><span style="font-size:14.5px">${RELICS[stock.relic.id].text}</span>
        </button>
        <div><span class="price-tag${run.gold < stock.relic.price ? ' cant' : ''}">🪙 ${stock.relic.price}</span></div>
      </div>` : '';
    el.innerHTML = panelShell('🛒 THE ASH MERCHANT',
      `“Fine wares, knight. Mind the soot.” &nbsp;·&nbsp; Your gold: <b style="color:#ffd75e">🪙 ${run.gold}</b>`,
      `<div class="shop-grid">${cardItems}${relicItem}</div>`,
      `<button class="ghost-btn" id="btn-remove" style="width:340px">🗑️ Remove a card — 🪙 ${p.removePrice}</button>
       <button class="big-btn" id="btn-leave" style="width:260px">Leave shop</button>`);
    el.querySelectorAll('[data-buy]').forEach(cardEl => {
      cardEl.onclick = () => { if (Game.buyShopCard(+cardEl.dataset.buy)) toast('Card added to deck!'); render(); };
    });
    const relicBtn = $('#btn-buy-relic');
    if (relicBtn) relicBtn.onclick = () => { if (Game.buyShopRelic()) toast('Relic acquired!'); render(); };
    $('#btn-remove').onclick = () => {
      if (run.gold < p.removePrice) { Sound.denied(); toast('Not enough gold!'); return; }
      Game.panel = { kind: 'remove', removePrice: p.removePrice, stock: p.stock };
      render();
    };
    $('#btn-leave').onclick = () => { Game.leavePanel(); render(); };
  }

  else if (p.kind === 'remove') {
    el.innerHTML = panelShell('🗑️ CARD REMOVAL',
      `Choose a card to remove from your deck forever. Cost: <b style="color:#ffd75e">🪙 ${p.removePrice}</b>`,
      `<div class="deck-grid">${run.deck.map((card, i) =>
        cardHTML(card, { data: `data-remove="${i}"` })).join('')}</div>`,
      `<button class="ghost-btn" id="btn-back" style="width:240px">← Back to shop</button>`);
    el.querySelectorAll('[data-remove]').forEach(cardEl => {
      cardEl.onclick = () => {
        if (Game.removeCard(+cardEl.dataset.remove)) {
          toast('Card removed. Your deck is leaner!');
          Game.panel = { kind: 'shop', stock: p.stock, removePrice: Game.panel.removePrice };
        }
        render();
      };
    });
    $('#btn-back').onclick = () => {
      Game.panel = { kind: 'shop', stock: p.stock, removePrice: p.removePrice };
      render();
    };
  }

  else if (p.kind === 'victory' || p.kind === 'defeat') {
    const won = p.kind === 'victory';
    const st = Game.runStats();
    el.innerHTML = panelShell(
      won ? '🏆 THE SPIRE IS DOUSED!' : '💀 THE EMBERS CLAIM YOU',
      won
        ? `The Furnace Heart cracks, sighs, and goes dark. Cool air rushes up the stairwell for the first time in a century.<br>You looted <b style="color:#ffd75e">🪙 ${p.gold} gold</b> from its core.`
        : `You fell on floor ${st.floor} of 14. The spire keeps your ashes — and your deck.`,
      `<div style="font-size:96px;margin-top:14px">${won ? '🌅' : '🪦'}</div>
       <div class="howto" style="width:640px;text-align:center;margin-top:10px">
         Floors climbed <b>${st.floor}/14</b> · Enemies slain <b>${st.kills}</b> ·
         Deck <b>${st.deckSize} cards</b> · Relics <b>${st.relics}</b> ·
         Gold <b>🪙 ${st.gold}</b> · Time <b>${st.time}</b><br>
         Career: ${Game.best.runs} runs · ${Game.best.wins} victories · best floor ${Game.best.floor}/14
       </div>`,
      `<button class="big-btn" id="btn-again" style="width:320px">🔥 CLIMB AGAIN</button>
       <button class="ghost-btn" id="btn-title" style="width:240px">Title screen</button>`);
    $('#btn-again').onclick = () => { Sound.click(); Game.newRun(); render(); };
    $('#btn-title').onclick = () => { Game.screen = 'title'; Game.panel = null; Game.combat = null; render(); };
  }
}

function showPile(title, pile, shuffled) {
  const cards = shuffled ? pile.slice().sort(() => 0.5 - Math.random()) : pile;
  $('#overlay').innerHTML = `<div class="panel" style="width:900px">
    <h2 style="font-size:32px">🃏 ${title} (${pile.length})</h2>
    <div class="sub">${shuffled ? 'Shown in random order — the draw order stays secret.' : 'These cards return when the draw pile runs out.'}</div>
    <div class="deck-grid">${cards.map(card => cardHTML(card)).join('') || '<div class="sub">Empty.</div>'}</div>
    <div class="foot"><button class="big-btn" id="btn-close-overlay" style="width:240px">Close</button></div>
  </div>`;
  $('#overlay').classList.add('on');
  $('#btn-close-overlay').onclick = closeOverlay;
}

function showDeck() {
  if (!Game.run) { toast('Start a climb first!'); return; }
  const sorted = Game.run.deck.slice().sort((a, b) =>
    CARDS[a.id].name.localeCompare(CARDS[b.id].name));
  $('#overlay').innerHTML = `<div class="panel" style="width:900px">
    <h2 style="font-size:32px">🃏 YOUR DECK (${sorted.length} cards)</h2>
    <div class="sub">Relics: ${Game.run.relics.length
      ? Game.run.relics.map(id => `${RELICS[id].art} ${RELICS[id].name}`).join(' · ')
      : 'none yet — elites and treasure chests carry them.'}</div>
    <div class="deck-grid">${sorted.map(card => cardHTML(card)).join('')}</div>
    <div class="foot"><button class="big-btn" id="btn-close-overlay" style="width:240px">Close</button></div>
  </div>`;
  $('#overlay').classList.add('on');
  $('#btn-close-overlay').onclick = closeOverlay;
}

function showPause() {
  $('#overlay').innerHTML = `<div class="panel" style="width:560px">
    <h2>⏸ PAUSED</h2>
    <div class="sub">The embers wait for no one. Well — except now.</div>
    <div class="title-menu" style="margin-top:26px">
      <button class="big-btn" id="btn-resume" style="width:320px">▶ Resume</button>
      <button class="ghost-btn" id="btn-restart" style="width:320px">🔄 Restart run</button>
      <button class="ghost-btn" id="btn-quit" style="width:320px">🏠 Quit to title</button>
    </div>
  </div>`;
  $('#overlay').classList.add('on');
  $('#btn-resume').onclick = closeOverlay;
  $('#btn-restart').onclick = () => { closeOverlay(); Game.newRun(); render(); };
  $('#btn-quit').onclick = () => {
    closeOverlay();
    Game.screen = 'title'; Game.panel = null; Game.combat = null; render();
  };
}

function closeOverlay() {
  $('#overlay').classList.remove('on');
  $('#overlay').innerHTML = '';
  Game.paused = false;
}

// ---------- floating combat text ----------
function spawnFloater(anchorEl, text, cls) {
  if (!anchorEl) return;
  const stage = $('#stage').getBoundingClientRect();
  const r = anchorEl.getBoundingClientRect();
  const scale = stage.width / 1280;
  const el = document.createElement('div');
  el.className = 'floater ' + (cls || '');
  el.textContent = text;
  el.style.left = ((r.left - stage.left) / scale + r.width / scale / 2 - 30 + (Math.random() * 44 - 22)) + 'px';
  el.style.top = ((r.top - stage.top) / scale + 30) + 'px';
  $('#stage').appendChild(el);
  setTimeout(() => el.remove(), 1100);
}

function processEvents() {
  for (const ev of Game.drainEvents()) {
    const c = Game.combat;
    const enemyEl = e => {
      if (!c) return null;
      const i = c.enemies.indexOf(e);
      return i >= 0 ? document.getElementById('enemy-' + i) : null;
    };
    if (ev.type === 'enemyHit') {
      const el = enemyEl(ev.enemy);
      spawnFloater(el, '-' + ev.amount, 'hurt');
      if (el) { el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); }
    } else if (ev.type === 'enemyBlock') {
      spawnFloater(enemyEl(ev.enemy), '🛡️' + ev.amount, 'block');
    } else if (ev.type === 'enemyLunge') {
      const el = enemyEl(ev.enemy);
      if (el) { el.classList.remove('lunge'); void el.offsetWidth; el.classList.add('lunge'); }
    } else if (ev.type === 'playerHit') {
      const el = $('#player-fighter');
      spawnFloater(el, '-' + ev.amount, 'hurt');
      if (el) { el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); }
    } else if (ev.type === 'playerBlocked' || ev.type === 'playerBlock') {
      spawnFloater($('#player-fighter'), '🛡️' + ev.amount, 'block');
    } else if (ev.type === 'playerHeal') {
      spawnFloater($('#player-fighter'), '+' + ev.amount, 'heal');
    } else if (ev.type === 'status') {
      spawnFloater(ev.who === 'player' ? $('#player-fighter') : enemyEl(ev.who), ev.text, '');
    } else if (ev.type === 'turnStart') {
      const banner = $('#turn-banner');
      if (banner && ev.turn > 1) {
        banner.textContent = 'YOUR TURN';
        banner.classList.remove('show'); void banner.offsetWidth; banner.classList.add('show');
      }
    } else if (ev.type === 'cardPlayed') {
      if (CARDS[ev.id].type === 'attack') {
        const el = $('#player-fighter');
        if (el) { el.classList.remove('lunge'); void el.offsetWidth; el.classList.add('lunge'); }
      }
    } else if (ev.type === 'relic') {
      toast(`${RELICS[ev.id].art} Relic gained: ${RELICS[ev.id].name}!`);
    }
  }
}

// ---------- master render ----------
function render() {
  renderHUD();
  for (const name of ['title', 'map', 'combat', 'panel']) {
    $('#scr-' + name).classList.toggle('on', Game.screen === name);
  }
  if (Game.screen === 'title') renderTitle();
  else if (Game.screen === 'map') renderMap();
  else if (Game.screen === 'combat') renderCombat();
  else if (Game.screen === 'panel') renderPanel();
  processEvents();
}
