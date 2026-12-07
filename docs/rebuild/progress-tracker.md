# Rebuild Progress Tracker

## 17.2.3 Playback And Compact Gauges (Published)

Real trusted browser blur/focus reproduces playback remaining paused on17.2.2;
mode switching resets it. Idle180s/late pull and numerical stress did not freeze.
Implemented transient automatic-pause intent, visible/focused resume and manual/
error/reset preservation. Initial native before/after and seven new unit tests
PASS. Final180s Chrome/WebKit playback, late/repeated pulls, synthetic lifecycle
routing and all ten normal-production suites PASS. Native focus/capture/manual
Pause checks PASS separately. Resume checkpoint through-g10-rqe9f4 PASS24/24 and48
CAD parses. User then requested rounded, less cluttered force gauges before any
update. That separate presentation stage is now ACCEPTED:1126 domain/30 tooling,
typecheck/lint/build/audit0, six G4/G7 runs, all ten normal-production reports and
native focus/capture/manual Pause PASS. Full estimates/data unchanged; compact
readout/history/canvas labels and short statuses inspected desktop/narrow in both
engines. The checkpoint24/48 is not reassigned to final UI source. Hosted47717721311,
deployment8334886315 and all ten required actual public reports PASS;17.2.3 is
published. An optional extra public late native-focus cycle is UNQUALIFIED
(missing OS blur), retained separately, not counted as a pass; same-source local
native capture/focus qualification remains passing. See the acceptance record.
One read-only numerical worker is closed, with no edits and unknown
usage/cost. Lead owns all integration, browser work and acceptance. Original
dirty checkout remains protected. See [plan](v17.2.3-playground.md).

## 17.2.2 Force Sensor Workflow (Published)

Defaults checkpointa97a663 is separately committed; picker helper integrated as
a9d5329. Lead implementation complete. Public17.2 baseline reproduced ambiguous
auto-placement and no direct reading. New production Chrome/WebKit four-profile
tests PASS for targeting, preview pixels,250 model units, paused inspection,
zero/disabled/unavailable states, duplicate edits and native save/reopen.
1095 domain/30 tooling, typecheck/lint/build/audit0 and all eight normal-production
reports PASS. A native held-pull stress case caught and fixed a narrow readout
resize/cancellation bug; it now passes every profile/both engines. Earlier
unaccepted cumulative/menu-frame attempts are retained, not counted as passes.
Final refrozen cumulative through-g10-pdJptT24/24 and48 independent CAD parses
PASS. Extended multiple-gauge switching/held-pull tests PASS in both engines and
all four profiles. ACCEPTED and PUBLISHED: implementationf508fb5,
hosted47694395497/deployment8331843138, all eight actual public Chrome/WebKit
reports PASS. Evidence-only tag retains the same app source. [Plan](force-sensor-follow-up.md),
[evidence](evidence/v17.2.2/acceptance.md). Physical iPad/Pencil remains unverified.

## 17.2.1 Playground Defaults (Integration Checkpoint)

User requests immediate effect from new components using Playground values.
Implementation complete: linear1200/10/rest50; damper40 damping; torsion8000/3000/
rest0.5rad. Shared placement/preview table; existing files and reattachment
parameters unchanged.1060 domain and30 tooling tests PASS; lint/build/audit0 PASS.
Initial cumulative caught a no-op anchor rest-reset bug; fixed and final G6 both
engines/profiles PASS. Checkpoint accepted for the next sensor patch, not a full
release gate. One combined final qualification/publication follows the new scope.
No routine user QA unlock; no worker needed for defaults.
See [plan](v17.2.1-defaults.md) and [qualification](evidence/v17.2.1/acceptance.md).

## 17.2.0 Placement And Contextual Guidance (Published)

2026-12-06. User requests consistent dark placement UI, clearer mechanism/force
gauge application and reusable dismissible tutorial tips. Start at clean54403fb;
fetch found no newer remote changes. Scope, ownership and gates are in
[v17.2-plan.md](v17.2-plan.md). The older hosted-version issue is user-confirmed
resolved and is out of scope. Implementation complete;1037 domain/30 tooling,
lint/typecheck/build/audit0 and native production Chrome/WebKit placement/help
checks PASS across four viewports plus storage-failure contexts. Frozen cumulative
through-g10-HnxgYs24/24 and48 independent CAD parses PASS. Local scope ACCEPTED;
hosted run47666963376 and deployment8328345661 PASS. Actual public Chrome/WebKit
pages/drawing and four-profile placement/help checks PASS. Source075edb2 is
published; final evidence/harness record retains the same app source. See
[17.2 acceptance](evidence/v17.2/acceptance.md) for evidence and hardware limits.

## 17.1.0 Selection Bar And CAD Trim (Published)

2026-11-19. Candidate/master0d10f6e verified clean/current at start; original dirty
master remains preserved. New scope and disjoint worker ownership are in
[v17.1-plan.md](v17.1-plan.md). C03/C05/C08/C09/C10/C12/C13 and G4/G5/G10 reopen
for visible selection controls, standard freehand lasso, intersection-based trim
and canonical version naming. Lead owns acceptance; no routine user QA unlock.
Implementation ACCEPTED: through-g10-MjlX6R24/24,1023 domain /27 tooling,
native Chrome/WebKit and normal production smoke PASS;48 CAD downloads parsed
independently. Hosted run44575839949 /deployment7920734549 PASS; actual public
Chrome/WebKit version, trim, undo, download/reopen and offline examples PASS. See
[17.1 acceptance](evidence/v17.1/acceptance.md). Original checkout is retained
on codex/preserved-pre-rebuild-9954fca with the exact same tracked diff; local
master now tracks the rebuilt17.1.0 release line. Implementation f35fc2a was
pushed atomically without force; historical v17.0.0 remains unchanged.
Confirmed arc-between-intersections behavior replaces the prior whole-object
rule only for intersected circles. Isolated circles still delete whole.

## Drawing Toolbar And Circle Trim (Accepted)

Final combined source PASS: through-g10-IIAGMK24/24, frozen
0acc34983bec4902e1bffc870ff215d3311f47093b8f4f4f53866178cd81fb28.
990 domain /27 tooling tests, lint/typecheck/build and normal production checks
PASS. All48 CAD downloads independently parsed. Physical iPad remains UNVERIFIED.
User requested commit and GitHub master consolidation: DONE. Implementation
cd5632c and non-code history merge8ca3594 pushed without force. Hosted run
43982921604 and deployment7839944324 PASS2026-11-17; real live Chrome/WebKit
Draw/whole-circle/save-reopen and offline/examples checks PASS. Dirty original
root remains9954fca with the same tracked diff; old histories/tags retained.
User also confirms Microsoft sign-in on the last build; no auth source changed.

