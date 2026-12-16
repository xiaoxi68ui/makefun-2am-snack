// Pickle-Cheese Tortilla Crisp - make.fun entry.
// Author: xiaoxi68ui
// Node 22, standard library only. Writes the entry text
// to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt
// in the grader.
//
// The bounty: a three-ingredient 2 AM snack recipe,
// 1-600 characters, judged on craving, speed and
// late-night realism, then clarity and charm.
//
// Five candidates drafted, four crowded motifs killed:
// 1. Instant noodles, egg, chili oil - the first idea
//    every entrant has; median version of a known snack.
// 2. Peanut-butter banana toast - sweet, soft, no
//    contrast, and it reads like breakfast, not 2 AM.
// 3. Microwave mug brownie - cocoa, sugar and flour
//    need measuring while half asleep, plus a mug to wash.
// 4. Plain cheese quesadilla - craveable but forgettable;
//    nothing in it could only happen at 2 AM.
// 5. Kept: a pickle-cheese tortilla crisp. Exactly
//    three fridge staples, one dry pan, no oil, no
//    chopping. The pickle brine steams the cheese
//    molten while the tortilla spots and crisps, so
//    every bite is salty, tangy, fatty and crunchy -
//    the four things a 2 AM brain actually wants.
//    Precise counts and seconds make it followable
//    half-awake, and the title carries the method,
//    the time and the one-pan promise.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = [
  'Pickle-Cheese Tortilla Crisp (3 minutes, one pan)',
  'You need: 1 flour tortilla, 1 slice of cheese,',
  '6 dill pickle chips.',
  'Heat a dry pan on medium. Lay in the tortilla,',
  'cheese on one half, pickles in a single layer on',
  'the cheese. Fold it shut and press with a spatula.',
  'Cook 75 seconds a side, until spotted and crisp',
  'at the edges and the cheese pulls. Rest 30 seconds',
  'so it sets, tear in half, eat standing up. Salty, tangy,',
  'molten, crunchy - and only the pan to rinse.',
].join(' ');

// Recipe guard: exactly the three named ingredients,
// the timing and the one-pan promise must survive,
// or the entry collapses into a plain quesadilla.
for (const marker of [
  '1 flour tortilla',
  '1 slice of cheese',
  '6 dill pickle chips',
  '75 seconds a side',
  'one pan',
]) {
  if (!entry.includes(marker)) {
    throw new Error(`entry lost its recipe part: ${marker}`);
  }
}

// Gate guard, checked before writing: UTF-8 text of
// 1-600 characters, not only white space, no links,
// no fourth ingredient smuggled in.
const chars = [...entry].length;
if (
  chars < 1 ||
  chars > 600 ||
  entry.trim() === '' ||
  entry.includes('http') ||
  /\b(oil|butter|salt|egg|hot sauce)\b/i.test(entry)
) {
  throw new Error(`entry must be 1-600 chars, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry + '\n', 'utf8');
console.log(`wrote ${chars} chars to ${join(outDir, 'entry.txt')}`);
