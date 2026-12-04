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
| Starting point (C₀ at Q₀) | **$30/W optical at 1 MW** | Narrow $100/W at 0.01 MW · Base $30/W at 1 MW · Broad $10/W at 10 MW · Custom | **A** (see below) |
| Specific transmitter mass | **10 kg/kW optical** (laser + beam director) | 25 / 10 / 3 | **A**, bracketed by evidence (see below) |
| Wall-plug efficiency (electrical → optical) | **40%** | 35 / 40 / 50% | **E**: NASA's 2024 near-term fiber-laser assumption (see below) |
| Target | $5/W optical | milestones $20, $15, $10, $5 | **A**: roughly industrial fiber-laser source parity |
| Production shown | 10 doublings from Q₀ (1.02 GW) | 3–16 doublings | as in Space PV |

**Starting cost, C₀, by system boundary.** No public price exists at transmitter level, so each starting cost is a scenario assumption. The layers below are kept separate.

| Layer | Cost | Status |
|---|---|---|
| Bare diode bars (fusion target ≈ $0.01/W) | ≈ $0.10/W | E |
| Industrial multi-kW CW fiber-laser sources | ≈ $3–8/W | E |
| Industrial laser machines (the laser source is ≈ 30–50% of machine cost) | ≈ $8–27/W, premium European ≈ $29–50/W | E |

The three starting costs build on those layers:
- **$10/W (Broad):** an industrial-class source plus a light commercial beam director, integration and space packaging, with almost no space-qualification premium.
- **$30/W (Base):** a high-beam-quality, near-single-mode source at Western industrial price (≈ $10–20/W, D), plus beam director and pointing optics, conduction-cooled packaging and radiation-tolerant drivers. This is commercial-space qualification, about 1.5–3× the source.
- **$100/W (Narrow):** the same hardware under traditional low-volume space qualification, about 5–10× the source.

**Effective starting cumulative production, Q₀**, is **effective transferred manufacturing experience**. It is a transfer-of-learning assumption, not measured cumulative production of space power-beaming transmitters.
- Public data establish a very large terrestrial industrial-laser manufacturing base. The fiber-laser market is ≈ $3–4B/yr, and Chinese makers shipped ≈ 21,000 units of 10 kW+ in 2023, which implies a cumulative industrial output of roughly 2–10 GW (D, order of magnitude only).
- No audited cumulative optical-MW total exists for this transmitter technology.

**C₀ and Q₀ are set together:** C₀ is the cost expected after the experience Q₀ represents. At a 20% learning rate the three starting points sit close to one curve through $30/W at 1 MW, which gives ≈ $130/W at 0.01 MW and ≈ $14/W at 10 MW. The Starting-point choice in Model details sets both values, and editing either one switches it to Custom.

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
| Start | $30/W optical = $3,000/kg at 1 MW |
| At 1.02 GW | **$3.22/W = $322/kg**, 89.3% lower |
| $5/W reached at | **261 MW**: early 2037 (Base), mid 2033 (Aggressive), late 2050 (Conservative) |
| Milestones (Base) | $20/W at 3.52 MW (early 2029) · $15/W at 8.61 MW (mid 2030) · $10/W at 30.3 MW (late 2032) · $5/W at 261 MW (early 2037) |
| Modeled cost above target | $581M |
| Chance of $5/W within 1.02 GW | 76% |

`tests/regression.test.js` pins these values.

## Production scenarios

**These are illustrative scenarios, not forecasts.** Each sets dedicated production of space-transmitter optical capacity from 2028 and its annual growth. There is no dedicated production today, and terrestrial industrial fiber lasers already ship at roughly 0.3–1 GW a year. The scenarios move only the top axis and the dates, never the cost curve. Cumulative figures include Q₀ (1 MW).

| Scenario | 2028 | Growth | Annual 2030 | Annual 2035 | Cumulative 2030 | Cumulative 2035 | 30 MW | 261 MW | 1 GW |
|---|---|---|---|---|---|---|---|---|---|
| Conservative: demonstration-scale deployment continues; dedicated production grows slowly | 0.2 MW | +30%/yr | 0.34 MW | 1.25 MW | 1.8 MW | 5.8 MW | mid 2042 | late 2050 | late 2055 |
| **Base**: a funded commercial or government space-power program scales dedicated production | 2 MW | +60%/yr | 5.1 MW | 54 MW | 11 MW | 141 MW | late 2032 | early 2037 | early 2040 |
| Aggressive: large-scale space-power or constellation demand drives production toward hundreds of MW a year | 10 MW | +70%/yr | 29 MW | 410 MW | 57 MW | 983 MW | early 2030 | mid 2033 | early 2036 |
| Custom | editable | editable | | | | | | | |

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
