# 17.2.3 Playback Resume Qualification

2026-12-06. Status: resume checkpoint ACCEPTED; requested gauge cleanup pending.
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
saved-example model bytes, authentication or UI-layout changes.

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
  Hosted/public publication is PENDING. Earlier releases/tags remain immutable.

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

## Qualification Limits

Physical iPad/iPadOS, Pencil, VoiceOver and Home Screen behavior remain UNVERIFIED.
Chrome native focus cycles and WebKit event-handler routing are distinct evidence.
No background real-time catch-up, perpetual-motion requirement, calibrated-force
claim or fresh Microsoft live-service qualification is implied.
