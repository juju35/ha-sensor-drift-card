import { group, compare, HOUR, WEEK, WINDOWS } from "./statistics.js";
import { STYLE } from "./styles.js";
import { render } from "./view.js";

// A header written again goes on moving from where it was: every loop counts from the same instant, that of the page.
const keepLoops = (root) => {
  for (const run of root.getAnimations?.() ?? []) if (run.effect.getTiming().iterations === Infinity) run.startTime = 0;
};

export class DriftCard extends HTMLElement {
  static getStubConfig() {
    return { threshold: 0.5 };
  }
  static getConfigElement() {
    return document.createElement("sensor-drift-card-editor");
  }
  getCardSize() {
    return this.mini && !this.open ? 2 : 6 + (this.ids?.length || 1);
  }
  getGridOptions() {
    return this.mini && !this.open ? { columns: 6, min_columns: 6 } : { columns: 12, min_columns: 6 };
  }
  constructor() {
    super();
    this.retry = Infinity;
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `<style>:host{display:block}${STYLE}</style><ha-card></ha-card>`;
    this.box = this.shadowRoot.querySelector("ha-card");
    this.box.addEventListener("click", (event) => {
      if (!event.target.closest("button")) return;
      this.open = !this.open;
      this.draw();
    });
    this.close = (event) => {
      if (this.open && !event.composedPath().includes(this)) {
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
    // Folded back at once: done when the card comes back on screen, it would move the page.
    if (this.open) {
      this.open = false;
      this.draw();
    }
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
    if (!this.ha || !this.config) return;
    const h = this.ha;
    const prior = this.selection;
    const now = Date.now();
    // Off screen, the card only takes its place on the page (header, empty chart, a tile per sensor): it asks for no
    // history, and does not grow when it scrolls into view.
    if (!this.visible && prior && (this.ids.length || now < prior.until)) return;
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
    const sensors = JSON.stringify([this.ids, this.selection.signature, h.user?.id]);
    if (this.sensors !== sensors) {
      this.sensors = sensors;
      this.loaded = null;
      this.rows = [];
      this.data = null;
      this.start = end - WINDOWS * WEEK * HOUR;
      this.phase = this.ids.length ? "loading" : "choose";
    }
    if (!this.visible) return this.draw();
    // A new hour, or another try after an error: what is on screen stays there until the answer is in.
    const key = `${sensors}${end}`;
    if (this.ids.length && (this.loaded !== key || now >= this.retry)) {
      this.loaded = key;
      this.retry = Infinity;
      this.load(key, end);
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
    const start = end - WINDOWS * WEEK * HOUR;
    try {
      const data = await this.ha.callWS({
        type: "recorder/statistics_during_period",
        statistic_ids: this.ids,
        start_time: new Date(start).toISOString(),
        end_time: new Date(end).toISOString(),
        period: "hour",
        types: ["mean"],
        ...this.units(),
      });
      if (key !== this.loaded) return;
      this.data = data || {};
      this.start = start;
      this.threshold = undefined;
      this.phase = null;
    } catch {
      if (key !== this.loaded) return;
      this.retry = Date.now() + 60000;
      if (!this.data) this.phase = "failed";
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
    keepLoops(this.shadowRoot);
    if (focus) this.box.querySelector("button")?.focus({ preventScroll: true });
  }
}
