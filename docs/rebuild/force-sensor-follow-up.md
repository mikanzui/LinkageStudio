# Force Sensor Follow-Up

2026-12-06 user request: after the Playground-defaults patch, make it quicker to
target the intended link and see a force reading. Investigate both placement and
inspection; do not silently change load semantics or present unavailable loads
as zero. Keep the existing model-unit limitations and saved project format.

Sequence: finish and qualify17.2.1 defaults first. Audit the sensor workflow in
parallel, then implement a separate patch on the accepted defaults baseline.
Keep separate implementation commits; publish one combined update only after
the sensor patch and integrated regressions pass, avoiding duplicate deployments.
Lead owns integration, UI/browser verification, shared contracts and all writes.
One bounded read-only worker may trace targeting/readout paths and propose
independent acceptance cases while the lead completes defaults qualification.
No worker browser/server/Git writes; usage/cost unknown, no savings claim.

Status: read-only audit complete; implementation not started. Comparisons C03/C05/C07/C08/
C10/C12 and G4/G7 apply. Required outcomes: clear target highlighting, reliable
mouse/touch link selection in crowded mechanisms, a short route to a truthful
reading, no duplicate sensors and preserved cancellation/history/persistence.

## Read-Only Audit Findings

One bounded worker (Bohr) audited source only, with no writes, browser use or test
execution; it is closed. Usage/cost unknown. Lead owns runtime reproduction and
acceptance. Findings are not fresh browser evidence:

- Placement uses nearest-link8px picking; equal-distance/coincident rods resolve
  by insertion order, without cycling or a candidate chooser. Finger input places
  immediately, so hover is not a usable confirmation step.
- Sensors share midpoint diamonds; markers can overlap, and joints outrank them
  in Create picking. Link identity needs endpoint/body labels and a safe chooser.
- Mode switching clears selection. Simulate canvas taps do not inspect sensor
  markers before link grabbing; attempting to inspect can apply a pull instead.
- The existing Inspect selector excludes sensors. Reading current/history values
  requires finding the separate sensor list in the expanded right panel. A compact
  selected-sensor readout would remove this dependence.
- Duplicate add is protected, but reassignment can put two sensors on one link.
  Adding on an existing disabled sensor must remain honest about its disabled state.
- Current null/nonfinite formatting correctly says Unavailable. Preserve it and
  distinguish retained paused readings; do not change solver or load units.

## Candidate Direction

Sensor-specific touch targeting and explicit overlap disambiguation, using the
same chosen link for highlight and commit. Endpoint/body-labeled dropdown fallback
must reach intended rods even when fully coincident. Preserve one-click isolated
placement, cancel atomically and revalidate stale targets on project changes.
Provide a direct route from placement to measurement, include sensors in Inspect,
retain relevant sensor selection on Simulate and make marker taps inspect rather
than pull. Show a bounded accessible current reading/status with panels collapsed.
Reject duplicate-link reassignment without graph/history edits.

Required tests: crossing/coincident/parallel rods and reversed insertion order,
mouse/touch/zoom and narrow layouts; native place-to-Simulate and marker inspection
without temporary grabs/history edits; independently known250-load, genuine0,
disabled and zero-rest unavailability; paused readings; cancel/lost capture,
undo/redo, duplicate edits and native save/reopen. Existing G7's isolated-link/list
inspection checks must remain; they did not establish crowded-link usability.

## Bounded Implementation Ownership

While the lead finishes defaults qualification, the same worker may implement
only the pure target-picker/label helpers and their tests in an isolated
codex/sensor-targeting checkout. Exclusive write set:src/interaction/sensor-targets.ts
and tests/sensor-targets.test.ts. No candidate/shared editor/store/UI writes.
Lead owns all integration, gesture/state contracts and native runtime validation.
This is independent of the frozen defaults candidate and does not accept its gate.

Worker helper commit861ab40ad9522784654c96a653bfb70e337aa480 is ready in the
isolated checkout;20 pure tests and scoped type/whitespace checks PASS. It is not
integrated yet and has no browser qualification. Worker is closed. Lead review
confirmed stable code-unit ID ties, finite/hidden filtering and distinct labels.

## Lead Integration Contract

- Preserve one-click isolated placement. Use8px mouse /18px touch link targeting;
  ambiguous picks open a native endpoint/body-labeled target selector, with all
  visible links available as a fallback. Do not guess by insertion order.
- Draft state contains candidate IDs, chosen target and document epoch. No graph
  or history edit until Attach. Highlight and commit use the chosen ID. Cancel,
  Escape, mode/tool/project changes clear it; stale epochs cannot commit.
- Add a Measure action after placement and retain only the relevant sensor
  selection on mode switches. In Simulate, sensor-marker picking precedes link
  pulling. Include sensors in the normal Inspect dropdown.
- Selected sensors show a compact dark contextual readout even with panels closed.
  Use the existing analysis result, with Live/Paused/Disabled/Unavailable and model
  units explicit; genuine0 stays0. Do not calculate a substitute engineering force.
- Existing disabled sensors are selected, not silently enabled. Duplicate-link
  reassignment rejects atomically. Preserve graph/history, source files and units.
- Defaults checkpoint is followed by a separate sensor patch and one final frozen
  integrated cumulative/production/hosted qualification before publication.

Lead input-routing baseline probe confirmed selected=[] and simDrag.active=true
for a mouse-down at an enabled gauge midpoint in Simulate, with no history edit.
This reproduces the routing defect in code; it is not native-browser evidence.

## Integrated Candidate

Defaults checkpoint committeda97a663, helper cherry-picked asa9d5329. Lead has
implemented the shared UI/state/renderer integration for17.2.2. Initial1095 domain
and30 tooling, typecheck/lint/build PASS. Both engines pass four-profile normal
production sensor checks, including explicit overlap choice, blue preview pixels,
known250-unit reading, paused inspection,0/disabled/unavailable distinctions,
duplicate reassignment and native save/reopen. Native public17.2 baseline also
reproduced immediate ambiguous placement and no direct gauge readout.

Final source is frozen for integrated G1-G10 qualification. The same worker may
perform a bounded read-only review of lead-owned state/gesture/readout changes;
it authored the pure picker, so this is not an independent review of that module.
No browser/server or Git/source writes. Lead owns the remaining production gates,
reports, integration and publication. No release acceptance claimed yet.

Read-only integration review COMPLETE: no concrete data/history/pointer/stale-
project/readout-truthfulness regression found. Worker reran35 pure tests (PASS),
did not run native browsers or edit files, and is closed. Its own picker is not
independently reviewed by that worker; lead reviewed it and native cases exercise
it. This review does not replace the remaining integrated gates.

Native stress validation subsequently reproduced57->111->57px readout growth and
pull cancellation in512px Split View as Partial analysis appeared. Lead fixed
numeric/status dimensions and retained the failure-detecting held-pull test.
Final source refrozen; full qualification PASS24/24,1095 domain/30 tooling,
all eight normal-production reports and48 independent CAD parses. Extended
multiple-gauge identity and held-pull tests PASS both engines/four profiles.
Scope ACCEPTED and PUBLISHED17.2.2: implementationf508fb5, hosted47694395497,
deployment8331843138 and all eight actual public Chrome/WebKit reports PASS.
See the acceptance record for
the earlier unaccepted menu-frame run and exact layout evidence.