Scope addition: user requests Trim to remove whole circles rather than arc
segments. Implemented circle-aware trimming, optional persisted primitive identity,
legacy48-point inference and selection/cache cleanup. Ten added regressions;
990/990 domain tests PASS. Chrome native desktop/touch and WebKit-profile
whole-circle checks PASS; final combined cumulative verification PASS. Toolbar-only cumulative
through-g10-HNEVBW was stopped at18/24 PASS for this new scope, not accepted.

2026-11-16: restore the simplified Draw sidebar entry and five-tool canvas
palette from pre-rebuild fork 9954fca, plus the historical mechanical glyphs.
Lead owns implementation and verification; no worker is needed for these coupled
layout changes. Candidate starts at 29dd006 on codex/rebuild-cloud-pwa. Preserve
Mirror, geometry options, image import, spring placement and existing input
cancellation. Compare C03/C05/C08/C10/C12/C13 against the historical layout.
Status: implemented; native Chrome/WebKit desktop/touch geometry, image, undo,
save/reopen and palette tests PASS. Final990 domain /27 tooling tests, typecheck
and lint PASS. Frozen cumulative24/24 accepted. Physical iPad remains
UNVERIFIED. See
[drawing-toolbar-restoration.md](drawing-toolbar-restoration.md).

## Hosted Microsoft Sign-In Follow-Up (User-Confirmed)

Latest user evidence2026-11-16: Microsoft sign-in worked on the last build.
This supersedes the historical registration-block status below. Do not modify
the working authentication/callback configuration for the toolbar/trim update.
No fresh agent login was performed; sanitized error reporting remains OPEN.

2026-11-16 user reports "Operation did not complete. Current local design is
unchanged" on GitHub Pages in Chrome, with no Microsoft popup. Reopen scoped
G9/C01/C02/C12 auth usability, not physics or the accepted example data. Candidate
starts29dd006; original root experiments and user cloud files remain untouched.
The app currently discards the provider error in auth.ts and again in CloudControl.
User subsequently supplied AADSTS50011: Microsoft rejects the exact hosted callback
https://mikanzui.github.io/LinkageStudio/redirect.html for client
a69f1ac8-5335-430c-a55f-808c85ced4fa. Confirmed registration mismatch; owner must
add/save that exact URI under Single-page application on this registration.
Keep existing callback entries. Earlier confirmation that it was registered does
not supersede this observed server rejection. Hosted sign-in remains UNVERIFIED
until the registration change and a successful real sign-in. Safe error reporting
is still an OPEN code follow-up; do not identify popup blocking as the proven cause.
A separate in-app hosted
attempt opens Microsoft's login page; native Chrome input fails in the control
helper, so do not call that a Chrome sign-in pass. Lead owns diagnosis, safe error
classification, actual mounted failure/retry checks and release evidence. No raw
OAuth URLs/tokens/provider bodies or private filenames are to be logged/published.

## Version 17.0.0 (Published)

2026-11-16 user requests17.0.0, a published examples folder, supplied/prior models,
one more interesting linkage, an actionable feature/patch backlog (including a
tutorial guide), and examples inside Projects. Lead owns Projects/document safety,
catalog/packaging/version/release, backlog, integration and gate acceptance. One
bounded worker owns only a scissor-lift generator, its generated public example
and focused domain tests; no shared source/browser/Git writes. Original workspace
and experiment hashes stay preserved. User explicitly authorizes including the
two supplied mechanisms as public examples; preserve their raw originals/bytes.
Verification: unsaved/cancel/stale request safety, examples independent of cloud
auth, real model motion/save-reopen, Chrome/WebKit/touch/viewport, full regressions,
hosted CI, release17.0.0 and live Projects > Examples. Physical iPad remains open.

| ID | Deliverable | Status / Evidence |
| --- | --- | --- |
| V17-01 | Seven-example catalog, supplied originals and new scissor lift | DONE; original hashes preserved;18 new domain tests,980 total PASS |
| V17-02 | Projects Examples tab, search/download, dirty/cancel/stale guards and cloud independence | DONE for final scoped contract; Chrome9kFFOv/WebKit0rBaQX48 groups PASS; computed76px enforced after hosted cascade failure |
| V17-03 | Offline source assets, public compatibility CI and17.0.0 packaging | DONE; offline28-entry precache, exact original Git blobs and nine-entry ZIP verified; hosted980 tests/zero skips PASS |
| V17-04 | Prioritized feature/patch/tutorial backlog and visual comparison | DONE; FEATURE-BACKLOG.md, release/example guides, comparison and gate updated |
| V17-05 | Frozen full regression, commit/tag/release/Pages and live verification | DONE / scoped PASS; KtdB1G24/24, hosted43966910340/deploy7837974306 PASS; actual live Chrome/WebKit PASS; v17.0.0 published at ef70ed6 with11 assets |

Selective worker: Bacon `01a1e61e-bac6-7ac3-a1f7-ebc52bcbe261`, base22f82c6,
DONE/CLOSED. Exclusive candidate files: scripts/examples/create-scissor-lift.ts,
examples/spring-scissor-lift.slinker, tests/example-scissor-lift.test.ts. Lead
reviewed and integrated; three domain tests pass, native gallery motion being
verified. Dispatch/handoff interval and usage UNKNOWN; no measured cost savings.
Lead owns all shared files/browser/Git/docs and gate acceptance. Preliminary
Chrome3oi5V0 passed all workflow assertions but fails frozen identity because a
source whitespace edit occurred mid-run; retained, not qualifying release evidence.
Galileo `01a1e63b-4743-75d0-92e6-d6c6bf8a9e0e`: bounded read-only ownership/safety
review, DONE/CLOSED; no edits or browser ownership, no concrete findings. Static
review is not runtime evidence. Duration/usage UNKNOWN. Only one worker at a time.
WebKit preliminary QEDENe/NVzZru exposed harness auto-collapse timing and unsupported
mobile mouse wheel; fixed waits and actual Zoom buttons, not app/solver edits.
Final live x7sCBk/zzt00K PASS; separate retained in-app tab13 safely updated from
cached .4 to17.0.0 and visibly opens Projects > Examples. Final details and all
retained corrections/limits: evidence/v17/acceptance.md. Next product work follows
FEATURE-BACKLOG.md, especially tutorial/help and explicitly open qualifications.

