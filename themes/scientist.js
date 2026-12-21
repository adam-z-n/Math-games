// Scientist theme.
import shared from './riddles.js';
import { svg, vaultRing, boards, withRules } from './art.js';

const robot = (c, trim) => svg('60 60', `<path d="M33 12V4" stroke="${c}" stroke-width="4"/><circle cx="33" cy="4" r="4" fill="${trim}"/><rect x="18" y="11" width="30" height="19" rx="5" fill="${c}"/><circle cx="33" cy="20" r="4" fill="var(--deep)"/><circle cx="42" cy="20" r="4" fill="var(--deep)"/><rect x="14" y="32" width="32" height="16" rx="4" fill="${c}"/><path d="M46 38h9" stroke="${trim}" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="50" r="8" fill="${trim}"/><circle cx="41" cy="50" r="8" fill="${trim}"/><circle cx="20" cy="50" r="3" fill="var(--deep)"/><circle cx="41" cy="50" r="3" fill="var(--deep)"/>`);
const atom = (x, y, r, w, c = 'var(--main)', core = 'var(--alert)') => `<g fill="none" stroke="${c}" stroke-width="${w}">${[0, 60, 120].map((a) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="${r * 0.2}" fill="${core}"/>`;

export default {
  id: 'scientist',
  label: 'Scientist',
  world: 'Discovery Lab',
  cars: 'tubes',

  colors: {
    night: '#3a6b25', deep: '#17330f', paper: '#f6fbef', line: '#adc79b',
    main: '#ffe45e', alert: '#e8553f', good: '#3fb0a5',
    tints: ['#ffeea6', '#cbe8b5', '#fbc4b4', '#b9e3ea', '#dccdf2', '#f5d3a0'],
  },

  words: {
    missions: "Today's experiments",
    missionDone: 'Experiment complete',
    missionCount: (done, goal) => `Experiment: ${done} of ${goal} done.`,
    allDone: 'All three experiments complete. New ones arrive tomorrow.',
    training: 'Lab stations',
    prizes: 'Discovery shelf',
    noPrizes: 'Power up the reactor to make your first discovery.',
    vaultHint: (left) => (left === 1 ? '1 more light powers up the reactor' : `${left} more lights power up the reactor`),
    ranks: ['Lab Helper', 'Scientist', 'Professor', 'Genius'],
    vaultReady: 'The reactor is fully powered!',
    openVault: 'Start the reactor',
    vaultPrize: (name) => `You discovered the ${name}!`,
    home: 'Lab',
    keepPlaying: 'Keep testing',
    next: 'Next one',
    hint: 'Hint',
    levelUp: (n) => `Breakthrough! You reached level ${n}.`,
    wins: ['Eureka!', 'Great discovery!', 'It works!', 'Brilliant thinking!', 'Your experiment was a success!', 'Genius!'],
  },

  games: withRules({
    cages: { name: 'Crystal Grid', blurb: 'Fill the grid so every crystal adds up', icon: boards.cages('<path d="M66 6h20l8 10-18 20-18-20z" fill="var(--good)" stroke="var(--deep)" stroke-width="4" stroke-linejoin="round"/>') },
    target: { name: 'Lab Mixer', blurb: 'Use every number to hit the target', icon: svg('96 96', '<path d="M38 10h20v26l24 40c4 7-1 12-7 12H21c-6 0-11-5-7-12l24-40z" fill="var(--paper)"/><path d="m29 52 38 0 15 24c4 7-1 12-7 12H21c-6 0-11-5-7-12z" fill="var(--good)"/><path d="M32 10h32" stroke="var(--deep)" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="70" r="6" fill="var(--main)"/><circle cx="56" cy="62" r="4" fill="var(--main)"/><circle cx="60" cy="77" r="5" fill="var(--main)"/>') },
    drill: { name: 'Robot Race', blurb: 'Race your best run for 60 seconds', icon: svg('96 96', '<path d="M52 18V8" stroke="var(--t3)" stroke-width="5"/><circle cx="52" cy="7" r="6" fill="var(--alert)"/><rect x="30" y="17" width="46" height="29" rx="7" fill="var(--t3)"/><circle cx="50" cy="31" r="6" fill="var(--deep)"/><circle cx="65" cy="31" r="6" fill="var(--deep)"/><rect x="26" y="50" width="48" height="24" rx="5" fill="var(--t3)"/><path d="M74 60h14" stroke="var(--alert)" stroke-width="7" stroke-linecap="round"/><circle cx="36" cy="78" r="12" fill="var(--main)"/><circle cx="66" cy="78" r="12" fill="var(--main)"/><circle cx="36" cy="78" r="4" fill="var(--deep)"/><circle cx="66" cy="78" r="4" fill="var(--deep)"/><path d="M4 40h16M2 54h14M6 68h10" stroke="var(--paper)" stroke-width="5" stroke-linecap="round"/>') },
    codes: { name: 'Lab Notebook', blurb: 'Solve sums to read the secret notes', icon: svg('96 96', '<rect x="18" y="8" width="62" height="80" rx="5" fill="var(--alert)"/><path d="M32 8h43a5 5 0 0 1 5 5v70a5 5 0 0 1-5 5H32z" fill="var(--paper)"/><path d="M12 22h14M12 38h14M12 54h14M12 70h14" stroke="var(--deep)" stroke-width="5" stroke-linecap="round"/><path d="M46 36c0-14 21-14 21 0 0 9-10 9-10 19" fill="none" stroke="var(--deep)" stroke-width="7" stroke-linecap="round"/><circle cx="57" cy="69" r="5" fill="var(--deep)"/>') },
    machine: { name: 'Idea Machine', blurb: "Work out the machine's secret rule", icon: svg('96 96', '<path d="M38 32h20v-6c6-4 8-8 8-12a18 18 0 0 0-36 0c0 4 2 8 8 12z" transform="translate(0 4)" fill="var(--main)"/><path d="M14 38h68v44H14z" fill="var(--t3)"/><path d="M2 52h12v14H2zM82 52h12v14H82zM24 82h12v10H24zM60 82h12v10H60z" fill="var(--deep)"/><circle cx="48" cy="60" r="16" fill="var(--deep)"/><path d="M48 48v24M36 60h24M40 52l16 16M56 52 40 68" stroke="var(--main)" stroke-width="4"/><circle cx="24" cy="48" r="4" fill="var(--alert)"/><circle cx="72" cy="48" r="4" fill="var(--good)"/>') },
    pattern: { name: 'Test Tubes', blurb: 'Find the missing numbers in the rack', icon: svg('96 96', '<path d="M18 14h16v56a8 8 0 0 1-16 0zM40 14h16v56a8 8 0 0 1-16 0zM62 14h16v56a8 8 0 0 1-16 0z" fill="var(--paper)"/><path d="M18 50h16v20a8 8 0 0 1-16 0z" fill="var(--alert)"/><path d="M40 38h16v32a8 8 0 0 1-16 0z" fill="var(--main)"/><path d="M62 26h16v44a8 8 0 0 1-16 0z" fill="var(--good)"/><path d="M8 28h80v8H8zM8 84h80v7H8zM8 28h7v60H8zM81 28h7v60h-7z" fill="var(--deep)"/>') },
    pyramid: { name: 'Rock Layers', blurb: 'Every block is the two below it added up', icon: boards.pyramid('<path d="M48 75c0-3 5-3 5 1s-9 5-10-1 5-9 10-8" fill="none" stroke="var(--deep)" stroke-width="3" stroke-linecap="round"/><path d="m16 80 5-10 7 10z" fill="var(--deep)"/>') },
    kakuro: { name: 'Circuit Board', blurb: 'A crossword made of sums', icon: boards.kakuro('<path d="M48 22v26h30" fill="none" stroke="var(--alert)" stroke-width="5"/><path d="M22 48h26v30" fill="none" stroke="var(--good)" stroke-width="5"/><g fill="var(--main)"><circle cx="48" cy="21" r="7"/><circle cx="21" cy="48" r="7"/><circle cx="79" cy="48" r="7"/><circle cx="48" cy="79" r="7"/></g>') },
    sudoku: { name: 'Element Table', blurb: 'One of each number in every row, column and box', icon: boards.sudoku(`<circle cx="68" cy="68" r="25" fill="var(--deep)"/>${atom(68, 68, 21, 3.5)}`) },
  }, { zone: 'crystal', letter: 'notebook', machine: 'machine', car: 'tube', train: 'test tubes', rival: 'The pale robot' }),

  art: {
    // Scientist with a bubbling flask
    hero: svg('420 300', `<circle cx="280" cy="150" r="136" fill="var(--t1)"/><g opacity=".5">${atom(330, 92, 56, 7, 'var(--night)', 'var(--night)')}</g><path d="M60 300c2-66 20-106 76-106s74 40 78 106z" fill="var(--paper)"/><path d="m112 196 25 40 25-40z" fill="var(--alert)"/><path d="m112 194 25 42-10 64h-18zM162 194l-25 42 10 64h18z" fill="var(--paper)" stroke="var(--line)" stroke-width="4" stroke-linejoin="round"/><path d="M82 262h28v26H82z" fill="none" stroke="var(--line)" stroke-width="4"/><path d="M90 250v24" stroke="var(--alert)" stroke-width="5"/><path d="m176 214 66-22 10 24-62 40z" fill="var(--paper)"/><circle cx="252" cy="202" r="14" fill="var(--t5)"/><path d="M80 128c-20-4-26-26-10-34-12-20 10-36 26-28 4-22 34-26 44-10 14-14 40-6 40 14 20-4 30 20 16 32 14 12 2 30-14 28z" fill="var(--paper)"/><path d="M96 118c0-26 16-40 41-40s41 14 41 40v18c0 30-18 50-41 50s-41-20-41-50z" fill="var(--t5)"/><path d="M88 116h98" stroke="var(--deep)" stroke-width="8"/><circle cx="117" cy="118" r="19" fill="var(--main)" stroke="var(--deep)" stroke-width="7"/><circle cx="158" cy="118" r="19" fill="var(--main)" stroke="var(--deep)" stroke-width="7"/><circle cx="121" cy="118" r="5" fill="var(--deep)"/><circle cx="162" cy="118" r="5" fill="var(--deep)"/><path d="M122 156q15 14 30 0" fill="none" stroke="var(--deep)" stroke-width="5" stroke-linecap="round"/><path d="M256 128h26v36l32 56c5 10-2 18-10 18h-70c-8 0-15-8-10-18l32-56z" fill="var(--paper)"/><path d="m244 186 50 0 20 34c5 10-2 18-10 18h-70c-8 0-15-8-10-18z" fill="var(--good)"/><path d="M248 128h42" stroke="var(--deep)" stroke-width="9" stroke-linecap="round"/><circle cx="256" cy="214" r="8" fill="var(--main)"/><circle cx="280" cy="202" r="6" fill="var(--main)"/><circle cx="290" cy="222" r="7" fill="var(--main)"/><circle cx="268" cy="104" r="10" fill="var(--good)"/><circle cx="284" cy="80" r="7" fill="var(--good)"/><circle cx="262" cy="64" r="12" fill="var(--good)"/><circle cx="282" cy="38" r="8" fill="var(--good)"/>`),
    vault: (done, total) => vaultRing(done, total, `<g transform="rotate(${done * (360 / total)} 100 100)">${atom(100, 100, 46, 6)}</g>`),
    runner: robot('var(--alert)', 'var(--main)'),
    ghost: robot('var(--line)', 'var(--line)'),
  },

  drill: { you: 'You', ghost: 'Your best', start: 'Start the robots', record: 'New record!', noGhost: 'Set your first record.' },
  machine: { feed: 'Test a number', ready: 'I know the rule', quiz: 'What comes out for these?' },

  prizes: [
    { icon: '🔬', name: 'mega microscope' }, { icon: '🧲', name: 'mega magnet' },
    { icon: '🦖', name: 'dinosaur fossil' }, { icon: '🧪', name: 'color-changing potion' },
    { icon: '🤖', name: 'robot assistant' }, { icon: '🌋', name: 'mini volcano' },
    { icon: '💡', name: 'bright idea' }, { icon: '🧬', name: 'DNA model' },
    { icon: '🦠', name: 'friendly germ' }, { icon: '🔋', name: 'super battery' },
    { icon: '🪲', name: 'golden beetle' }, { icon: '🌱', name: 'giant plant' },
    { icon: '⚙️', name: 'perfect gear' }, { icon: '🧠', name: 'model brain' },
    { icon: '🌈', name: 'bottled rainbow' }, { icon: '🏆', name: 'science prize' },
  ],

  riddles: [
    { q: 'What do clouds wear under their clothes?', a: 'THUNDERWEAR' },
    { q: 'What did one volcano say to the other?', a: 'I LAVA YOU' },
    { q: 'What kind of dog does a scientist have?', a: 'A LAB' },
    { q: 'What do you call a dinosaur who is a bad driver?', a: 'T WRECKS' },
    { q: 'How do trees use the computer?', a: 'THEY LOG IN' },
    { q: 'Where do bad rainbows go?', a: 'TO A PRISM' },
    { q: 'What music do rock scientists like?', a: 'ROCK AND ROLL' },
    { q: 'What has a heart that never beats?', a: 'AN ARTICHOKE' },
    { q: 'What do you get from a nervous cow?', a: 'A MILKSHAKE' },
    { q: 'What kind of flower grows on your face?', a: 'TULIPS' },
    { q: 'What is the funniest bone in your body?', a: 'THE HUMERUS' },
    { q: 'What do robots wear in the snow?', a: 'ROBOOTS' },
    ...shared,
  ],
};
