#!/usr/bin/env node
// Builds every palette format, the docs tables and the assets from palette/palette.json,
// after checking the palette against the rules in SPEC.md.
//
//   node scripts/build.mjs           check, then write every file
//   node scripts/build.mjs --check   check, then fail if any file on disk is out of date
//
// Node 18 or later, no packages. PNGs need rsvg-convert (librsvg) and are skipped by --check.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const read = (path) => readFileSync(join(ROOT, path), 'utf8');

const src = JSON.parse(read('palette/palette.json'));
const repos = JSON.parse(read('release/repos.json'));
const VERSION = src.version;
const HOME = src.homepage;
const VARIANTS = Object.keys(src.variants);
const TOKENS = Object.keys(src.tokens);
const group = (g) => TOKENS.filter((k) => src.tokens[k].group === g);
const ACCENTS = group('accent');

// The thresholds the build enforces. SPEC.md prints them from here.
const RULES = {
  // The accent floor of each variant: AAA on the black of Nótt, AA on the lighter grounds.
  accent: { nott: 7, rokkr: 4.5, dagr: 4.5 },
  comment: 4.5,
  text: 7,
  statusText: 4.5,
  label: 4.5,
  nonText: 3,
  // Every ANSI slot but 0, which is Line and stays near the ground on purpose.
  ansi: 4.5,
};
// The label colour on Core fill.
const WHITE = '#FFFFFF';

const ANSI_NAMES = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
const ANSI = [...ANSI_NAMES, ...ANSI_NAMES.map((n) => `bright ${n}`)];
// Which palette colour each of the normal ANSI slots must equal, and what bright black is.
const ANSI_SOURCE = { 0: 'line', 1: 'red', 2: 'emerald', 3: 'yellow', 4: 'blue', 5: 'rose', 6: 'cyan', 7: 'fg', 8: 'comment' };

// ---------------------------------------------------------------------------
// Colour maths: WCAG 2 contrast, OKLab and OKLCH, colour vision simulation.

