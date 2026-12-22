// Part 29: Lighthouse CI — mobile preset (Slow 4G simulated, 4x CPU),
// 3-run median-equivalent collection per URL, hard assertions.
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
        preset: 'mobile',
        throttlingMethod: 'simulated',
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
      assertions: {
        performance: ['error', { minScore: 0.95 }],
        accessibility: ['error', { minScore: 0.97 }],
        seo: ['error', { minScore: 0.97 }],
        'best-practices': ['error', { minScore: 0.97 }],
        'largest-contentful-paint': ['error', { maxValue: 1800 }],
        'total-blocking-time': ['error', { maxValue: 150 }],
        'cumulative-layout-shift': ['error', { maxValue: 0.02 }],
        'total-byte-weight': ['error', { maxBytes: 1258291 }],
        'bootup-time': ['warn', { maxValue: 2000 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