Updated: 2026-11-16. G0-G7 PASS; G8 verified implementation checkpoint, target limits OPEN.
Latest task:17.0.0 Projects examples and release DONE / scoped PASS above.
Local checks, hosted CI/deployment and actual live Chrome/WebKit checks PASS.
Mechanism Playground example DONE;962 domain tests and six native profiles PASS.
UI16-05 historical hold-menu correction is DONE / scoped code-browser contract PASS.
Previous .3 functional evidence is retained, but its historical appearance claim
is rejected. Final-source native old/new comparisons now pass in Chromium/WebKit;
both raw original files retain an 11/12-body fan and stationary hold/release leaves
their full mechanisms unchanged. 960 domain/27 tooling, lint/type/build, fresh
public install and frozen cumulative 24/24 suites PASS; evidence/ui16-motion/acceptance.md.
Earlier localhost/disposable OneDrive workflow PASS after projected-metadata
repair; cumulative yF897B PASS, 22/22; see evidence/g9/live-qualification.md.
User's Azure skill applied through azure-integration-review.md; AZ-01 CSP and
AZ-02 token-network error classification remain explicit hardening follow-ups.
Device/target/service qualifications remain OPEN. Hugo's publication permission
is user-confirmed; this is not a new license grant. Earlier outcome is below.
G9 implementation checkpoint commit:43d440d. Previous release0.16.0-rebuild.4;
current isolated/published version17.0.0, scoped release gate PASS above.
User resumed remaining updates after 0.16.0-rebuild.1; its tag/commit remain intact.
Detailed remaining work: remaining-updates.md; G9/G10 checkpoints and scrub are
recorded, with explicit external qualifications and current UI-16 follow-up.
Codex owns verification and gate decisions; routine user sign-off is not required.
Execution mode: one lead with zero to two focused workers; first measured pilot at G0.

## Credits And Publication

2026-11-16 user explicitly authorizes coauthor credits, removing the model tag,
commit and publication to the existing GitHub Pages site. Candidate-only edits;
original dirty workspace remains preserved. Lead owns release/CI/native checks.
Existing Pages uses Actions, no environment branch restrictions; authenticated
accountmikanzui has repository admin/push. Remote master/main remain9954fca and
are not ancestors of this upstream-based rebuild. Publish from the isolated
candidate branch without force-updating or replacing the preserved original.
User confirms Hugo authorized publication and the exact hosted redirect.html is
registered as an Azure SPA callback. This resolves those publication prerequisites
by user attestation, not a new license grant or a live hosted sign-in test.
Coauthor caption/links replace VibeCoded/model tag. Local962 domain/27 tooling,
lint/type/normal build and six production scenarios per Chrome/WebKit PASS.
Pages workflow is gated by public tests/audit/both production browsers and deploys
only the normal artifact; private originals/diagnostics are not uploaded. Remote
execution/deployment PASS: commit9b9d52f, run43951095147, deployment7835707157;
https://mikanzui.github.io/LinkageStudio/ is live. Actual live Chrome dcB50Q /
WebKitYqRal4 cold/warm credits/author links, callback, example import/motion/save
PASS without observers or mock auth. Public CI947 PASS plus15 private skips;
local962 PASS/zero skips. Site visibly opened in a separate retained in-app tab.
Final details and remaining qualifications: evidence/pages/acceptance.md.

## Example Playground

2026-11-16 user requests an example showcasing the rebuilt mechanisms. Lead-only,
data/test/docs scope in the isolated candidate; no application or solver changes.
Create a spring-driven crank-slider, damped carriage/end stop and torsion gripper
with body-local outlines, tracers and load sensors. Verify codec/physics invariants
and actual native import, automatic motion, drag, save/reopen and tablet/WebKit
layout. Deliver a standalone .slinker and open a separate user-facing tab; preserve
existing work. Physical iPad remains unverified; no publication authorized.

DONE / scoped PASS: reproducible standalone .slinker delivered to Downloads and
opened in a separate live tab. Ten-second constrained physics, full962 domain
tests, type/lint and all six final native import/motion/drag/traces/sensors/visible
chart/save-reopen profiles PASS. Final ChromeeneUyt/WebKitcbN9dM; evidence/examples/acceptance.md.
App source still hashesdada8016; no solver/backend/UI implementation changed.
Split View is a zoomable overview, not all-detail physical touch qualification.

## UI-16 Reintegration (Scoped Motion Contract Accepted)

### UI16-05 Motion And Appearance Correction (Accepted)

User reports the held menu does not swirl/fan out or look like the historical fork.
The prior functional checks did not establish animation parity: screenshots even
disabled finite animations. Lead owns this tightly coupled correction; no workers
needed. Reference is the actual archived fork WorldContextMenu/Layout.css, including
220ms radial expansion, 38ms per-body stagger, 56/74px radius, 32-degree spacing,
compact inward-dot pills, ring/spokes and reverse closing. Rejected .3 only fades
120ms with larger 112x32 pills/100px radius and immediate removal: mismatch confirmed.

| Task | Status | Required Evidence |
| --- | --- | --- |
| UI16-05A | DONE | Source 5450513 and native Chrome/WebKit recordings; .3 fails ring/motion negative controls; evidence/ui16-motion/acceptance.md |
| UI16-05B | DONE | Restored 220ms/38ms fan, 20px native-font pills, inward dots/ring/spokes; corrected principal-angle rotation, 11/12-body fallback and stationary clamped release; no solver/persistence edits |
| UI16-05C | DONE / scoped PASS | Final-source native comparisons and both raw originals PASS; 960 domain/27 tooling, normal build/type/lint, fresh checkout PASS; desktop/coarse/reduced-motion/Firefox PASS; frozen through-g10-L2wRKj 24/24 PASS, no final-run retries |

Lead accepts UI16-05 for the documented desktop historical opening/paint and safe
adaptive code/browser contract, not pixel-identical old closing or physical iPad
certification. Final cumulative interval15:27:22.661-15:46:08.457 UTC (18m45.796s);
this is measured test runtime, not total development time. No workers; usage unknown.
All48 final browser CAD downloads pass the independent reader. Existing Azure/
target/device/licensing qualifications remain open; no deployment/push/tag.

Earlier UI16 acceptance below remains evidence for its functional tests, not proof
that .3 matched the historical animation/look. Do not claim that visual parity PASS.

2026-11-16 user requests earlier fork hold-click menu and checkbox/slider styling.
Scope C02/C03/C04/C07/C08/C10/C11/C12/C13, G4/G5/G8 regression contract. Candidate branch only;
root compatibility experiments remain preserved. Lead owns menu/shared input,
integration and verification. Pasteur completed the disjoint ControlTheme.css
implementation and is CLOSED. Linnaeus (`01a1e497-30c3-7293-9e92-202d7101e7c3`)
completed bounded read-only command/history/cancellation review and is CLOSED.
Lead reproduced/repaired wrong-context targeting and single-assignment revisit
findings with domain/native browser regressions. Cumulative WebKit also exposed
a recovery list insertion mid-click; lead fixed initial busy-list readiness and
repeated the failing case six times successfully. Final source is pinned in
evidence/ui16/acceptance.md. No shared writes/browser ownership; time/usage unknown.

| ID | Deliverable / Evidence | Status |
| --- | --- | --- |
| UI16-01 | Compared fork 5450513/current root radial menu and control styles against b29ad7c; preserve native semantics, no old physics/store replacement | DONE |
| UI16-02 | Labeled radial hold/context UI, explicit add/delete, bounded edges/body counts, cancellation/undo and non-hold keyboard/touch route | DONE for feature contract |
| UI16-03 | Matched checkbox/radio/range appearance with focus/checked/disabled/forced-color and coarse target states | DONE for code/browser contract |
| UI16-04 | Actual hold/release, tap/keyboard, touch/cancel/viewport, both real-model motion, saved controls and regression coverage; screenshots/evidence | DONE; 950 domain, 27 tooling, type/lint/build PASS; focused Chrome/WebKit/Firefox PASS; 24 qualifying suite/engine results, with G9 harness-only retry explicitly recorded; evidence/ui16/acceptance.md |