const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const toLinear = (c) => {
  c /= 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const toByte = (c) => {
  c = Math.min(1, Math.max(0, c));
  return Math.round((c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055) * 255);
};
const hexOf = (rgb) => '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();

const luminance = (hex) => {
  const [r, g, b] = rgbOf(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

const oklab = (hex) => {
  const [r, g, b] = rgbOf(hex).map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};
const oklch = (hex) => {
  const [L, a, b] = oklab(hex);
  const C = Math.hypot(a, b);
  const H = C < 0.0005 ? 0 : ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
  return [L, C, H];
};
const distance = (a, b) => 100 * Math.hypot(...oklab(a).map((v, i) => v - oklab(b)[i]));

// Machado, Oliveira and Fernandes (2009), severity 1.0, applied to linear RGB.
const CVD = {
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
const simulate = (hex, m) => {
  const c = rgbOf(hex).map(toLinear);
  return hexOf(m.map((row) => toByte(row[0] * c[0] + row[1] * c[1] + row[2] * c[2])));
};
const VISION = { 'typical vision': null, ...CVD };

function closestPair(hexes, matrix) {
  let best = { d: Infinity };
  const keys = Object.keys(hexes);
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      const [a, b] = [hexes[keys[i]], hexes[keys[j]]].map((h) => (matrix ? simulate(h, matrix) : h));
      const d = distance(a, b);
      if (d < best.d) best = { d, a: keys[i], b: keys[j] };
    }
  }
  return best;
}

// ---------------------------------------------------------------------------
// Formatting helpers.

const floor1 = (x) => (Math.floor(x * 10) / 10).toFixed(1);
const ratio = (x) => `${floor1(x)}:1`;
const level = (x) => (x >= 7 ? 'AAA' : x >= 4.5 ? 'AA' : x >= 3 ? 'AA large' : 'below 3');
const fmtOklch = (hex) => {
  const [L, C, H] = oklch(hex);
  return `oklch(${L.toFixed(3)} ${C.toFixed(3)} ${H.toFixed(1)})`;
};
const fmtRgb = (hex) => rgbOf(hex).join(', ');
const nameOf = (k) => src.tokens[k].name;
const variantName = (v) => src.variants[v].name;
const colors = (v) => src.variants[v].colors;
const pairName = (p) => `${nameOf(p.a)} and ${nameOf(p.b)}`;
// "Nótt", "Nótt and Dagr", "Nótt, Rökkr and Dagr".
const listOf = (words) => (words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`);
const namesWhere = (test) => listOf(VARIANTS.filter(test).map(variantName));

const HEADER_LINES = [
  `NOTT theme ${VERSION}, ${HOME}`,
  'Built by scripts/build.mjs from palette/palette.json. Edit the source, not this file.',
  'MIT licence. Copyright (c) 2026 NOTT.',
];
const blockComment = () => `/*\n${HEADER_LINES.map((l) => ` * ${l}`).join('\n')}\n */\n`;
const lineComment = (mark) => HEADER_LINES.map((l) => `${mark} ${l}`).join('\n') + '\n';

// ---------------------------------------------------------------------------
// Checks. Every failure is collected, then the build stops before writing anything.

const failures = [];
const fail = (msg) => failures.push(msg);
const HEX = /^#[0-9A-F]{6}$/;
const STYLES = new Set(['italic', 'bold', 'underline', 'strikethrough']);

for (const v of VARIANTS) {
  const V = src.variants[v];
  const label = V.name;
  if (!['dark', 'light'].includes(V.appearance)) fail(`${label}: appearance must be dark or light`);
  for (const k of TOKENS) {
    if (!(k in V.colors)) fail(`${label}: ${k} is missing`);
    else if (!HEX.test(V.colors[k])) fail(`${label}: ${k} is ${V.colors[k]}, expected #RRGGBB in capitals`);
  }
  for (const k of Object.keys(V.colors)) if (!(k in src.tokens)) fail(`${label}: ${k} has no entry in tokens`);
  if (V.ansi.length !== 16) fail(`${label}: ansi has ${V.ansi.length} colours, expected 16`);
  V.ansi.forEach((h, i) => HEX.test(h) || fail(`${label}: ANSI ${i} is ${h}, expected #RRGGBB in capitals`));
}
if (failures.length) report();

for (const v of VARIANTS) {
  const V = src.variants[v];
  const C = V.colors;
  const label = V.name;
  const min = RULES.accent[v];
  if (min === undefined) fail(`${label}: RULES.accent in scripts/build.mjs has no floor for ${v}`);

  for (const k of ACCENTS) {
    const r = contrast(C[k], C.base);
    if (r < min) fail(`${label}: ${k} ${C[k]} is ${r.toFixed(2)}:1 on base, needs ${min}:1`);
  }
  const rc = contrast(C.comment, C.base);
  if (rc < RULES.comment) fail(`${label}: comment ${C.comment} is ${rc.toFixed(2)}:1 on base, needs ${RULES.comment}:1`);
  for (const bg of ['base', 'raised', 'selection']) {
    const r = contrast(C.fg, C[bg]);
    if (r < RULES.text) fail(`${label}: foreground is ${r.toFixed(2)}:1 on ${bg}, needs ${RULES.text}:1`);
  }
  for (const k of group('functional').filter((k) => k.endsWith('-text'))) {
    const r = contrast(C[k], C.base);
    if (r < RULES.statusText) fail(`${label}: ${k} ${C[k]} is ${r.toFixed(2)}:1 on base, needs ${RULES.statusText}:1`);
  }
  const rl = contrast(WHITE, C['core-fill']);
  if (rl < RULES.label) fail(`${label}: white on core-fill ${C['core-fill']} is ${rl.toFixed(2)}:1, needs ${RULES.label}:1`);
  for (const k of ['core', 'core-fill', 'success', 'warning', 'danger', 'focus']) {
    for (const bg of ['night', 'base', 'raised']) {
      const r = contrast(C[k], C[bg]);
      if (r < RULES.nonText) fail(`${label}: ${k} is ${r.toFixed(2)}:1 on ${bg}, needs ${RULES.nonText}:1`);
    }
  }

  for (const [i, k] of Object.entries(ANSI_SOURCE)) {
    if (V.ansi[i] !== C[k]) fail(`${label}: ANSI ${i} (${ANSI[i]}) is ${V.ansi[i]}, expected ${k} ${C[k]}`);
  }
  for (let i = 1; i < 16; i++) {
    const r = contrast(V.ansi[i], C.base);
    if (r < RULES.ansi) fail(`${label}: ANSI ${i} (${ANSI[i]}) ${V.ansi[i]} is ${r.toFixed(2)}:1 on base, needs ${RULES.ansi}:1`);
  }
  for (let i = 0; i < 8; i++) {
    const [n, b] = [luminance(V.ansi[i]), luminance(V.ansi[i + 8])];
    const ok = V.appearance === 'dark' ? b > n : b < n;
    if (!ok) fail(`${label}: ANSI ${i + 8} (${ANSI[i + 8]}) must be ${V.appearance === 'dark' ? 'lighter' : 'darker'} than ANSI ${i}`);
  }
}

src.syntax.forEach((rule, i) => {
  const where = `syntax rule ${i + 1} (${rule.covers})`;
  if (!(rule.color in src.tokens) || !['accent', 'text'].includes(src.tokens[rule.color].group)) {
    fail(`${where}: ${rule.color} is not a text or accent colour`);
  }
  if (rule.style && !STYLES.has(rule.style)) fail(`${where}: unknown style ${rule.style}`);
  if (!rule.scopes?.length) fail(`${where}: no scopes`);
});
const seen = new Map();
for (const rule of src.syntax) {
  for (const s of rule.scopes) {
    if (seen.has(s)) fail(`scope ${s} appears in "${seen.get(s)}" and "${rule.covers}"`);
    seen.set(s, rule.covers);
  }
}

// The repository manifest. Folders are relative to the folder that holds the hub,
// so no machine path ends up in a public file.
const ORG = 'nott-theme';
const PORT_GROUPS = ['Editors', 'Terminals', 'Telegram', 'Wallpapers'];
// Ports listed in the docs before they have a repository.
const PLANNED = [{ name: 'JetBrains IDEs', group: 'Editors' }];
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TOPIC = /^[a-z0-9][a-z0-9-]{0,49}$/;
const BASE_TOPICS = ['theme', 'color-scheme', 'dark-theme', 'light-theme', 'nott'];
const slugs = new Set();
if (!Array.isArray(repos)) fail('release/repos.json must be a list');
for (const r of Array.isArray(repos) ? repos : []) {
  const where = `release/repos.json: ${r.slug ?? '(no slug)'}`;
  if (!SLUG.test(r.slug ?? '')) fail(`${where}: slug must be lower case words joined by hyphens`);
  if (slugs.has(r.slug)) fail(`${where}: slug appears twice`);
  slugs.add(r.slug);
  if (!r.name) fail(`${where}: name is missing`);
  if (r.group !== 'Hub' && !PORT_GROUPS.includes(r.group)) fail(`${where}: group must be Hub or one of ${PORT_GROUPS.join(', ')}`);
  if (!SLUG.test(r.folder ?? '')) fail(`${where}: folder must be a plain folder name next to the hub`);
  if (!/^NOTT theme\b/.test(r.description ?? '')) fail(`${where}: description must start with "NOTT theme"`);
  if (r.homepage !== HOME) fail(`${where}: homepage must be ${HOME}`);
  const topics = r.topics ?? [];
  if (topics.length > 20) fail(`${where}: GitHub allows at most 20 topics`);
  if (new Set(topics).size !== topics.length) fail(`${where}: a topic appears twice`);
  for (const t of topics) if (!TOPIC.test(t)) fail(`${where}: topic ${t} is not a valid GitHub topic`);
  for (const t of BASE_TOPICS) if (!topics.includes(t)) fail(`${where}: topic ${t} is missing`);
}
if (repos.filter?.((r) => r.group === 'Hub').map((r) => r.slug).join() !== 'nott') fail('release/repos.json: the hub must be the one entry in group Hub, with slug nott');

function report() {
  console.error(`Palette check failed:\n${failures.map((f) => `  - ${f}`).join('\n')}`);
  process.exit(1);
}
if (failures.length) report();

// ---------------------------------------------------------------------------
// Outputs. Every file goes into this map first, so --check can compare without writing.

const out = new Map();
const emit = (path, text) => out.set(path, text.endsWith('\n') ? text : text + '\n');

// CSS custom properties.
const cssBlock = (v, indent = '  ') => {
  const C = colors(v);
  const lines = [`color-scheme: ${src.variants[v].appearance};`];
  for (const k of TOKENS) lines.push(`--nott-${k}: ${C[k]};`);
  src.variants[v].ansi.forEach((h, i) => lines.push(`--nott-ansi-${i}: ${h};`));
  return lines.map((l) => indent + l).join('\n');
};
const OTHERS = VARIANTS.filter((v) => v !== 'nott' && v !== 'dagr');
emit(
  'palette/css/nott.css',
  `${blockComment()}
/* Nótt is the default. Dagr follows a light system setting unless data-theme is set.
   ${OTHERS.map((v) => `${variantName(v)} is chosen with data-theme="${v}".`).join(' ')} */
:root,
[data-theme="nott"] {
${cssBlock('nott')}
}

@media (prefers-color-scheme: light) {
  :root:not([data-theme]) {
${cssBlock('dagr', '    ')}
  }
}
${OTHERS.map((v) => `
[data-theme="${v}"] {
${cssBlock(v)}
}
`).join('')}
[data-theme="dagr"] {
${cssBlock('dagr')}
}
`,
);

// SCSS: one variable per colour and variant, plus a map per variant.
emit(
  'palette/scss/_nott.scss',
  `${lineComment('//')}
${VARIANTS.map((v) => {
  const C = colors(v);
  return `// ${variantName(v)}
${TOKENS.map((k) => `$${v}-${k}: ${C[k]};`).join('\n')}
$${v}-ansi: (${src.variants[v].ansi.join(', ')});

$${v}: (
${TOKENS.map((k) => `  "${k}": $${v}-${k},`).join('\n')}
);`;
}).join('\n\n')}

$nott-theme: (
${VARIANTS.map((v) => `  "${v}": $${v},`).join('\n')}
);
`,
);

// Less.
emit(
  'palette/less/nott.less',
  `${lineComment('//')}
${VARIANTS.map((v) => {
  const C = colors(v);
  return `// ${variantName(v)}
${TOKENS.map((k) => `@${v}-${k}: ${C[k]};`).join('\n')}
${src.variants[v].ansi.map((h, i) => `@${v}-ansi-${i}: ${h};`).join('\n')}`;
}).join('\n\n')}
`,
);

// Tailwind CSS: a preset for version 3 and a theme file for version 4.
emit(
  'palette/tailwind/preset.cjs',
  `${lineComment('//')}
// Tailwind CSS 3: add to presets in tailwind.config.js. Classes read text-nott-rose, bg-dagr-base.

module.exports = {
  theme: {
    extend: {
      colors: {
${VARIANTS.map(
  (v) => `        ${v}: {
${TOKENS.map((k) => `          ${/^[a-z][a-z0-9]*$/.test(k) ? k : `'${k}'`}: '${colors(v)[k]}',`).join('\n')}
        },`,
).join('\n')}
      },
    },
  },
};
`,
);
emit(
  'palette/tailwind/theme.css',
  `${blockComment()}
/* Tailwind CSS 4: @import this file after tailwindcss. Classes read text-nott-rose, bg-dagr-base. */
@theme {
${VARIANTS.map((v) => TOKENS.map((k) => `  --color-${v}-${k}: ${colors(v)[k]};`).join('\n')).join('\n\n')}
}
`,
);

// Design tokens in the DTCG format, one file per variant.
const dtcgColor = (hex) => ({
  colorSpace: 'srgb',
  components: rgbOf(hex).map((c) => Math.round((c / 255) * 10000) / 10000),
  hex: hex.toLowerCase(),
});
for (const v of VARIANTS) {
  const C = colors(v);
  const tree = { $type: 'color' };
  for (const g of ['ui', 'text', 'accent', 'core', 'functional']) {
    tree[g] = {};
    for (const k of group(g)) tree[g][k] = { $value: dtcgColor(C[k]), $description: src.tokens[k].usage };
  }
  tree.ansi = {};
  src.variants[v].ansi.forEach((h, i) => (tree.ansi[ANSI[i].replace(' ', '-')] = { $value: dtcgColor(h) }));
  const doc = {
    $description: `NOTT theme ${VERSION}, ${variantName(v)} (${src.variants[v].appearance}). ${HOME}`,
    [v]: tree,
  };
  emit(`palette/tokens/${v}.tokens.json`, JSON.stringify(doc, null, 2));
}

// GIMP, Inkscape and Krita palettes.
for (const v of VARIANTS) {
  const C = colors(v);
  emit(
    `palette/gimp/${v}.gpl`,
    `GIMP Palette
Name: NOTT ${variantName(v)}
Columns: 6
${lineComment('#')}${TOKENS.map((k) => `${rgbOf(C[k]).map((n) => String(n).padStart(3)).join(' ')}\t${nameOf(k)}`).join('\n')}
`,
  );
}

// SVG: a palette strip per variant and a swatch per colour, for the docs.
const SANS = `ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif`;
const MONO = `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inkOn = (hex, C) => (contrast(hex, C.base) >= contrast(hex, C.fg) ? C.base : C.fg);

function strip(v) {
  const C = colors(v);
  const W = 960;
  const rows = [
    { keys: [...ACCENTS, 'comment', 'fg'], h: 112 },
    { keys: ['night', 'base', 'raised', 'line', 'selection', 'muted', 'fg2', 'core', 'core-fill'], h: 64 },
  ];
  let y = 0;
  let cells = '';
  for (const row of rows) {
    const w = W / row.keys.length;
    row.keys.forEach((k, i) => {
      const x = i * w;
      const ink = k === 'core-fill' ? WHITE : inkOn(C[k], C);
      const name = k === 'fg' ? 'Text' : nameOf(k);
      cells += `
  <rect x="${x}" y="${y}" width="${w}" height="${row.h}" fill="${C[k]}"/>
  <text x="${x + 12}" y="${y + 22}" fill="${ink}" font-family="${SANS}" font-size="13" font-weight="600">${esc(name)}</text>
  <text x="${x + 12}" y="${y + row.h - 12}" fill="${ink}" font-family="${MONO}" font-size="12">${C[k]}</text>`;
    });
    y += row.h;
  }
  const title = `${variantName(v)} palette`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${y}" viewBox="0 0 ${W} ${y}" role="img" aria-label="${title}">
  <title>${title}</title>
  <clipPath id="round"><rect width="${W}" height="${y}" rx="12"/></clipPath>
  <g clip-path="url(#round)">${cells}
  </g>
</svg>
`;
}

