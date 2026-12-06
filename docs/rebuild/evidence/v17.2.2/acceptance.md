# 17.2.2 Sensor Workflow Qualification

2026-12-06. Status: ACCEPTED and PUBLISHED as 17.2.2.
Qualified implementation `f508fb5203e9f18320136f0aaadf66f715474acd` includes
defaults checkpoint `a97a663` and helper cherry-pick `a9d5329`. No standalone
17.2.1 deployment. Subsequent evidence-only commit/tag retains identical app source.
[Plan and review ownership](../../force-sensor-follow-up.md).

## Scope And Baseline

C03/C05/C07/C08/C10/C12: explicit body/endpoint-labelled overlap choices, native
Target fallback, 8px mouse/18px finger tolerance, chosen-link preview, Measure,
selection retention, marker inspection before pulling and compact dark readout.
Disabled existing sensors stay disabled. Duplicate reassignment rejects without
graph/history changes. Sensor state/draft epoch is transient, not saved data.
The force solver, model units, schema, authentication and example bytes are unchanged.

Public 17.2 native baseline reproduced the reported defect: a coincident-rod tap
commits a sensor without choosing the intended link; tapping its gauge in
Simulate has no direct reading. Baseline report is deliberately not a passing
release gate. A lead code-routing probe additionally recorded selected=[] with
simDrag.active=true at the marker. These are distinct evidence sources.

## Local Verification

- 1,095 domain tests PASS, including the defaults regressions, 20 pure targeting
  tests and 15 workflow/readout tests. 30 tooling tests, typecheck, lint and normal
  production build PASS. No dependency change.
- Native uninstrumented normal production sensor checks PASS in Chrome and WebKit
  at 1440x1000, 1024x1366, 834x1194 and 512x440. No test observer in the artifact.
  Final extended force reports: `chromium-force-live-BB1h1b` / `webkit-force-live-L5LNqM`,
  including multiple-gauge identity switching and retained native held pulls.
  Complete normal production runner
  passed all eight reports (pages, drawing, placement and sensors; both engines).
- Real coincident-link choices, reversed insertion on touch, source link IDs,
  blue preview/selected-link pixels, cancel, undo/redo, duplicate add/edit,
  independently known 250-model-unit load, paused marker taps, Inspect, genuine 0,
  disabled and zero-rest unavailability, native save/reopen and coarse targets PASS.
- Real-boundary source SHA256:
  `33d31d87817c9f66da7f0a2aa722219a9b416fcda692f85a887000b1e9929b5d`.
  Mock-boundary SHA256:
  `a420e2afbb6647547ed7d7a714d3abe46e602beee8e0a2deeca468e5277112a8`.
  Source is frozen.
- One worker audited source, implemented only the pure picker/tests in an isolated
  checkout and completed a read-only review of lead-owned integration. No concrete
  regression found; 35 pure tests rerun PASS. No worker native-browser run. Its own
  helper is not independently reviewed by that worker. Lead owns integration and
  all native browser/gate work. Agent usage/cost remains UNKNOWN.
- Frozen cumulative `through-g10-pdJptT` PASS: all 24 G1-G10 engine runs,
  identical start/end mock fingerprint. Legacy mouse/touch handle motion,
  drawing/trim, animated menu, springs, loads, persistence and cloud mock regressions
  retained. No assertion was weakened to accept the earlier menu recording.
- All 48 actual CAD downloads PASS independent `ezdxf 1.4.5`/macro checks,
  24 per engine. No new CAD GUI or licensed SolidWorks execution claim.
- Local scope ACCEPTED by Codex. Hosted CI, deployment and all eight actual public
  browser reports PASS. No routine user gate unlock is required.

## Publication And Live Checks

[Hosted run 47694395497](https://github.com/mikanzui/LinkageStudio/actions/runs/47694395497)
PASS, implementation `f508fb5`. GitHub Pages deployment 8331843138 succeeded at
2026-12-06T20:07:55Z. [Open the deployed app](https://mikanzui.github.io/LinkageStudio/).
See [hosted steps](hosted-run.json) and [deployment status](deployment-statuses.json).

Fresh actual-public Chrome and WebKit tests PASS for all eight pages/drawing/
placement/sensor reports. They check version17.2.2, cold/warm/offline behavior,
all seven example bytes, actual mechanism motion, trim and native save/reopen,
Playground defaults and tool help, explicit crowded targets, sensor identities,
250-model-unit/zero/disabled/unavailable readings and uninterrupted held pulls.
Placement/sensor coverage includes desktop, tablet,834px portrait and512x440 Split
View. The public artifact has no test observer. No sign-in/service or physical
device qualification is inferred. See [public Chrome force checks](public-force-chromium.json),
[public WebKit force checks](public-force-webkit.json),
[public desktop](public-desktop-force.png), [public Split View](public-split-force.png)
and [multiple gauges](public-multiple-sensors.png).

## Failure-Detecting Checks

The first combined sensor run through-g10-64JAG8 was NOT accepted: WebKit's
portrait radial-menu recording sampled fewer than four distinct closing frames.
No menu behavior was changed or assertion weakened. The follow-up initially used
the wrong real/mock preview identity (rejected as designed), then ran with the
correct boundary. That run was superseded by the layout fix below, so its mixed
source is not acceptance evidence. Final frozen cumulative must pass unchanged.

The added native held-pull stress case reproduced a real narrow-layout problem:
at 512x440, tiny nonzero force plus Partial analysis grew the readout 57px to 111px,
then resized the canvas and cancelled the pull. The failing
`chromium-force-live-aOG4yC` recording retains the 57/111/57px sequence. Fixed-width
numeric space, bounded scientific formatting and a reserved two-line status slot
prevent value/status changes from resizing the canvas. The new regression remains
in the production and public-live suite for every profile and both engines.

## Artifacts

- [Chrome force checks](force-chromium.json), [WebKit force checks](force-webkit.json).
- [Old public baseline](baseline-public-17.2.json), [before](screenshots/before-no-direct-reading.png).
- [Target preview](desktop-target-preview.png), [desktop reading](desktop-force-reading.png),
  [Split View reading](split-force-reading.png).
- [Multiple-gauge Split View](split-multiple-sensors.png), [cumulative](cumulative.json),
  [Chrome CAD](cad-chromium.json), [WebKit CAD](cad-webkit.json).
- [Initial combined failure](initial-sensor-cumulative-failed.json),
  [menu-frame report](initial-ui16-failed.json),
  [native readout resize failure](initial-held-pull-layout-failed.json).
- All eight final normal-production reports are retained as `production-*.json`.
  Release examples archive has nine entries, independently byte-matched to source;
  SHA256: `66a174f34a5eaddce6cb89163bfec2452fbf3b2c54173a5f4ba51d9ed8bd8023`.

## Limits

Physical latest iPad/iPadOS, Pencil, VoiceOver and Home Screen hardware remain
UNVERIFIED. WebKit/touch/viewport and cancellation tests qualify code/browser
behavior, not device certification. Forces are model-unit estimates, not certified
engineering loads. Partial analysis remains visible; unavailable is never a fake 0.
Stopped/paused readings are labelled rather than presented as current live values.
Azure hardening and licensed SolidWorks execution remain outside this patch.