Physical iPad remains a qualification limit, not a routine user unlock. Existing
Azure hardening follow-ups remain separate; this task does not authorize deployment.
Codex accepts the scoped UI-16 implementation. Both original/reopened mechanisms
move in the final browser regressions; 48 actual CAD downloads pass the independent
reader. User-facing localhost5187 is running the new version. No routine QA unlock.

## Status Rules

`DONE` = stated task completed with evidence. `READY` = dependencies satisfied.
`TODO` = not started. `ACTIVE` = being worked. `BLOCKED` = a named dependency or
external condition prevents this task. `FAILED` = attempted acceptance did not pass.
Gate acceptance is recorded separately from task completion. No percentage is used.
`VERIFIED CHECKPOINT / TARGET OPEN` means the stated implementation tests passed,
but a named external qualification is still open; it is not a full target-app PASS.

## Preparation And Baseline

| ID | Task | Dependency | Status | Evidence / Remaining Work |
| --- | --- | --- | --- | --- |
| P01 | Confirm baseline and iPad target | None | DONE | User selected last Huggabiz release and latest iPad/iPadOS; MASTER-PLAN D01-D02 |
| P02 | Pin upstream and local history | P01 | DONE | README pinned comparisons; upstream v0.12.3 `3dfe105`, local `9954fca` |
| P03 | Inventory inherited/fork features and risks | P02 | DONE | README feature inventory, R01-R17 and solver findings |
| P04 | Record existing checks and limitations | P03 | DONE | Evidence ledger: 58 tests/build pass; lint fails; browser/device unverified |
| P05 | Master sequence, scope mapping and architecture | P03 | DONE | MASTER-PLAN F01-F21, G0-G10 and D01-D10 |
| P06 | Visual/usability ledger and recurring protocol | P03 | DONE | visual-usability-comparison C01-C14; screen/workflow capture inventory |
| P07 | Gate/session templates and progress rules | P05 | DONE | templates and this tracker |
| P08 | Selective multi-agent plan and cost/time reporting | P05-P07 | DONE | multi-agent-execution.md, per-gate split, ownership rules and updated templates |
| B01 | Preserve current reference and real fixtures | P02 | DONE | Archived upstream/local ZIPs, tracked/staged patches, untracked source tests and both hash-matching fixtures; evidence ledger baseline archive |
| B02 | Isolated upstream/local/candidate checkouts and browser access | B01 | DONE | Three isolated worktrees/ports; Chrome 157 browser workflow works; read-only mounted-store observation; session-01 report |
| B03 | Capture upstream/current baseline visual states and map later coverage | B02 | DONE | Baseline core captures/source ledger sufficient for G0; remaining tool/format/device screens assigned to their G4-G10 gates |
| B04 | Reproduce both real-file import/drag workflows | B02 | DONE | Both files opened via chooser; brown arm and rail foot mapped, dragged, released and restored; local Airer fails after one frame; session-01 |
| B05 | Establish baseline failure detector and assign feature-level assertions | B04 | DONE | 12 smoke classifications match; brown-arm primary confirmed; full-opening/physics thresholds remain mandatory at G2/G3 |
| B06 | Set feature keep/simplify/defer decisions | B03/B04 | DONE | Retain F01-F21 capabilities, simplify interactions using comparisons; unimplemented backlog remains separate; G0 acceptance report |
| B07 | Record exact iPad hardware/OS and start device smoke | B02 | TODO | Physical Safari/Home Screen/Pencil; model/build pending |
| B08 | Establish baseline evidence bundle and accept G0 | B03-B06 | DONE | evidence/g0/acceptance.md; Codex acceptance, physical qualification still explicitly pending |

## Gate Progress

G0-G7 are PASS. G8 has eighteen cumulative passes and a verified local/DXF
checkpoint; SolidWorks target execution remains OPEN, not falsely marked passed.
For task detail and pass criteria see validation-gates.md. Each row's completion
requires its own gate report plus all previously accepted tests.

| Gate | Work Packages | Depends On | Status | Evidence / Promotion Condition |
| --- | --- | --- | --- | --- |
| G0 | Baseline archive, comparison, real reproduction and test/scope plan | Preparation | PASS | evidence/g0/acceptance.md; known baseline defects recorded, not certified fixed |
| G1 | Schema/migrations; commands/undo; shell; local import/save; initial browser harness | G0 | PASS | evidence/g1/acceptance.md; candidate 5aacb68; 62 tests/build/lint; four real mouse/touch browser profiles |
| G2 | Pure constraint compiler; owned simulation state; atomic commit/reset; rigid motion | G1 | PASS | evidence/g2/acceptance.md; candidate 9192bad; 96 tests/build/lint, real Chrome/WebKit lifecycle and failure controls |
| G3 | Slider graph semantics, limits and colliders | G2 | PASS | evidence/g3/acceptance.md; 9639bdd, 139 tests/build/lint; full Airer opening and both original/reopened motions in Chrome/WebKit |
| G4 | Gesture ownership; panels/menus; camera/selection; keyboard/accessibility | G3 | PASS (RECHECKED) | 715fed1 foundation plus c9178b8 expanded coarse targets; full fresh G1-G5 suite and observer asset coverage pass |
| G5 | Outline/COM; images; primitives/trim; mirror | G4 | PASS | c9178b8; 326 tests/build/lint; evidence/g5/acceptance.md and 12 cumulative engine/suite passes |
| G6 | Springs, dampers, torsion, anchors and editors | G5 | PASS | 7a6dd39; 434 tests/build/lint, 14 cumulative engine/suite passes; evidence/g6/acceptance.md |
| G7 | Tracers and qualified force/sensor analysis | G6 | PASS | 5b5431f; 519 tests/type/build/lint and sixteen cumulative runs; evidence/g7/acceptance.md; explicit model and physical-device limits |
| G8 | Complete files/recovery and independently read CAD exports | G7 | VERIFIED CHECKPOINT / TARGET OPEN | 0.16.0-rebuild.1; 663 tests, 18 cumulative runs, independent CAD reader and actual LibreCAD mm GUI check; SolidWorks execution unverified; evidence/g8/acceptance.md |
| G9 | Optional projects/auth/cloud, autosave and conflicts | G8 implementation checkpoint | VERIFIED CHECKPOINT / TARGET OPEN | 898 domain tests/0 skips, type/lint/build and 20 cumulative suite/engine passes; 18 cloud scenarios per engine; evidence/g9/acceptance.md; live Microsoft qualification OPEN |
| G10 | Production/PWA/offline/update; soak; release decision | G9 implementation checkpoint | VERIFIED CHECKPOINT / TARGET OPEN | 919 domain tests/0 skips, 27 tooling + 2 private archive checks, final CxnIL6 22/22 cumulative passes, ouoswt/ssVS7p ten-minute soaks, fresh-checkout install/build/browser and independent bounded review; evidence/g10/acceptance.md; external qualifications OPEN |

