export const HOUR = 3600000;
export const WEEK = 168;
export const WINDOWS = 4;
const supported = new Set(["°C", "°F", "K"]);
export function group(hass, config) {
  const { states, entities = {}, devices = {} } = hass;
  const unit = (id) => states[id]?.attributes.unit_of_measurement;
  const valid = (id) =>
    id.startsWith("sensor.") &&
    ((supported.has(unit(id)) && states[id].attributes.device_class === "temperature") ||
      (unit(id) === "%" && states[id].attributes.device_class === "humidity"));
  const explicit = config.entities;
  if (explicit) return explicit.every((id) => valid(id) && unit(id) === unit(explicit[0])) ? explicit : [];
  const rooms = new Map();
  for (const id of Object.keys(entities).sort()) {
    const entry = entities[id];
    if (entry.hidden || entry.hidden_by || entry.disabled_by || entry.entity_category || !valid(id)) continue;
    const area = entry.area_id || devices[entry.device_id]?.area_id;
    if (!area) continue;
    const key = JSON.stringify([area, unit(id)]);
    if (!rooms.has(key)) rooms.set(key, []);
    const ids = rooms.get(key);
    ids.push(id);
  }
  for (const ids of rooms.values()) {
    const entry = entities[ids[0]];
    if (ids.length > 1 && (!config.area || (entry.area_id || devices[entry.device_id]?.area_id) === config.area)) return ids.slice(0, 7);
  }
  return [];
}

function hourly(rows, start) {
  const values = new Map();
  for (const row of rows ?? []) {
    const index = (row.start - start) / HOUR;
    if (Number.isInteger(index) && index >= 0 && index < WEEK * WINDOWS && Number.isFinite(row.mean)) values.set(index, row.mean);
  }
  return values;
}

function median(samples) {
  // Require at least half the hours, paired by timestamp, for each weekly estimate.
  if (samples.length < WEEK / 2) return null;
  samples.sort((a, b) => a - b);
  const mid = Math.floor(samples.length / 2);
  return Math.round((samples[mid] + samples[Math.floor((samples.length - 1) / 2)]) * 5) / 10;
}

export function compare(data, ids, start, threshold) {
  const reference = hourly(data[ids[0]], start);
  return ids.slice(1).map((id) => {
    const buckets = Array.from({ length: WINDOWS }, () => []);
    for (const [index, value] of hourly(data[id], start)) {
      if (reference.has(index)) buckets[Math.floor(index / WEEK)].push(value - reference.get(index));
    }
    const values = buckets.map(median);
    const latest = values.at(-1);
    // A fixed calibration offset must not be reported as a growing deviation.
    let status = "missing";
    if (!values.includes(null)) {
      const direction = Math.sign(latest);
      const growing = values.every((v, i) => !i || direction * (v - values[i - 1]) >= 0);
      const change = Math.round((Math.abs(latest) - Math.abs(values[0])) * 10) / 10;
      status = Math.abs(latest) < threshold ? "stable" : growing && change >= threshold ? "drift" : "offset";
    }
    return { id, values, status, latest };
  });
}
