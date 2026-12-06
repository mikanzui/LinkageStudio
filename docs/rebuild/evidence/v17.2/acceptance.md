# 17.2.0 Placement And Tool Help Qualification

2026-12-06. Status: local code/browser scope ACCEPTED; hosted deployment and
actual public checks PASS. Final frozen cumulative qualification PASS (24/24).
Lead owns gate acceptance. Physical-device limits below remain explicit.
Candidate starts at54403fb73a4448c5e4b17114963d5d49c0b873f8 on
codex/rebuild-cloud-pwa. Fetched origin/master matched this baseline. The user's
resolved hosted-version issue is not reopened by this release.

## Scope And Comparison

C03/C05/C08: dark contextual controls replace the white strip. Spring/damper
placement shows Attachment A/B; torsion shows pivot/first/second link; force
sensors show their link target. Back, Cancel, Properties and Finish are explicit
icon commands with tooltips. Repeat placement and normal selection remain.
C09/C12: visible snapping and ghost shapes share the commit target logic;
degenerate torsion legs are excluded. Invalid choices do not mutate the graph.
Escape clears both partial placement and reattachment ownership.
C10: coarse controls, bounded help, portrait834px and512x440 Split View checks.
C13: package17.2.0 is canonical. Historical tags and example origins are retained.

Tool help is a single nonmodal pattern across18 editor topics. Dismiss is
session-only; Do not show again persists per topic/browser. Tool help can reopen
suppressed topics, and Restore all tool tips changes only its own preference.
Malformed or blocked storage never blocks editing; failed persistence is disclosed
as session-only. Help state never enters the project or undo history. Small
viewports use on-demand help rather than an automatically obstructing panel.
The sensor copy explicitly describes measurement in model units, not force input.
Full runnable lessons remain LEARN-01, not a completed feature claim.

## Frozen Source

- Real cloud boundary,154 source files:
  `30d72a366893426145ec0d1503d1b051c06a98c154d6796916c2b2ee2134cfd8`.
- Mock cloud boundary,155 source files:
  `048886335a69199b7dac047f6183b087cefc75b61d249cd0615d9e597c0bb949`.
- Build manifest commit54403fb is the precommit base; the content fingerprints
  identify the tested dirty candidate, not a claim that the old commit has17.2.
- Solver, force units, document schema, MSAL callback and supplied files unchanged.
- Protected original root remains9954fca with full-index tracked-diff SHA256
  `184322a978b5017eb90a4b6fcf96ef94d510110fbf7c31162f9cdaa97fcbc95f`.

## Verification

- 1,037/1,037 domain and 30/30 tooling tests PASS; lint, typecheck and production build
  PASS. Existing large-chunk warning remains, not an optimized-size claim.