The requested final whole-app functionality scrub remains planned after
feature integration: actual controlled UI workflows plus backend regression tests,
not only incremental gates. Keep a final issue/retest ledger and rerun the complete
suite on the release artifact; do not mark the full rebuild complete from checkpoint passes.

Split these work packages into bounded task IDs when the stage starts, before
editing. Each must name its input, expected behavior, comparison rows, test and
evidence destination. Do not open the next stage to avoid an unresolved failure.

## Delegation Queue And Pilot

G9 active ownership (2026-11-16): lead owns shared types, auth, document coordinator,
UI, integration and acceptance. Noether (`01a1e367-5142-7581-862b-9c3890f3f9fe`)
owns only `.rebuild.local/packages/g9-graph`; Chandrasekhar
(`01a1e367-520c-76e1-9b98-b227d330f24e`) owns only
`.rebuild.local/packages/g9-cache`. Both use the frozen cloud contract. Actual
model cost/usage unavailable; no savings estimate claimed.

Both G9 workers completed and were CLOSED after handoff. Lead integrated cache
(49 tests) and transport (151 tests), repaired candidate lint issues, added lazy
auth (8 tests) and coordinator (23 tests). Combined suite: 894 tests, zero skips,
TypeScript/lint PASS. Mounted G9 library suite ACTIVE, not accepted: initial
autosave check observed server receipt before acknowledgement; assertion now waits
for current document baseline. Added pre-upload action lock after recovery flush.
Beforeunload reload harness now explicitly accepts its planned navigation prompt.
Noether resumed for disjoint G10-01 dependency experiment in
`.rebuild.local/packages/g10-toolchain`; candidate read-only. Lead remains G9.

G10 integration update: both sidecars DONE/CLOSED. Compatible Vite 8.3.8,
React plugin 6.3.0 and PWA 2.0.0 plus scoped consumer overrides integrated.
Lead additionally upgraded ESLint 10.15.0 / @eslint/js 10.0.1 to remove the EOL
lint-stack warning; removed only two dead assignments and retained filesystem
error cause for new recommended rules. 27 tooling tests and current lint pass.
Production audit zero; four unpatched low development findings remain qualified.
Portable config/tooling bootstrap, explicit restart recovery, PNG author icons,
case-correct base and visual viewport code integrated. Real three-engine public
smokes passed before the final callback-query negative was added. Fresh public
checkout verification passed without private fixtures; final snapshot retest
pending. Final cumulative + continuous ten-minute Chromium/WebKit runs ACTIVE.
See evidence/g10/scrub-issues.md for failed/aborted runs and specific repairs;
no G10 PASS or complete-rebuild claim yet.

G10 timed results now PASS: Chromium F2h2Dg (601026 ms, 548 samples) and
WebKit Rof9Rj (601056 ms, 555 samples), sustained travel in every timed block,
finite/bounded constraints, 6000-point cap and complete design restoration.
Independent bounded review by Chandrasekhar DONE/CLOSED, no actionable findings;
only g10-review/README.md written, no duplicated suites. Usage/cost UNKNOWN.
Final cumulative FBz1Mu is 20/22 passed so far; do not promote until all finish.
Fresh public checkout 9BigGa: clean no-bypass install, peer validation, type/lint,
918 tests (903 pass / 15 explicit private skips), tooling/build/prod-audit PASS.
Original root full-index patch and both original/untracked fixture tests remain
byte-equivalent to the archived inputs. See evidence/g10/release-readiness.md.

FINAL G10: FBz1Mu finished 22/22 PASS with unchanged e3f691e7 source. Both
ten-minute real-worker/continuous-motion runs PASS; final Firefox public smoke
PASS with native-picker limit. Normal production build contains no observation
getters or test auth bypass. Fresh public browser bootstrap also PASS from the
temporary synthetic verification checkout, no private runtime/worktree supplied.
All planned G9/G10 code work is DONE at 0.16.0-rebuild.2, with named external
qualification rows OPEN under D21. This is not overall deployment certification.

Idle-cost follow-up: an unbound cloud controller no longer serializes the guest
document on each timer tick. Added a zero-capture/no-network/no-storage regression
(projects now 31 cases). Repeating full cumulative and both ten-minute runs on
mock fingerprint f966a249; until those finish, final reseal is ACTIVE. No new
features or broader source changes are planned.

FINAL RESEAL: CxnIL6 22/22 PASS with unchanged f966a249; both ten-minute runs
ouoswt/ssVS7p PASS on real-SDK c0b38990. Domain 919/919, no skips; fresh public
checkout H6Sirt 904 pass / 15 explicit private skips; actual standalone browser
bootstrap FZKBtA PASS. User authorized only a disposable synthetic OneDrive QA
file and confirmed registration control. Open app Projects tab is handed off for
manual authentication; exact client ID/SPA callback confirmation pending. No
existing cloud document has been modified. This is an external prerequisite,
not a request for user QA or a routine gate unlock.

## G8 Work Packages

| ID | Input / Expected Behavior | Owner / Status | Comparison / Evidence |
| --- | --- | --- | --- |
| G8-01 | Complete source-preserving codec, bounded validation and lossless optional fields; reject malformed data atomically without breaking real files | Lead / DONE | F03/F18; C02/C11/C12; domain and actual all-entity/browser roundtrip pass |
| G8-02 | Per-document local recovery, explicit restore/discard, failure/quota ownership and design-only snapshots | Lead / DONE; Carson DONE/CLOSED | 43 storage + 13 coordinator cases and actual browser reload/restore/quota/cancel pass; stale selection and invalid-date negatives repaired |
| G8-03 | Pure shared CAD geometry/unit boundary, DXF and safe SolidWorks macro generation | Lead implementation DONE; Epicurus DONE/CLOSED; target qualification OPEN | 37 domain tests, independent 48 downloaded-file checks and LibreCAD mm GUI smoke; SolidWorks unrun |
| G8-04 | Native save/open/clear/export/recovery controls; confirmed/cancelled/download-only outcomes and tablet reachability | Lead / DONE for browser contract | 31 delayed-save tests and 54 scenarios per engine; physical OS/native file outcomes distinguished |
| G8-05 | Integrated immutable artifact, independent CAD dimensions/units and cumulative G1-G7 | Lead / DONE for code/browser/DXF checkpoint | g8-pkwfMc; through-g8-Peh1SI 18/18 passes; see acceptance limits |

