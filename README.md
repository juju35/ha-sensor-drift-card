# ha-sensor-drift-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-sensor-drift-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-sensor-drift-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-sensor-drift-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-sensor-drift-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-sensor-drift-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-sensor-drift-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-sensor-drift-card)](https://github.com/juju35/ha-sensor-drift-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-sensor-drift-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-sensor-drift-card/main/images/icon.svg" alt="Sensor Drift Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-sensor-drift-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Compare nearby temperature or humidity sensors over four weeks. See when a gap starts growing and which probe to check first.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-sensor-drift-card&category=plugin)

| Card | What it shows |
|---|---|
| `custom:sensor-drift-card` | Four weekly medians, thresholds and a status for each sensor |
| `custom:sensor-drift-mini-card` | The summary with a button to open the full chart |

<img src="https://raw.githubusercontent.com/juju35/ha-sensor-drift-card/main/screenshots/card.png" alt="Four weeks of paired readings" width="360"> <img src="https://raw.githubusercontent.com/juju35/ha-sensor-drift-card/main/screenshots/mini.png" alt="Compact summary" width="360">

## Features

### Sensor Drift

Choose a reference and compare up to six other sensors. The chart shows signed differences. Positive readings mean the sensor reads higher than the reference. The dates mark the beginning of each seven-day window. Match each line to the sample next to the sensor value. The header displays the current reading of a sensor with the highest priority status and the reference reading.

### Sensor Drift mini

Open the chart with the round button at the top right. Click outside the card, or press the button again, to collapse it. Both cards follow the Home Assistant theme.

## Supported integrations

| Integration | Use |
|---|---|
| [Sensor](https://www.home-assistant.io/integrations/sensor/) | Temperature or relative humidity readings from any brand |
| [Recorder](https://www.home-assistant.io/integrations/recorder/) | Long-term hourly means |

## Prerequisites

Home Assistant 2024.8 or newer with Recorder enabled. Place two or more sensors in similar conditions. They must share a device class and unit (°C, °F, K or %), and publish long-term mean statistics. Allow four weeks of data for a complete result.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-sensor-drift-card&category=plugin)

Then click **Install**, and reload your browser when the Marketplace asks you to.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-sensor-drift-card` — Category: **Dashboard** (Lovelace)
3. Open **Sensor Drift Card** and click **Install**
4. Clear your browser cache and refresh

The Marketplace registers the dashboard resource for you (`/local/community/ha-sensor-drift-card/ha-sensor-drift-card.js`); the single file provides both cards.

### Manual

1. Download `ha-sensor-drift-card.js` and the `ha-sensor-drift-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-sensor-drift-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → ⋮ → Resources** → Add resource:
   - URL: `/local/ha-sensor-drift-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

Add either card in the visual picker. With no configuration, the card selects the first group of compatible sensors in the same area, sorted by entity ID. Hidden, diagnostic and configuration entities are skipped. The first sensor is the reference. Set an explicit list to control the order.

```yaml
type: custom:sensor-drift-card
threshold: 0.5
entities:
  - sensor.central
  - sensor.window
  - sensor.bookcase
```

```yaml
type: custom:sensor-drift-mini-card
area: living_room
illustration_theme: auto
```

| Option | Default | Editor | Meaning |
|---|---|---|---|
| `title` | Localized name of the card | both | Header text |
| `area` | Automatic | both | Limit discovery to an area ID |
| `entities` | Automatic | YAML only | Ordered list of 2–7 distinct sensors, overrides area |
| `threshold` | 0.5 | both | 0.1–100 in steps of 0.1, in sensor units or percentage points for humidity |
| `animations` | `true` | both | In the header, the sensor at fault goes from the reference to its own value and its light blinks; nothing moves while the sensors agree. `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | `auto` | both | Follow the theme or force `day` or `night` for the illustration |

## Screenshots

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-sensor-drift-card/main/screenshots/card.png" alt="Weekly differences" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-sensor-drift-card/main/screenshots/card-dark.png" alt="Weekly differences in dark mode" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-sensor-drift-card/main/screenshots/mini.png" alt="Compact summary" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-sensor-drift-card/main/screenshots/mini-dark.png" alt="Compact summary in dark mode" width="380"> |

### Animations

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-sensor-drift-card/main/screenshots/drifting.gif" alt="the sensor at fault goes from the reference to its own value, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-sensor-drift-card/main/screenshots/drifting-dark.gif" alt="the sensor at fault goes from the reference to its own value, dark" width="380"> |

## How it works

The card requests the last 672 completed hours from Recorder when visible, then again every hour. The previous chart stays on screen until the new values are in. It pairs hourly means by timestamp, subtracts the reference and takes the median for each consecutive 168-hour interval. At least 84 paired hours are required per interval. Weekly medians are rounded to one decimal before classification.

- **Insufficient data** means at least one week lacks coverage. Gaps stay blank.
- **Stable** means the latest absolute difference is below the threshold.
- **Drift** means the difference moves consistently toward the latest signed value and its magnitude has grown by at least the threshold.
- **Offset** covers other differences at or above the threshold.

The header prioritises drift, offset, incomplete history and then stable readings. A shared environment and a reliable reference matter. The card cannot identify which probe is miscalibrated. It never writes to the sensors.

## Development

```bash
npm ci
npx playwright install chromium
npm run check
npm test
npm run screenshots
python3 scripts/check_screenshots.py
```

The build combines the modules in `src/index.js`, splits the dictionaries under `src/i18n/` and minifies the result with esbuild. The Screenshots workflow renders mock data in Chromium and the GitHub App commits the captures to the PR branch.

### Releasing

1. Set the version in `package.json` and refresh `package-lock.json` with `npm install`. The build stamps `SENSOR_DRIFT_VERSION`.
2. Add a dated entry to [CHANGELOG.md](https://github.com/juju35/ha-sensor-drift-card/blob/main/CHANGELOG.md).
3. After merge, start the Release workflow manually to publish the bundle and translations.

## Translations

The cards follow the language of Home Assistant.

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Српски (Serbian, Cyrillic) | `sr` |
| Srpski (Serbian, Latin) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

### Credits

[Material Design Icons](https://pictogrammers.com/library/mdi/) by Pictogrammers, licensed under [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0).

## License

[MIT](https://github.com/juju35/ha-sensor-drift-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
