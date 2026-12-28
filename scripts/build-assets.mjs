// Draws every image used by the profile README. No dependencies.
//   node scripts/build-assets.mjs
// Each image is written twice, for GitHub's dark and light themes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../assets/', import.meta.url));
mkdirSync(out, { recursive: true });

const themes = {
  dark: { ink: '#F0F2F5', dim: '#3D444D', accent: '#A371F7' },
  light: { ink: '#15171B', dim: '#C9D0D8', accent: '#7C3AED' },
};

const n = (v) => +v.toFixed(2);
const rect = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
const save = (name, theme, w, h, body) =>
  writeFileSync(`${out}${name}-${theme}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>\n`);

// ---------- Wordmark: the same letter height, drawn with more pixels each time ----------
// Letters are shapes in a 5 x 7 box, sampled at the number of rows given below.
const box = (x0, y0, x1, y1) => (x, y) => x >= x0 && x < x1 && y >= y0 && y < y1;
const any = (...shapes) => (x, y) => shapes.some((s) => s(x, y));
// A ring that is `t` thick, following an ellipse. `keep` cuts it down to an arc.
const ring = (cx, cy, rx, ry, t, keep = () => true) => (x, y) => {
  const inside = (a, b) => ((x - cx) / a) ** 2 + ((y - cy) / b) ** 2 <= 1;
  return keep(x, y) && inside(rx, ry) && !inside(rx - t, ry - t);
};
const bowl = any(
  box(0, 0, 1.25, 7), box(0, 0, 3, 1.25), box(0, 3, 3, 4.25),
  ring(2.9, 2.125, 2.1, 2.125, 1.25, (x) => x >= 2.9));
const letterS = any(
  ring(2.5, 2.0625, 2.5, 2.0625, 1.25, (x, y) => x < 2.5 || y < 1.5),
  ring(2.5, 4.9375, 2.5, 2.0625, 1.25, (x, y) => x >= 2.5 || y > 5.5));
const bitmap = (rows) => (x, y) => rows[Math.floor(y)]?.[Math.floor(x)] === '#';

const word = [
  { rows: 7, shape: bitmap(['####.', '#...#', '#...#', '####.', '#....', '#....', '#....']) },
  { rows: 7, shape: bitmap(['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#']) },
  { rows: 14, shape: (x, y) => {
    const half = 0.35 + (y / 7) * 2.15;
    const d = Math.abs(x - 2.5);
    return d < half && (d > half - 1.15 || (y >= 4 && y < 5));
  } },
  { rows: 14, shape: any(box(0, 0, 1.5, 7), box(0, 5.5, 5, 7)) },
  { rows: 28, shape: any(box(0, 0, 1.25, 7), box(0, 0, 5, 1.25), box(0, 2.75, 4.25, 4)) },
  { rows: 56, shape: bowl },
  { rows: 224, shape: letterS },
];

const unit = 29.25; // size of one pixel at the coarsest step
const wordW = 1200, wordH = 7 * unit;

for (const [theme, c] of Object.entries(themes)) {
  let body = `<style>
path{fill:${c.ink}}.a{fill:${c.accent}}
@media (prefers-reduced-motion:no-preference){path{animation:in .5s steps(3,end) both}@keyframes in{from{opacity:0}}}
</style>`;
  word.forEach(({ rows, shape }, i) => {
    const cell = 7 / rows;
    const gap = rows > 100 ? 0 : cell * unit * 0.09;
    const left = i * 6 * unit;
    // Split each letter into four layers so its pixels arrive out of order.
    const layers = ['', '', '', ''];
    for (let r = 0; r < rows; r++) {
      let run = 0;
      const cols = Math.round(5 / cell);
      for (let k = 0; k <= cols; k++) {
        const on = k < cols && shape((k + 0.5) * cell, (r + 0.5) * cell);
        if (rows > 100) { // too fine to see single pixels: draw whole runs
          if (on) run++;
          else if (run) {
            layers[0] += rect(left + (k - run) * cell * unit, r * cell * unit, run * cell * unit, cell * unit + 0.15);
            run = 0;
          }
        } else if (on) {
          layers[(k * 7 + r * 5 + k * r) % 4] += rect(left + k * cell * unit, r * cell * unit, cell * unit - gap, cell * unit - gap);
        }
      }
    }
    layers.forEach((d, l) => {
      if (d) body += `<path${i === 0 ? ' class="a"' : ''} style="animation-delay:${n(i * 0.16 + l * 0.12)}s" d="${d}"/>`;
    });
  });
  save('wordmark', theme, wordW, Math.ceil(wordH), body);
}

// ---------- Avatar: the first letter on its own ----------
{
  let d = '';
  for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) if (word[0].shape(x, y)) d += rect(125 + x * 50 + 2, 75 + y * 50 + 2, 46, 46);
  writeFileSync(`${out}avatar.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500"><path fill="#15171B" d="M0 0h500v500H0z"/><path fill="${themes.dark.accent}" d="${d}"/></svg>\n`);
}

