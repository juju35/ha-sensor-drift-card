import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { mount } from "../fixture.mjs";
import { recordGif } from "./gif.mjs";
mkdirSync("screenshots", { recursive: true });
const browser = await chromium.launch({ args: ["--disable-partial-raster"] });
try {
  for (const mini of [false, true])
    for (const dark of [false, true]) {
      const page = await browser.newPage({ timezoneId: "UTC" });
      const box = await mount(page, mini, dark);
      const theme = dark ? "-dark" : "";
      await box.screenshot({ path: `screenshots/${mini ? "mini" : "card"}${theme}.png`, animations: "disabled" });
      if (mini) await recordGif(page, "sensor-drift-mini-card", `screenshots/drifting${theme}.gif`, 6000);
      await page.close();
    }
} finally {
  await browser.close();
}
