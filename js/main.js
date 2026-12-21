import APP from '../themes/app.js';
import THEMES from '../themes/index.js';
import { GAMES } from './registry.js';
import { store, VAULT_SIZE, PER_LIGHT } from './store.js';
import { sound } from './sound.js';
import { h } from './dom.js';

// Words for points, the bonus shot and ranks. A theme's own words win.
const DEFAULT_WORDS = {
  gained: (n) => (n === 1 ? '+1 point' : `+${n} points`),
  meter: (n, per) => `${n} of ${per} points to the next light`,
  practice: (floor) => `Practice level: missions and points count at level ${floor} and up.`,
  shot: 'Bonus challenge',
  shotBlurb: (lv) => `Level ${lv}. Solve it with no hints for 2 extra lights.`,
  shotIntro: (lv) => `Bonus challenge at level ${lv}. Solve it with no hints for 2 extra lights.`,
  shotScored: 'Bonus challenge cleared: 2 extra lights!',
  shotMissed: 'A hint was used, so no bonus this time. A new challenge comes tomorrow.',
  shotDone: (scored) => (scored ? 'Cleared! A new one comes tomorrow.' : 'Tried today. A new one comes tomorrow.'),
  rankUp: (rank, game) => `New rank in ${game}: ${rank}!`,
  ranks: ['Rookie', 'Pro', 'Expert', 'Master'],
};
function words(t) { return { ...DEFAULT_WORDS, ...t.words }; }

// Rank in a game from the highest level solved. The top level always gives the top rank.
function rankOf(id, best = store.game(id).best) {
  if (!best) return null;
  const ranks = W.ranks, top = GAMES[id].screen.levels.length;
  return ranks[best >= top ? ranks.length - 1 : Math.floor(((best - 1) * (ranks.length - 1)) / (top - 1))];
}

const app = document.getElementById('app');
let theme = THEMES.find((t) => t.id === store.theme) ?? THEMES[0];
let W = words(theme);
let current = null; // the game being played

applyTheme();
sound.on = store.sound;
home();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});

document.addEventListener('keydown', (e) => {
  if (!current || document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Enter' && e.target.closest?.('button')) {
    if (!e.target.closest('.box')) return; // let a focused button work
    e.preventDefault(); // on an answer box, Return enters the answer
  }
  if (e.key.startsWith('Arrow')) e.preventDefault();
  current.key?.(e.key);
});

function applyTheme() {
  const root = document.documentElement.style;
  W = words(theme);
  document.documentElement.dataset.cars = theme.cars;
  document.querySelector('meta[name=theme-color]').content = theme.colors.night;
  for (const [name, value] of colorVars(theme)) root.setProperty(name, value);
}

function colorVars({ colors: { tints, ...rest } }) {
  return [...Object.entries(rest).map(([k, v]) => [`--${k}`, v]), ...tints.map((c, i) => [`--t${i}`, c])];
}

// Levels, missions and prizes belong to the player, so they carry over to every adventure.
function chooseAdventure() {
  const d = h('dialog', { class: 'adventures', 'aria-label': 'Choose your adventure' },
    h('h2', {}, 'Choose your adventure'),
    h('div', { class: 'choices' }, THEMES.map((t) => h('button', {
      type: 'button', class: 'choice', 'aria-pressed': String(t === theme),
      style: colorVars(t).map(([k, v]) => `${k}:${v}`).join(';'),
      onclick: () => {
        theme = t;
        store.theme = t.id;
        applyTheme();
        sfx('right');
        home();
        d.close();
      },
    }, h('span', { class: 'preview', html: t.art.hero }), h('strong', {}, t.label)))),
    h('div', { class: 'buttons' }, h('button', { type: 'button', class: 'button quiet', onclick: () => d.close() }, 'Close')));
  d.addEventListener('close', () => d.remove());
  document.body.append(d);
  d.showModal();
}

const sfx = (name) => sound.play(name);

/* ---------- Home ---------- */