// ---------- Project strips: 85 x 9 pixels, one drawing per app ----------
const COLS = 85, ROWS = 9, PITCH = 14.15, PIXEL = 11.8;

// Each strip returns 'ink', 'dim', 'accent' or nothing for a pixel.
const strips = {
  // A recording on the timeline: kept clips are solid, cut-away parts are hatched.
  clipo(x, y) {
    if (x === 33) return 'ink'; // playhead
    if (y < 2 || y > 7) return;
    const kept = [[7, 24], [29, 51], [62, 78]].some(([from, to]) => x >= from && x < to);
    if (kept) return 'accent';
    return (x + y) % 4 === 0 ? 'dim' : undefined;
  },
  // Browser tabs: one awake, the others asleep.
  orbit(x, y) {
    if (y === 8) return 'dim';
    const i = Math.floor(x / 17), u = x % 17;
    if (u > 15 || y < 2) return;
    const awake = i === 1;
    if (y === 2 && (u === 0 || u === 15)) return;
    if (awake) return y === 5 && u > 2 && u < 10 ? undefined : 'accent';
    const edge = y === 2 || u === 0 || u === 15;
    if (edge) return 'dim';
    return y === 5 && u > 2 && u < 3 + [7, 0, 9, 5, 8][i] ? 'ink' : undefined;
  },
  // Swapping one gun sound for another: old one out, arrow, new one in.
  soundshift(x, y) {
    const d = Math.abs(y - 4);
    if (x >= 38 && x < 47) {
      const u = x - 38;
      return (d === 0 || (u >= 4 && d <= 8 - u)) ? 'ink' : undefined;
    }
    const right = x >= 50;
    const t = right ? x - 50 : x;
    if (t >= 35) return;
    const wobble = (right ? [1, 0.5, 0.9, 0.7] : [1, 0.6, 0.35, 0.8, 0.5])[t % (right ? 4 : 5)];
    if (d <= 4.6 * Math.exp(-t / (right ? 20 : 11)) * wobble) return right ? 'accent' : 'dim';
  },
};

for (const [name, draw] of Object.entries(strips)) {
  for (const [theme, c] of Object.entries(themes)) {
    const d = { ink: '', dim: '', accent: '' };
    for (let y = 0; y < ROWS; y++)
      for (let x = 0; x < COLS; x++) {
        const tone = draw(x, y);
        if (tone) d[tone] += rect(x * PITCH, y * PITCH, PIXEL, PIXEL);
      }
    const body = Object.entries(d).map(([tone, p]) => p && `<path fill="${c[tone]}" d="${p}"/>`).join('');
    save(name, theme, 1200, Math.ceil(ROWS * PITCH) + 16, body); // 16 = space above the text
  }
}

// ---------- Buttons: 5 x 7 pixel lettering ----------
const font = {
  A: '01110 10001 10001 11111 10001 10001 10001', C: '01110 10001 10000 10000 10000 10001 01110',
  D: '11110 10001 10001 10001 10001 10001 11110', H: '10001 10001 10001 11111 10001 10001 10001',
  I: '111 010 010 010 010 010 111', K: '10001 10010 10100 11000 10100 10010 10001',
  L: '10000 10000 10000 10000 10000 10000 11111', N: '10001 11001 10101 10101 10011 10001 10001',
  O: '01110 10001 10001 10001 10001 10001 01110', T: '11111 00100 00100 00100 00100 00100 00100',
  W: '10001 10001 10001 10101 10101 11011 10001', 4: '00010 00110 01010 10010 11111 00010 00010',
  ' ': '00 00 00 00 00 00 00',
};
const button = (name, label, solid) => {
  const px = 2, h = 40, pad = 18;
  let d = '', x = pad;
  for (const ch of label) {
    const rows = font[ch].split(' ');
    rows.forEach((row, r) => [...row].forEach((on, k) => { if (on === '1') d += rect(x + k * px, 13 + r * px, px, px); }));
    x += (rows[0].length + 1) * px;
  }
  const w = x - px + pad;
  // A rectangle with one pixel-step cut from each corner.
  const plate = (i) => `M${i + 4} ${i}H${w - i - 4}v4h4V${h - i - 4}h-4v4H${i + 4}v-4h-4V${i + 4}h4z`;
  for (const [theme, c] of Object.entries(themes)) {
    const text = solid ? (theme === 'dark' ? '#15171B' : '#FFFFFF') : c.ink;
    const body = solid
      ? `<path fill="${c.accent}" d="${plate(0)}"/>`
      : `<path fill="${c.dim}" fill-rule="evenodd" d="${plate(0)}${plate(2)}"/>`;
    save(name, theme, w, h, `${body}<path fill="${text}" d="${d}"/>`);
  }
};
button('download', 'DOWNLOAD', true);
button('watch', 'WATCH IN 4K', false);