G8 current test artifact g8-pkwfMc, source
`3ebb098f2f34ce67e737d36a5cd66091bd0c3b29865533dc3fe60d8a85c1ed09`.
663 domain tests (no skips), TypeScript, lint, normal build and eighteen cumulative
browser runs pass. SolidWorks and physical-device limits remain explicit.
Earlier Chrome 51/51 pass was not accepted because WebKit caught stale recovery
selection and focus restoration. Repairs and negative runs are in G8 integration
notes; the final full cumulative run passed, WebKit first.
Dalton `01a1e243-fd97-7be1-86b8-d5d5e427635c` handed off 31 delayed-save
tests (reviewed/installed), CLOSED. Banach
`01a1e245-825d-7733-8099-9249983c5c3f` handed off the syntax/self-tested G8
harness and focused complete-file browser pass; CLOSED. Cicero
`01a1e24a-f7fa-7eb2-95f2-dbdbd57b5c2f` handed off eight cumulative harness
dialog adaptations and four focused Chrome/WebKit mouse/touch passes; CLOSED.
Both harness packages reviewed/installed; no prior assertions dropped.
Lead owns source, runtime, full cumulative runs and acceptance. No active workers.
Usage/cost UNKNOWN.

Mill `01a1e342-fba7-7a90-8b33-b2e393d0f430` prepared the isolated portable-test
package, reviewed/integrated; CLOSED. Worker and lead reruns: 663 pass/no skips
with originals; 648 pass/15 explicit skips without private fixtures. Required
missing/tampered cases fail; CAD dependency failure never skips. No private files
are part of the GitHub source checkpoint. No active workers; usage UNKNOWN.

## G7 Work Packages (Accepted)

| ID | Input / Expected Behavior | Owner / Status | Comparison / Evidence |
| --- | --- | --- | --- |
| G7-01 | Actual per-pass/substep constraint corrections; pure frame force accumulator with fixed-support balance, no global smoothing or false SI | Euler `01a1e1b2-0915-7ae2-9445-b2e52078c51f` DONE/CLOSED; lead integration DONE | Exclusive isolated packages/g7-forces; 26 independent kernel tests plus integrated load/balance checks; usage UNKNOWN |
| G7-02 | Solver/session; optional analysis leaves motion unchanged, known-load and pendulum/freefall checks, honest partial contact status | Lead / DONE for domain contract | C06/C07; 519 total domain tests, bounded RATTLE correction and independent complex-graph timing review; full browser gate remains G7-05 |
| G7-03 | Tracer/sensor/node objects; codec/history/remap/mirror/delete, bounded samples, complete save/reopen | Lead / DONE | C04/C09/C11/C12; actual Chrome/WebKit properties/list/placement, chart/pixels and exact restores pass |
| G7-04 | Joint labels/mirrored identity and precise native property/physics controls; avoid floating artefacts and focus-only commits | Lead / DONE | F01/F08 closure; minimum panel width, native empty/undo, mouse/touch/keyboard fields pass |
| G7-05 | Frozen integrated artifact; actual tracer path/sensor/load readouts and cumulative G1-G6 | Lead + Archimedes `01a1e1cf-5829-7ba1-a14d-57544e961c31` / DONE, worker CLOSED | g7-MwfdcW; through-g7-11YTSS sixteen passes; no physical or SI claim |

Current frozen G7 candidate: g7-MwfdcW, source
`e4c1daa5ae32a1d0c2920132aba4fc833db07ceb0aa46dbc239df1cbde8c4b4f`.
519 tests/type/build/lint pass; all sixteen final browser suite/engine runs pass.
Earlier cumulative runs retained G1-G6 passes but G7 negatives caught blank-name
and static/empty-COM output bugs. See acceptance.md and integration-notes.md.

Archimedes handed off the syntax-checked browser harness and is CLOSED. Lead
installed/reviewed it and owns runs/repairs. Bohr
`01a1e1dc-61d9-79f2-841e-7de9fe37b5c6` handed off/CLOSED a bounded independent G7
force/session ownership and undamped-quality review in exclusive packages/g7-review.
The review caught the adaptive gravity performance regression; lead replaced it
and added eleven regression cases. No application/shared test worker writes.
All worker token/cost usage remains UNKNOWN.

## G6 Work Packages

| ID | Input / Expected Behavior | Owner / Status | Comparison / Evidence |
| --- | --- | --- | --- |
| G6-01 | Fork spring schema and unit-particle session; pure finite conservative spring kernel, opposing torsion moments and dissipative damping | Lead + Newton / DONE for domain implementation | 78 kernel tests + integrated analytic oscillator/torsion/energy/stiffness cases; 434 total tests/type/build/lint pass; final browser gate pending |
| G6-02 | Stored joint/link/world anchors; codec/history, endpoint-order/ID remap, deletion and exact design restore | Lead / DONE | C11/C12; atomic malformed imports, graph restoration and actual browser persistence pass |
| G6-03 | Mounted geometry tools; linear/damper/torsion placement, parameter/anchor edits, selection and cancel | Lead + Wegener `01a1e18f-effc-7490-ac53-3a44c4f97b9c` / DONE/CLOSED | Reviewed installed harness; reattach/layout and stale-alert failures repaired; final g6-gSRHyg all profiles pass |
| G6-04 | Integrated immutable artifact; stiffness/timestep stress, cumulative G1-G5 and both real files | Lead / DONE | 7a6dd39; through-g6-hztyQs 14 passes; no SI accuracy claim |

Parity closure for G7 object work: add fork joint/node label editing and mirrored-node
metadata presentation (F01). Codec preserves existing metadata, but candidate body
name tests do not qualify the missing joint-list workflow. See G6 integration notes.

## G1 Work Packages

Codex progresses automatically on accepted evidence; no user gate-unlock step.
Tablet safety is checked in code and automated touch/viewport workflows at each
affected stage. Physical-device claims still require actual device evidence.

| ID | Input / Expected Behavior | Owner / Status | Comparison / Evidence |
| --- | --- | --- | --- |
| G1-01 | Both archived fixtures; explicit schema/model identity, lossless codec, actionable invalid-input diagnostics | Lead / DONE | C02/C11/C12; tests/document-codec.test.ts; evidence/g1/acceptance.md |
| G1-02 | Browser local adapters; honest save/cancel/failure outcomes and attached iOS input cleanup | Boyle `01a1e0c7-832b-7b60-aad9-f71036ee35cd` / DONE/CLOSED | Reviewed/integrated in 5aacb68; 37 adapter tests; actual browser fallback/cancellation tests |
| G1-03 | Mounted editor; atomic import, undo/redo snapshots, local round-trip, focus-safe keyboard | Lead / DONE | C03/C04/C12; project tests and real browser regressions |
| G1-04 | Integrated candidate; desktop/touch import/edit/save/reopen and negative controls | Lead / DONE | C01/C02/C04/C10/C11/C12; evidence/g1/acceptance.md |

## G2 Work Packages

