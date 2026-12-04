# Laser Power Transmitter Learning Curve Simulator

An interactive, browser-only page that shows how a learning rate drives down the **manufacturing cost of space-capable continuous-wave laser transmitter hardware ($/W optical)** as cumulative manufactured optical-output capacity grows.

It is the third simulator in a family built on the same interface:
- [Launch](https://github.com/emhoffert/launch-learning-curve)
- [Space PV](https://github.com/emhoffert/space-pv-learning-curve)
- Laser (this repo)

Its outputs are meant to feed a later integrated model: space-to-Earth power, space-to-space power and orbital data centres. That model is not built here.

**Modeled costs and dates, not forecasts.**

## The model (Wright's Law)

```
b    = log₂(1 − learning rate)
C(Q) = C₀ × (Q / Q₀)ᵇ        for Q ≥ Q₀
```

- `Q` is cumulative manufactured optical-output capacity in MW optical. The curve starts from an effective level of experience, `Q₀`, where the manufacturing cost is `C₀`.
- There is one cost learning curve. Specific mass, wall-plug efficiency, radiator and receiver performance do not learn in v1.
- The right axis shows `$/kg = ($/W optical) × (W optical / kg)`, where `W/kg = 1000 ÷ (kg/kW optical)`.

## Technology boundary

**Included:** space-capable CW laser transmitter hardware, referenced to a **1.06–1.07 µm diode-pumped Yb fiber laser**, including coherently or spectrally combined arrays. That covers:
- diode pumps;
- the gain fiber and amplifier chain;
- beam combining;
- laser-internal drivers and power conditioning;
- the beam director.

**Excluded:**
- radiator and thermal rejection;
- power generation (PV, batteries);
- spacecraft bus, structure and attitude control;
- propagation;
- the receiver.

**Why this architecture:**
- NASA's 2024 lunar power-beaming design rejected direct diodes for poor beam quality and chose a commercial 1.07 µm fiber laser producing 1,595 W optical.
- Turyshev's 2026 phased-array power-beaming model (*Phys. Rev. Applied* 25, 024015) uses 1064 nm.

## Assumptions

Labels: **E** = public evidence · **D** = derived from evidence · **A** = scenario assumption. All values are editable on the page; Q₀, mass and efficiency are under Model details.

| Input | Default | Sensitivity | Status |
|---|---|---|---|
| Expected cost learning rate | 20% (±5 pp, 1σ) | — | **A**, informed by D: Chinese 10 kW fiber-laser prices fell about 20%/yr from 2020 to 2024. Part of that is margin compression, so the cost learning rate is below the price trend. |
| Starting manufacturing cost, C₀ | **$100/W optical** | $300 / $100 / $30 | **A** (see below) |
| Effective starting cumulative production, Q₀ | **1 MW optical** | 0.01 / 1 / 10 MW, or custom | **A**: a transfer-of-learning assumption, not measured production (see below) |
| Specific transmitter mass | **10 kg/kW optical** (laser + beam director) | 25 / 10 / 3 | **A**, bracketed by evidence (see below) |
| Wall-plug efficiency (electrical → optical) | **40%** | 35 / 40 / 50% | **E**: NASA's 2024 near-term fiber-laser assumption (see below) |
| Target | $10/W optical | milestones $50, $30, $20, $10 | **A**: roughly an industrial fiber-laser source plus integration |
| Production shown | 12 doublings from Q₀ (4.1 GW) | 3–16 doublings | **A**: wide enough to show the default target |

**Starting cost, C₀.** No public price exists for the modelled space-qualified boundary. The system boundaries are kept separate:

| Boundary | Cost | Label |
|---|---|---|
| Bare diode bars | ≈ $0.10/W (fusion target ≈ $0.01/W) | E |
| Industrial multi-kW CW fiber-laser sources (Chinese 10 kW units) | ≈ $3–8/W | E |
| Western-brand sources | ≈ $10–20/W | D |
| Complete transmitter including the beam director | ≈ $10–50/W | A |
| Space-qualified | ≈ $50–300/W | A |

**Starting production, Q₀.** Q₀ represents how much terrestrial industrial laser experience is judged applicable to the space transmitter being modelled.
- Public data show substantial industrial manufacturing scale. The fiber-laser market is about $3–4B a year, and Chinese makers shipped about 21,000 units of 10 kW or more in 2023.
- That implies cumulative industrial CW fiber-laser output on the order of 2–10 GW (D, order of magnitude only).
- No reliable cumulative optical-MW total exists for the relevant technology, and space power-beaming experience is essentially zero.
- A GW-scale Q₀ belongs with an industrial-source C₀ of about $5/W, not with $100/W.

**Specific transmitter mass.** The default is bracketed by:
- NASA's 2024 design: laser plus beam director ≈ 22.5 kg/kW. The 35.9 kg figure behind it was not independently verified here.
- An industrial IPG 10 kW ground cabinet: ≈ 42 kg/kW (E, an upper bound).
- DARPA's HELLADS goal: under 5 kg/kW (E, scope uncertain).

**Wall-plug efficiency.**
- NASA's 2024 near-term fiber-laser design assumes 40% (E).
- DARPA's coherent fiber arrays report more than 35% (E).
- Industrial multimode fiber lasers exceed 50% (E).
- Direct-diode efficiency is not assumed for a high-beam-quality transmitter.

### Waste-heat bridge to the later integrated model

At wall-plug efficiency η, each kW optical needs **1/η** kW of electrical input and produces **1/η − 1** kW of waste heat:

| η | Electrical input | Waste heat |
|---|---|---|
| 35% | 2.86 kW | 1.86 kW |
| 40% | 2.50 kW | 1.50 kW |
| 50% | 2.00 kW | 1.00 kW |

Radiator mass is deliberately **not** in this learning curve. The integrated model will cover it, at about 5 / 10 / 20 kg per kW of rejected heat (Aggressive / Base / Conservative), and will combine PV, transmitter, radiator and structure.

## Default results

| | |
|---|---|
| Start | $100/W optical = $10,000/kg at 1 MW |
| At 4.1 GW | **$6.87/W = $687/kg**, 93.1% lower |
| $10/W reached at | **1.28 GW**: mid 2045 (Base), mid 2038 (Aggressive), mid 2059 (Conservative) |
| Milestones (Base) | $50/W at 8.61 MW (early 2033) · $30/W at 42.1 MW (early 2037) · $20/W at 148 MW (early 2040) · $10/W at 1.28 GW (mid 2045) |
| Modeled cost above target | $5.93B |
| Chance of $10/W within 4.1 GW | 69% |

`tests/regression.test.js` pins these values.

## Production scenarios

The scenarios set how fast cumulative optical capacity grows with calendar time. They move only the top axis and the dates, never the cost curve. All three are **scenario assumptions**: there is no space power-beaming production today, and terrestrial industrial fiber lasers already ship at GW scale every year.

| Scenario | 2028 production | Growth | Cumulative 2035 | Cumulative 2040 |
|---|---|---|---|---|
| Conservative | 0.1 MW | +30%/yr | ≈ 2.8 MW | ≈ 8.4 MW |
| **Base** | 0.5 MW | +50%/yr | ≈ 17 MW | ≈ 130 MW |
| Aggressive | 2 MW | +80%/yr | ≈ 152 MW | ≈ 2.9 GW |
| Custom | your values | | | |

The cumulative figures include Q₀.

## When? and How sure?

- **When?** You pick a target in $/W optical and see:
  - the cumulative optical capacity required, from the closed form `Q* = Q₀ (T/C₀)^(1/b)`;
  - the additional production above Q₀;
  - the modeled date;
  - the milestone table.

  The modeled cost above target, which is the integral of (cost − target) over production, is under More analysis.
- **How sure?** The learning rate alone is uncertain: 10,000 seeded draws from a normal distribution truncated to 0–100%. You see the median, the 25–75% and 5–95% bands, and the probability of reaching the target within the displayed range. Mass, efficiency, radiator and receiver are not uncertain in v1.

## Themes, run, test, deploy

These work the same way as in the Space PV simulator.
- **Themes:** Standalone (`styles.css`, byte-identical to Launch's) and Stanford SSL via `?theme=ssl` (`theme-ssl.css`, identical to Space PV's).
- **Run:** `python3 -m http.server 8772`, then open http://127.0.0.1:8772/.
- **Unit tests:** `npm test`.
- **Browser acceptance checks:** `node tools/browser-check.mjs http://127.0.0.1:8772/`.
- **Deploy:** GitHub Pages builds from `main`. Releases are annotated tags.

## Sources

- Landis et al., NASA 2024 lunar surface laser power-beaming design: https://ntrs.nasa.gov/citations/20240011011 (poster: https://ntrs.nasa.gov/api/citations/20240004581/downloads/Surface%20Laser%20LSIC%20poster-with%20affiliations.pdf)
- Turyshev, phased-array laser power beaming, *Phys. Rev. Applied* 25, 024015 (2026): https://arxiv.org/abs/2508.10855
- FBH, driving diode-laser costs to one cent per watt: https://www.fbh-berlin.de/en/media-center/media-review/how-to-drive-diode-laser-costs-to-one-cent-per-watt
- Laser Focus World, Chinese laser market and fiber-laser prices: https://www.laserfocusworld.com/executive-forum/article/14234148/chinese-laser-market-under-the-emerging-new-order
- Laser Focus World, diode price erosion: https://www.laserfocusworld.com/home/article/16546332/price-erosion-puts-diodes-in-the-doldrums
- IPG YLS-10000-ECO datasheet (mass, efficiency): https://www.ipgphotonics.com/jp/100/FileAttachment/YLS-10000-ECO+Datasheet.pdf
- DARPA Excalibur (coherent fiber arrays): https://www.darpa.mil/research/programs/excalibur
- DARPA HELLADS (goal of under 5 kg/kW): https://www.laserfocusworld.com/test-measurement/research/article/16547869/photonic-frontiers-darpa-projects-darpas-photonics-projects-at-the-edge-of-possibility
- optics.org, IPG annual sales: https://optics.org/news/ipgs-annual-sales-drop-below-1bn
