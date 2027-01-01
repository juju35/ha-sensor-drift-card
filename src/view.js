import { STRINGS } from "./i18n/strings.js";

// Material Design Icons by Pictogrammers, Apache 2.0.
const paths = {
  chart: "M16,11.78L20.24,4.45L21.97,5.45L16.74,14.5L10.23,10.75L5.46,19H22V21H2V3H4V17.54L9.5,8L16,11.78Z",
  stable:
    "M10 13V5C10 3.34 8.66 2 7 2S4 3.34 4 5V13C1.79 14.66 1.34 17.79 3 20S7.79 22.66 10 21 12.66 16.21 11 14C10.72 13.62 10.38 13.28 10 13M7 4C7.55 4 8 4.45 8 5V8H6V5C6 4.45 6.45 4 7 4M16.25 15.16L13.5 12.16L14.66 11L16.25 12.59L19.84 9L21 10.41L16.25 15.16",
  alert:
    "M17 13V7H19V13H17M17 17V15H19V17H17M13 13V5C13 3.3 11.7 2 10 2S7 3.3 7 5V13C4.8 14.7 4.3 17.8 6 20S10.8 22.7 13 21 15.7 16.2 14 14C13.7 13.6 13.4 13.3 13 13M10 4C10.6 4 11 4.4 11 5V8H9V5C9 4.4 9.4 4 10 4Z",
  expand:
    "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
  collapse:
    "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
  missing: "M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",
};
const escapeText = (value) =>
  String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const tone = (status) => ({ stable: "var(--a)", drift: "var(--r)", offset: "var(--warn)" })[status] || "var(--m)";
const icon = (name) =>
  `<i><svg viewBox="0 0 24 24" style="width:24px" aria-hidden="true"><path fill="currentColor" d="${paths[name === "loading" ? "missing" : name] || paths.alert}"/></svg></i>`;
