// Generate src/data/receipts.json by running Lighthouse against a
// local production preview (Part 13). Usage: npm run receipts
// Writes category scores (0-100), LCP, total JS KB and today's date.
// The homepage receipts band renders only when isPlaceholder is false.

import { spawn } from 'node:child_process';
import { writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 4333;
const URL = `http://127.0.0.1:${PORT}/`;
const OUT_FILE = join(ROOT, 'src', 'data', 'receipts.json');
const LH_OUT = join(ROOT, '.lighthouse-receipts.json');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(URL, { signal: AbortSignal.timeout(2000) });
      if (res.ok) return;
    } catch {}
    await sleep(500);
  }
  throw new Error('preview server did not come up');
}

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: 'inherit', shell: true, cwd: ROOT, ...opts });
    child.on('error', reject);
    child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`))));
  });
}

const preview = spawn('npx', ['astro', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], {
  cwd: ROOT, shell: true, stdio: 'ignore',
});

try {
  await waitForServer();
  await run('npx', [
    '-y', 'lighthouse', URL,
    '--only-categories=performance,accessibility,seo,best-practices',
    '--chrome-flags=--headless=new --no-sandbox',
    '--output=json', `--output-path=${LH_OUT}`, '--quiet',
  ]);
  const { readFileSync } = await import('node:fs');
  const report = JSON.parse(readFileSync(LH_OUT, 'utf8'));
  const audits = report.audits ?? {};
  const score = (key) => Math.round((report.categories?.[key]?.score ?? 0) * 100);
  const lcp = audits['largest-contentful-paint']?.displayValue ?? '';
  const jsRow = (audits['resource-summary']?.details?.items ?? []).find((item) => item.resourceType === 'script');
  const jsKb = jsRow ? Math.round((jsRow.transferSize ?? 0) / 1024) : 0;
  const data = {
    isPlaceholder: false,
    date: new Date().toISOString().slice(0, 10),
    performance: score('performance'),
    accessibility: score('accessibility'),
    seo: score('seo'),
    bestPractices: score('best-practices'),
    lcp,
    jsKb,
  };
  writeFileSync(OUT_FILE, `${JSON.stringify(data, null, 2)}\n`);
  console.log('receipts written:', JSON.stringify(data));
} finally {
  preview.kill();
  if (existsSync(LH_OUT)) unlinkSync(LH_OUT);
}
