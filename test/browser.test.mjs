import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mount } from "../scripts/fixture.mjs";
let browser;
before(async () => {
  browser = await chromium.launch();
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
      await box.locator("header strong").click();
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
  assert.deepEqual(info, [2, 3, 2, 0.5]);
  await box.getByText("History unavailable", { exact: true }).first().waitFor();
  await page.evaluate(() => window.card.setConfig({ entities: ["sensor.missing", "sensor.central"] }));
  assert.match(await box.textContent(), /Select/);
  await page.close();
});
