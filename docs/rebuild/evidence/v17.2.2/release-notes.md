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

New linear springs start at stiffness1200, damping10, rest length50. Dampers use
damping40. Torsion springs start at stiffness8000, damping3000, rest angle0.5rad
(about28.65 degrees). Offsets start at0 and all values remain editable. Existing
projects/examples are not retuned. Unchanged attachment edits no longer reset a
custom rest setting. These defaults are a separate implementation checkpoint.

Dampers resist motion rather than create it; springs at equilibrium or on fully
constrained mechanisms cannot guarantee movement. No solver, unit or auth change.

Local qualification: 1,095 domain tests, 30 tooling tests, 24 cumulative browser
runs, complete normal production checks and 48 independently parsed CAD downloads
PASS. Native sensor checks cover desktop, tablet, iPad-width and Split View in
Chrome/WebKit, including multiple gauges and uninterrupted held pulls.

See the [qualification record and comparisons](https://github.com/mikanzui/LinkageStudio/blob/v17.2.2/docs/rebuild/evidence/v17.2.2/acceptance.md)
for final regression, production and hosted results. Physical iPad/Pencil remains
unverified, and forces are not engineering-certified SI loads. Full tutorial
lessons and Azure hardening remain documented follow-up work.

[Open Slinker](https://mikanzui.github.io/LinkageStudio/)

Coauthored by Jake Whiting and Hugo Wilson.
