import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mount } from "../scripts/fixture.mjs";
let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
});
after(async () => await browser?.close());
for (const mini of [false, true])
  test(`layout, scroll and redraw: mini=${mini}`, async () => {
    const page = await browser.newPage();
    const box = await mount(page, mini, true, 375);
    assert.equal(await box.locator("header span").textContent(), "Drift");
    assert.equal(await box.locator("header").evaluate((el) => el.offsetHeight), 90);
    if (mini) {
      assert.equal(await box.evaluate((el) => el.offsetHeight), 90);
      await box.locator("button").click();
    }
    assert.equal(await box.locator(".row").count(), 2);
    const result = await page.evaluate(async () => {
      const c = window.card;
      const before = c.box;
      const node = before.querySelector("header");
      const height = before.offsetHeight;
      document.body.style.paddingTop = "1400px";
      window.scrollTo(0, document.body.scrollHeight);
      const y = window.scrollY;
      const observer = new MutationObserver(() => {});
      observer.observe(before, { attributes: true, childList: true, subtree: true, characterData: true });
      const now = Date.now();
      for (let i = 0; i < 100; i++) {
        Date.now = () => now + i * 160;
        c.hass.states["sensor.central"].state = String(21 + i * 0.0000001);
        c.hass = { ...c.hass };
      }
      const writes = observer.takeRecords().length;
      const same = node === before.querySelector("header");
      c.hass.states["sensor.central"].state = "22";
      c.hass = { ...c.hass };
      await new Promise((resolve) => requestAnimationFrame(resolve));
      return [
        writes,
        same,
        c.box === before,
        c.box.offsetHeight === height,
        y > 0 && window.scrollY === y,
        c.box.textContent.includes("22.0"),
        window.calls.length,
      ];
    });
    assert.deepEqual(result, [0, true, true, true, true, true, 1]);
    if (mini) {
      // A click in the card leaves it open, a click elsewhere folds it back.
      await box.locator("header strong").click();
      assert.equal(await box.locator("section").count(), 1);
      await page.evaluate(() => document.body.click());
      assert.equal(await box.locator("section").count(), 0);
    }
    await page.close();
  });
test("picker, editor, input checks, errors and unavailable history", async () => {
  const page = await browser.newPage();
  const box = await mount(page);
  const info = await page.evaluate(() => {
    const c = window.card;
    const editor = c.constructor.getConfigElement();
    editor.setConfig(c.config);
    editor.hass = c.hass;
    let invalid = 0;
    for (const config of [{ threshold: -1 }, { entities: ["sensor.a", "sensor.a"] }])
      try {
        c.setConfig(config);
      } catch {
        invalid++;
      }
    c.hass = {
      ...c.hass,
      callWS: async () => {
        throw Error("offline");
      },
    };
    c.setConfig({ entities: ["sensor.window", "sensor.central"] });
    return [
      window.customCards.filter((x) => x.preview).length,
      editor.form.schema.length,
      invalid,
      c.constructor.getStubConfig().threshold,
    ];
  });
  assert.deepEqual(info, [2, 5, 2, 0.5]);
  await box.getByText("History unavailable", { exact: true }).first().waitFor();
  await page.evaluate(() => window.card.setConfig({ entities: ["sensor.missing", "sensor.central"] }));
  assert.match(await box.textContent(), /Select/);
  await page.close();
});

test("the scene follows the theme and the pill stays aligned with the title", async () => {
  const page = await browser.newPage();
  const box = await mount(page, true);
  for (const width of [320, 375, 520]) {
    await page.setViewportSize({ width, height: 640 });
    const dimensions = await box.evaluate(el => {
      const bounds = selector => el.querySelector(selector).getBoundingClientRect();
      const center = selector => bounds(selector).top + bounds(selector).height / 2;
      return [el.offsetHeight, el.scrollWidth, bounds("header i").width, Math.abs(center("strong") - center("span")) <= 1];
    });
    assert.deepEqual(dimensions, [90, width, 40, true]);
  }
  const states = await page.evaluate(() => {
    const card = window.card;
    const readings = [];
    for (const status of ["drift", "offset", "stable", "missing"]) {
      card.rows = card.rows.map(row => ({ ...row, status }));
      card.draw();
      const pill = card.box.querySelector("header span");
      const led = card.box.querySelector("aside em");
      readings.push([pill.textContent, getComputedStyle(pill).color, getComputedStyle(led, "::before").backgroundColor]);
    }
    return readings;
  });
  assert.deepEqual(states.map(row => row[0]), ["Drift", "Offset", "Stable", "Insufficient data"]);
  assert.equal(new Set(states.map(row => row[1])).size, 4);
  for (const [, color, led] of states) assert.equal(color, led);
  assert.equal(await box.evaluate(el => el.classList.contains("night")), false);
  await page.evaluate(() => window.card.setConfig({ illustration_theme: "night" }));
  assert.equal(await box.evaluate(el => el.classList.contains("night") && !el.classList.contains("dark")), true);
  await page.close();
});

for (const mini of [false, true])
  test(`a new hour keeps the chart, the height and the scroll position: mini=${mini}`, async () => {
    const page = await browser.newPage();
    const box = await mount(page, mini, false, 375);
    if (mini) await box.locator("button").click();
    const result = await page.evaluate(async () => {
      const { card } = window;
      const frame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      document.body.style.paddingTop = "1400px";
      window.scrollTo(0, document.body.scrollHeight);
      await frame();
      const read = () => [window.scrollY, card.offsetHeight, card.shadowRoot.querySelectorAll("circle").length];
      const before = read();
      const states = [];
      const answer = card.hass.callWS;
      for (const failing of [false, true]) {
        const now = Date.now() + 3600000;
        Date.now = () => now;
        let release;
        const gate = new Promise((resolve) => (release = resolve));
        card.hass = { ...card.hass, callWS: async (q) => (await gate, failing ? Promise.reject(Error("offline")) : answer(q)) };
        await frame();
        states.push(read());
        release();
        await frame();
        states.push(read());
      }
      return { before, states, start: card.start, now: Date.now() };
    });
    assert.ok(result.before[0] > 0 && result.before[2] === 8);
    for (const state of result.states) assert.deepEqual(state, result.before);
    // The second hour failed: the window is still the one of the first.
    assert.equal(result.start, result.now - 3600000 - 672 * 3600000);
    await page.close();
  });

test("below the fold the card has its height and asks for nothing", async () => {
  const page = await browser.newPage();
  await mount(page, false, false, 375);
  const result = await page.evaluate(async () => {
    const wait = () => new Promise((resolve) => setTimeout(resolve, 100));
    const full = window.card.offsetHeight;
    document.body.style.paddingTop = "3000px";
    const card = document.createElement("sensor-drift-card");
    card.setConfig(window.card.config);
    card.hass = window.card.hass;
    const calls = window.calls.length;
    document.body.append(card);
    await wait();
    const hidden = [card.offsetHeight === full, window.calls.length - calls];
    window.scrollTo(0, document.body.scrollHeight);
    await wait();
    return [...hidden, card.offsetHeight === full, window.calls.length > calls, card.shadowRoot.querySelectorAll("circle").length];
  });
  assert.deepEqual(result, [true, 0, true, true, 8]);
  await page.close();
});
