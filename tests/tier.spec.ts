import { test, expect } from '@playwright/test';

const TIERS = [0, 1, 2] as const;
const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 1440, height: 900 },
];

for (const tier of TIERS) {
  for (const viewport of VIEWPORTS) {
    test(`tier ${tier} at ${viewport.width}x${viewport.height}: clean render, nav, form`, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });
      page.on('pageerror', (err) => errors.push(err.message));

      await page.setViewportSize(viewport);
      await page.goto(`/?tier=${tier}`, { waitUntil: 'load' });

      const appliedTier = await page.evaluate(() => document.documentElement.dataset.tier);
      expect(appliedTier).toBe(String(tier));

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);

      const hero = page.locator('h1').first();
      await expect(hero).toBeVisible();
      // Hero LCP media: with real owner files dropped into
      // src/assets/real/ the first contact-sheet frame renders an
      // <img fetchpriority="high">; until then it renders the CSS
      // placeholder art (.ph). Either way the frame must be present.
      const firstFrame = page.locator('[data-cs-frame]').first();
      await expect(firstFrame).toBeVisible();
      const lcpImg = await page.locator('[data-cs-frame] img[fetchpriority="high"]').count();
      const placeholder = await page.locator('[data-cs-frame] .ph').count();
      expect(lcpImg + placeholder).toBeGreaterThan(0);
      if (lcpImg > 0) expect(lcpImg).toBe(1);

      // Nav works (ClientRouter click through the router). On mobile
      // widths the links live behind the hamburger toggle.
      if (viewport.width < 760) {
        await page.locator('[data-nav-toggle]').click();
      }
      await page.locator('header nav a[href="/work/"]').first().click();
      await page.waitForURL('**/work/');
      await expect(page).toHaveTitle(/Work/);

      // Form validation: empty step 1 blocks with an inline error.
      await page.goto('/', { waitUntil: 'load' });
      await page.locator('#contact').scrollIntoViewIfNeeded();
      await page.locator('[data-enq-next]').click();
      await expect(page.locator('#enquiry-interests-error')).toBeVisible();

      expect(errors).toEqual([]);
    });
  }
}

test('animations are enabled by default (no tier param)', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'load' });

  // The capability classifier must put a regular desktop visit in the
  // full-motion tier: the tier system no longer downgrades devices,
  // and only prefers-reduced-motion (or an explicit ?tier= for QA)
  // disables the animation stack.
  await expect
    .poll(() => page.evaluate(() => document.documentElement.dataset.tier))
    .toBe('2');

  const heroAnim = await page.evaluate(() => {
    const el = document.querySelector('.hero12-line-inner');
    return el ? getComputedStyle(el).animationName : '';
  });
  expect(heroAnim).toContain('lineUp');

  await expect(page.locator('[data-cs-frame].is-active-frame').first()).toHaveCount(1);

  // Lenis smooth scroll loads on idle for fine pointers.
  await expect
    .poll(
      () => page.evaluate(() => Boolean((window as unknown as { __lenis?: unknown }).__lenis)),
      { timeout: 10000 },
    )
    .toBe(true);
});

test('INP under 6x CPU throttle stays < 200ms', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const client = await page.context().newCDPSession(page);
  await client.send('Emulation.setCPUThrottlingRate', { rate: 6 });
  await page.goto('/?tier=2', { waitUntil: 'load' });
  await page.waitForTimeout(1500);

  const inp = await page.evaluate(async () => {
    const start = performance.now();
    document.querySelector('header nav a[href="/work/"]')?.dispatchEvent(
      new MouseEvent('click', { bubbles: true, cancelable: true }),
    );
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return performance.now() - start;
  });
  expect(inp).toBeLessThan(200);
});
