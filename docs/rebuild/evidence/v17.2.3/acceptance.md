# 17.2.3 Playback And Gauge Qualification

2026-12-06/07. Status: resume checkpoint and final gauge UI scope ACCEPTED;
hosted deployment and all ten required public browser suites PASS. PUBLISHED17.2.3.
Starting release/tag `b45d76f` /17.2.2. Lead owns acceptance; no user QA unlock.
See [plan and diagnosis](../../v17.2.3-playground.md).

## Reproduction And Scope

The published app fails a real Chrome focus cycle: trusted blur/focus events,
playback off on return and Resume still showing. The old blur handler used normal
Pause for automatic suspension; only a new playback/mode action restarted it.
Native baseline: `chromium-whDQBa`. Headless/early headed attempts with masked
focus were unqualified, not accepted; Playwright's focus override is disabled for
the real test and missing trusted events are rejected.

Independent idle/long numerical and pull stress did NOT reproduce a solver stop.
Baseline native Chrome180s plus late pull PASS; native repeated joint pulls PASS.
One read-only worker completed216.733s/default and286.3s/larger-step numerical
runs plus6,032 pull-stress calls, all without rejection. Measured numerical CPU
145.652s; billing/usage UNKNOWN. Worker closed, no writes. This does not prove that
every possible freeze has the same cause; it isolates a reproduced lifecycle bug.

Fix: transient background suspension is separate from user Pause. A visible,
focused return resumes only automatic suspension, preserving pose/time. Manual
Pause/errors/reset/import revoke the request. Existing gesture cancellation is
retained; no stale capture or grab is restored. No solver, tolerance, schema,
saved-example model bytes or authentication changes. This resume-only checkpoint
precedes the user's additional display request below.

## Verification So Far

- Seven new pause-intent cases; all1,102 domain/30 tooling tests PASS.
  Typecheck/build, lint and audit0 PASS. No dependency change.
- Initial corrected native Chrome focus, manual Pause, pointer capture cancellation,
  late pulls and exact Create restoration PASS. WebKit synthetic visibility/focus
  routing and native repeated pulls PASS. They do not certify physical iPad events.
- Final180s Chrome playback plus late pull and20 repeated pulls PASS,
  `chromium-cydgEs`, on the frozen17.2.3 source. Real focus remains the separate
  passing short native case, not a claim about an unqualified late OS activation.
- Final180s WebKit playback, synthetic lifecycle routing, late/20 repeated native
  pulls and exact Create restoration PASS, `webkit-GuV6o2` on the same source.
- All ten normal-production reports PASS: pages/offline, drawing, placement,
  sensors and Playground routing/pulls, in both engines. Reports are retained as
  `production-*.json`. The old file-picker case now passes in the serial run.
- Resume-checkpoint real-boundary source SHA256:
  `17c80eb87ae867836db0924c81c6310076d50ccab26b770f6078ee79d2579113`.
  Mock-boundary SHA256:
  `931390a826bae6e5b91bda213615eba53cdde2bb02f1db1116ae750c5f983d64`.
- Resume checkpoint `through-g10-rqe9f4` PASS24/24 on unchanged start/end source;
  all48 independent CAD parses PASS. The user subsequently requested a simpler
  force gauge before publication. That presentation change needs its own integrated
  qualification; this checkpoint is not acceptance of the forthcoming UI source.
  Hosted/public outcome is recorded below. Earlier releases/tags remain immutable.

## Final Gauge Display Stage

Requested after the resume test run and before publication. Same calculations,
sensor placement, stored values and history; one selector/name, Force and short
status, at-most-one-decimal compact readings and Current/Min/Max history. Canvas
loads/reactions/applied-vector labels share that formatter. Full model estimates
remain on hover, with a reserved accessible warning-icon slot for partial analysis.
True0, approximate~0 and missing/disabled-- are distinct; no newton claim.