// GitHub draws a README on white or on #0D1117. A swatch that would vanish on
// either gets a hairline (Muted on a dark variant, Line on a light one); every
// other swatch is a plain fill.
const PAGE_GROUNDS = ['#FFFFFF', '#0D1117'];
function swatch(hex, ring) {
  const needsRing = PAGE_GROUNDS.some((g) => contrast(hex, g) < 1.15);
  const edge = needsRing ? ` stroke="${ring}" stroke-width="1"` : '';
  const inset = needsRing ? 0.5 : 0;
  const size = 16 - inset * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><rect x="${inset}" y="${inset}" width="${size}" height="${size}" rx="4" fill="${hex}"${edge}/></svg>
`;
}

for (const v of VARIANTS) {
  emit(`palette/svg/${v}.svg`, strip(v));
  const C = colors(v);
  const ring = src.variants[v].appearance === 'dark' ? C.muted : C.line;
  for (const k of TOKENS) emit(`palette/svg/swatch/${v}-${k}.svg`, swatch(C[k], ring));
  src.variants[v].ansi.forEach((h, i) => emit(`palette/svg/swatch/${v}-ansi-${i}.svg`, swatch(h, ring)));
}
const sw = (v, k) => `<img src="palette/svg/swatch/${v}-${k}.svg" width="14" height="14" alt="">`;
// Browsers may wrap after an image even before a no-break space, so a swatch only
// goes into tables narrow enough to keep it on the line of its hex code.
const hexCell = (v, k) => `${sw(v, k)} \`${colors(v)[k]}\``;
const hexOnly = (v, k) => `\`${colors(v)[k]}\``;
const cellName = (k) => nameOf(k).replace(/ /g, '&nbsp;');

// ---------------------------------------------------------------------------
// Mascot and social preview.

const mascot = read('assets/mascot.svg');
const BACKDROP = /\n\s*<rect id="background"[^>]*\/>/;
if (!BACKDROP.test(mascot)) {
  fail('assets/mascot.svg: the <rect id="background"> the round version removes is missing');
  report();
}
emit('assets/mascot-round.svg', mascot.replace(BACKDROP, ''));

{
  const N = colors('nott');
  const inner = mascot
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(/<title[\s\S]*?<\/title>\s*/, '')
    .replace(/<desc[\s\S]*?<\/desc>\s*/, '');
  const bars = ACCENTS.map((k, i) => `<rect x="${588 + i * 70}" y="428" width="58" height="10" rx="5" fill="${N[k]}"/>`).join('\n    ');
  emit(
    'assets/social-preview.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" viewBox="0 0 1280 640" role="img" aria-label="NOTT theme">
  <title>NOTT theme</title>
  <rect width="1280" height="640" fill="${N.base}"/>
  <svg x="88" y="100" width="440" height="440" viewBox="0 0 512 512">
    ${inner.trim()}
  </svg>
  <g font-family="Geist, Inter, 'Helvetica Neue', Arial, sans-serif">
    <text x="584" y="296" fill="${N.fg}" font-size="104" font-weight="600" letter-spacing="-3">NOTT theme</text>
    <text x="588" y="372" fill="${N.fg2}" font-size="40">${listOf(VARIANTS.map(variantName))}</text>
    ${bars}
    <text x="588" y="508" fill="${N.comment}" font-size="28">nottlab.org/theme</text>
  </g>
</svg>
`,
  );
}

// ---------------------------------------------------------------------------
// Docs: tables between <!-- build:name --> and <!-- /build:name --> in README.md and SPEC.md.

const table = (head, rows) =>
  [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');

const docBlocks = {};

for (const v of VARIANTS) {
  const keys = [...group('ui'), ...group('text'), ...ACCENTS, ...group('core')];
  docBlocks[`readme-${v}`] = table(['Colour', 'Hex', 'Role'], keys.map((k) => [`${sw(v, k)} ${nameOf(k)}`, `\`${colors(v)[k]}\``, src.tokens[k].role]));
}

