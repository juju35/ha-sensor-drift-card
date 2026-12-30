export const STYLE = `
*{box-sizing:border-box}
ha-card{--paper:var(--ha-card-background,#fff);--tile:#f2f5f8;--sky:#d5eeef;--a:#08766d;--r:#bd402d;--m:#546578;display:block;overflow:hidden;container-type:inline-size;color:#182f42;font:14px Roboto,-apple-system,sans-serif;margin:0;padding:0}
ha-card.dark{background:var(--ha-card-background,#202d39);color:#eef6ff;--paper:#202d39;--sky:#214457;--tile:#2c3b48;--a:#70dfce;--r:#ffa187;--m:#b6c5d5}
header{height:90px;background:linear-gradient(110deg,var(--paper),var(--sky));border-bottom:7px solid #aa7750;border-image:repeating-linear-gradient(#edba83,#ac7249 3px,#865532 4px,#c59369 7px) 7;display:flex;align-items:center;padding:12px;gap:10px;position:relative}
i{display:grid;place-items:center;border-radius:50%;width:40px;height:40px;background:color-mix(in srgb,currentColor 13%,transparent);font:24px system-ui;color:var(--tone)}
strong{font-size:17px}
small{display:block;color:var(--m);margin-top:4px;font-size:13px}
span{margin-left:auto;border-radius:20px;padding:4px 9px;background:color-mix(in srgb,currentColor 12%,transparent);font-weight:600;font-size:13px;align-self:start}
header span{color:var(--tone)}
aside{position:absolute;bottom:0;display:flex;align-items:end;gap:5px}
em{background:linear-gradient(130deg,white,#bdcccf);border-radius:9px;box-shadow:inset 0 2px white,inset -3px -4px #85949c,0 2px 4px #0005;padding:9px 10px 6px}
code{display:block;background:linear-gradient(145deg,#8baba3,#d8e6d6);color:#182e31;padding:4px;border-radius:3px;box-shadow:inset 1px 2px 3px #0005;font:bold 16px monospace}
em:after{content:"";display:block;margin:6px auto;width:26px;height:5px;background:repeating-linear-gradient(90deg,#667780 0 2px,transparent 2px 4px)}
em+em{zoom:.8}
section{padding:16px}
div.row{display:flex;gap:10px;align-items:center;padding:12px;background:var(--tile);border-radius:10px;margin-top:8px;color:var(--a)}
div.row span{align-self:center}
b{color:var(--primary-text-color,#193648)}
.dark b{color:#edf6ff}
p{color:var(--m);margin:10px 0;font-size:13px}
svg{display:block;width:100%}
header{background:linear-gradient(90deg,var(--paper),transparent 80%),repeating-linear-gradient(90deg,transparent 0 23px,#59849a17 23px 24px),linear-gradient(var(--sky) 68%,#78929570 69%,var(--sky) 73%)}
.night em{background:linear-gradient(120deg,#afc3cf,#6a8597);box-shadow:inset 0 2px #cddfea,inset -3px -4px #465869,0 2px 6px #0009}
.night code{background:linear-gradient(120deg,#acffdf,#63cbbd)}
.window{position:absolute;bottom:13px;width:62px;height:65px;border:4px ridge #eff6f7;background:linear-gradient(120deg,#fff5,transparent 60%),linear-gradient(#79c6ed,#fff6cb);box-shadow:0 3px 4px #18394a44;overflow:hidden}
.night .window{background:radial-gradient(circle at 75% 23%,#fff5ce 5px,transparent 6px),linear-gradient(#172754,#696cb3)}
.window:before{content:"";position:absolute;inset:48% 0 0;background:linear-gradient(145deg,#96bc9c,#256768);clip-path:polygon(0 10%,55% 60%,100% 20%,100% 100%,0 100%)}
.night .window:before{background:#193451}
.window:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent 47%,#f0f3f5 47% 53%,transparent 53%),linear-gradient(transparent 46%,#f0f3f5 46% 52%,transparent 52%)}
.plant{position:absolute;bottom:0;width:26px;height:22px;border-radius:2px 2px 7px 7px;background:linear-gradient(90deg,#af5a43,#ffbb82,#bf6844);border-top:4px solid #ec996d;box-shadow:0 2px 3px #0004}
.plant u{position:absolute;bottom:100%;left:9px;transform-origin:bottom;width:8px;height:29px;border-radius:100% 0;background:linear-gradient(90deg,#35795c,#92bd63)}
@container(max-width:345px){aside em+em{display:none}
}
ha-card{--warn:#ad6100;background:var(--paper)}
ha-card:not(.night){--sky:#d5eeef}
ha-card.night{--sky:#214457}
ha-card.dark{--warn:#ffbd66}
header{padding-right:10px}
header.mini span{max-width:15%}
header strong{line-height:20px}
header small{line-height:16px}
header span{line-height:16px}
section{overflow-wrap:anywhere}
header>div:first-of-type{min-width:0;max-width:25%}
header strong,header small,span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
header span{position:relative;max-width:20%;font-size:13px;margin-top:3px}
i,button{flex:none}
.row i{color:inherit}
.row div{min-width:0;overflow-wrap:anywhere}
.row span{max-width:48%;font-size:13px}
.row b{display:block;margin-bottom:3px}
button{color:inherit;border:1px solid color-mix(in srgb,var(--primary-text-color,currentColor) 18%,transparent);background:transparent;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;align-self:start;padding:0}
button:hover{background:color-mix(in srgb,currentColor 8%,transparent)}
button svg{width:19px}
button[aria-expanded=true] svg{transform:rotate(180deg)}
p{overflow-wrap:anywhere}
footer{display:flex;justify-content:space-between;color:var(--m);padding:0 2% 5px 9%;font-size:13px}
aside{right:24%}
.window{right:49%}
.plant{right:52%}
em:first-child:after{box-shadow:8px 0 0 -1px var(--tone)}
@container(max-width:580px){.window,.plant{display:none}
aside{right:28%;zoom:.85}
}
@container(min-width:500px) and (max-width:580px){.window,.plant{display:block}
.window{right:49%}
.plant{right:52%}
aside{right:26%}
}
@container(max-width:499px){aside{right:12px;zoom:.69}
header span{margin-top:0;max-width:36%}
header{padding:7px;gap:6px}
header>div:first-of-type{max-width:37%}
section{padding:10px}
em{padding:5px 6px}
header button{margin-top:-3px}
header.mini span{max-width:29%}
}
@container(max-width:345px){aside{zoom:.66}
header strong{font-size:14px}
header span,header.mini span{max-width:26%}
.row{flex-wrap:wrap}
.row div{max-width:70%}
}
`;
// Material Design Icons by Pictogrammers, Apache 2.0.
const paths = {
  chart: "M16,11.78L20.24,4.45L21.97,5.45L16.74,14.5L10.23,10.75L5.46,19H22V21H2V3H4V17.54L9.5,8L16,11.78Z",
  stable:
    "M10 13V5C10 3.34 8.66 2 7 2S4 3.34 4 5V13C1.79 14.66 1.34 17.79 3 20S7.79 22.66 10 21 12.66 16.21 11 14C10.72 13.62 10.38 13.28 10 13M7 4C7.55 4 8 4.45 8 5V8H6V5C6 4.45 6.45 4 7 4M16.25 15.16L13.5 12.16L14.66 11L16.25 12.59L19.84 9L21 10.41L16.25 15.16",
  alert:
    "M17 13V7H19V13H17M17 17V15H19V17H17M13 13V5C13 3.3 11.7 2 10 2S7 3.3 7 5V13C4.8 14.7 4.3 17.8 6 20S10.8 22.7 13 21 15.7 16.2 14 14C13.7 13.6 13.4 13.3 13 13M10 4C10.6 4 11 4.4 11 5V8H9V5C9 4.4 9.4 4 10 4Z",
  missing: "M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",
};
const escapeText = (value) =>
  String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const tone = (status) => ({ stable: "var(--a)", drift: "var(--r)", offset: "var(--warn)" })[status] || "var(--m)";
