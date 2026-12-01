const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const output = process.argv[2];
const magick = (args) => execFileSync('magick', args, {maxBuffer: 10 * 1024 * 1024});
for (const viewport of [1440, 390]) {
  const {before, after} = JSON.parse(readFileSync(join(output, `geometry-${viewport}.json`)));
  const dimensions = (stage) => magick(['identify', '-format', '%w %h', join(output, `${stage}-hero-${viewport}.png`)]).toString().split(' ').map(Number);
  const raw = (stage) => magick([join(output, `${stage}-hero-${viewport}.png`), '-depth','8','rgb:-']);
  const [width, height] = dimensions('before');
  assert.deepEqual(dimensions('after'), [width, height]);
  const original = raw('before');
  const patched = raw('after');
  const padding = 2;
  const left = Math.floor(Math.min(before.motto.x - before.hero.x, after.motto.x - after.hero.x)) - padding;
  const top = Math.floor(Math.min(before.motto.y - before.hero.y, after.motto.y - after.hero.y)) - padding;
  const right = Math.ceil(Math.max(before.motto.x + before.motto.width - before.hero.x, after.motto.x + after.motto.width - after.hero.x)) + padding;
  const bottom = Math.ceil(Math.max(before.motto.y + before.motto.height - before.hero.y, after.motto.y + after.motto.height - after.hero.y)) + padding;
  let difference = 0;
  let checkedPixels = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (x >= left && x < right && y >= top && y < bottom) continue;
      const offset = 3 * (width * y + x);
      checkedPixels++;
      difference = Math.max(difference, Math.abs(original[offset] - patched[offset]), Math.abs(original[offset + 1] - patched[offset + 1]), Math.abs(original[offset + 2] - patched[offset + 2]));
    }
  }
  console.log(`${viewport}px: ${checkedPixels} hero pixels outside shield box with ${padding}px rounding allowance, maximum RGB channel difference ${difference}`);
  assert.equal(difference, 0);
}
