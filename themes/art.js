// Drawing helpers and instructions shared by the themes.
export const svg = (box, body) => `<svg viewBox="0 0 ${box}" aria-hidden="true" focusable="false">${body}</svg>`;

// Round door with one light per finished mission. `center` is the theme's own middle.
export function vaultRing(done, total, center) {
  const lights = Array.from({ length: total }, (_, i) => {
    const a = (i / total) * 2 * Math.PI - Math.PI / 2;
    return `<circle cx="${(100 + 78 * Math.cos(a)).toFixed(1)}" cy="${(100 + 78 * Math.sin(a)).toFixed(1)}" r="9" fill="var(${i < done ? '--main' : '--deep'})"/>`;
  }).join('');
  return svg('200 200', `<circle cx="100" cy="100" r="98" fill="var(--t1)"/>${lights}<circle cx="100" cy="100" r="56" fill="var(--deep)"/>${center}`);
}

// Five-pointed star
export const star = (x, y, r, fill = 'var(--main)') => `<path d="${Array.from({ length: 10 }, (_, i) => {
  const a = (i * Math.PI) / 5 - Math.PI / 2, d = i % 2 ? r * 0.45 : r;
  return `${i ? 'L' : 'M'}${(x + d * Math.cos(a)).toFixed(1)} ${(y + d * Math.sin(a)).toFixed(1)}`;
}).join('')}z" fill="${fill}"/>`;

// Puzzle-board icons. `extra` adds the theme's own touch on top.
export const boards = {
  cages: (extra = '') => svg('96 96', `<path d="M14 14h68v68H14z" fill="var(--paper)"/><path d="M14 14h45v23H14z" fill="var(--t0)"/><path d="M59 14h23v46H59z" fill="var(--t2)"/><path d="M14 37h22v45H14z" fill="var(--t1)"/><path d="M36 37h23v45H36z" fill="var(--t3)"/><path d="M14 14h68v68H14zM14 37h45M36 37v45M59 14v68M59 60h23" fill="none" stroke="var(--deep)" stroke-width="5"/>${extra}`),
  pyramid: (extra = '') => svg('96 96', `<path d="M36 18h24v21H36z" fill="var(--main)"/><path d="M23 41h24v21H23z" fill="var(--t0)"/><path d="M49 41h24v21H49z" fill="var(--t2)"/><path d="M10 64h24v21H10z" fill="var(--t2)"/><path d="M36 64h24v21H36z" fill="var(--t0)"/><path d="M62 64h24v21H62z" fill="var(--main)"/>${extra}`),
  kakuro: (extra = '') => svg('96 96', `<path d="M10 10h76v76H10z" fill="var(--paper)"/><path d="M10 10h25v76H10zM10 10h76v25H10z" fill="var(--deep)"/><path d="M61 61h25v25H61z" fill="var(--deep)"/><path d="M35 60.5h51M60.5 35v51" stroke="var(--deep)" stroke-width="4"/>${extra}`),
  sudoku: (extra = '') => svg('96 96', `<path d="M10 10h64v64H10z" fill="var(--paper)"/><path d="M42 10h32v32H42zM10 42h32v32H10z" fill="var(--t1)"/><path d="M10 10h64v64H10zM42 10v64M10 42h64" fill="none" stroke="var(--deep)" stroke-width="5"/><path d="M26 12v60M58 12v60M12 26h60M12 58h60" stroke="var(--deep)" stroke-width="2"/>${extra}`),
};

// Adds the how-to-play text to a theme's games, using that theme's own words for things.
export function withRules(games, { zone, letter, machine, car, train, rival }) {
  const rules = {
    cages: ['Every row and every column uses each number once.', `The corner of each ${zone} shows a target. 6+ means the ${zone} adds to 6. 2− means big minus small makes 2.`, 'Use Notes to write small maybe-numbers.'],
    target: ['Tap a number, tap a sign, then tap another number. They join into one.', 'Use every number. The last one left must match the target.', 'Undo as much as you want.'],
    drill: ['Type the answer. Every right answer moves you ahead.', 'You have 60 seconds.', `${rival} is your own best run. Try to beat it!`],
    codes: ['Each letter hides behind a sum.', `Solve the sum and the letter appears in the ${letter}.`, 'Find every letter to get the joke.'],
    machine: [`A number goes into the ${machine} and comes out changed.`, 'Try numbers until you spot the rule.', 'Then say what comes out for three new numbers.'],
    pattern: [`The numbers on the ${train} follow a pattern.`, `Work out what goes in each empty ${car}.`, 'Look at how much the numbers jump each time.'],
    pyramid: ['Each block equals the two blocks under it added together.', 'Fill in the empty blocks.', 'If you know the top and one side, subtract to find the other.'],
    kakuro: ['The dark squares show what a line adds up to, across or down.', "A number can't repeat in the same line.", 'Start where there are only one or two ways to make the sum.'],
    sudoku: ['Each row uses every number once. So does each column, and each box with thick edges.', 'Tap a square to light up everything it has to get along with.', "You never have to guess. There's always a square you can be sure about.", 'Use Notes to write small maybe-numbers.'],
  };
  return Object.fromEntries(Object.entries(games).map(([id, g]) => [id, { how: rules[id], ...g }]));
}