const icon = (name) =>
  `<i><svg viewBox="0 0 24 24" style="width:24px" aria-hidden="true"><path fill="currentColor" d="${paths[name] || paths.alert}"/></svg></i>`;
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
  const { ha, ids, rows, config, mini, open, phase, start } = card;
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
  const scene = ids.length
    ? `<aside><em><code>${reading(alert?.id || ids[1])}</code></em><em><code>${reading(ids[0])}</code></em></aside>`
    : "";
  const toggle = mini
    ? `<button aria-label="${t.details}" aria-expanded="${open}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.41 8.59 12 13.17 16.59 8.59 18 10 12 16 6 10Z"/></svg></button>`
    : "";
  const area = ha.entities?.[ids[0]];
  const label = ha.areas?.[area?.area_id || ha.devices?.[area?.device_id]?.area_id]?.name;
  const header = `<header class="${mini ? "mini" : "full"}" style="--tone:${tone(status)}">${icon("chart")}<div><strong>Sensor Drift</strong><small>${escapeText(label || t.weekly)}</small></div>${room}${scene}<span title="${t[status]}">${t[status]}</span>${toggle}</header>`;
  if (mini && !open) return header;
  if (phase) return `${header}<section role="status">${t[phase]}</section>`;
  const tiles = rows
    .map(
      ({ id, status, latest }, i) =>
        `<div class="row" style="color:${tone(status)}">${icon(status)}<div><b>${name(id)}</b><svg style="width:24px;display:inline" viewBox="0 0 24 8"><path d="M0 4H24" stroke="currentColor" stroke-width="3" stroke-dasharray="${dash[i] || "none"}"/></svg> ${format(latest)} ${unit}</div><span title="${t[status]}">${t[status]}</span></div>`,
    )
    .join("");
  return `${header}<section><strong>${t.reference} · ${name(ids[0])}</strong><p>${t.weekly} · ${t.threshold} ±${numeric.format(config.threshold)} ${unit}</p>${chart(rows, config.threshold, start, t, format, name)}${tiles}</section>`;
}