function home() {
  current?.stop?.();
  current = null;
  const missions = store.missions(), left = VAULT_SIZE - store.lights;
  const allDone = missions.every((m) => m.done >= m.goal);
  const soundBtn = h('button', { type: 'button', class: 'button quiet', onclick: () => {
    sound.on = store.sound = !store.sound;
    soundBtn.textContent = store.sound ? 'Sound on' : 'Sound off';
    sfx('right');
  } }, store.sound ? 'Sound on' : 'Sound off');

  const mission = (m) => {
    const g = theme.games[m.id], done = m.done >= m.goal;
    return h('button', { type: 'button', class: `mission ${done ? 'complete' : ''}`, onclick: () => play(m.id) },
      h('span', { class: 'icon', html: g.icon }),
      h('span', { class: 'mission-text' }, h('strong', {}, g.name),
        done ? h('span', {}, W.missionDone)
          : h('span', { class: 'pips', role: 'img', 'aria-label': `${m.done} of ${m.goal} done` },
            Array.from({ length: m.goal }, (_, i) => h('i', { class: i < m.done ? 'on' : '' })))));
  };

  function shotCard() {
    const s = store.shot(), g = theme.games[s.id];
    return h('button', { type: 'button', class: `shot ${s.taken ? 'taken' : ''} ${s.scored ? 'scored' : ''}`, disabled: s.taken, onclick: () => play(s.id, { shot: true }) },
      h('span', { class: 'icon', html: g.icon }),
      h('span', { class: 'mission-text' }, h('small', {}, W.shot), h('strong', {}, g.name),
        h('span', {}, s.taken ? W.shotDone(s.scored) : W.shotBlurb(store.shotLevel(s.id)))));
  }
  const toNext = store.toNext;
  const meter = toNext != null && h('div', { class: 'meter' },
    h('span', { class: 'bar', role: 'img', 'aria-label': W.meter(toNext, PER_LIGHT) }, h('i', { style: `width:${(toNext / PER_LIGHT) * 100}%` })),
    h('span', {}, W.meter(toNext, PER_LIGHT)));

  const earned = theme.prizes.slice(0, store.prizes);
  const extra = Math.max(0, store.prizes - theme.prizes.length);
  app.replaceChildren(h('main', { class: 'home' },
    h('section', { class: 'top' },
      h('div', { class: 'scene', html: theme.art.hero }),
      h('div', { class: 'brief' },
        h('h1', {}, APP.name),
        h('div', { class: 'title' }, h('p', {}, theme.world),
          h('button', { type: 'button', class: 'button quiet', onclick: chooseAdventure }, 'Change adventure'), soundBtn),
        h('h2', {}, W.missions),
        h('div', { class: 'missions' }, missions.map(mission)),
        shotCard(),
        allDone && h('p', {}, W.allDone))),
    h('section', { class: 'vault' },
      h('div', { class: 'door', role: 'img', 'aria-label': `${store.lights} of ${VAULT_SIZE} lights on`, html: theme.art.vault(store.lights, VAULT_SIZE) }),
      h('div', { class: 'vault-text' },
        left > 0 ? [h('p', { class: 'vault-line' }, W.vaultHint(left)), meter]
          : [h('p', { class: 'vault-line' }, W.vaultReady), h('button', { type: 'button', class: 'button big', onclick: openVault }, W.openVault)],
        h('h2', {}, W.prizes),
        earned.length
          ? h('ul', { class: 'prizes' }, earned.map((p) => h('li', { title: p.name }, h('span', { 'aria-hidden': 'true' }, p.icon), h('small', {}, p.name))), extra > 0 && h('li', {}, h('span', {}, `+${extra}`)))
          : h('p', {}, W.noPrizes))),
    h('section', { class: 'training' },
      h('h2', {}, W.training),
      h('div', { class: 'rooms' }, Object.keys(GAMES).map((id) => {
        const g = theme.games[id];
        return h('button', { type: 'button', class: 'room', onclick: () => play(id) },
          h('span', { class: 'icon', html: g.icon }), h('strong', {}, g.name), h('span', {}, g.blurb), h('small', {}, roomLabel(id)));
      })))));
  scrollTo(0, 0);
}

// Under a game's tile: rank, level, and whether he's playing below his earned level.
function roomLabel(id) {
  const g = store.game(id), rank = rankOf(id);
  return [rank, `Level ${g.level}`, g.level < g.floor && 'practice'].filter(Boolean).join(' · ');
}

function openVault() {
  const i = store.openVault();
  if (i === null) return;
  sfx('win');
  const p = theme.prizes[i % theme.prizes.length];
  modal({ picture: p.icon, title: W.vaultPrize(p.name), buttons: [[W.home, null]], onclose: home });
}

