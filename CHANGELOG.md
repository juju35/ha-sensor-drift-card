# Changelog

## 1.1.0 - 2027-01-01

### Features
- **The header moves**: in the header, the sensor at fault goes from the reference to its own value and its light blinks; nothing moves while the sensors agree.
- **`animations: false`**: stops everything that moves in one card, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. The reduced motion setting of the system stops it everywhere.

## 1.0.0 - 2026-12-30

### Features
- **Compare nearby sensors** with weekly medians of paired temperature or humidity readings.
- **Spot a growing gap** on the full chart or expand the mini card from its summary.
- **Your own title** with the `title` option, for both cards.
- The card keeps its height while the history loads, and the chart stays in place when a new hour comes in.
