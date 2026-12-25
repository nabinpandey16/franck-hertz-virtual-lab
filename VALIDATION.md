# Validation

Node.js v24.24.0 model and syntax checks executed on 25 December 2026. Checks include seeded random stream, energy conservation along individual electron paths, collision threshold/position and loss, transmission range, emission scaling, density effects, retarding response, no-inelastic-collision control, two ensemble sizes, default Hg/Ne sweeps and regression (including missing orders and invalid input).

```text
Hg default sweep: 226 points; minima 7.2, 12.2, 17.2, 22.2, 27, 32, 37, 41.8 V; ΔE=4.945238 ± 0.010736 eV; R²=0.9999717
Hg ensemble agreement 2000 vs 5000: 11.56455 / 11.56455 nA
Ne default sweep: 201 points; minima 23.5, 42.5, 61.5, 80.5 V; ΔE=19.000000 ± 0.000000 eV; R²=1.0000000
Ne ensemble agreement 2000 vs 5000: 11.61072 / 11.61189 nA
109141 assertions passed.
```

The default sweeps are synthetic examples, not fitted experimental data. The neon zero SE is due to evenly spaced grid points; it does not quantify instrument resolution, selection, calibration, model error or all randomness. Ensemble comparison is a small numerical check, not complete convergence verification. The standalone TeX source has not been separately compiled. Physical apparatus and student learning effectiveness have not been validated. Live desktop browser check on 25 December 2026: GitHub Pages deployment succeeded. Confirmed Hg and Ne mode switching, single-electron trace (four 4.890 eV excitations in the displayed sample), voltage scanning, automatic extrema selection, regression and fit recording for both gases (4.945 ± 0.011 and 19.000 ± 0.000 eV), blind challenge toggle, eight rendered MathML equations and completion of CSV and Markdown report download events. Download contents and clipboard copy were not independently verified. No app-origin console errors were observed. A subsequent wording-only patch removes the neon reference value from two explanatory passages and a quiz question to avoid revealing it in blind mode. Responsive CSS was implemented; physical mobile-device testing was not performed.
