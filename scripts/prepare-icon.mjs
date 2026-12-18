/* Derives the adaptive-icon layers from assets/icon.png.
 *
 * Android draws a modern launcher icon in two layers and then crops them to
 * whatever shape the phone uses — circle, squircle, teardrop. Only the middle
 * of the image survives that crop, so the artwork cannot simply be the full
 * icon: it has to be inset into the safe zone first.
 *
 * Doing that here means assets/icon.png is the only file anyone has to replace
 * to change the app icon. The build runs this, then @capacitor/assets turns
 * the result into every density Android asks for.
 */

import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const SIZE = 1024;
const SAFE = 0.62;          // Android crops to roughly the middle two-thirds

const src = 'assets/icon.png';

const base = sharp(await readFile(src)).ensureAlpha();
const meta = await base.metadata();
if (meta.width !== meta.height) {
  console.warn(`! ${src} is ${meta.width}x${meta.height}; a square image gives a better icon.`);
}

// Square, full-bleed icon: used for older Android and as the generator's input.
const square = await base.clone()
  .resize(SIZE, SIZE, { fit: 'cover' })
  .png()
  .toBuffer();
await writeFile('assets/icon.png', square);

// Background layer: the icon's own corner colour, so the plate matches the art
// instead of guessing at white.
// Read the corner pixel itself rather than image statistics: stats() averages
// over the whole image, which returned a muddy lavender for a white corner.
const corner = await sharp(square)
  .extract({ left: 0, top: 0, width: 1, height: 1 })
  .raw().toBuffer();
const [r, g, b] = [corner[0], corner[1], corner[2]];
await sharp({
  create: { width: SIZE, height: SIZE, channels: 4, background: { r, g, b, alpha: 1 } }
}).png().toFile('assets/icon-background.png');

// Foreground layer: the art inset into the safe zone, on transparency.
const inner = Math.round(SIZE * SAFE);
const art = await sharp(square).resize(inner, inner, { fit: 'contain',
  background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
await sharp({
  create: { width: SIZE, height: SIZE, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }
})
  .composite([{ input: art, left: Math.round((SIZE - inner) / 2), top: Math.round((SIZE - inner) / 2) }])
  .png()
  .toFile('assets/icon-foreground.png');

console.log(`Icon layers ready from ${src} (background rgb(${r}, ${g}, ${b}))`);
