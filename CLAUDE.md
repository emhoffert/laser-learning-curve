# Laser Power Transmitter Learning Curve Simulator

Browser-only Wright's Law simulator for space-capable CW laser transmitter manufacturing cost ($/W optical) against cumulative manufactured optical capacity (MW optical). Vanilla ES modules, no dependencies, no build step. It is the third member of the family Launch (`../launch-learning-curve`) → Space PV (`../space-pv-learning-curve`) → Laser. It was built by copying Space PV.

## Layout
- `src/core/`: technology-neutral math. Identical to Space PV; change it there first.
- `src/tech/laser.js`: every laser value, label and formatter, including the wPerKg, electricalIn and wasteHeat bridge.
- `src/ui/`: the chart and card text, copied from Space PV.
- `src/main.js`: wiring.

## Rules
- **`styles.css` stays byte-identical to Launch's**, and **`theme-ssl.css` byte-identical to Space PV's**. Check both with `cmp`.
- **One cost learning curve.** kg/kW optical and wall-plug efficiency are fixed assumptions. Radiator, power, bus and receiver are outside the boundary.
- **Q₀ is a transfer-of-learning assumption**, never "measured production". C₀, mass and the scenarios are scenario assumptions. Keep the README's E/D/A labels accurate.
- **Pinned results.** `tests/regression.test.js` pins $6.87/W, $687/kg, 1.28 GW, mid 2045 (Base), 69% and $5.93B.

## Commands
- Tests: `npm test`
- Serve: `python3 -m http.server 8772 --bind 127.0.0.1`
- Acceptance: `node tools/browser-check.mjs http://127.0.0.1:8772/`

## Release
Use the `release` skill: feature branch → PR → merge → Pages → annotated tag `vX.Y.Z`.
