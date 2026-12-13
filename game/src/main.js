// Emberfall Spire — boot, ambient embers, keyboard controls, screenshot setups.
'use strict';

window.__game = Game;

// Fit the 1280x800 stage into smaller windows without distorting it.
function fitStage() {
  const scale = Math.min(1, window.innerWidth / 1280, window.innerHeight / 800);
  $('#stage').style.transform = `scale(${scale})`;
}
window.addEventListener('resize', fitStage);

// Drifting ember particles behind everything.
function startEmbers() {
  const canvas = $('#embers');
  const ctx = canvas.getContext('2d');
  const sparks = Array.from({ length: 90 }, () => ({
    x: Math.random() * 1280,
    y: Math.random() * 800,
    r: 0.8 + Math.random() * 2.4,
    vy: 0.25 + Math.random() * 0.85,
    sway: Math.random() * Math.PI * 2,
    hue: 18 + Math.random() * 32,
  }));
  (function frame(t) {
    ctx.clearRect(0, 0, 1280, 800);
    for (const s of sparks) {
      s.y -= s.vy;
      s.x += Math.sin(t / 900 + s.sway) * 0.35;
      if (s.y < -6) { s.y = 806; s.x = Math.random() * 1280; }
      const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(t / 500 + s.sway * 3));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${s.hue}, 100%, 62%, ${0.75 * twinkle})`;
      ctx.shadowColor = 'rgba(255,140,50,.9)';
      ctx.shadowBlur = 9;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    requestAnimationFrame(frame);
  })(0);
}

// Lit windows on the spire silhouette.
function lightWindows() {
  const spire = $('#spire');
  for (let i = 0; i < 26; i++) {
    const w = document.createElement('div');
    w.className = 'spire-window';
    const y = 60 + Math.random() * 520;
    const spread = 26 + (y / 640) * 150;
    w.style.left = (280 + (Math.random() * 2 - 1) * spread) + 'px';
    w.style.top = y + 'px';
    w.style.animationDelay = (Math.random() * 2.6) + 's';
    spire.appendChild(w);
  }
}

// HUD buttons
$('#btn-deck').onclick = () => { Sound.click(); showDeck(); };
$('#btn-mute').onclick = e => {
  const muted = Sound.toggleMute();
  e.currentTarget.textContent = muted ? '🔇' : '🔊';
};
$('#btn-pause').onclick = () => { Sound.click(); Game.paused = true; showPause(); };

// Keyboard: 1-9 play card, E/Space end turn, D deck, M mute, Esc pause/close.
document.addEventListener('keydown', e => {
  // First keypress also unlocks audio (browser autoplay policy).
  Sound.unlock();
  if (e.key === 'Escape') {
    if ($('#overlay').classList.contains('on')) closeOverlay();
    else if (Game.screen !== 'title') { Game.paused = true; showPause(); }
    return;
  }
  if ($('#overlay').classList.contains('on')) return;
  const key = e.key.toLowerCase();
  if (key === 'm') { $('#btn-mute').click(); return; }
  if (key === 'd') { showDeck(); return; }
  if (Game.screen === 'title' && (key === 'enter' || key === ' ')) {
    Sound.unlock(); Game.newRun(); render(); return;
  }
  if (Game.screen !== 'combat' || !Game.combat) return;
  if (key === 'e' || key === ' ') {
    e.preventDefault();
    selectedCard = -1;
    Game.endTurn(() => render());
    render();
    return;
  }
  const num = parseInt(key, 10);
  if (num >= 1 && num <= 9 && Game.combat.hand[num - 1]) {
    if (selectedCard >= 0) {
      // A number key while targeting picks that enemy instead.
      const idx = selectedCard;
      selectedCard = -1;
      Game.playCard(idx, num - 1);
      afterAction();
    } else {
      onCardClicked(num - 1);
    }
  }
});

// Deterministic scene setups for the entry screenshots (?setup=...).
// These only arrange state; the game itself is fully playable without them.
function applySetup(name) {
  if (name === 'title') { Game.screen = 'title'; return; }
  Game.newRun();
  if (name === 'map') {
    // Pretend we climbed a few floors so the map shows progress.
    Game.run.pos = { row: 4, idx: 0 };
    Game.run.floor = 4;
    Game.run.hp = 58;
    Game.run.gold = 164;
    Game.run.relics = ['ember_charm', 'iron_lantern'];
    Game.run.deck.push({ id: 'wildfire', up: false }, { id: 'coal_wall', up: true }, { id: 'battle_fury', up: false });
    Game.screen = 'map';
  } else if (name === 'combat' || name === 'action') {
    Game.run.floor = 6;
    Game.run.hp = 54;
    Game.run.gold = 187;
    Game.run.relics = ['ember_charm', 'ash_cloak'];
    Game.run.deck.push(
      { id: 'wildfire', up: false }, { id: 'molten_arc', up: true },
      { id: 'smoke_screen', up: false }, { id: 'furnace_fists', up: false });
    Game.startCombat('elite');
    // A lively mid-fight hand for the screenshot.
    const c = Game.combat;
    c.hand = [
      { id: 'molten_arc', up: true }, { id: 'wildfire', up: false },
      { id: 'ash_guard', up: false }, { id: 'twin_sparks', up: false },
      { id: 'expose', up: false },
    ];
    c.enemies[0].hp = Math.round(c.enemies[0].maxHp * 0.72);
    c.enemies[0].burn = 3;
    c.playerBlock = 5;
    c.turn = 3;
  } else if (name === 'reward') {
    Game.run.floor = 5;
    Game.run.hp = 61;
    Game.run.gold = 203;
    Game.run.relics = ['phoenix_feather'];
    Game.panel = {
      kind: 'reward', gold: 34,
      choices: ['meteor_call', 'ember_dance', 'ironbark'],
      relic: 'obsidian_shard',
    };
    Game.screen = 'panel';
  }
}

fitStage();
lightWindows();
startEmbers();
const setup = new URLSearchParams(location.search).get('setup');
if (setup) applySetup(setup);
render();