| ID | Input / Expected Behavior | Owner / Status | Comparison / Evidence |
| --- | --- | --- | --- |
| G2-01 | Canonical graph; pure compilation without changing source rest lengths, IDs or membership | Lead / DONE | C06/C07/C11; tests/simulation-session.test.ts |
| G2-02 | Compiled graph; per-session velocities/sides, atomic valid frame commit and stop-on-error | Lead / DONE | C06/C07/C12; analytical and failure-injection tests; 0.001 ordinary-link threshold |
| G2-03 | Mounted UI; exact design restore and A/B/A/reset/pause isolation | Lead / DONE | C06/C07/C10; Chrome/WebKit browser runs and cumulative G1 suite |
| G2-04 | Local constraint-Jacobian DOF, coincidence and slider gradients | Einstein `01a1e0d9-7231-7f71-848a-3d1517929353` / DONE/CLOSED | Exclusive src/core/solver/dof.ts and tests/dof.test.ts; reviewed/integrated 22 tests in 9192bad |

## G3 Work Packages

| ID | Input / Expected Behavior | Owner / Status | Comparison / Evidence |
| --- | --- | --- | --- |
| G3-01 | Slider graphs; mass-weighted perpendicular projection, correct endpoint limits, bounded residuals | Lead / DONE | C06/C07; static/moving/rotated dynamic rail tests, stage acceptance |
| G3-02 | Barrier graphs; same-side enforcement and continuous crossing/endpoint behavior | Lead + Galileo `01a1e0e5-fb44-7273-97a2-7cf41c745f00` / DONE/CLOSED | Exclusive barrier-crossing.ts/test; 24 independent geometry tests reviewed/integrated plus response tests |
| G3-03 | Both real fixtures; trusted brown-arm opening, foot diagnostic, WorkingScreen movement and restore | Lead / DONE | C06/C07/C10; full 41-degree opening, original/reopened Chrome/WebKit workflows, cumulative G1/G2 |

## G4 Work Packages

| ID | Input / Expected Behavior | Owner / Status | Comparison / Evidence |
| --- | --- | --- | --- |
| G4-01 | Existing pointer paths; instance-owned state, pen/palm ownership, cancel/lost capture, pinch interruption | Lead / DONE | C03/C05/C10/C12; pure/code and trusted touch/cancellation tests, including undo/import boundaries |
| G4-02 | Body controls; named controls, keyboard/touch rename/assignment and reachable targets | Hypatia `01a1e0ff-e49e-7b52-995a-2ff8d9176c0d` / DONE/CLOSED | Exclusive BodyPanel.tsx/.css and verify-g4-bodies.mjs; lead reviewed, Chrome/WebKit desktop/tablet checks; final integrated acceptance pending |
| G4-03 | Shell; useful canvas at portrait/landscape/Split View, panel reachability, stable camera/DPI | Lead / DONE | C01/C05/C08/C10/C13; DPR2 and 404px Split View canvas; selection/exclusions, screenshots and keyboard resize |
| G4-04 | Integrated candidate; cumulative G1-G3 and WebKit/touch/Pencil-code regressions | Lead / DONE | g4-WOLqjR immutable artifact; evidence/g4/acceptance.md; D15 code qualification, physical device unverified |
| G4-05 | Explicit click cycling; hover never alters pick state | Turing `01a1e11f-05c2-7611-9ace-3d916903a37a` / DONE/CLOSED | Exclusive hit-test.ts/tests; 17 targeted tests reviewed, calls integrated by lead |
| G4-06 | Adapt cumulative harness to actual collapsed/overlay panel workflow without dropping assertions | Sartre `01a1e123-5e1e-7910-a7a6-67435fdca99d` / DONE/CLOSED | Exclusive verify-g1-browser.mjs, verify-g2-browser.mjs, verify-g3-browser.mjs; lead reran frozen integrated artifact |
| G4-07 | Pure box/lasso geometry and exclusions | Fermat `01a1e126-a8cc-7960-ac77-7beac2ab86e9` / DONE/CLOSED | Exclusive selection-marquee.ts/tests; 24 analytical cases reviewed and integrated; lead actual UI workflows pass |

## G5 Work Packages

| ID | Input / Expected Behavior | Owner / Status | Comparison / Evidence |
| --- | --- | --- | --- |
| G5-01 | Existing outlines/images; stable local/world transforms, lock, COM, membership edits and undo | Lead / DONE | C04/C06/C09/C11; evidence/g5/acceptance.md; actual rotating-image pixel checks and complete graph reopen |
| G5-02 | Fork primitive/trim behavior; pure rectangle/circle/N-gon geometry and scoped trim without unrelated deletion | Lorentz `01a1e146-c6ed-7481-94a6-f556562cfa27` / DONE/CLOSED; integrated c9178b8 | Exclusive core/shape-geometry.ts/tests; 54 tests incl.756 edge subsets reviewed; C03/C09/C10; crossed-edge removal/open runs |
| G5-03 | Fork mirror behavior; explicit axis/scope, fresh IDs and preserved graph/asset semantics | Confucius `01a1e146-c8d2-7400-a4f9-bc23d53ee4f8` / DONE/CLOSED; integrated c9178b8 | Exclusive core/mirror-geometry.ts/tests; 51 tests reviewed; C04/C09/C11; constructive same-body reflection, original world positions preserved |
| G5-04 | Integrated geometry controls; complete mouse/touch/browser lifecycle plus cumulative G1-G4 | Lovelace `01a1e160-c363-79b1-816d-b206c32ee8fa` / DONE/CLOSED; lead complete | Lead extended harness with manual outline, Split View hit reachability and runtime image pixels; through-g5-tCHoDV passes |

G0 pilot started 2026-11-15. Lead owns runtime/browser and master documents.
G0 evidence and G1 adapter workers handed off and were closed. G6 kernel/browser
workers handed off and closed; no active workers. Root reference remains unchanged.

G6 read-only preparation: Ohm `01a1e17a-a833-7310-9f31-51c024ad583d`
audited only fork spring types/kernel/anchor persistence while the lead ran G5.
DONE/CLOSED; no candidate edits or browser ownership. Found opposing-moment/sign
and endpoint-order defects; integration contract pending G5 acceptance. Usage and
standalone duration UNKNOWN. This sidecar does not promote G6 ahead of G5.

G6 kernel worker Newton `01a1e184-b72b-7892-90f5-17956965a09d`: DONE/CLOSED.
Exclusive isolated package `.rebuild.local/packages/g6-kernel/`; lead reviewed and
integrated source/tests (78 independent cases) with import-path changes only.
Lead adds session/anchor/document tests and owns final integration. Usage UNKNOWN.

