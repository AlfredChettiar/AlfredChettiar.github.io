# Motorcycle frame weight optimisation with PSD-based durability

**DOE, surrogate models and an FE-verified optimum: a full rebuild of the workflow in SAE 2026-28-0207**

Reference: *A Surrogate Modeling Approach for the Weight Optimization of a Two Wheeler Chassis with PSD Based Durability Validation*, SAE APAC 2026, New Delhi. [doi:10.4271/2026-28-0207](https://doi.org/10.4271/2026-28-0207). The study here uses a generic double-cradle frame and a synthetic road load. It does not use production geometry or measured data.

---

## 1. Summary

| | Baseline | Optimum |
|---|---|---|
| Design-tube wall thickness | all 2.0 mm | cradle 1.6 mm, other six groups 1.2 mm |
| Design-tube mass | 7.14 kg | **5.21 kg (−27 %)** |
| Minimum fatigue life (spectral, FE) | 380 laps | **221 laps** (target 100) |
| Hot spot | RH cradle tube at the support-stay joint | same location |

- The best surrogate, a Gaussian process, predicts frame fatigue life with a leave-one-out R² of 0.997 on 101 FE runs. Its typical error is a factor of 1.16 in life.
- The optimum and three heavier designs from the mass–life front were re-solved in FE. The surrogate predictions are within −9 % to +13 %, and every FE life sits above the surrogate's 2σ lower bound.
- The cradle-tube thickness explains 97 % of the variance in frame life. Thicker support tubes shorten cradle life, because they pull load into the cradle at the stay joint.

![Frame model, design variables and fatigue life before and after optimisation](../../assets/psd-frame/frame-model-life.webp)

*Figure 1. Frame model and design variables (left); fatigue-life contour before (top right) and after optimisation (bottom right).*

---

## 2. Problem

The goal is the lightest set of tube wall thicknesses that still survives **100 laps** of a rough-pave durability route. A durability check is not cheap: each design needs an FE frequency-response solution and a spectral fatigue calculation over the whole frame. With seven thickness variables in 0.1 mm gauges there are 21⁷ ≈ 1.8 × 10⁹ candidate designs, so searching them directly in FE is out of reach. The workflow replaces the FE durability check with a validated surrogate, optimises on the surrogate, and then confirms the answer in FE.

---

## 3. Frame model and design variables

- **Geometry:** generic double-cradle frame. It has a head stock and a spine tube, twin cradle loops (down tube, lower rail, rear upright and seat rail in one continuous tube per side), diagonal support tubes, four cross tubes and a short support tube. Tube mid-surfaces are meshed with shell elements, about 55,700 elements.
- **Material:** ERW steel tube; yield 600 MPa, UTS 900 MPa, elongation 30 %. Fatigue parameters are estimated from the UTS with the uniform material law (Seeger): σ′f = 1350 MPa, b = −0.087, ε′f = 0.484, c = −0.58, K′ = 1485 MPa, n′ = 0.15.
- **Design variables:** wall thickness of seven tube groups, 1.2–3.2 mm in 0.1 mm gauges. Left and right tubes share one variable.

| Variable | Tube group | Shell area (mm²) | Baseline | Optimum |
|---|---|---|---|---|
| P1 | Cradle tubes, RH + LH | 294,362 | 2.0 | 1.6 |
| P2 | Cradle support tubes, RH + LH | 43,722 | 2.0 | 1.2 |
| P3 | Spine tube | 62,732 | 2.0 | 1.2 |
| P4 | Cross tube 1 | 7,031 | 2.0 | 1.2 |
| P5 | Cross tube 2 | 13,703 | 2.0 | 1.2 |
| P6 | Cross tube 4 | 14,212 | 2.0 | 1.2 |
| P7 | End cross tube 3 | 19,256 | 2.0 | 1.2 |

The head stock (5 mm), support tube 5 and the weld seams are fixed. Design-tube mass is computed exactly as shell area × thickness × density (7850 kg/m³). It is linear in the variables, so it needs no surrogate.

- **Supports and inputs:** the road acts at the front and rear axle points through the suspension, a fork spring and a rear shock spring of 100 N/mm each. Each axle takes a vertical and a fore-aft acceleration, four channels in all, applied as base acceleration by the large-mass method. The front axle point is held in pitch, as in the original model.
- **Dynamics:** normal modes up to 200 Hz, 13 in total. They are the rigid-body and large-mass modes, plus nine elastic modes from 24.1 Hz (the frame bouncing on the suspension) to 174 Hz. Structural damping is a loss factor of 0.2 on the tubes and 0.04 on the welds.

---

## 4. Road load and PSD

![Raw axle acceleration and its PSD](../../assets/psd-frame/road-signal-psd.webp)

*Figure 2. Front-axle vertical acceleration over four laps (a), 1 s of front and rear vertical (top right), the four-channel PSD with its peaks (b), and the peak summary (c).*

- **Road:** ISO 8608 class E rough pave on the straights and class A smooth asphalt in the turns. Each lap is 20 s of rough pave and 2.5 s of turn, and four laps make 90 s. A narrow-band cobble-joint component (0.15 m block pitch) is added to the rough sections.
- **Vehicle:** each axle is a two-degree-of-freedom quarter car (sprung mass, unsprung mass, suspension, tyre) with a tyre contact-patch filter. The rear wheel sees the front wheel's road 0.168 s later (1.4 m wheelbase at 30 km/h). The fore-aft channels are partly correlated with the vertical ones.
- **Levels:** 3.00 g RMS vertical and 1.50 g RMS fore-aft overall. Sampled at 512 Hz, band 0.5–100 Hz.
- **Spectrum:** the front vertical PSD peaks at **16 Hz**, wheel hop of the unsprung mass on the tyre, which holds 39 % of the variance within ±25 %. A second peak at **51 Hz** comes from the cobble joints (30 km/h over 0.15 m blocks).
- **Fatigue input:** the 4 × 4 PSD matrix (auto-spectra plus complex cross-spectra) is estimated from the rough sections. It stands for 80 s of rough pave, which is one repeat of four laps. The turns add almost no damage.

---

## 5. Spectral fatigue method

1. **Frequency response:** modal frequency response at 0.5–100 Hz to a unit-g base input on each of the four channels. The output is the generalised (modal) displacement of every mode, per channel and frequency.
2. **Stress PSD:** at each element surface, the stress-tensor PSD is built from the modal stresses, the modal responses and the 4 × 4 input matrix, including the cross-spectra. It is resolved onto candidate planes, and the critical plane is the one with the worst normal-stress PSD.
3. **Cycle distribution:** Dirlik's empirical range distribution from the spectral moments m₀, m₁, m₂ and m₄.
4. **Damage:** S-N curve from the elastic line of the material's strain-life curve, with endurance at 2 × 10⁷ reversals, and Miner's rule. Life is reported in repeats and converted to laps (1 repeat = 4 laps). The target of 100 laps is 25 repeats.

**Baseline:** the minimum life is 95 repeats, or **380 laps**, at the RH cradle tube where the diagonal support stay joins it. That is 3.8× the target, so there is mass to remove.

---

## 6. Design of experiments

- 100 designs from a maximin Latin hypercube (best of 3000 random hypercubes by minimum pairwise distance), snapped to the 0.1 mm gauge grid, plus the baseline: 101 runs.
- Each run goes through the same automated chain: write the thickness set, solve the frequency response, run spectral fatigue, and collect the minimum life and life per tube group.
- **Outcome:** life ranges from 3.7 to 53,000 laps, and 72 of 101 designs meet 100 laps. The RH cradle tube is the critical tube in 96 runs and cross tube 4 in the other 5. The head stock, spine, support tubes and cross tubes 1 and 2 never accumulate damage.

---

## 7. Surrogate models

![Surrogate accuracy and FE verification](../../assets/psd-frame/surrogate-accuracy.webp)

*Figure 3. Leave-one-out accuracy of four surrogate types (a), Gaussian-process predictions against FE life (b), and the FE re-analysis of the optimised designs (c).*

- **Targets:** log₁₀ of fatigue life for the RH cradle, LH cradle, cross tube 4 and the frame minimum. Lives beyond the endurance cut-off are capped at 10⁷ repeats. Inputs are scaled to [0, 1].
- **Models:**
  - *Moving least squares* (MLS), the method of the original paper: local quadratic fits with Gaussian weights, bandwidth tuned by leave-one-out.
  - *Quadratic response surface* with ridge regularisation.
  - *Thin-plate radial basis functions* with smoothing.
  - *Gaussian process*: Matern 5/2 kernel, one length scale per variable, plus white noise.
- **Validation:** leave-one-out on all 101 runs. Each run is predicted by a model fitted to the other 100.

| Model | RH cradle R² | LH cradle R² | Cross 4 R² | Frame minimum R² | Typical life error (frame minimum) |
|---|---|---|---|---|---|
| Moving least squares | 0.997 | 0.997 | 0.993 | 0.987 | ×1.37 |
| Quadratic response surface | 0.996 | 0.997 | 0.993 | 0.985 | ×1.41 |
| Radial basis functions | 0.996 | 0.997 | 0.984 | 0.988 | ×1.36 |
| **Gaussian process** | **1.000** | **0.999** | **0.997** | **0.997** | **×1.16** |

The Gaussian process is used for the optimisation, because it is the most accurate and its predictive standard deviation σ gives a built-in safety margin.

---

## 8. Sensitivity

![Sensitivity and mass-life trade-off](../../assets/psd-frame/design-insight.webp)

*Figure 4. Sobol indices (a), one tube changed at a time from the baseline (b), and mass against life with the surrogate optimum front (c).*

- **Sobol indices** (Saltelli and Jansen estimators, 4096 base samples on the Gaussian process): the cradle tubes carry 97 % of the variance in frame life, the support tubes 3 %, and cross tube 4 1 %. Everything else is below 1 %.
- **One at a time:** thickening the cradle from 2.0 to 3.2 mm multiplies life by about 170, and thinning it to 1.2 mm divides life by about 80. Thickening the support tubes has the opposite effect, cutting cradle life to about a third: the stiffer supports attract load into the cradle at the stay joint. Thinning them raises it 2.6-fold.
- **Consequence:** mass can come almost freely out of every group except the cradle. The cradle gauge is the one that buys life.

---

## 9. Optimisation and FE verification

- **Problem:** minimise design-tube mass subject to, for every damaged tube group (RH cradle, LH cradle, cross tube 4) and for the frame minimum, Gaussian-process mean minus 2σ ≥ log₁₀(25 repeats). The variables are integer gauges.
- **Solver:** differential evolution with integer variables, 5 seeds, best feasible result kept.
- **Optimum:** cradle 1.6 mm, all other groups 1.2 mm, mass 5.21 kg (−27 %). The prediction is 203 laps, with a 2σ lower bound of 172 laps.
- **Gauge step:** the next gauge down on the cradle, 1.5 mm, has a mean prediction of 118 laps, but its 2σ bound of 99 laps falls just below the target. So the optimum carries more margin than strictly required.
- **Mass–life front:** the same problem was solved for life targets from 100 to 8000 laps.

**FE re-analysis of the optimum and three heavier designs from the front:**

| Design | Mass (kg) | Surrogate prediction (laps) | 2σ lower bound (laps) | FE life (laps) | Prediction error |
|---|---|---|---|---|---|
| Cradle 1.6, others 1.2 (optimum) | 5.21 | 203 | 172 | 221 | −8 % |
| Cradle 1.8, cross 4 1.5, others 1.2 | 5.71 | 528 | 446 | 574 | −8 % |
| Cradle 2.4, cross 4 1.3, others 1.2 | 7.07 | 3,739 | 2,756 | 4,098 | −9 % |
| Cradle 2.8, cross 4 1.8, others 1.2 | 8.05 | 11,998 | 10,434 | 10,600 | +13 % |

Every FE life is above the 2σ lower bound, and the critical location remains the RH cradle at the support-stay joint.

---

## 10. Time-domain analysis of the hot-spot strain

![Strain history, rainflow, damage and life at the hot spot](../../assets/psd-frame/strain-rainflow.webp)

*Figure 5. Hot-spot strain history of the optimised frame over one repeat (a), its rainflow matrix (b), damage by strain range (c) and damage accumulation (d).*

This analysis treats the strain at the hot spot of the optimised frame like the record of a strain gauge at that location. The strain history is the simulated surface strain along the critical direction under the four-lap road input. It is a virtual gauge, not a measured one.

1. **Signal:** 90 s at 512 Hz. RMS 874 µε, peaks +3183 / −3429 µε.
2. **Cycle counting:** three-point rainflow (ASTM E1049) gives 2,778 cycles per repeat.
3. **Local elastic-plastic strain:** each cycle's range goes through Neuber's rule on the Masing-doubled cyclic stress–strain curve (K′ = 1485 MPa, n′ = 0.15).
4. **Life per cycle:** Coffin–Manson strain-life with Morrow's mean-stress correction on the elastic term. Cycles below the endurance amplitude at 2 × 10⁷ reversals do no damage.
5. **Damage:** Miner's rule over the repeat.

**Result:** only 82 of the 2,778 cycles exceed the endurance range, and they cause all of the damage. The ten largest cycles alone cause 60 % of it. Damage per repeat is 3.76 × 10⁻⁴, so the life is 2,662 repeats, or **10,648 laps**, on the strain-life basis. That basis includes the cyclic plastic strain capacity of the material and is less conservative than the elastic S-N line used for the spectral lives in sections 5–9.

---

## 11. Limitations

- **Fatigue is the only constraint.** Six of the seven gauges finish at the 1.2 mm lower bound. Stiffness, static and abuse strength, buckling, crash, weldability and minimum practical gauge are not checked, and a real redesign would add those before cutting gauge this far.
- **Boundary conditions:** the front axle point is held in pitch, as in the original model. With that constraint, most of the hot-spot stress comes from the quasi-static load path through the suspension, below about 7 Hz. Releasing it moves the hot spot to the lower cradle and lengthens the baseline life considerably, which is worth exploring in a follow-up.
- **Inputs are synthetic:** the road load is a quarter-car simulation of an ISO 8608 road, not a measured signal. The material fatigue parameters are estimated from the UTS, not measured.
- **The frame is generic,** not a production design, and the mass figures cover the seven design-tube groups only.
