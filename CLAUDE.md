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
- **Q₀ is effective transferred manufacturing experience**: a transfer-of-learning assumption, never "measured production". **C₀ and Q₀ move together** through the Starting point choice: Narrow $100/W at 0.01 MW, Base $30/W at 1 MW, Broad $10/W at 10 MW, or Custom.
- **Production presets are illustrative scenarios, not forecasts.** They change dates only, never the cost curve. Keep the README's E/D/A labels accurate.
- **Pinned results.** `tests/regression.test.js` pins $3.22/W, $322/kg, 261 MW for $5/W, early 2037 (Base), 76% and $581M.

## Commands
- Tests: `npm test`
- Serve: `python3 -m http.server 8772 --bind 127.0.0.1`
- Acceptance: `node tools/browser-check.mjs http://127.0.0.1:8772/`

## Release
Use the `release` skill: feature branch → PR → merge → Pages → annotated tag `vX.Y.Z`.
