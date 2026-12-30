import { resolve } from "node:path";
export async function mount(page, mini = false, dark = false, width = 520) {
  await page.setViewportSize({ width, height: 820 });
  await page.setContent("<style>body{margin:0;overflow-anchor:none}ha-card{border-radius:16px}</style>");
  await page.addScriptTag({ path: resolve("dist/ha-sensor-drift-card.js") });
  await page.evaluate(
    ({ mini, dark }) => {
      Date.now = () => Date.UTC(2026, 5, 29);
      customElements.define(
        "ha-card",
        class extends HTMLElement {
          connectedCallback() {
            queueMicrotask(() => {
              if (!this.shadowRoot) this.attachShadow({ mode: "open" }).innerHTML = "<slot></slot>";
            });
          }
        },
      );
      const ids = ["sensor.central", "sensor.window", "sensor.bookcase"];
      const states = {},
        entities = {};
      ids.forEach((id, i) => {
        states[id] = {
          state: ["21.0", "21.8", "21.1"][i],
          attributes: { unit_of_measurement: "°C", friendly_name: ["Central probe", "Window", "Bookcase"][i], device_class: "temperature" },
        };
        entities[id] = { area_id: "living" };
      });
      window.calls = [];
      const ha = {
        states,
        entities,
        areas: { living: { name: "Living room" } },
        language: "en",
        themes: { darkMode: dark },
        callWS: async (q) => {
          window.calls.push(q);
          return Object.fromEntries(
            ids.map((id, i) => [
              id,
              Array.from({ length: 672 }, (_, j) => ({
                start: Date.parse(q.start_time) + j * 3600000,
                mean:
                  21 +
                  [
                    [0, 0, 0, 0],
                    [0.1, 0.3, 0.5, 0.8],
                    [0, 0.1, 0, 0.1],
                  ][i][Math.floor(j / 168)],
              })),
            ]),
          );
        },
      };
      const card = document.createElement(mini ? "sensor-drift-mini-card" : "sensor-drift-card");
      card.setConfig({ entities: ids });
      card.hass = ha;
      window.card = card;
      document.body.append(card);
    },
    { mini, dark },
  );
  await page.waitForFunction(() => window.card?.rows?.length === 2);
  return page.locator("ha-card");
}
