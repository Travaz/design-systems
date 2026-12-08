// TEMPORARY diagnostic (remove before merge): why does the specimen change height between two screenshots in CI?
import { test } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { DIST_DIR } from '../../tools/lib/system.mjs';

const measure = (page) => page.evaluate(() => {
  const out = { inner: innerWidth, client: document.documentElement.clientWidth, scroll: document.documentElement.scrollHeight, fonts: [...document.fonts].map((f) => `${f.family}/${f.weight}/${f.style}:${f.status}`).join(' '), els: {} };
  document.querySelectorAll('body *').forEach((el, i) => { const r = el.getBoundingClientRect(); out.els[i] = `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''}${el.id ? '#' + el.id : ''} h=${Math.round(r.height * 10) / 10} w=${Math.round(r.width * 10) / 10}`; });
  return out;
});
function diff(a, b, label) {
  console.log(`[diag] ${label}: inner ${a.inner}->${b.inner} client ${a.client}->${b.client} scroll ${a.scroll}->${b.scroll}`);
  if (a.fonts !== b.fonts) console.log(`[diag]   fonts before: ${a.fonts}\n[diag]   fonts after:  ${b.fonts}`);
  let n = 0;
  for (const k of Object.keys(a.els)) if (a.els[k] !== b.els[k] && n++ < 25) console.log(`[diag]   ${a.els[k]}  ->  ${b.els[k]}`);
  if (n > 25) console.log(`[diag]   ... ${n} elements changed`);
}

for (const theme of ['light', 'dark']) {
  test(`diag specimen ${theme}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
    await page.goto(pathToFileURL(path.join(DIST_DIR, 'apis', 'specimen.html')).href, { waitUntil: 'networkidle' });
    await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, theme);
    await page.evaluate(() => document.fonts.ready);
    { const vp = page.viewportSize(); await page.setViewportSize({ width: vp.width, height: vp.height + 1 }); await page.setViewportSize(vp); }
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    let prev = await measure(page);
    console.log(`[diag] ${theme} start: scroll ${prev.scroll} inner ${prev.inner} client ${prev.client}\n[diag]   fonts: ${prev.fonts}`);
    for (let i = 1; i <= 4; i++) {
      await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' });
      const cur = await measure(page);
      diff(prev, cur, `${theme} after screenshot ${i}`);
      prev = cur;
    }
    await page.waitForTimeout(2000);
    diff(prev, await measure(page), `${theme} after 2s idle`);
  });
}
