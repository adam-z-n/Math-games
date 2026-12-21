// Wizard school theme. An original wizard world: keep it free of names, crests and
// characters from books or films.
import shared from './riddles.js';
import { svg, star, vaultRing, boards, withRules } from './art.js';

const rider = (c, trim) => svg('60 60', `<path d="M4 47h52" stroke="${trim}" stroke-width="5" stroke-linecap="round"/><path d="M18 47 1 38v18z" fill="${trim}"/><path d="M22 47c0-14 4-22 13-22s11 10 11 22z" fill="${c}"/><path d="M24 30 10 40l16 2z" fill="${c}"/><circle cx="37" cy="21" r="7" fill="${trim}"/><path d="M25 18h24l-9-3L34 1l-5 14z" fill="${c}"/>`);

export default {
  id: 'wizard',
  label: 'Wizard',
  world: 'Wizard School',
  cars: 'scales',

  colors: {
    night: '#552a63', deep: '#280f33', paper: '#fbf4e4', line: '#c4a9c9',
    main: '#f6c453', alert: '#e4573d', good: '#4fae84',
    tints: ['#f9dc93', '#dcc7ea', '#f6bda6', '#bfe0cf', '#c9d3f2', '#e9cfa8'],
  },

  words: {
    missions: "Today's quests",
    missionDone: 'Quest complete',
    missionCount: (done, goal) => `Quest: ${done} of ${goal} done.`,
    allDone: 'All three quests complete. New ones arrive tomorrow.',
    training: 'Classrooms',
    prizes: 'Magic trunk',
    noPrizes: 'Open the enchanted door to win your first treasure.',
    vaultHint: (left) => (left === 1 ? '1 more light opens the enchanted door' : `${left} more lights open the enchanted door`),
    ranks: ['Apprentice', 'Wizard', 'Sorcerer', 'Archmage'],
    vaultReady: 'The enchanted door is unlocked!',
    openVault: 'Open the door',
    vaultPrize: (name) => `You found the ${name}!`,
    home: 'Castle',
    keepPlaying: 'Keep practicing',
    next: 'Next one',
    hint: 'Hint',
    levelUp: (n) => `You mastered it! On to level ${n}.`,
    wins: ['Magnificent!', 'Pure magic!', 'What a spell!', 'The owls are hooting for you!', 'Wizard-level work!', 'Spellbinding!'],
  },

  games: withRules({
    cages: { name: 'Magic Carpet', blurb: 'Fill the carpet so every patch adds up', icon: boards.cages('<path d="M18 86v7M28 86v7M38 86v7M48 86v7M58 86v7M68 86v7M78 86v7M18 10V3M28 10V3M38 10V3M48 10V3M58 10V3M68 10V3M78 10V3" stroke="var(--main)" stroke-width="4"/>') },
    target: { name: 'Potion Mixer', blurb: 'Use every number to brew the target', icon: svg('96 96', '<path d="M40 4h16v10H40z" fill="var(--t5)"/><path d="M38 14h20v20H38z" fill="var(--t1)"/><circle cx="48" cy="58" r="32" fill="var(--t1)"/><path d="M17 52c10-7 20 7 31 0s21 7 31 0a32 32 0 0 1-62 0z" fill="var(--alert)"/><path d="M17 52a32 32 0 0 0 62 14V52c-10 7-20-7-31 0s-21 7-31 0z" fill="var(--alert)"/><circle cx="38" cy="68" r="6" fill="var(--main)"/><circle cx="54" cy="74" r="4" fill="var(--main)"/><circle cx="58" cy="62" r="3" fill="var(--main)"/><path d="M34 14h28" stroke="var(--deep)" stroke-width="5"/>') },
    drill: { name: 'Broom Race', blurb: 'Race your best run for 60 seconds', icon: svg('96 96', `<g transform="rotate(-20 48 50)"><path d="M30 52h60" stroke="var(--t5)" stroke-width="8" stroke-linecap="round"/><path d="M36 52 4 34c3 12 3 24 0 36z" fill="var(--main)"/><path d="M32 43v18" stroke="var(--alert)" stroke-width="7"/></g>${star(26, 20, 10)}${star(48, 12, 6, 'var(--paper)')}${star(72, 72, 8)}${star(52, 82, 5, 'var(--paper)')}`) },
    codes: { name: 'Secret Scroll', blurb: 'Solve sums to reveal the hidden words', icon: svg('96 96', '<path d="M20 16h56v64H20z" fill="var(--paper)"/><rect x="10" y="8" width="76" height="15" rx="7" fill="var(--t5)"/><rect x="10" y="73" width="76" height="15" rx="7" fill="var(--t5)"/><path d="M30 34h36M30 44h28M30 54h20" stroke="var(--deep)" stroke-width="4" stroke-linecap="round"/><circle cx="66" cy="60" r="10" fill="var(--alert)"/>') },
    machine: { name: 'Magic Mirror', blurb: "Work out the mirror's secret rule", icon: svg('96 96', `<path d="M30 80h36l8 12H22z" fill="var(--deep)"/><ellipse cx="48" cy="44" rx="34" ry="42" fill="var(--main)"/><ellipse cx="48" cy="44" rx="25" ry="33" fill="var(--t4)"/><path d="M34 46c0-12 4-19 12-24M40 56 58 28" fill="none" stroke="var(--paper)" stroke-width="5" stroke-linecap="round"/>${star(56, 56, 9, 'var(--alert)')}`) },
    pattern: { name: 'Dragon Tail', blurb: "Find the missing numbers on the dragon", icon: svg('96 96', '<path d="m18 26-6-16 16 8 2-16 14 14 8-14 6 18z" fill="var(--main)"/><path d="M6 86V48c0-20 16-30 36-30 18 0 26 8 32 15l16 7c5 3 5 17-2 19l-24 3c-6 4-10 6-14 12l-2 12z" fill="var(--good)"/><path d="M52 62c12 2 24-1 37-4" fill="none" stroke="var(--deep)" stroke-width="4" stroke-linecap="round"/><circle cx="53" cy="37" r="7" fill="var(--paper)"/><circle cx="55" cy="37" r="3.5" fill="var(--deep)"/><circle cx="83" cy="44" r="3" fill="var(--deep)"/><path d="m64 62 4 8 4-9z" fill="var(--paper)"/>') },
    pyramid: { name: 'Castle Tower', blurb: 'Every block is the two below it added up', icon: boards.pyramid('<path d="M48 18V2" stroke="var(--deep)" stroke-width="4"/><path d="M49 2h20l-6 6 6 6H49z" fill="var(--alert)"/>') },
    kakuro: { name: 'Crossed Wands', blurb: 'A crossword made of sums', icon: boards.kakuro(`<path d="M80 80 26 26M78 24 24 78" stroke="var(--t5)" stroke-width="7" stroke-linecap="round"/>${star(22, 22, 13)}${star(80, 22, 13, 'var(--alert)')}`) },
    sudoku: { name: 'Rune Stones', blurb: 'One of each number in every row, column and box', icon: boards.sudoku(`<circle cx="68" cy="68" r="22" fill="var(--deep)"/>${star(68, 68, 16)}`) },
  }, { zone: 'patch', letter: 'scroll', machine: 'mirror', car: 'scale', train: 'scales', rival: 'The pale rider' }),

  art: {
    // Wizard casting a spell under the moon
    hero: svg('420 300', `<circle cx="298" cy="112" r="98" fill="var(--main)"/><path d="M224 300V196h14v-16h12v16h14v-16h12v16h14v44h26v-70l20-34 20 34v70h20v-26h12v-14h12v14h20v86z" fill="var(--deep)" opacity=".85"/><path d="M330 196h12v20h-12z" fill="var(--main)"/>${star(40, 70, 9)}${star(172, 40, 7, 'var(--paper)')}${star(26, 180, 6, 'var(--paper)')}<path d="M64 300c4-78 24-126 74-126s70 48 74 126z" fill="var(--alert)"/><path d="m176 190 52-46 14 18-46 62z" fill="var(--alert)"/><circle cx="238" cy="150" r="12" fill="var(--t2)"/><path d="m238 152 32-46" stroke="var(--deep)" stroke-width="7" stroke-linecap="round"/><circle cx="138" cy="140" r="36" fill="var(--t2)"/><path d="M102 140c2 14 10 20 20 18 6-8 26-8 32 0 10 2 18-4 20-18 10 52-8 96-36 116-28-20-46-64-36-116z" fill="var(--paper)"/><circle cx="125" cy="134" r="4.5" fill="var(--deep)"/><circle cx="151" cy="134" r="4.5" fill="var(--deep)"/><path d="M130 150q8 5 16 0" fill="none" stroke="var(--deep)" stroke-width="3"/><path d="M80 120c14-8 28-11 34-12 4-34 14-66 46-88 4 8-2 16 4 24-2 22-2 44 0 64 8 1 20 4 32 12-34 12-82 12-116 0z" fill="var(--deep)"/><path d="M113 100c16 6 34 6 51 0v10c-16 6-36 6-52 0z" fill="var(--main)"/>${star(272, 102, 20, 'var(--paper)')}${star(302, 76, 9, 'var(--paper)')}${star(296, 128, 7, 'var(--paper)')}`),
    vault: (done, total) => vaultRing(done, total, `${star(100, 100, 46)}<path d="M100 84a10 10 0 0 1 6 18l5 20H89l5-20a10 10 0 0 1 6-18z" fill="var(--deep)"/>`),
    runner: rider('var(--alert)', 'var(--main)'),
    ghost: rider('var(--line)', 'var(--line)'),
  },

  drill: { you: 'You', ghost: 'Your best', start: 'Start flying', record: 'New record!', noGhost: 'Set your first record.' },
  machine: { feed: 'Show the mirror a number', ready: 'I know the rule', quiz: 'What comes out for these?' },

  prizes: [
    { icon: '🪄', name: 'sparkling wand' }, { icon: '🦉', name: 'wise owl' },
    { icon: '🔮', name: 'crystal ball' }, { icon: '🧹', name: 'fast broom' },
    { icon: '🐉', name: 'baby dragon' }, { icon: '📜', name: 'ancient map' },
    { icon: '🧪', name: 'giggling potion' }, { icon: '🦄', name: 'silver unicorn' },
    { icon: '🏰', name: 'secret tower' }, { icon: '🕯️', name: 'floating candle' },
    { icon: '🍄', name: 'singing mushroom' }, { icon: '🐈‍⬛', name: 'midnight cat' },
    { icon: '💎', name: 'glowing gem' }, { icon: '📖', name: 'whispering spell book' },
    { icon: '🧙', name: "grand wizard's hat" }, { icon: '👑', name: 'enchanted crown' },
  ],

  riddles: [
    { q: "What is a witch's best subject in school?", a: 'SPELLING' },
    { q: 'What do you call a witch at the beach?', a: 'A SAND WITCH' },
    { q: 'Why do dragons sleep all day?', a: 'THEY FIGHT KNIGHTS' },
    { q: 'What should you get when a dragon sneezes?', a: 'OUT OF THE WAY' },
    { q: 'What do owls say when it rains?', a: 'TOO WET TO WOO' },
    { q: 'Why was the broom late for school?', a: 'IT OVERSWEPT' },
    { q: 'What do dragons eat with their soup?', a: 'FIRECRACKERS' },
    { q: 'What do ghosts like to eat for dinner?', a: 'SPOOKETTI' },
    { q: "What happens when a frog's car breaks down?", a: 'IT GETS TOAD' },
    { q: 'What do you say when you meet two witches who are twins?', a: 'WHICH WITCH' },
    { q: 'What kind of bird is good at writing?', a: 'A PENGUIN' },
    ...shared,
  ],
};