/* ---------- Playing ---------- */

function play(id, { shot = false } = {}) {
  current?.stop?.();
  const game = GAMES[id].screen, words = theme.games[id], g = store.game(id), level = shot ? store.shotLevel(id) : g.level;
  const practice = !shot && level < g.floor;
  const stats = { hints: 0, misses: 0 };
  const radio = h('p', { class: `radio ${practice ? 'alert' : ''}`, role: 'status' }, shot ? W.shotIntro(level) : practice ? W.practice(g.floor) : words.blurb);
  const say = (text, tone = '') => { radio.textContent = text; radio.className = `radio ${tone}`; };
  const stage = h('div', { class: 'stage' }), tray = h('div', { class: 'tray' });
  const change = (by) => { store.setLevel(id, level + by); play(id); };

  app.replaceChildren(h('main', { class: `game game-${id}` },
    h('header', {},
      h('button', { type: 'button', class: 'button quiet', onclick: home }, W.home),
      h('h1', {}, words.name),
      shot ? h('div', { class: 'levels' }, h('span', {}, `${W.shot} · Level ${level}`)) : h('div', { class: 'levels' },
        h('button', { type: 'button', class: 'step', 'aria-label': 'Easier', disabled: level === 1, onclick: () => change(-1) }, '−'),
        h('span', {}, `Level ${level}`),
        h('button', { type: 'button', class: 'step', 'aria-label': 'Harder', disabled: level === game.levels.length, onclick: () => change(1) }, '+')),
      h('button', { type: 'button', class: 'button quiet', onclick: howTo }, 'How to play'),
      !game.noHint && h('button', { type: 'button', class: 'button quiet', onclick: () => { stats.hints++; current.hint(); } }, W.hint)),
    radio,
    h('div', { class: 'play' }, stage, tray)));

  current = game.start({
    stage, tray, level, theme, say, sfx,
    miss() { stats.misses++; sfx('wrong'); },
    win(detail = '', { title, adapt = true, earned = false } = {}) {
      sfx('win');
      const self = current;
      const r = store.record(id, { ...stats, adapt, level, shot, earned });
      const rankBefore = rankOf(id, r.bestBefore), rank = rankOf(id, r.best);
      const notes = [detail, r.gained ? W.gained(r.gained) : W.practice(r.floor),
        shot && (r.shotScored ? W.shotScored : W.shotMissed),
        r.leveledUp && W.levelUp(store.game(id).level),
        rank !== rankBefore && W.rankUp(rank, words.name)].filter(Boolean);
      const m = r.mission;
      if (m && !r.missionDone) notes.push(W.missionCount(m.done, m.goal));
      // Let him see the finished board for a moment first.
      setTimeout(() => {
        if (current !== self) return; // he already left
        modal({
          picture: r.missionDone || r.shotScored ? theme.art.vault(store.lights, VAULT_SIZE) : null,
          title: r.shotScored ? W.shot : r.missionDone ? `${W.missionDone}!` : title ?? W.wins[Math.floor(Math.random() * W.wins.length)],
          lines: notes,
          buttons: shot || r.missionDone ? [[W.home, home], [W.keepPlaying, () => play(id)]] : [[W.next, () => play(id)], [W.home, home]],
        });
      }, 700);
    },
  });

  function howTo() {
    modal({ title: words.name, lines: words.how, list: true, buttons: [['Got it', null]] });
  }
  if (!store.game(id).seen) { store.markSeen(id); howTo(); }
}

function modal({ picture, title, lines = [], list, buttons, onclose }) {
  let after = onclose;
  const d = h('dialog', { 'aria-label': title },
    picture && h('div', { class: 'picture', html: picture }),
    h('h2', {}, title),
    list ? h('ul', {}, lines.map((l) => h('li', {}, l))) : lines.map((l) => h('p', {}, l)),
    h('div', { class: 'buttons' }, buttons.map(([label, fn], i) =>
      h('button', { type: 'button', class: `button big ${i ? 'quiet' : ''}`, onclick: () => { after = fn ?? onclose; d.close(); } }, label))));
  // Escape on a keyboard does the same as the first button.
  d.addEventListener('cancel', () => { after = buttons[0][1] ?? onclose; });
  d.addEventListener('close', () => { d.remove(); after?.(); });
  document.body.append(d);
  d.showModal();
}
