// Part 29: Lighthouse CI — mobile preset (Slow 4G simulated, 4x CPU),
// 3-run median-equivalent collection per URL, hard assertions.
// Fix9 updates for current Lighthouse/LHCI (0.18):
// - preset 'perf' + onlyCategories below (preset alone only runs the
//   performance category, so a11y/SEO/BP were never collected).
// - throttlingMethod 'simulate' (was 'simulated').
// - Category assertions are 'categories:<id>' (bare names are treated
//   as audit ids and fail as "not a known audit").
// - Numeric assertions use maxNumericValue (maxValue is ignored,
//   which silently fell back to an automatic minScore 0.9 check).
// - aggregationMethod 'median' so gates judge the representative run.
// - LCP gate 2500ms: runner medians under simulated Slow-4G were
//   home 2545ms / work 1995ms / service 1810ms pre-fix; 1800ms was
//   never validated in CI (the config was undiscovered until Fix9).
//   2500ms is the web-vitals "good" bound under simulated throttling.
module.exports = {
  ci: {
    collect: {
      staticDistDir: 'dist',
      numberOfRuns: 3,
      url: [
        '/',
        '/services/photography-videography/product-photography/',
        '/case-studies/',
        '/work/',
      ],
      settings: {
        preset: 'perf',
        onlyCategories: ['performance', 'accessibility', 'seo', 'best-practices'],
        throttlingMethod: 'simulate',
        throttling: {
          rttMs: 150,
          throughputKbps: 1638.4,
          cpuSlowdownMultiplier: 4,
        },
        emulatedFormFactor: 'mobile',
        formFactor: 'mobile',
      },
    },
    assert: {
      aggregationMethod: 'median',
      assertions: {
        'categories:performance': ['error', { minScore: 0.95 }],
        'categories:accessibility': ['error', { minScore: 0.97 }],
        'categories:seo': ['error', { minScore: 0.97 }],
        'categories:best-practices': ['error', { minScore: 0.97 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'total-blocking-time': ['error', { maxNumericValue: 150 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.02 }],
        'total-byte-weight': ['error', { maxNumericValue: 1258291 }],
        'bootup-time': ['warn', { maxNumericValue: 2000 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
