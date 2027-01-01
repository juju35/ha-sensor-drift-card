import { strings } from "./view.js";

export class DriftEditor extends HTMLElement {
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
        for (const name of ["area", "title"]) if (!event.detail.value[name]) delete config[name];
        this.config = config;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
    }
    this.form.hass = this.ha;
    this.form.computeLabel = (field) => t[field.name];
    this.form.schema = [
      { name: "title", selector: { text: {} } },
      { name: "area", selector: { area: {} } },
      { name: "threshold", selector: { number: { min: 0.1, max: 100, step: 0.1, mode: "box" } } },
      { name: "animations", selector: { boolean: {} } },
      {
        name: "illustration_theme",
        selector: { select: { options: ["auto", "day", "night"].map((value) => ({ value, label: t[value] })) } },
      },
    ];
    this.form.data = { threshold: 0.5, animations: true, illustration_theme: "auto", ...this.config };
  }
}
