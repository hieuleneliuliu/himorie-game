import { chromium } from 'playwright-core';
import { generateSave } from './seed-save.mjs';
import { mkdirSync } from 'node:fs';
mkdirSync('test/shots/phase-e3-after', { recursive: true });
const { save } = await generateSave('mid', { playerName: 'lam.tran' });
const b = await chromium.launch({ args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
await p.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(800);
await p.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click();
await p.waitForTimeout(400);
await p.locator('[data-open-case]').first().click({ force: true });
await p.waitForTimeout(700);
await p.locator('button.tab', { hasText: 'Hiện trường' }).first().click();
await p.waitForTimeout(900);
await p.screenshot({ path: 'test/shots/phase-e3-after/scene-phong04.png' });
// chọn một hotspot chưa thu thập
const spot = p.locator('[data-hotspot][data-state="idle"]').first();
if (await spot.count()) { await spot.click({ force: true }); await p.waitForTimeout(800); }
await p.screenshot({ path: 'test/shots/phase-e3-after/scene-hotspot-selected.png' });
// sân sau
await p.locator('button[data-scene="baixe"]').first().click({ force: true });
await p.waitForTimeout(900);
await p.screenshot({ path: 'test/shots/phase-e3-after/scene-baixe.png' });
console.log('errors', errs.length ? errs.slice(0,3) : 'none');
await b.close();