const bothVariants = (keys) =>
  table(['Colour', ...VARIANTS.map(variantName), 'Usage'], keys.map((k) => [cellName(k), ...VARIANTS.map((v) => hexOnly(v, k)), src.tokens[k].usage]));

docBlocks['spec-palette'] = bothVariants([...group('text'), ...ACCENTS, ...group('core')]);
for (const v of VARIANTS) {
  docBlocks[`spec-values-${v}`] = table(
    ['Colour', 'Hex', 'RGB', 'OKLCH'],
    [...group('text'), ...ACCENTS, ...group('core')].map((k) => [nameOf(k), hexCell(v, k), fmtRgb(colors(v)[k]), `\`${fmtOklch(colors(v)[k])}\``]),
  );
}
docBlocks['spec-current-line'] = table(
  ['', ...VARIANTS.map(variantName)],
  [
    ['Current line', ...VARIANTS.map((v) => hexCell(v, 'raised'))],
    ['Foreground on it', ...VARIANTS.map((v) => ratio(contrast(colors(v).fg, colors(v).raised)))],
    ['Lowest accent on it', ...VARIANTS.map((v) => {
      const C = colors(v);
      const k = ACCENTS.reduce((a, b) => (contrast(C[a], C.raised) <= contrast(C[b], C.raised) ? a : b));
      return `${ratio(contrast(C[k], C.raised))} (${nameOf(k)})`;
    })],
  ],
);
docBlocks['spec-ansi'] = table(
  ['Slot', 'Name', ...VARIANTS.map(variantName), 'Source'],
  ANSI.map((name, i) => {
    const base = ANSI_SOURCE[i]
      ? nameOf(ANSI_SOURCE[i])
      : i < 15
        ? `${nameOf(ANSI_SOURCE[i - 8])}, one step stronger`
        : `Pure white on ${namesWhere((v) => src.variants[v].appearance === 'dark')}, pure black on ${namesWhere((v) => src.variants[v].appearance === 'light')}`;
    return [String(i), name, ...VARIANTS.map((v) => `${sw(v, `ansi-${i}`)} \`${src.variants[v].ansi[i]}\``), base];
  }),
);
docBlocks['spec-ui'] = bothVariants(group('ui'));
docBlocks['spec-functional'] = bothVariants(group('functional'));
docBlocks['spec-syntax'] = table(
  ['Covers', 'Colour', 'Style', 'Scopes'],
  src.syntax.map((r) => [
    r.covers.replace(/\$\{ \}/, '`${ }`'),
    cellName(r.color),
    r.style ?? '',
    r.scopes.map((s) => `\`${s}\``).join(', '),
  ]),
);