Final real source SHA256:
`155d000a54c888f70abddb55004c62902e1356c907351dff9f040cc16988cb91`.
Mock boundary identity (not a claim of mock browser execution at this stage):
`907184ae09403edecccd884f087842714c9c7180a7887d26f90c1c5b533cbc47`.

1126 domain/30 tooling, typecheck/lint/normal build and full dependency audit0 PASS.
Final G4 input/body and G7 loads/sensors PASS in both engines (six runs), with
stable source start/end identities. Final force workflow passes desktop, tablet,
834px portrait and512x440 split profiles, both engines; checks assert raw known
250 and rounded visible values,~0/0/--, held-pull partial warnings with constant
height, history and native save/reopen. Chrome desktop history and Chrome/WebKit
split captures were visually inspected: no overlaps; canvas/readout both show1.2K.
Final ten production suites and native focus/capture/manual Pause PASS serially,
including trusted blur/focus and no time advance while away, automatic recovery,
manual Pause retention and capture cancellation (`chromium-7jLZvQ`). Final local
scope ACCEPTED by Codex. Hosted/live required qualification also PASS below. Earlier24/48 belongs only to the resume
checkpoint, not this later UI source identity.

## Unaccepted Harness Attempts

The first cumulative attempt `through-g10-6LLlF0` stopped at G1 Chrome's native
filechooser timeout (desktop and portrait passed; no release acceptance). It ran
alongside headed focus tests; these suites are now serialized to avoid OS focus
ownership interference. The first180s candidate soak stayed healthy but its late
focus cycle received no real blur and correctly failed qualification. The focus
harness now reuses one CDP focus-emulation client so later cycles revoke their
own earlier override; missing native events still fail. A corrected short native
cycle/pull run `chromium-1K6K2m` PASS, including real focus during capture. A second
180s/headed combination also failed to deliver its late blur; it is UNQUALIFIED,
not an application pass or proof of a solver stop. Real focus is qualified in the
passing independent short case; long180s playback/native pulls and explicitly
synthetic lifecycle routing are separate cases. No assertion was weakened and
app source/tolerances were not changed to accept the harness attempts. Final
long/production/cumulative qualification is sequential.

## Evidence Links

- Final UI G4: [Chrome input](ui-chromium-input-JNh3Xi.json),
  [Chrome bodies](ui-bodies-kdNzFX.json), [WebKit input](ui-webkit-input-f2Q530.json),
  [WebKit bodies](ui-bodies-2sOWF8.json).
- Final UI G7: [Chrome loads/sensors](ui-chromium-browser-Lfqfsk.json),
  [WebKit loads/sensors](ui-webkit-browser-XRE3aP.json).
- Final normal production: Chrome [pages](ui-chromium-live-0rw9Kb.json),
  [drawing](ui-chromium-G2vkTM.json), [placement](ui-chromium-placement-5kfEFg.json),
  [force](ui-chromium-force-live-cAysA4.json), [Playground](ui-chromium-56Ztti.json);
  WebKit [pages](ui-webkit-live-HWYcxM.json), [drawing](ui-webkit-jxp8ts.json),
  [placement](ui-webkit-placement-ho7uVe.json), [force](ui-webkit-force-live-r4CoXY.json),
  [Playground](ui-webkit-1qY6vg.json).
- Gauge comparison:17.2.2 [desktop](../v17.2.2/public-desktop-force.png) /
  [split](../v17.2.2/public-split-force.png); final UI
  [desktop history](ui-desktop-history.png) / [WebKit split](ui-split-force.png).
- Final UI [1126 domain tests](ui-domain.log) / [30 tooling/static/audit](ui-static.log).
- Final-source [native Chrome focus/capture/manual Pause](ui-native-focus-chromium.json).

- [Resume checkpoint cumulative](resume-checkpoint-cumulative.json),
  [Chrome CAD](resume-checkpoint-cad-chromium.json), [WebKit CAD](resume-checkpoint-cad-webkit.json).

