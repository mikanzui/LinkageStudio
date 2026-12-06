# Slinker 17.2.2

## Easier Force Measurement

- Choose the intended body/link through Target when rods overlap; selected-link
  highlighting and a wider finger target reduce precision clicking.
- Measure opens an immediate axial-force readout with panels collapsed. Gauge
  taps inspect the sensor rather than pulling the underlying mechanism.
- Sensors are available in Inspect. Readings distinguish Live, Paused, Disabled
  and Unavailable, keep true zero and explicitly use model units.
- Duplicate-link reassignment rejects atomically. Target drafts cancel without
  editing the design; native undo/save/reopen retain sensor/link identity.
- Readout dimensions stay stable as force values and analysis status change,
  preventing narrow-layout resizing from interrupting a pull.

## Playground Defaults

New linear springs start at stiffness 1,200, damping 10, rest length 50. Dampers use
damping 40. Torsion springs start at stiffness 8,000, damping 3,000, rest angle 0.5rad
(about 28.65 degrees). Offsets start at 0 and all values remain editable. Existing
projects/examples are not retuned. Unchanged attachment edits no longer reset a
custom rest setting. These defaults are a separate implementation checkpoint.

Dampers resist motion rather than create it; springs at equilibrium or on fully
constrained mechanisms cannot guarantee movement. No solver, unit or auth change.

Local qualification: 1,095 domain tests, 30 tooling tests, 24 cumulative browser
runs, complete normal production checks and 48 independently parsed CAD downloads
PASS. Native sensor checks cover desktop, tablet, iPad-width and Split View in
Chrome/WebKit, including multiple gauges and uninterrupted held pulls. Hosted
run 47694395497/deployment 8331843138 and fresh public Chrome/WebKit checks PASS.

See the [qualification record and comparisons](https://github.com/mikanzui/LinkageStudio/blob/v17.2.2/docs/rebuild/evidence/v17.2.2/acceptance.md)
for final regression, production and hosted results. Physical iPad/Pencil remains
unverified, and forces are not engineering-certified SI loads. Full tutorial
lessons and Azure hardening remain documented follow-up work.

[Open Slinker](https://mikanzui.github.io/LinkageStudio/)

Coauthored by Jake Whiting and Hugo Wilson.
