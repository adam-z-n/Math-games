// Secret agent theme. Everything the player sees that isn't math lives in this file:
// names, words, colors, pictures, prizes and riddles. See README.md to make another.
const svg = (box, body) => `<svg viewBox="0 0 ${box}" aria-hidden="true" focusable="false">${body}</svg>`;

export default {
  id: 'agent',
  appName: 'Agent Academy',
  shortName: 'Agent Math',

  colors: {
    night: '#0f4656',      // page background
    deep: '#08303c',       // dark panels and text on light
    paper: '#f2f7f1',      // light surfaces
    line: '#a9c4c1',       // lines on paper
    main: '#ffc233',       // main buttons, highlights
    alert: '#f0533b',      // "look again"
    good: '#2f9e77',       // solved
    // Soft tints: number cages, game tiles
    tints: ['#ffe09a', '#b9e0da', '#f7bfae', '#d5c6e6', '#cfe3a4', '#bcd3f0'],
  },

  words: {
    missions: "Today's missions",
    missionDone: 'Mission complete',
    allDone: 'All three missions complete. New ones arrive tomorrow.',
    training: 'Training rooms',
    prizes: 'Gadget locker',
    noPrizes: 'Open the vault to win your first gadget.',
    vaultHint: (left) => (left === 1 ? '1 more mission opens the vault' : `${left} more missions open the vault`),
    vaultReady: 'The vault is unlocked!',
    openVault: 'Open the vault',
    vaultPrize: (name) => `You found the ${name}!`,
    home: 'Headquarters',
    keepPlaying: 'Keep training',
    next: 'Next one',
    hint: 'Hint',
    levelUp: (n) => `Promoted to level ${n}!`,
    wins: ['Cracked it!', 'Nice work, agent!', 'Case closed!', 'Sharp thinking!', 'Top secret skills!', 'You did it!'],
  },

  games: {
    cages: {
      name: 'Laser Grid', blurb: 'Fill the grid so every zone adds up',
      how: ['Every row and every column uses each number once.', 'The corner of each zone shows a target. 6+ means the zone adds to 6. 2− means big minus small makes 2.', 'Use Notes to write small maybe-numbers.'],
      icon: svg('96 96', `<path d="M14 14h68v68H14z" fill="var(--paper)"/><path d="M14 14h45v23H14z" fill="var(--t0)"/><path d="M59 14h23v46H59z" fill="var(--t2)"/><path d="M14 37h22v45H14z" fill="var(--t1)"/><path d="M36 37h23v45H36z" fill="var(--t3)"/><path d="M14 14h68v68H14zM14 37h45M36 37v45M59 14v68M59 60h23" fill="none" stroke="var(--deep)" stroke-width="5"/><path d="M4 48h88" stroke="var(--alert)" stroke-width="4"/>`),
    },
    target: {
      name: 'Safe Cracker', blurb: 'Use every number to hit the target',
      how: ['Tap a number, tap a sign, then tap another number. They join into one.', 'Use every number. The last one left must match the target.', 'Undo as much as you want.'],
      icon: svg('96 96', `<path d="M10 12h76v70H10z" fill="var(--t1)"/><path d="M18 82h14v8H18zM64 82h14v8H64z" fill="var(--deep)"/><circle cx="48" cy="47" r="25" fill="var(--deep)"/><circle cx="48" cy="47" r="17" fill="var(--main)"/><path d="M48 47V33" stroke="var(--deep)" stroke-width="5"/><path d="M48 18v6M48 70v6M19 47h6M71 47h6" stroke="var(--deep)" stroke-width="4"/>`),
    },
    drill: {
      name: 'Rooftop Chase', blurb: 'Race your best run for 60 seconds',
      how: ['Type the answer. Every right answer moves you ahead.', 'You have 60 seconds.', 'The shadow is your own best run. Try to beat it!'],
      icon: svg('96 96', `<path d="M4 62h36v28H4zM54 50h38v40H54z" fill="var(--deep)"/><path d="M12 70h7v7h-7zM26 70h7v7h-7zM62 58h8v8h-8zM77 58h8v8h-8zM62 72h8v8h-8z" fill="var(--main)"/><g stroke="var(--alert)" stroke-width="7" stroke-linecap="round" fill="none"><path d="M50 20 40 38l12 6-6 14M40 38 26 46M47 25l13 7M46 25 34 24"/></g><circle cx="55" cy="13" r="7" fill="var(--alert)"/>`),
    },
    codes: {
      name: 'Codebreaker', blurb: 'Solve sums to reveal the secret answer',
      how: ['Each letter hides behind a sum.', 'Solve the sum and the letter appears in the message.', 'Break the whole code to get the joke.'],
      icon: svg('96 96', `<path d="M8 26h80v50H8z" fill="var(--paper)"/><path d="m8 26 40 28 40-28" fill="none" stroke="var(--deep)" stroke-width="5"/><path d="M8 26h80v50H8z" fill="none" stroke="var(--deep)" stroke-width="5"/><circle cx="48" cy="56" r="14" fill="var(--alert)"/><path d="M48 50a4 4 0 0 1 2 7l2 6h-8l2-6a4 4 0 0 1 2-7z" fill="var(--paper)"/>`),
    },
    machine: {
      name: 'Gadget Lab', blurb: "Work out the machine's secret rule",
      how: ['A number goes in and comes out changed.', 'Feed it numbers until you spot the rule.', 'Then say what comes out for three new numbers.'],
      icon: svg('96 96', `<path d="M22 28h52v46H22z" fill="var(--t3)"/><path d="M4 44h18v14H4zM74 44h18v14H74z" fill="var(--deep)"/><path d="M36 28V14h24v14" fill="var(--main)"/><circle cx="48" cy="51" r="14" fill="var(--deep)"/><circle cx="48" cy="51" r="5" fill="var(--main)"/><path d="M28 74h8v12h-8zM60 74h8v12h-8z" fill="var(--deep)"/>`),
    },
    pattern: {
      name: 'Night Train', blurb: 'Find the missing numbers on the train',
      how: ['The numbers on the cars follow a pattern.', 'Work out what goes on the empty cars.', 'Look at how much the numbers jump each time.'],
      icon: svg('96 96', `<path d="M4 34h36v34H4z" fill="var(--t1)"/><path d="M48 34h24V20h16v48H48z" fill="var(--alert)"/><path d="M40 60h8v5h-8z" fill="var(--deep)"/><path d="M76 26h8v10h-8z" fill="var(--main)"/><path d="M52 14h9v20h-9z" fill="var(--deep)"/><g fill="var(--deep)"><circle cx="14" cy="72" r="8"/><circle cx="31" cy="72" r="8"/><circle cx="57" cy="72" r="8"/><circle cx="78" cy="72" r="8"/></g>`),
    },
    pyramid: {
      name: 'Pyramid Heist', blurb: 'Every block is the two below it added up',
      how: ['Each block equals the two blocks under it added together.', 'Fill in the empty blocks.', 'If you know the top and one side, subtract to find the other.'],
      icon: svg('96 96', `<path d="M36 14h24v22H36z" fill="var(--main)"/><path d="M23 38h24v22H23z" fill="var(--t0)"/><path d="M49 38h24v22H49z" fill="var(--t2)"/><path d="M10 62h24v22H10z" fill="var(--t2)"/><path d="M36 62h24v22H36z" fill="var(--t0)"/><path d="M62 62h24v22H62z" fill="var(--main)"/>`),
    },
    kakuro: {
      name: 'Crossed Wires', blurb: 'A crossword made of sums',
      how: ['The dark squares show what a line adds up to, across or down.', "A number can't repeat in the same line.", 'Start where there are only one or two ways to make the sum.'],
      icon: svg('96 96', `<path d="M10 10h76v76H10z" fill="var(--paper)"/><path d="M10 10h25v76H10zM10 10h76v25H10z" fill="var(--deep)"/><path d="M61 61h25v25H61z" fill="var(--deep)"/><path d="M35 60.5h51M60.5 35v51" stroke="var(--deep)" stroke-width="4"/><path d="M48 14v38h32" fill="none" stroke="var(--alert)" stroke-width="5"/><path d="M14 48h34v32" fill="none" stroke="var(--main)" stroke-width="5"/>`),
    },
  },

  art: {
    // Home screen scene: agent in a searchlight
    hero: svg('420 300', `<path d="M0 0h420v300H0z" fill="none"/><path d="M420 0 60 300h270z" fill="var(--main)"/><ellipse cx="196" cy="286" rx="136" ry="14" fill="var(--deep)" opacity=".35"/><g fill="var(--deep)"><path d="M128 284c2-62 14-104 44-116l24-9 24 9c30 12 42 54 44 116h-46l-6-56-4 56z"/><path d="M168 116h56v28c0 18-13 32-28 32s-28-14-28-32z"/><path d="M130 112c20-7 32-10 36-13 4-22 10-41 18-44 6-2 8 3 13 3s8-5 14-3c8 3 13 22 16 44 4 3 16 6 35 13 3 8-29 13-66 13s-69-5-66-13z"/><path d="m252 196 48 36-10 14-50-26z"/></g><path d="M165 98c20 6 43 6 63 0l1 9c-20 6-45 6-65 0z" fill="var(--alert)"/><path d="M174 124h19v11h-19zM199 124h19v11h-19zM192 127h8v3h-8z" fill="var(--paper)"/><path d="m178 170 18 22 18-22 6 5-15 34h-18l-15-34z" fill="var(--paper)"/><path d="m191 188 5 6 5-6 3 8-8 34-8-34z" fill="var(--alert)"/><path d="M280 226h56v42h-56z" fill="var(--alert)"/><path d="M296 226v-9h24v9" fill="none" stroke="var(--alert)" stroke-width="6"/><path d="M302 240h12v10h-12z" fill="var(--main)"/>`),
    // Progress prize: a vault door whose lights come on
    vault: (done, total) => {
      const lights = Array.from({ length: total }, (_, i) => {
        const a = (i / total) * 2 * Math.PI - Math.PI / 2;
        return `<circle cx="${(100 + 78 * Math.cos(a)).toFixed(1)}" cy="${(100 + 78 * Math.sin(a)).toFixed(1)}" r="9" fill="var(${i < done ? '--main' : '--deep'})"/>`;
      }).join('');
      return svg('200 200', `<circle cx="100" cy="100" r="98" fill="var(--t1)"/>${lights}<circle cx="100" cy="100" r="56" fill="var(--deep)"/><g transform="rotate(${done * (360 / total)} 100 100)" stroke="var(--main)" stroke-width="10" stroke-linecap="round"><path d="M100 60v80M65 80l70 40M65 120l70-40"/></g><circle cx="100" cy="100" r="16" fill="var(--main)"/>`);
    },
    runner: svg('60 60', `<g stroke="var(--alert)" stroke-width="7" stroke-linecap="round" fill="none"><path d="M33 20 24 36l12 6-6 14M24 36 9 44M31 24l13 7M30 24 17 23"/></g><circle cx="38" cy="11" r="7" fill="var(--alert)"/>`),
    ghost: svg('60 60', `<g stroke="var(--line)" stroke-width="7" stroke-linecap="round" fill="none"><path d="M33 20 24 36l12 6-6 14M24 36 9 44M31 24l13 7M30 24 17 23"/></g><circle cx="38" cy="11" r="7" fill="var(--line)"/>`),
  },

  drill: { you: 'You', ghost: 'Your best', start: 'Start the chase', record: 'New record!', noGhost: 'Set your first record.' },
  machine: { feed: 'Feed the machine a number', ready: 'I know the rule', quiz: 'What comes out for these?' },

  prizes: [
    { icon: '🕶️', name: 'night-vision glasses' }, { icon: '🔦', name: 'laser flashlight' },
    { icon: '⌚', name: 'radio watch' }, { icon: '🧲', name: 'mega magnet' },
    { icon: '🎧', name: 'super-hearing headphones' }, { icon: '🖊️', name: 'invisible-ink pen' },
    { icon: '🪝', name: 'grappling hook' }, { icon: '🛹', name: 'rocket skateboard' },
    { icon: '🥸', name: 'master disguise' }, { icon: '🤖', name: 'robot helper' },
    { icon: '🚁', name: 'pocket helicopter' }, { icon: '🚤', name: 'turbo speedboat' },
    { icon: '🪂', name: 'stealth parachute' }, { icon: '🗝️', name: 'skeleton key' },
    { icon: '🛰️', name: 'spy satellite' }, { icon: '🏎️', name: 'agent supercar' },
  ],

  // Answers: capital letters and spaces only, at most 10 different letters.
  riddles: [
    { q: 'What do you call a sleeping spy?', a: 'UNDERCOVER' },
    { q: "What are a spy's favorite shoes?", a: 'SNEAKERS' },
    { q: "What has lots of keys but can't open a door?", a: 'A PIANO' },
    { q: "What has hands but can't clap?", a: 'A CLOCK' },
    { q: 'What gets wetter the more it dries?', a: 'A TOWEL' },
    { q: 'What goes up but never comes down?', a: 'YOUR AGE' },
    { q: 'What has a neck but no head?', a: 'A BOTTLE' },
    { q: "What has teeth but can't bite?", a: 'A COMB' },
    { q: 'What is full of holes but still holds water?', a: 'A SPONGE' },
    { q: 'What can you catch but never throw?', a: 'A COLD' },
    { q: 'What do you call a bear with no teeth?', a: 'A GUMMY BEAR' },
    { q: "What is a cat's favorite color?", a: 'PURPLE' },
    { q: "What do you call cheese that isn't yours?", a: 'NACHO CHEESE' },
    { q: "What is a snake's favorite subject?", a: 'HISSTORY' },
    { q: 'Why was six afraid of seven?', a: 'SEVEN ATE NINE' },
    { q: 'What did zero say to eight?', a: 'NICE BELT' },
    { q: "What has one eye but can't see?", a: 'A NEEDLE' },
    { q: 'What building has the most stories?', a: 'THE LIBRARY' },
    { q: 'What has four wheels and flies?', a: 'A GARBAGE TRUCK' },
    { q: 'What gets bigger the more you take away?', a: 'A HOLE' },
    { q: 'What fruit is always sad?', a: 'BLUEBERRY' },
    { q: 'What do you call a sleeping dinosaur?', a: 'A DINO SNORE' },
    { q: 'What kind of room has no doors or windows?', a: 'A MUSHROOM' },
    { q: 'What animal needs to wear a wig?', a: 'A BALD EAGLE' },
    { q: 'What kind of tree fits in your hand?', a: 'A PALM TREE' },
    { q: 'What follows you all day but hides in the dark?', a: 'YOUR SHADOW' },
    { q: 'What can you break without touching it?', a: 'A PROMISE' },
    { q: 'What breaks as soon as you say its name?', a: 'SILENCE' },
    { q: 'What travels the world but stays in a corner?', a: 'A STAMP' },
    { q: 'What runs all day but never walks?', a: 'A RIVER' },
    { q: 'What can you hear but never see?', a: 'AN ECHO' },
    { q: 'What is yours, but other people use it more?', a: 'YOUR NAME' },
    { q: 'What do you get when a snowman meets a vampire?', a: 'FROSTBITE' },
    { q: 'What do you call a dog who does magic?', a: 'LABRACADABRADOR' },
    { q: 'What kind of cup is no good for drinking?', a: 'A CUPCAKE' },
  ],
};