- Audit initially found newly published cross-spawn/minimatch/terser advisories.
  Only compatible leaf versions7.1.2/11.0.10/5.51.4 were updated; npm audit now
  reports0 vulnerabilities. Tooling regressions cover actual versions, inherited
  matcher-cache isolation and omitted source-map source content. Advisories:
  [cross-spawn](https://github.com/advisories/GHSA-ghv9-86vm-4v8m),
  [minimatch](https://github.com/advisories/GHSA-3924-r96c-gp9w),
  [terser](https://github.com/advisories/GHSA-6jpm-p5cq-9q44).
- One read-only worker audited retained contracts and independently reviewed
  implementation. It reproduced failed-preference-write retry and zero-length
  torsion preview/commit inconsistencies. Both were fixed with regressions.
  Worker usage/cost is unknown; no measured savings are claimed.
- Final uninstrumented loopback production checks PASS in bundled Chromium and
  WebKit: pages/chromium-live-7fREa1, pages/webkit-live-1THtY3;
  drawing-live/chromium-jH3qxX, drawing-live/webkit-y82dhW;
  v17.2/chromium-placement-0ZsEu5, v17.2/webkit-placement-APxpme.
- Each placement report covers desktop1440x1000, tablet1024x1366,
  portrait834x1194 and Split View512x440, plus malformed/blocked storage contexts.
  Native tests cover previews, exact placements, invalid-target no-ops, undo,
  Back/Cancel/Finish, properties navigation, save/reopen, temporary/permanent help,
  restore isolation,44px controls, partial-placement preservation and keyboard.
  Reports assert no test observer in the production artifact. The Pages pipeline
  now requires this suite through its existing production drawing-gate command.
- First cumulative attempt was intentionally stopped for the dependency fixes;
  it is not accepted. The next attempt through-g10-Hq3kVU stopped at G6: its
  Split View case used a one-link joint as a torsion pivot, then tried to click
  idle Cancel. The new eligibility correctly refuses this pivot. The harness
  now uses its existing two-leg fixture, asserts idle Cancel is disabled, starts
  a valid draft and verifies enabled Cancel clears it without graph/history edits.
  No app/source-fingerprint change was needed. The replacement complete run
  through-g10-HnxgYs PASS (24/24) with identical source fingerprints at both ends:
  [cumulative report](cumulative-report.json). Original Airer handle opening and
  Working Screen motion, UI16 hold menu, drawing/trim, spring signed motion,
  sensors/tracing, persistence, export, cloud mocks and PWA regressions all PASS.
  Final G6: `webkit-browser-K8Gi5R` / `chromium-browser-unUYBG`.
  Final G7: `webkit-browser-AEehgH` / `chromium-browser-adtlEm`.
  Final G5: `webkit-browser-Uo2DGK` / `chromium-browser-XcZJLV`.
  This is integrated gate acceptance, not
  an inference from an individual harness reporting selected checks passed.
- Final G8 `webkit-browser-VysJXA` and `chromium-browser-NqVl7s` PASS. All 48 real browser downloads
  were independently parsed with ezdxf1.4.5 and numeric macro checks:
  [WebKit](cad-webkit.json), [Chromium](cad-chromium.json). Licensed SolidWorks
  execution is not claimed; unchanged exporter behavior retains its stated limits.

## Visual Review

Baseline17.1 white contextual strip is visible in
g6/chromium-browser-Urz0S6/desktop/024-expanded-collapsed-and-split-view-controls.png.
Final17.2 desktop tool-guidance-open.png shows the dark strip, progress and bounded
help. WebKit portrait sensor-preview.png shows the same styling, gauge target
preview and coarse controls. These were visually inspected, not inferred only
from CSS or screenshots existing. Retained copies:
[before](screenshots/before-white-context-strip.png),
[desktop help](screenshots/desktop-tool-help.png),
[spring preview](screenshots/desktop-spring-preview.png),
[portrait sensor](screenshots/ipad-portrait-sensor-preview.png),
[short Split View preview](screenshots/split-spring-preview.png),
[finished Select state](screenshots/split-placement-complete.png).
The512x440 preview keeps the contextual strip and viewport bar separate; help is
on demand at this size. Its native tests verify every relevant control is reachable.

## Qualification Limits

Physical latest iPad/iPadOS, Pencil, VoiceOver and Home Screen hardware qualification
remain UNVERIFIED. Touch/viewport and WebKit checks qualify browser/code behavior,
not physical hardware. No new Microsoft sign-in was attempted; authentication is
unchanged. AZ-01/AZ-02 remain OPEN. Engineering-load certification, full SolidWorks
parity and a completed interactive tutorial course are not claimed.

## Preservation And Example Archive

Original Airer SHA256 remains
`8e73fd936565d2c4df4d549bcc584c438c894f717da6e54ad328a8b3ffd5e0eb`;
Working Screen remains
`4f1e389186a478e7e4cd7876914b072d20a964b1130718c1f62766c57dba4c07`.
All seven catalog assets are unchanged. The17.2 ZIP contains9 independently
byte-verified entries (seven models, README and catalog): SHA256
`0ed9a66b2f87fc466bdd02b3983d8bc2dfba1d88e1e601ca313cdb11242d8df9`.
Existing tags/branches and the dirty original are preserved; no forced update.

## Publication

Implementation commit: `075edb2d5e02d9727ea12faffb26bd17cc35f308`.
Post-commit real-boundary fingerprint exactly matches the qualified source above.
Local/remote master and rebuild advanced normally and atomically without force.
Local cumulative browser elapsed18m23.631s; billing usage and cost savings UNKNOWN.

[Hosted run47666963376](https://github.com/mikanzui/LinkageStudio/actions/runs/47666963376)
PASS, including the new native placement/help gate and the full seven-example
matrix in Chromium and WebKit. Deployment8328345661 succeeded at
2026-12-06T15:41:04Z. Hosted elapsed14m15s. See [hosted run](hosted-run.json).
Existing GitHub action Node20-to24 deprecation annotations remain; they did not
fail this deployment and are not fixed by the scoped dependency patches above.

The first actual-public placement run (chromium-placement-oiwEKR) stopped on the
portrait profile after dirty-project reload: the expected Recovery Drafts modal
intercepted the next toolbar click. Desktop/tablet placement checks and Chrome
pages/drawing checks had passed, but that attempt is NOT accepted. The harness
now flushes a real recovery draft through Recovery, records its row IDs, closes
with Later, reloads, verifies those IDs still exist and closes Later before testing
help persistence. It never clears recovery/other browser storage or hides modals
through injected state. App/source fingerprints are unchanged. Lint PASS after
this harness-only correction. The hosted pipeline above used the earlier harness;
the complete actual-public rerun below qualifies the corrected one on both engines.

Final actual-public rerun PASS, with fresh contexts, no observer and actual
version17.2.0 checked. All four placement profiles and both preference-failure
cases PASS per engine. Reports:
[Chrome pages](live-pages-chromium.json),
[Chrome drawing](live-drawing-chromium.json),
[Chrome placement/help](live-placement-chromium.json),
[WebKit pages](live-pages-webkit.json),
[WebKit drawing](live-drawing-webkit.json),
[WebKit placement/help](live-placement-webkit.json).
Final live placement directories are chromium-placement-b2FF6w and
webkit-placement-KTWZYa. Retained public-site captures:
[desktop help](screenshots/live-desktop-tool-help.png),
[portrait sensor](screenshots/live-ipad-sensor-preview.png).

The final evidence/harness-only commit and v17.2.0 tag retain the exact same app
source as the deployed075edb2. No second app deployment is needed. Historical
v17.0.0 and v17.1.0 remain unchanged. Existing open clients can activate the app's
normal update prompt; unsaved designs are never forcibly reloaded.