const room = `<div class="window"></div><div class="plant">${[-65, -35, -10, 24, 55].map((a) => `<u style="transform:rotate(${a}deg)"></u>`).join("")}</div>`;
const dash = ["", "7 3", "2 3", "10 3 2 3", "5 5", "12 5"];
export function strings(hass) {
  const locale = hass?.locale?.language || hass?.language || "en";
  const lang = locale in STRINGS ? locale : locale.split("-")[0];
  return { ...STRINGS.en, ...STRINGS[lang], locale };
}
function formatter(Format, options) {
  let language, formatter;
  return (locale) => {
    if (!formatter || language !== locale) {
      formatter = new Format(locale, options);
      language = locale;
    }
    return formatter;
  };
}
const datesFor = formatter(Intl.DateTimeFormat, { day: "numeric", month: "short" });
const numbersFor = formatter(Intl.NumberFormat, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
function chart(rows, threshold, start, t, format, name) {
  const limit = Math.max(threshold * 1.25, ...rows.flatMap((row) => row.values.map(Math.abs)));
  const y = (value) => (70 - (value / limit) * 60).toFixed(1);
  const x = (i) => 58 + 118 * i;
  const dates = datesFor(t.locale);
  const guides = [threshold, 0, -threshold]
    .map(
      (v) =>
        `<text x="0" y="${Number(y(v)) + 4}" fill="var(--m)">${format(v)}</text><path d="M56 ${y(v)}H422" stroke="${v ? "var(--r)" : "var(--m)"}" opacity=".65" stroke-dasharray="${v ? "4 4" : "none"}"/>`,
    )
    .join("");
  const curves = rows
    .map(({ id, values, status }, i) =>
      values
        .map((v, k) => {
          if (v === null) return "";
          const prev = values[k - 1];
          const line =
            prev == null
              ? ""
              : `<path d="M${x(k - 1)} ${y(prev)}L${x(k)} ${y(v)}" stroke="${tone(status)}" stroke-width="3" stroke-dasharray="${dash[i] || "none"}"/>`;
          return `${line}<circle cx="${x(k)}" cy="${y(v)}" r="4" fill="${tone(status)}"><title>${name(id)} · ${format(v)}</title></circle>`;
        })
        .join(""),
    )
    .join("");
  return `<svg role="img" aria-label="${t.weekly}" viewBox="0 0 440 140">${guides}${curves}</svg><footer>${Array.from({ length: 4 }, (_, i) => `<time>${dates.format(start + i * 168 * 3600000)}</time>`).join("")}</footer>`;
}
export function render(card) {
  const { ha, ids, config, mini, open, phase, start } = card;
  // While the history loads, the same chart and the same tiles, without values: the card keeps its height.
  const waiting = phase === "loading";
  const rows = waiting ? ids.slice(1).map((id) => ({ id, values: [], status: "loading", latest: null })) : card.rows;
  const t = strings(ha);
  const status = phase || ["drift", "offset", "missing", "stable"].find((key) => rows.some((r) => r.status === key)) || "choose";
  const state = (id) => ha.states[id];
  const name = (id) => escapeText(state(id)?.attributes.friendly_name || id);
  const unit = state(ids[0])?.attributes.unit_of_measurement || "";
  const numeric = numbersFor(t.locale);
  const format = (v) => (v == null ? "—" : (v > 0 ? "+" : "") + numeric.format(v || 0));
  const reading = (id) => {
    const live = state(id)?.state;
    return live?.trim() && Number.isFinite(Number(live))
      ? numeric.format(Number(live)) + (unit === "K" ? " K" : unit === "%" ? "%" : "°")
      : "—";
  };
  const alert = rows.find((row) => row.status === status);
  const shown = reading(alert?.id || ids[1]);
  // The sensor at fault: its screen goes from the reference to its own value, in three steps. The
  // screen is as wide as the longest of them.
  const off = ["drift", "offset"].includes(status);
  const [from, to] = [ids[0], alert?.id].map((id) => Number(state(id)?.state?.trim() || Number.NaN));
  const suffix = unit === "K" ? " K" : unit === "%" ? "%" : "°";
  const steps = off && Number.isFinite(to - from) && shown !== reading(ids[0]) ? [0, 1, 2, 3].map((i) => numeric.format(from + ((to - from) * i) / 3) + suffix) : [];
  const screen = steps.length ? `<b class="live" style="min-width:${Math.max(...steps.map((s) => s.length))}ch">${shown}</b><b class="roll" aria-hidden="true"><u>${steps.join("<br>")}</u></b>` : shown;
  const scene = ids.length
    ? `<aside><em><code>${screen}</code></em><em><code>${reading(ids[0])}</code></em></aside>`
    : "";
  const zoom = open ? t.zoom_out : t.zoom_in;
  const toggle = mini
    ? `<button class="zoom" title="${zoom}" aria-label="${zoom}" aria-expanded="${!!open}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${open ? paths.collapse : paths.expand}"/></svg></button>`
    : "";
  const area = ha.entities?.[ids[0]];
  const label = ha.areas?.[area?.area_id || ha.devices?.[area?.device_id]?.area_id]?.name;
  const header = `<header class="${mini ? "mini" : "full"}${off ? " off" : ""}" style="--tone:${tone(status)}">${icon("chart")}<div><strong>${escapeText(config.title || t.name)}</strong><small>${escapeText(label || t.weekly)}</small></div>${room}${scene}<span title="${t[status]}">${t[status]}</span>${toggle}</header>`;
  if (mini && !open) return header;
  if (phase && !waiting) return `${header}<section role="status">${t[phase]}</section>`;
  const tiles = rows
    .map(
      ({ id, status, latest }, i) =>
        `<div class="row" style="color:${tone(status)}">${icon(status)}<div><b>${name(id)}</b><svg style="width:24px;display:inline" viewBox="0 0 24 8"><path d="M0 4H24" stroke="currentColor" stroke-width="3" stroke-dasharray="${dash[i] || "none"}"/></svg> ${format(latest)} ${unit}</div><span title="${t[status]}">${t[status]}</span></div>`,
    )
    .join("");
  return `${header}<section><strong>${t.reference} · ${name(ids[0])}</strong><p>${t.weekly} · ${t.threshold} ±${numeric.format(config.threshold)} ${unit}</p>${chart(rows, config.threshold, start, t, format, name)}${tiles}</section>`;
}
