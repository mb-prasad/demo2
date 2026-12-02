import { describe, it, expect } from 'vitest';
import { JSDOM } from 'jsdom';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const pagePath = path.resolve(here, '..', 'index.html');
const require = createRequire(import.meta.url);

async function loadPage() {
  const dom = await JSDOM.fromFile(pagePath, {
    runScripts: 'dangerously',
    resources: 'usable',
  });
  await new Promise((resolve) => {
    if (dom.window.document.readyState === 'complete') resolve();
    else dom.window.addEventListener('load', () => resolve());
  });
  const doc = dom.window.document;
  return {
    dom,
    count: doc.querySelector('#count'),
    inc: doc.querySelector('#increment'),
    reset: doc.querySelector('#reset'),
    logic: doc.querySelector('#logic'),
  };
}

describe('counter page', () => {
  it('renders count 0 and a button on load', async () => {
    const { count, inc } = await loadPage();
    expect(count).not.toBeNull();
    expect(count.textContent.trim()).toBe('0');
    expect(inc).not.toBeNull();
    expect(inc.tagName).toBe('BUTTON');
  });

  it('click increments displayed count', async () => {
    const { count, inc } = await loadPage();
    for (let i = 0; i < 3; i++) inc.click();
    expect(count.textContent.trim()).toBe('3');
  });

  it('counter module increment and reset logic', () => {
    const mod = require('../js/counter.js');
    const c = mod.createCounter();
    expect(c.value ?? c).toBe(0);
    const first = mod.increment(c);
    expect(first.value ?? first).toBe(1);
    const second = mod.increment(first);
    expect(second.value ?? second).toBe(2);
    const r = mod.reset(second);
    expect(r.value ?? r).toBe(0);
  });

  it('reset button sets count to 0', async () => {
    const { count, inc, reset } = await loadPage();
    expect(reset).not.toBeNull();
    inc.click();
    inc.click();
    expect(count.textContent.trim()).toBe('2');
    reset.click();
    expect(count.textContent.trim()).toBe('0');
  });

  it('page shows counter logic explanation', async () => {
    const { logic } = await loadPage();
    expect(logic).not.toBeNull();
    const text = logic.textContent.trim();
    expect(text.length).toBeGreaterThan(0);
    expect(text).toMatch(/increment|\+\s*1/i);
  });
});
