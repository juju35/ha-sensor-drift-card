import { group, compare, HOUR, WEEK, WINDOWS } from "./statistics.js";
import { STYLE, render, strings } from "./view.js";
import { pickerDefine } from "./card-picker.js";

const SENSOR_DRIFT_VERSION = "__VERSION__";
class DriftCard extends HTMLElement {
  static getStubConfig() {
    return { threshold: 0.5 };
  }
  static getConfigElement() {
    return document.createElement("sensor-drift-card-editor");
  }
  getCardSize() {
    return this.mini && !this.open ? 2 : 6 + (this.ids?.length || 1);
  }
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `<style>:host{display:block}${STYLE}</style><ha-card></ha-card>`;
    this.box = this.shadowRoot.querySelector("ha-card");
    this.box.addEventListener("click", (event) => {
      if (!event.target.closest("button")) return;
      this.open = !this.open;
      this.draw();
    });
    this.close = (event) => {
      if (this.open && !event.composedPath().includes(this.box.querySelector("button"))) {
        this.open = false;
        this.draw();
      }
    };
  }
  connectedCallback() {
    this.observer = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      clearTimeout(this.timer);
      this.refresh();
    });
    this.observer.observe(this);
    if (this.mini) document.addEventListener("click", this.close, true);
  }
  disconnectedCallback() {
    this.observer?.disconnect();
    document.removeEventListener("click", this.close, true);
    clearTimeout(this.timer);
    this.visible = false;
    this.open = false;
  }
  setConfig(config) {
    const ids = config.entities;
    if (
      ids !== undefined &&
      (!Array.isArray(ids) ||
        ids.length < 2 ||
        ids.length > 7 ||
        new Set(ids).size !== ids.length ||
        ids.some((id) => typeof id !== "string" || !/^sensor\.[a-z0-9_]+$/.test(id)))
    )
      throw new Error("entities: sensor.* × 2…7");
    const threshold = config.threshold ?? 0.5;
    if (!Number.isFinite(threshold) || threshold < 0.1 || threshold > 100 || Math.round(threshold * 10) / 10 !== threshold)
      throw new Error("threshold: 0.1…100");
    this.config = { ...config, threshold };
    this.selection = null;
    this.refresh();
  }
  set hass(value) {
    this.ha = value;
    this.refresh();
  }
  get hass() {
    return this.ha;
  }
  refresh() {
    if (!this.visible || !this.ha || !this.config) return;
    const h = this.ha;
    const prior = this.selection;
    const now = Date.now();
    if (
      !prior ||
      prior.entities !== h.entities ||
      prior.devices !== h.devices ||
      now >= prior.until ||
      prior.signature !== this.signature()
    ) {
      this.ids = group(h, this.config);
      this.selection = { entities: h.entities, devices: h.devices, until: now + 60000, signature: this.signature() };
    }
    const end = Math.floor(now / HOUR) * HOUR;
    const key = JSON.stringify([this.ids, end, this.selection.signature, h.user?.id]);
    if (this.key !== key || now >= this.retry) {
      this.key = key;
      this.retry = Infinity;
      this.rows = [];
      this.data = null;
      this.start = end - WINDOWS * WEEK * HOUR;
      this.phase = this.ids.length ? "loading" : "choose";
      if (this.ids.length) this.load(key, end);
    }
    if (this.data && this.threshold !== this.config.threshold) {
      this.threshold = this.config.threshold;
      this.rows = compare(this.data, this.ids, this.start, this.threshold);
    }
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.refresh(), Math.max(500, Math.min(this.retry, end + HOUR, this.selection.until) - now));
    this.draw();
  }
  signature() {
    return this.ids.map((id) => this.ha.states[id]?.attributes.unit_of_measurement).join(",");
  }
  units() {
    const unit = this.ha.states[this.ids[0]].attributes.unit_of_measurement;
    return unit === "%" ? {} : { units: { temperature: unit } };
  }
  async load(key, end) {
    const request = Symbol();
    this.pending = request;
    try {
      const data = await this.ha.callWS({
        type: "recorder/statistics_during_period",
        statistic_ids: this.ids,
        start_time: new Date(this.start).toISOString(),
        end_time: new Date(end).toISOString(),
        period: "hour",
        types: ["mean"],
        ...this.units(),
      });
      if (request !== this.pending || key !== this.key) return;
      this.data = data || {};
      this.threshold = undefined;
      this.phase = null;
    } catch {
      if (request !== this.pending || key !== this.key) return;
      this.retry = Date.now() + 60000;
      this.phase = "failed";
    }
    queueMicrotask(() => this.refresh());
  }
  draw() {
    const night = this.config.illustration_theme === "night" || (this.config.illustration_theme !== "day" && this.ha.themes?.darkMode);
    const html = render(this);
    const content = `${this.ha.themes?.darkMode}:${night}\n${html}`;
    if (content === this.last) return;
    this.last = content;
    this.box.classList.toggle("dark", !!this.ha.themes?.darkMode);
    this.box.classList.toggle("night", !!night);
    const focus = this.shadowRoot.activeElement?.tagName === "BUTTON";
    this.box.innerHTML = html;
    if (focus) this.box.querySelector("button")?.focus({ preventScroll: true });
  }
}
class DriftMini extends DriftCard {
  mini = true;
}
class DriftEditor extends HTMLElement {
  setConfig(config) {
    this.config = config;
    this.update();
  }
  set hass(hass) {
    this.ha = hass;
    this.update();
  }
  update() {
    if (!this.ha || !this.config) return;
    const t = strings(this.ha);
    if (!this.form) {
      this.form = document.createElement("ha-form");
      this.append(this.form);
      this.form.addEventListener("value-changed", (event) => {
        event.stopPropagation();
        const config = { ...this.config, ...event.detail.value };
        if (!event.detail.value.area) delete config.area;
        this.config = config;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
    }
    this.form.hass = this.ha;
    this.form.computeLabel = (field) => t[field.name];
    this.form.schema = [
      { name: "area", selector: { area: {} } },
      { name: "threshold", selector: { number: { min: 0.1, max: 100, step: 0.1, mode: "box" } } },
      {
        name: "illustration_theme",
        selector: { select: { options: ["auto", "day", "night"].map((value) => ({ value, label: t[value] })) } },
      },
    ];
    this.form.data = { threshold: 0.5, illustration_theme: "auto", ...this.config };
  }
}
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
