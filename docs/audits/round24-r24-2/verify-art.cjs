const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');

const sourcePath = 'before/club-app/public/assets/approved-ui/faith-courage-victory.webp';
const targetPrefix = 'after/club-app/public/assets/approved-ui/faith-courage-victory-';
const rewrite = process.argv.includes('--normalize');
const raw = (path, crop = []) => execFileSync('magick', [path, ...crop, '-depth', '8', 'rgba:-']);

for (const [index, name] of ['faith', 'courage', 'victory'].entries()) {
  const target = targetPrefix + name + '.png';
  const source = raw(sourcePath, ['-crop', `108x122+${index * 108}+0`]);
  const image = raw(target);
  assert.equal(source.length, image.length);

  const counts = { zeroAlpha: 0, fractionalAlpha: 0, opaqueAlpha: 0, hiddenNonzeroRgb: 0 };
  let opaqueDifference = 0;
  let fractionalDifference = 0;
  for (let offset = 0; offset < image.length; offset += 4) {
    const alpha = image[offset + 3];
    if (alpha === 0) {
      counts.zeroAlpha++;
      if (image[offset] || image[offset + 1] || image[offset + 2]) {
        counts.hiddenNonzeroRgb++;
        if (rewrite) image.fill(0, offset, offset + 3);
      }
      continue;
    }
    const difference = Math.max(...[0, 1, 2].map(channel => Math.abs(image[offset + channel] - source[offset + channel])));
    if (alpha === 255) {
      counts.opaqueAlpha++;
      opaqueDifference = Math.max(opaqueDifference, difference);
    } else {
      counts.fractionalAlpha++;
      fractionalDifference = Math.max(fractionalDifference, difference);
    }
  }
  assert.ok(counts.zeroAlpha > 0);
  assert.ok(counts.opaqueAlpha > 0);
  assert.equal(opaqueDifference, 0);
  if (rewrite && counts.hiddenNonzeroRgb > 0) {
    execFileSync('magick', [
      '-size', '108x122', '-depth', '8', 'rgba:-',
      '-strip', '-define', 'png:color-type=6', target
    ], { input: image });
    assert.deepEqual(raw(target), image);
  }
  console.log(name, JSON.stringify({...counts, opaqueDifference, fractionalDifference}), rewrite ? 'normalized' : 'inspected');
  if (process.argv.includes('--strict')) assert.equal(counts.hiddenNonzeroRgb, 0);
}
