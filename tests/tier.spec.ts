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
      const lcp = page.locator('img[fetchpriority="high"]').first();
      await expect(lcp).toHaveCount(1);

      // Nav works (ClientRouter-less direct click through the router).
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