| Task | Owner | Status | Inputs / Exclusive Output | Activation |
| --- | --- | --- | --- | --- |
| B02/B04 | Lead | DONE | Session-01 real browser states, drags and isolated runtime setup | B03/B05 partial work continues |
| MA-G0-A | Ampere `01a1e090-1ec9-74b2-91ee-d3d605c196d5` | DONE/CLOSED | Base `9954fca` + archived fixtures; exclusive output `evidence/g0/fixture-map.md` | First clock 18:55:18 UTC; handoff 19:03:01 UTC; lead reviewed stable IDs |
| MA-G0-B | Parfit `01a1e090-1f5b-7673-9255-a46dde0ab022` | DONE/CLOSED | Base `9954fca` + upstream `3dfe105`; exclusive output `evidence/g0/usability-checklist.md` | First clock 18:55:15 UTC; handoff 19:01:57 UTC; lead recaptured splash-covered images |
| MA-G0-I | Lead | DONE | Reviewed reports and integrated fixture/UI assertions; session-01 evidence sealed | G0 accepted in evidence/g0/acceptance.md |
| MA-G0-R | Lead | DONE for session | Pilot interval/rework recorded; next runtime task defaults to at most one worker | No measured cost/speed saving claimed |

At dispatch replace the proposed owner with agent ID, base revision and exact file
list. Record started, handed off, integrated and closed times; no worker closes a
gate. Two workers are optional and must not be started without useful independent work.

| Pilot | Wall Time | Lead/Worker Usage | Integration/Rework | Evidence | Outcome |
| --- | --- | --- | --- | --- | --- |
| G0 first bounded package | Runtime setup to sealed capture: 15m54s; excludes initial reads and report writing | UNKNOWN | Three harness corrections; separate integration time UNKNOWN | evidence/g0/session-01.md | Useful independent reports; no serial benchmark or cost comparison; next tightly coupled task uses at most one worker |

## Acceptance Blockers

| ID | Condition | Effect | Next Resolution |
| --- | --- | --- | --- |
| X01 | Earlier desktop browser connection failed | RESOLVED for G0 headless Chrome testing, not physical iPad | B02 completed through Playwright and separate clean contexts |
| X02 | No physical iPad qualification recorded | Cannot claim actual-device certification; code/browser implementation continues per D15 | B07 when hardware available; G4 code/WebKit/touch checks owned by Codex |
| X03 | Archived local Airer halts after one frame | RESOLVED in isolated G3 candidate; archived reference deliberately unchanged | Full brown-arm opening and original/reopened regressions passed; evidence/g3/acceptance.md |
| X04 | Existing root lint baseline has 28 errors/2 warnings | RESOLVED for isolated candidate; original reference retained | Candidate lint/build pass from G1 onward |
| X05 | Old temporary screenshots no longer exist at supplied paths | Screenshot comparison coverage incomplete; conversation images remain context only | B03: fresh matched capture; do not fabricate or reuse unrelated images |

These are acceptance blockers, not claims that all preparation work is blocked.

## Session Log

| Date | Work | Result | Next |
| --- | --- | --- | --- |
| 2026-11-15 | Source/history audit and baseline commands | P01-P04 complete; application untouched | Build master plan and reference comparison protocol |
| 2026-11-15 | Master plan, feature/gate mapping, visual/usability protocol and templates | P05-P07 complete; visual capture and runtime gates still pending | Execute B01, then B02 |
| 2026-11-15 | Baseline preservation tool and first archive | B01 complete; both original fixture hashes match; two historical screenshots unavailable | B02 isolated builds and supported browser access |
| 2026-11-15 | Rewrite for selective multi-agent execution | P08 complete; lead/worker ownership, stage splits and measurement rules documented; no agents started | B02 with optional independent workers and G0 pilot record |
| 2026-11-15 | G0 Session 01: isolated runtimes, browser import/drag, negative controls and validation experiment | B02/B04 done; 101 artifacts sealed; original app unchanged; G0 not accepted | Finish B03/B05, confirm intended opening and retain/simplify decisions |
| 2026-11-15 | User confirmed normal Airer handle | D13 recorded: upper brown arm pulled upper-left is mandatory primary interaction | B05: capture coordinated opening through that handle; do not substitute slider-foot motion |
| 2026-11-15 | Codex-owned gate acceptance and scope correction | G0 PASS; 12 recorded motion classifications rechecked; all 101 sealed hashes verified; no routine user QA prerequisite | G1 unlocked: document/codec foundation; full-opening physics remains G2/G3 and physical iPad qualification G4/G10 |
| 2026-11-15 | Autonomous G1 implementation | 5aacb68; validated lossless codec, deep undo/local adapters; 62 tests/build/lint and four mouse/touch layouts | G2 started automatically |
| 2026-11-15 | G2 simulation lifecycle | 9192bad; owned runtime, exact graph restore, gravity/DOF repairs; 96 tests and Chrome/WebKit lifecycle/negative controls | G3 started automatically |
| 2026-11-15 | G3 full legacy opening | 9639bdd; 139 tests, pinned source hash, full brown-arm Airer opening and both original/reopened files pass; cumulative G1/G2 pass | G4 input/layout; D15 code/browser qualification, not routine user QA |
| 2026-11-15 | G4 tablet/input/selection | 715fed1; 199 tests/build/lint, immutable artifact and cumulative Chrome/WebKit suites; held-release and physical-device limits disclosed | G5 started automatically; no user unlock required |
| 2026-11-15 | G5 geometry/images/mirror | c9178b8; 326 tests and 12 cumulative runs; actual reflected/runtime-image pixels; expanded targets/options coverage repaired | G6 started automatically |
| 2026-11-16 | G6 springs and attachment identity | 7a6dd39; 434 tests and 14 cumulative runs; conservative torsion, world anchors, remap; negative reattach/feedback controls repaired | G7 started automatically; final whole-app scrub remains required |
| 2026-11-16 | G7 tracing, sensors, model loads and node parity | 5b5431f; 519 tests and 16 cumulative runs; independent performance review and static/COM/name negatives repaired | G8 started automatically; parser/CAD preparation ready, final whole-app scrub still required |
| 2026-11-16 | Versioned G8 files/recovery/export checkpoint | 0.16.0-rebuild.1; 663 tests/no skips, 18 cumulative passes, independent 48-file CAD checks and actual LibreCAD mm rod dimensions; public test portability verified; original workspace unchanged | Stop here per user instruction; G9/G10 and explicit target/device qualifications remain future work |
| 2026-11-16 | UI16-05 historical fan correction after user feedback | 0.16.0-rebuild.4; native old/new motion/paint, actual-file red/green stationary hold,960 domain/27 tooling, fresh install and frozen24/24 cumulative PASS; lead accepts scoped contract | Local version commit; physical/Azure/target limits stay explicit, no push/deployment |

## Update Checklist

- Set the active task and its expected evidence before editing.
- If delegating, record owner/base/file scope and timestamps; close workers after handoff.
- After a run, update the evidence ledger and affected comparison records.
- Mark task DONE only for its stated deliverable; mark a gate PASS only in a gate report.
- Update next action, blockers and session log. Leave precise reproduction steps for failures.
- If a previously passed scenario fails, reopen its gate and block dependent promotion.
