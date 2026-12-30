import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { mount } from "../fixture.mjs";
mkdirSync("screenshots", { recursive: true });
const browser = await chromium.launch({ args: ["--disable-partial-raster"] });
try {
  for (const mini of [false, true])
    for (const dark of [false, true]) {
      const page = await browser.newPage({ timezoneId: "UTC" });
      const box = await mount(page, mini, dark);
      await page.evaluate(() => {
        for (const root of [document, window.card.shadowRoot]) for (const a of root.getAnimations()) a.pause();
      });
      await box.screenshot({ path: `screenshots/${mini ? "mini" : "card"}${dark ? "-dark" : ""}.png` });
      await page.close();
    }
} finally {
  await browser.close();
}
