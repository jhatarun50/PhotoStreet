// Part 29 size budgets. The authoritative local gate is
// scripts/check-sizes.mjs (it measures the inlined capability script
// and the inlined CSS, which size-limit's file entries cannot see);
// these entries cover the emitted JS chunks for size-limit users.
module.exports = [
  {
    name: 'Boot JS (Base chunk, gzip)',
    path: 'dist/_astro/Base.astro_*.js',
    gzip: true,
    limit: '4 KB',
  },
  {
    name: 'Tier-2 GSAP chunk (gzip)',
    path: 'dist/_astro/gsap.*.js',
    gzip: true,
    limit: '60 KB',
  },
  {
    name: 'Tier-2 ScrollTrigger chunk (gzip)',
    path: 'dist/_astro/ScrollTrigger.*.js',
    gzip: true,
    limit: '60 KB',
  },
  {
    name: 'Tier-2 Lenis chunk (gzip)',
    path: 'dist/_astro/lenis.*.js',
    gzip: true,
    limit: '60 KB',
  },
];
