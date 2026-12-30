import { pickerDefine } from "./card-picker.js";
import { DriftCard } from "./card.js";
import { DriftMini } from "./mini-card.js";
import { DriftEditor } from "./editor.js";

const SENSOR_DRIFT_VERSION = "__VERSION__";
pickerDefine("sensor-drift-card", DriftCard);
pickerDefine("sensor-drift-mini-card", DriftMini);
pickerDefine("sensor-drift-card-editor", DriftEditor);
window.customCards = window.customCards || [];
for (const [type, name] of [
  ["sensor-drift-card", "Sensor Drift"],
  ["sensor-drift-mini-card", "Sensor Drift mini"],
]) {
  window.customCards.push({
    type,
    name,
    description: "Compare nearby sensors over four weeks.",
    preview: true,
    documentationURL: "https://github.com/juju35/ha-sensor-drift-card",
  });
}
console.info(`%c HA-SENSOR-DRIFT-CARD %c v${SENSOR_DRIFT_VERSION} `, "background:#08766d;color:#fff;font-weight:700", "");
