// Space explorer theme.
import shared from './riddles.js';
import { svg, star, vaultRing, boards, withRules } from './art.js';

const rocket = (c, flame) => svg('60 60', `<path d="M16 21h18c13 0 22 9 22 9s-9 9-22 9H16z" fill="${c}"/><path d="M24 21 12 9H8l6 14zM24 39 12 51H8l6-14z" fill="${c}"/><path d="M15 23 2 30l13 7z" fill="${flame}"/><circle cx="37" cy="30" r="5" fill="var(--deep)"/>`);

export default {
  id: 'space',
  label: 'Space explorer',
  world: 'Star Explorers',
  cars: 'pods',

  colors: {
    night: '#24358a', deep: '#0e1747', paper: '#f1f4ff', line: '#a3b0e0',
    main: '#8df0dc', alert: '#ff6b57', good: '#46b98a',
    tints: ['#ffe39c', '#c3ccf7', '#ffc2b3', '#e2c4f5', '#bff0c9', '#b5e4f7'],
  },

  words: {
    missions: "Today's missions",
    missionDone: 'Mission complete',
    missionCount: (done, goal) => `Mission: ${done} of ${goal} done.`,
    allDone: 'All three missions complete. New ones arrive tomorrow.',
    training: 'Places to explore',
    prizes: 'Space collection',
    noPrizes: 'Open the airlock to win your first discovery.',
    vaultHint: (left) => (left === 1 ? '1 more light opens the airlock' : `${left} more lights open the airlock`),
    ranks: ['Cadet', 'Pilot', 'Captain', 'Commander'],
    vaultReady: 'The airlock is unlocked!',
    openVault: 'Open the airlock',
    vaultPrize: (name) => `You found the ${name}!`,
    home: 'Space base',
    keepPlaying: 'Keep exploring',
    next: 'Next one',
    hint: 'Hint',
    levelUp: (n) => `You reached level ${n}!`,
    wins: ['Blast off!', 'Out of this world!', 'Stellar work!', 'Perfect landing!', 'You are a star!', 'Mission control is cheering!'],
  },

  games: withRules({
    cages: { name: 'Solar Panels', blurb: 'Fill the panels so every zone adds up', icon: boards.cages('<circle cx="80" cy="16" r="14" fill="var(--main)" stroke="var(--deep)" stroke-width="4"/>') },
    target: { name: 'Fuel Mixer', blurb: 'Use every number to fill the tank', icon: svg('96 96', '<path d="M38 6h20v12H38z" fill="var(--alert)"/><rect x="22" y="16" width="52" height="70" rx="14" fill="var(--t1)"/><path d="M22 46c9-6 17 6 26 0s17 6 26 0v26a14 14 0 0 1-14 14H36a14 14 0 0 1-14-14z" fill="var(--main)"/><path d="M60 28h8M60 38h8M62 58h6M62 68h6" stroke="var(--deep)" stroke-width="4"/><circle cx="40" cy="64" r="5" fill="var(--paper)"/><circle cx="50" cy="74" r="3" fill="var(--paper)"/>') },
    drill: { name: 'Asteroid Dash', blurb: 'Race your best run for 60 seconds', icon: svg('96 96', '<path d="m66 8 14 2 10 12-3 14-12 6-14-4-6-13z" fill="var(--t3)"/><circle cx="72" cy="22" r="4" fill="var(--deep)"/><circle cx="80" cy="31" r="3" fill="var(--deep)"/><path d="m12 14 10-4 8 7-2 10-10 3-8-6z" fill="var(--t3)"/><g transform="rotate(-18 40 62)"><path d="M26 50h26c16 0 28 12 28 12s-12 12-28 12H26z" fill="var(--paper)"/><path d="M36 50 20 34h-6l8 18zM36 74 20 90h-6l8-18z" fill="var(--alert)"/><path d="m25 53-21 9 21 9z" fill="var(--main)"/><circle cx="55" cy="62" r="6" fill="var(--deep)"/></g>') },
    codes: { name: 'Alien Message', blurb: 'Solve sums to read the message', icon: svg('96 96', '<path d="M30 22 20 8M66 22 76 8" stroke="var(--good)" stroke-width="5"/><circle cx="19" cy="7" r="6" fill="var(--main)"/><circle cx="77" cy="7" r="6" fill="var(--main)"/><path d="M48 14c24 0 36 14 36 31 0 22-22 43-36 43S12 67 12 45c0-17 12-31 36-31z" fill="var(--good)"/><ellipse cx="32" cy="48" rx="9" ry="14" fill="var(--deep)" transform="rotate(-24 32 48)"/><ellipse cx="64" cy="48" rx="9" ry="14" fill="var(--deep)" transform="rotate(24 64 48)"/><circle cx="34" cy="42" r="3" fill="var(--paper)"/><circle cx="66" cy="42" r="3" fill="var(--paper)"/><path d="M40 73q8 6 16 0" fill="none" stroke="var(--deep)" stroke-width="4" stroke-linecap="round"/>') },
    machine: { name: 'Teleporter', blurb: "Work out the teleporter's secret rule", icon: svg('96 96', `<path d="M24 22h48l8 52H16z" fill="var(--t3)"/><path d="M36 22h24l5 52H31z" fill="var(--paper)"/><rect x="16" y="8" width="64" height="15" rx="7" fill="var(--alert)"/><path d="M8 74h80v14H8z" fill="var(--deep)"/><path d="M16 74h64" stroke="var(--main)" stroke-width="6"/>${star(48, 48, 13, 'var(--alert)')}`) },
    pattern: { name: 'Rocket Convoy', blurb: 'Find the missing numbers in the line', icon: svg('96 96', '<path d="M26 32h28c22 0 38 16 38 16S76 64 54 64H26z" fill="var(--paper)"/><path d="M70 35c13 4 22 13 22 13s-9 9-22 13z" fill="var(--alert)"/><path d="M40 32 20 12h-8l10 22zM40 64 20 84h-8l10-22z" fill="var(--alert)"/><path d="M25 36 2 48l23 12z" fill="var(--main)"/><circle cx="54" cy="48" r="8" fill="var(--deep)"/><circle cx="54" cy="48" r="4" fill="var(--t5)"/>') },
    pyramid: { name: 'Launch Tower', blurb: 'Every block is the two below it added up', icon: boards.pyramid('<path d="M48 1c6 5 7 10 7 17H41c0-7 1-12 7-17z" fill="var(--alert)"/>') },
    kakuro: { name: 'Star Signals', blurb: 'A crossword made of sums', icon: boards.kakuro(`<path d="M48 22v30M22 48h28" stroke="var(--main)" stroke-width="4" stroke-dasharray="5 4"/>${star(48, 20, 11)}${star(21, 48, 11, 'var(--alert)')}`) },
    sudoku: { name: 'Space Station', blurb: 'One of each number in every row, column and box', icon: boards.sudoku('<circle cx="68" cy="68" r="17" fill="var(--alert)"/><ellipse cx="68" cy="68" rx="27" ry="7" fill="none" stroke="var(--main)" stroke-width="5" transform="rotate(-20 68 68)"/>') },
  }, { zone: 'zone', letter: 'message', machine: 'teleporter', car: 'pod', train: 'pods', rival: 'The pale rocket' }),

  art: {
    // Astronaut on the moon, ringed planet behind
    hero: svg('420 300', `${star(52, 60, 10)}${star(168, 26, 7, 'var(--paper)')}${star(396, 40, 9, 'var(--paper)')}${star(214, 84, 6)}${star(392, 214, 7)}<g transform="translate(-16 0)"><circle cx="304" cy="112" r="78" fill="var(--alert)"/><path d="M233 80q70 22 142-2M227 118q76 26 154 2" fill="none" stroke="var(--t2)" stroke-width="10"/><path d="M226 150c-34 22-46 38-38 46 14 14 96-16 158-62s80-78 68-88c-8-6-30 0-54 12" fill="none" stroke="var(--main)" stroke-width="13" stroke-linecap="round"/></g><path d="M0 300c40-46 110-62 200-62s170 18 220 62z" fill="var(--t1)"/><ellipse cx="292" cy="272" rx="28" ry="8" fill="var(--line)"/><ellipse cx="62" cy="284" rx="18" ry="5" fill="var(--line)"/><path d="M92 172h30v66H92zM186 172h20v66h-20z" fill="var(--line)"/><path d="M112 168h78c12 0 18 10 18 22v72h-42v-20h-30v20H94v-72c0-12 6-22 18-22z" fill="var(--paper)"/><path d="m200 178 46-42 14 15-46 54z" fill="var(--paper)"/><circle cx="257" cy="139" r="13" fill="var(--alert)"/><path d="M130 198h42v26h-42z" fill="var(--deep)"/><circle cx="141" cy="211" r="5" fill="var(--alert)"/><circle cx="156" cy="211" r="5" fill="var(--main)"/><circle cx="151" cy="122" r="58" fill="var(--paper)"/><rect x="110" y="92" width="82" height="60" rx="28" fill="var(--deep)"/><path d="M124 116c2-9 8-13 18-14" fill="none" stroke="var(--main)" stroke-width="7" stroke-linecap="round"/>`),
    vault: (done, total) => vaultRing(done, total, `<circle cx="100" cy="100" r="38" fill="var(--night)" stroke="var(--main)" stroke-width="8"/>${star(100, 100, 22)}`),
    runner: rocket('var(--alert)', 'var(--main)'),
    ghost: rocket('var(--line)', 'var(--line)'),
  },

  drill: { you: 'You', ghost: 'Your best', start: 'Start the engines', record: 'New record!', noGhost: 'Set your first record.' },
  machine: { feed: 'Send a number through', ready: 'I know the rule', quiz: 'What comes out for these?' },

  prizes: [
    { icon: '🔭', name: 'giant telescope' }, { icon: '🧑‍🚀', name: 'space suit' },
    { icon: '🌙', name: 'piece of the moon' }, { icon: '🛸', name: 'flying saucer' },
    { icon: '☄️', name: 'comet' }, { icon: '👽', name: 'alien friend' },
    { icon: '🪐', name: 'ringed planet' }, { icon: '🛰️', name: 'satellite' },
    { icon: '🚀', name: 'super rocket' }, { icon: '⭐', name: 'shooting star' },
    { icon: '🤖', name: 'robot copilot' }, { icon: '🌌', name: 'new galaxy' },
    { icon: '🧭', name: 'star compass' }, { icon: '👾', name: 'arcade alien' },
    { icon: '🌍', name: 'view of Earth' }, { icon: '🏅', name: "captain's medal" },
  ],

  riddles: [
    { q: 'How do you throw a party in space?', a: 'YOU PLANET' },
    { q: "What is an astronaut's favorite key?", a: 'THE SPACE BAR' },
    { q: 'When do astronauts eat their sandwiches?', a: 'AT LAUNCH TIME' },
    { q: 'How do you put a baby astronaut to sleep?', a: 'YOU ROCKET' },
    { q: 'What kind of star wears sunglasses?', a: 'A MOVIE STAR' },
    { q: 'What do you call a bug that lives on the moon?', a: 'A LUNA TICK' },
    { q: 'What holds the moon up in the sky?', a: 'MOONBEAMS' },
    { q: 'What songs do planets like to sing?', a: 'NEPTUNES' },
    { q: 'What has rings but no fingers?', a: 'SATURN' },
    { q: 'What do you call an alien with three eyes?', a: 'ALIIIEN' },
    { q: 'How do astronauts get clean?', a: 'A METEOR SHOWER' },
    ...shared,
  ],
};