const checked = [...ACCENTS, 'comment', 'fg', 'fg2', 'muted', ...group('core'), ...group('functional')];
const graded = (r) => `${ratio(r)} ${level(r)}`;
docBlocks['spec-contrast'] = table(
  ['Colour', ...VARIANTS.map((v) => `${variantName(v)} on base`)],
  [
    ...checked.map((k) => [nameOf(k), ...VARIANTS.map((v) => graded(contrast(colors(v)[k], colors(v).base)))]),
    ['White label on Core fill', ...VARIANTS.map((v) => graded(contrast(WHITE, colors(v)['core-fill'])))],
  ],
);
docBlocks['spec-vision'] = table(
  ['Vision', ...VARIANTS.map(variantName)],
  Object.entries(VISION).map(([name, m]) => [
    name[0].toUpperCase() + name.slice(1),
    ...VARIANTS.map((v) => {
      const C = colors(v);
      const p = closestPair(Object.fromEntries(ACCENTS.map((k) => [k, C[k]])), m);
      return `${p.d.toFixed(1)} (${pairName(p)})`;
    }),
  ]),
);
const portTables = PORT_GROUPS.map((g) => {
  const rows = [
    ...repos.filter((r) => r.group === g).map((r) => [r.name, `[${ORG}/${r.slug}](https://github.com/${ORG}/${r.slug})`]),
    ...PLANNED.filter((p) => p.group === g).map((p) => [p.name, 'Soon']),
  ];
  return `### ${g}\n\n${table(['Port', 'Repository'], rows)}`;
}).join('\n\n');
docBlocks['readme-ports'] = portTables;
docBlocks['spec-ports'] = portTables;

