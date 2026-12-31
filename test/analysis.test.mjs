import assert from "node:assert/strict";
import { test } from "node:test";
import { readdirSync, readFileSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parse } from "css-tree";
import { load, source } from "./source.mjs";
const { compare, group, STYLE, STRINGS } = load();
const series = (weeks) => Array.from({ length: 672 }, (_, i) => ({ start: i * 3600000, mean: weeks[Math.floor(i / 168)] }));
const reference = series([0, 0, 0, 0]);
const evaluate = (b) => compare({ a: reference, b }, ["a", "b"], 0, 0.5)[0];
for (const [status, values] of [
  ["drift", [0.1, 0.3, 0.5, 0.8]],
  ["drift", [-0.2, -0.4, -0.6, -0.9]],
  ["stable", [0, 0.1, 0.1, 0]],
  ["offset", [1, 1, 1, 1]],
  ["offset", [0.2, 0.6, 0.4, 0.9]],
]) {
  test(`${status} ${values}`, () => assert.equal(evaluate(series(values)).status, status));
}
test("matches timestamps, rejects incomplete weeks and ignores isolated spikes", () => {
  const data = series([0.1, 0.2, 0.3, 0.8]);
  data[3].mean = 100;
  data[4].mean = null;
  assert.equal(evaluate(data.reverse()).values[0], 0.1);
  assert.equal(evaluate(data.slice(100)).status, "missing");
  assert.equal(evaluate([]).latest, null);
});
test("discovery is local to one area and one unit", () => {
  const h = { states: {}, devices: { hub: { area_id: "room" } }, entities: {} };
  for (const id of ["sensor.a", "sensor.b", "sensor.c", "sensor.d", "sensor.e", "sensor.f"]) {
    h.states[id] = { attributes: { device_class: "temperature", unit_of_measurement: "°C" } };
    h.entities[id] = { device_id: "hub" };
  }
  h.entities["sensor.a"].hidden = true;
  h.entities["sensor.b"].entity_category = "diagnostic";
  h.entities["sensor.c"].area_id = "elsewhere";
  h.states["sensor.d"].attributes.unit_of_measurement = "°F";
  assert.deepEqual([...group(h, {})], ["sensor.e", "sensor.f"]);
  assert.equal(group(h, { entities: ["sensor.d", "sensor.f"] }).length, 0);
  assert.equal(group(h, { area: "elsewhere" }).length, 0);
});
test("charter and stylesheet syntax", () => {
  parse(STYLE, {
    onParseError(e) {
      throw e;
    },
  });
  for (const rule of ["height:90px", "border-radius:10px", "width:40px", "width:24px;height:24px", "font-size:13px"])
    assert.ok(STYLE.includes(rule));
  // The only button is the frosted one of the mini card.
  assert.match(STYLE, /\.zoom\{[^}]*background:rgba\(255,255,255,\.55\)/);
});
test("English bundle and 21 complete dictionaries", async () => {
  assert.equal(Object.keys(STRINGS).length, 22);
  assert.ok(!source.includes("Médianes"));
  for (const lang of Object.keys(STRINGS)) {
    const dict = (await import(`../src/i18n/${lang}.js`)).default;
    assert.deepEqual(Object.keys(dict), Object.keys(STRINGS.en));
    if (lang !== "en") assert.ok(readFileSync(`dist/ha-sensor-drift-card.i18n.${lang}.js`, "utf8").includes(dict.weekly));
  }
});
function orphanScreenshots(folder, readme) {
  // The first checkout has no captures until the App pushes them.
  let files;
  try {
    files = readdirSync(folder);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  return files.filter(file => !file.startsWith(".") && !readme.includes(`screenshots/${file}`));
}

test("no orphan screenshots", () => {
  assert.deepEqual(orphanScreenshots("screenshots", readFileSync("README.md", "utf8")), []);
});
test("first checkout may lack the folder but an unlisted capture fails", t => {
  const root = mkdtempSync(join(tmpdir(), "drift-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  assert.deepEqual(orphanScreenshots(join(root, "absent"), ""), []);
  writeFileSync(join(root, "mini.png"), "");
  assert.deepEqual(orphanScreenshots(root, ""), ["mini.png"]);
  assert.deepEqual(orphanScreenshots(root, "screenshots/mini.png"), []);
});
