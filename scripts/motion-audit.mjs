// Fix 6/7/8 motion audit: static checks over src for the Part 28 rules.
// Usage: node scripts/motion-audit.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const read = (rel) => readFileSync(join(root, rel), 'utf8');
let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) failures++;
};

const base = read('src/layouts/Base.astro');
const globalCss = read('src/styles/global.css');
const tokens = read('src/styles/tokens.css');
const filmstrip = read('src/components/Filmstrip.astro');
const capability = read('src/scripts/capability.ts');

// 1. Tier gating present on all cinematic systems.
check('Lenis gated to tier 2', /dataset\.tier === '2'/.test(base) && base.includes("import('lenis')"));
check('SplitText gated to tier 2', base.includes("dataset.tier !== '2'") && base.includes('registerPlugin(ScrollTrigger, SplitText)'));
check('Filmstrip pin via gsap.matchMedia + tier check', filmstrip.includes('gsap.matchMedia()') && filmstrip.includes("dataset.tier !== '2'"));
check('Cursor tier-gated', read('src/components/Cursor.astro').includes("dataset.tier || '')"));

// 2. Reduced motion: capability classifies it tier 0; global CSS gates
//    Part 28 animations inside no-preference media.
check('capability tier 0 on reduced-motion', capability.includes("prefers-reduced-motion: reduce"));
check('Part 28 CSS inside no-preference media', globalCss.includes('@media (prefers-reduced-motion: no-preference)'));

// 3. Compositor-only properties in keyframe blocks (brace-matched).
function keyframeBodies(css) {
  const bodies = [];
  for (const m of css.matchAll(/@keyframes\s+[A-Za-z0-9_-]+\s*\{/g)) {
    let depth = 0;
    let i = m.index + m[0].length - 1;
    const start = i + 1;
    while (i < css.length) {
      if (css[i] === '{') depth++;
      else if (css[i] === '}') {
        depth--;
        if (depth === 0) break;
      }
      i++;
    }
    bodies.push(css.slice(start, i));
  }
  return bodies;
}
const badProps = new Set();
for (const body of keyframeBodies(globalCss)) {
  for (const m of body.matchAll(/([a-z-]+)\s*:/g)) {
    const prop = m[1];
    if (!['transform', 'opacity', 'clip-path', 'filter', 'background-position-x', 'background-color', 'color'].includes(prop)) badProps.add(prop);
  }
}
check('global keyframes compositor-only', badProps.size === 0, badProps.size ? [...badProps].join(', ') : '');

// 4. will-change discipline: only cursor + marquee tracks (gated) remain.
const willChangeFiles = [];
for (const dir of ['src/styles', 'src/components']) {
  for (const f of readdirSync(join(root, dir))) {
    if (/\.(css|astro)$/.test(f) && read(join(dir, f)).includes('will-change')) willChangeFiles.push(`${dir}/${f}`);
  }
}
check('will-change only in gated spots', willChangeFiles.every((f) => /Cursor|application\.css|global\.css/.test(f)), willChangeFiles.join(', '));

// 5. No backdrop-filter outside nav rules / @supports conditions / none.
const backdropHits = [];
for (const dir of ['src/styles', 'src/components']) {
  for (const f of readdirSync(join(root, dir))) {
    if (!/\.(css|astro)$/.test(f)) continue;
    const text = read(join(dir, f));
    for (const m of text.matchAll(/backdrop-filter\s*:\s*([^;]+);/g)) {
      if (m[1].trim().startsWith('none')) continue;
      const braceOpen = text.lastIndexOf('{', m.index);
      const braceClose = text.lastIndexOf('}', m.index);
      const selector = text.slice(braceClose + 1, braceOpen > braceClose ? braceOpen : m.index);
      if (selector.includes('header>nav') || selector.includes('@supports')) continue;
      backdropHits.push(`${f}: ${m[1].trim().slice(0, 40)}`);
    }
  }
}
check('backdrop-filter only nav (+ none values)', backdropHits.length === 0, backdropHits.slice(0, 3).join(' | '));

// 6. Motion tokens exist.
check('--ease tokens defined', ['--ease-out', '--ease-io', '--ease-pop'].every((t) => tokens.includes(t)));

// 7. tier:change teardown wired (capability kills ST/Lenis/cursor/videos).
check('tier:change teardown in capability', capability.includes('__psST') && capability.includes('tier:change') && capability.includes("querySelectorAll('video')"));

// 8. Fix 7/8 items: placeholder system present; data-astro-rerun gone;
//    page-load inits registered for key components.
const allSrc = readdirSync(join(root, 'src/components'))
  .filter((f) => f.endsWith('.astro'))
  .map((f) => read(join('src/components', f)))
  .join('\n');
check('no data-astro-rerun left', !allSrc.includes('data-astro-rerun'));
check('Media placeholder system present',
  read('src/components/Media.astro').includes('PlaceholderCard') &&
  read('src/components/PlaceholderCard.astro').includes('ph-scene'));
check('page-load inits registered', filmstrip.includes("addEventListener('astro:page-load', initFilmstrip)"));

console.log(failures ? `\n${failures} FAILURES` : '\nALL CHECKS PASSED');
process.exit(failures ? 1 : 0);