const floors = [...new Set(VARIANTS.map((v) => RULES.accent[v]))].sort((a, b) => b - a);
const bases = (names) => (names.includes(' and ') ? `the bases of ${names}` : `the base of ${names}`);
docBlocks['spec-rules'] = [
  `- Every accent reaches ${listOf(floors.map((f) => `${f}:1 on ${bases(namesWhere((v) => RULES.accent[v] === f))}`))}.`,
  `- Comments reach ${RULES.comment}:1 on the base in every variant.`,
  `- Foreground reaches ${RULES.text}:1 on the base, on the current line and on the selection.`,
  `- The text versions of Success, Warning and Danger reach ${RULES.statusText}:1 on the base in every variant.`,
  `- A white label reaches ${RULES.label}:1 on Core fill.`,
  `- Core, Core fill, the functional colours and the focus ring reach ${RULES.nonText}:1 on night, base and raised, the minimum for parts of an interface that are not text.`,
  '- ANSI slots 0 to 8 equal the palette colours they stand for, and each bright slot is lighter than its normal slot on a dark variant and darker on a light one.',
  `- ANSI slots 1 to 15 reach ${RULES.ansi}:1 on the base in every variant. Slot 0 is Line and stays near the ground.`,
  '- No TextMate scope appears in two syntax rules.',
  '- Every repository in `release/repos.json` has a unique slug, a description that starts with NOTT theme, the theme page as its homepage, and valid GitHub topics.',
].join('\n');

