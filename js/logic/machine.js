// A hidden rule: out = in × mul + add.
import { int, pick, shuffle } from './rng.js';

const MAKERS = [
  (r) => ({ mul: 1, add: int(r, 2, 10) }),
  (r) => ({ mul: 1, add: pick(r, [-1, 1]) * int(r, 2, 12) }),
  (r) => (r() < 0.4 ? { mul: 2, add: 0 } : { mul: 1, add: pick(r, [-1, 1]) * int(r, 11, 30) }),
  (r) => ({ mul: pick(r, [2, 3, 4, 5, 10]), add: 0 }),
  (r) => ({ mul: 2, add: pick(r, [-1, 1]) * int(r, 1, 5) }),
  (r) => ({ mul: pick(r, [3, 4, 5]), add: pick(r, [-1, 1]) * int(r, 1, 5) }),
];
export const LEVELS = MAKERS;

export const run = (rule, x) => x * rule.mul + rule.add;

export function describe({ mul, add }) {
  const step = add > 0 ? `add ${add}` : `take away ${-add}`;
  if (mul === 1) return step;
  const times = mul === 2 ? 'double it' : `times ${mul}`;
  return add ? `${times}, then ${step}` : times;
}

export function generate(level, r = Math.random) {
  const rule = MAKERS[level - 1](r);
  // Start inputs high enough that nothing goes below zero.
  const first = Math.max(1, Math.ceil(-rule.add / rule.mul));
  // Multiplying rules use smaller numbers so the last three stay friendly.
  const [chipCount, quizSpan] = rule.mul > 2 ? [7, 5] : [10, 10];
  const chips = Array.from({ length: chipCount }, (_, i) => first + i);
  const examples = shuffle(r, chips.slice(0, 7)).slice(0, 2);
  const quiz = shuffle(r, Array.from({ length: quizSpan }, (_, i) => first + chipCount + i)).slice(0, 3);
  return { rule, chips, examples, quiz };
}