- [Published focus failure](baseline-focus-failed.json), [stuck Resume](before-focus-stuck.png).
- [Native focus/capture/manual-Pause checks](native-focus-chromium.json),
  [foreground resumed](after-focus-resumed.png), [manual Pause retained](manual-pause-retained.png).
- [Final Chrome long-run/pull checks](long-chromium.json), [late pull](long-chromium-pull.png).
- [Final WebKit long-run/routing/pull checks](long-webkit.json), [late pull](long-webkit-pull.png).
- [Baseline idle run](baseline-idle-soak.json), [baseline pull stress](baseline-pull-stress.json).
- [Initial cumulative failure](initial-cumulative-failed.json),
  [unqualified long native focus attempt](long-native-focus-unqualified.json).

## Publication

Implementation `d7acfba31e5024d60e315cdb24381e5405257143` is deployed. Hosted
[run47717721311](https://github.com/mikanzui/LinkageStudio/actions/runs/47717721311)
and deployment8334886315 PASS (2026-12-06T23:59:29Z). The workflow checks types,
lint,1126 domain/30 tooling, production audit/build, both G10 production/offline
suites, all ten native production suites, and all seven examples at three
profiles in both engines, including actual brown-handle motion and saved reopen.
See [hosted metadata](hosted-run.json) and [deployment statuses](deployment-statuses.json).

All TEN required actual public reports PASS, without a store observer:

- Chrome [pages/offline](public-chromium-live-XK0uJy.json),
  [drawing](public-chromium-QBswJw.json), [placement](public-chromium-placement-vDAyDh.json),
  [force](public-chromium-force-live-WXIOdV.json), [Playground](public-chromium-540afN.json).
- WebKit [pages/offline](public-webkit-live-wSMABS.json), [drawing](public-webkit-PtAM5y.json),
  [placement](public-webkit-placement-r56PhJ.json), [force](public-webkit-force-live-n6y258.json),
  [Playground](public-webkit-JLyJ4M.json).

Actual public [desktop history](public-desktop-history.png) and
[WebKit Split View](public-split-force.png) were inspected. Both show the same
compact value on the canvas and readout, without overlap or repeated unit prose.
The final evidence-only commit/tag retains the qualified155d000a app fingerprint;
historical tags are immutable, with no force push. Master/rebuild/tag refer to the
same release line, while the Pages artifact is from the implementation above.

The optional EXTRA public native-focus run `chromium-rEInX1` is UNQUALIFIED, NOT
an eleventh pass. Its initial trusted background/resume and manual-Pause cycles
worked; the later held-pointer cycle delivered no OS blur event, while playback
kept advancing33.57->33.9->34.55s with no errors. The harness correctly rejects
missing events. See [complete unqualified report](public-native-focus-unqualified.json).
No assertion or application source was changed to conceal it. Native focus plus
capture cancellation is qualified in the passing local same-source7jLZvQ case;
the ten required public suites include explicit code-route and native pull checks.
No new claim of physical iPad events is made.

The [eight release asset inputs](release-assets.json) retain seven exact model
sources plus the examples ZIP. All nine ZIP entries were independently byte-matched
to candidate/examples; archive SHA256:
`dc255328c4b01aa761273b9f49d73d129aa18f1b70ac00f7872be1deabf0709e`.
The original dirty checkout's full-index binary diff remains SHA256
`184322a978b5017eb90a4b6fcf96ef94d510110fbf7c31162f9cdaa97fcbc95f`;
original fixtures still match their source SHA256 values in the asset manifest.

## Qualification Limits

Physical iPad/iPadOS, Pencil, VoiceOver and Home Screen behavior remain UNVERIFIED.
Chrome native focus cycles and WebKit event-handler routing are distinct evidence.
No background real-time catch-up, perpetual-motion requirement, calibrated-force
claim or fresh Microsoft live-service qualification is implied.
