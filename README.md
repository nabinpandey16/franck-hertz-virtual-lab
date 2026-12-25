# Franck–Hertz Virtual Laboratory

[Launch the interactive lab](https://nabinpandey16.github.io/franck-hertz-virtual-lab/)

I built this interactive undergraduate physics laboratory to help students see how atomic energy quantization emerges from an experiment, rather than memorizing an isolated equation. In particular, students with limited access to real equipment can explore a synthetic gas tube, collect their own observations, and analyse the uncertainty.

## Practical experiments

- **Mercury vapor:** measure successive collector-current minima and their spacing.
- **Neon gas:** observe excitation layers under varying accelerating voltage and infer the dominant excitation group energy. Visible emission is a cascade, not a direct transition of the entire excitation energy.
- **Collision investigation:** adjust relative pressure/density, temperature, electron emission, retarding voltage and contact offset; disable inelastic collisions for a control.
- **Single-electron inspector:** sample an electron and inspect its trajectory in energy versus position, discrete collision losses and retarding transmission probability.
- **Measurement and analysis:** run a voltage sweep, automatically locate candidate minima or maxima with controllable prominence/separation, manually select points, edit ordinal indices, fit voltage against index, inspect residuals, and record multiple fits. Export synthetic data including all raw sweeps and chosen extrema, plus a Markdown report with student conclusions.

## How to use

1. Select mercury or neon. Set the accelerating and retarding potentials and explore the animated tube.
2. Run the voltage sweep; each point is an averaged Monte Carlo model ensemble with simulated current noise and 0.01 nA digitization. The model trace is hidden in blind challenge.
3. Choose **Minima** or **Maxima**, set minimum prominence and separation, then click **Find extrema**. Inspect the graph and remove spurious points or select manually by clicking the graph or marking a measured voltage. Only select same-type extrema, and edit indices for missed orders.
4. Fit excitation energy, inspect the regression residuals, and record. Turn off blind mode to compare with the built-in level. The first extremum and fit intercept should not be interpreted as pure contact potential.
5. Change conditions, compare with the no-inelastic-collision control and repeat. Record a new fit. Export before reloading; all data stay in the active session.

## Physical model

For a uniform accelerating field, positive effective accelerating voltage $U-U_c$, distance $x$ within length $L$:

$$K(x)=K_0+e(U-U_c)x/L-\sum_j\Delta E_j.$$

The simulator uses eV units internally, clamps negative effective acceleration to zero and samples a positive exponential initial energy. The single effective excitation is 4.89 eV for Hg and 18.7 eV for Ne (an approximate representative value for the dominant 18.4–19 eV group). Once the electron reaches the threshold it travels an exponentially distributed additional distance and, if still in the gas region, loses the fixed excitation energy. At the grid its residual kinetic energy is compared with the retarding potential; collection uses a logistic transition representing spread. An illustrative accelerating envelope and density-dependent attenuation represent injection and unmodeled elastic losses. Ionization, multiple levels, energy-dependent cross sections, real electrode geometry, and space charge are excluded.

Mean excess flight (in units of tube length) is inversely proportional to relative density. Mercury density sensitivity is an illustrative exponential temperature dependence (0.035 per °C, with a 1/T correction), normalized at 170 °C; neon uses a relative pressure factor divided by absolute temperature. Neither is a real apparatus pressure or operating calibration. This is a simulation only.

$$U_n\simeq a+n\Delta U,\qquad \Delta E\simeq e\Delta U.$$

The slope in V per order estimates excitation energy in eV. OLS slope SE quantifies residual scatter under assumptions, not total calibration uncertainty. Finite voltage step, correlated samples, smoothing, extremum selection, Monte Carlo error, and model bias remain. Zero fit SE can occur when sampled extrema land on evenly spaced grid points and does not imply exact measurement.

Mercury's direct transition energy corresponds approximately to UV light; for neon the inferred energy-equivalent wavelength is not the visible cascade wavelength. The diagram is schematic.

## Reproduce

No dependencies, CDN, build step or network requests are needed for use; open index.html in a recent browser with MathML support. The browser page provides native structured equations, exact LaTeX annotations, copyable source and equations.tex.

```sh
node test-model.js
node --check app.js
python -m http.server 8000
```

Source: model.js (transport and inference), app.js (interactive apparatus), style.css, index.html, equations.tex, test-model.js and VALIDATION.md. Default sweep uses 900 electrons per voltage and a seeded ensemble with common random sub-seeds across voltages. The separate live readout uses 1000 electrons; the trace uses its own independent random stream. Browser animations are schematic.

## References

- [University of Massachusetts Amherst – Franck–Hertz lab manual](https://people.umass.edu/physlabs/labresources/p286/manuals/FranckHertz-10.pdf): collector current dips, inelastic collisions, and experimental limitations.
- [Universidad Carlos III de Madrid – Franck–Hertz guide](https://laboratoriofisica.uc3m.es/guiones_ing/qp/Franck-Hertz_guide_english.pdf): spacing of successive minima.
- [University of Washington hosted Leybold neon guide](https://courses.washington.edu/phys432/franck-hertz/Leybold_neon_leaflet.pdf): dominant 18.4–19.0 eV excitation group and luminous layers.
- [Georgia State University HyperPhysics](https://hyperphysics.phy-astr.gsu.edu/hbase/FrHz.html): mercury and neon observations.
- [NIST CODATA 2022](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf): exact SI constants.

## Acknowledgement

Part of Nabin Pandey's Digital Physics Laboratory collection. I developed this educational project with AI-assisted development using OpenAI ChatGPT and my Physics Tutor and Scientific Analysis workflows. The apparatus, simulation model and code are original educational implementations; cited materials inform the physical methodology. Synthetic measurements recover an input of the simulator, not independent measurements of real atomic constants. Physical apparatus validation and independent classroom evaluation remain future work.