const sample = read('samples/watch.ts').trimEnd();
docBlocks['spec-sample'] = '```ts\n' + sample + '\n```';

for (const doc of ['README.md', 'SPEC.md']) {
  let text = read(doc);
  const found = new Set();
  text = text.replace(/<!-- build:([a-z0-9-]+) -->\n[\s\S]*?<!-- \/build:\1 -->/g, (m, name) => {
    if (!(name in docBlocks)) {
      fail(`${doc}: no content for <!-- build:${name} -->`);
      return m;
    }
    found.add(name);
    return `<!-- build:${name} -->\n${docBlocks[name]}\n<!-- /build:${name} -->`;
  });
  for (const name of Object.keys(docBlocks)) {
    if (name.startsWith(doc === 'README.md' ? 'readme-' : 'spec-') && !found.has(name)) fail(`${doc}: marker <!-- build:${name} --> is missing`);
  }
  emit(doc, text);
}
if (failures.length) report();

// ---------------------------------------------------------------------------
// Write, or compare in --check mode.

let changed = 0;
const stale = [];
for (const [path, text] of out) {
  const full = join(ROOT, path);
  const current = existsSync(full) ? readFileSync(full, 'utf8') : null;
  if (current === text) continue;
  if (CHECK) {
    stale.push(path);
  } else {
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, text);
    changed++;
  }
}

