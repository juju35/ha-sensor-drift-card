import { readFileSync } from "node:fs";
import vm from "node:vm";
export const source = readFileSync("dist/ha-sensor-drift-card.js", "utf8");
export function load() {
  const context = { window: {}, customElements: { define() {} }, HTMLElement: class {}, console, setTimeout, clearTimeout };
  return vm.runInNewContext(`${source}\n;({compare,group,STYLE,STRINGS})`, context);
}