if (CHECK) {
  if (stale.length) {
    console.error(`Out of date. Run node scripts/build.mjs and commit the result:\n${stale.map((p) => `  - ${p}`).join('\n')}`);
    process.exit(1);
  }
  console.log(`Palette checks passed. ${out.size} files are up to date.`);
  process.exit(0);
}

// PNGs. rsvg-convert renders the same SVG the same way on one machine; across
// versions it may differ by a few pixels, so --check leaves PNGs alone.
const renders = [
  ['assets/mascot.svg', 'assets/mascot-256.png', 256, 256],
  ['assets/mascot.svg', 'assets/mascot-512.png', 512, 512],
  ['assets/mascot.svg', 'assets/mascot-1024.png', 1024, 1024],
  ['assets/social-preview.svg', 'assets/social-preview.png', 1280, 640],
];
const rsvg = spawnSync('rsvg-convert', ['--version'], { encoding: 'utf8' });
let rendered = 0;
if (rsvg.status !== 0) {
  console.warn('rsvg-convert not found: PNGs were not rendered. Install librsvg to render them.');
} else {
  for (const [from, to, w, h] of renders) {
    const r = spawnSync('rsvg-convert', ['-w', String(w), '-h', String(h), '-o', join(ROOT, to), join(ROOT, from)], { encoding: 'utf8' });
    if (r.status !== 0) {
      console.error(`rsvg-convert failed on ${from}: ${r.stderr}`);
      process.exit(1);
    }
    rendered++;
  }
}

console.log(`Palette checks passed. ${out.size} files built, ${changed} changed, ${rendered} PNGs rendered.`);
