# Slinker 17.2.3

## Cleaner Force Gauges

One sensor selector, a simple Force value and short Live/Paused/Off status replace
the crowded readout. Values use at most one decimal and compact thousands such as
1.2K, consistently in the readout, Current/Min/Max history and canvas labels.
Detailed model-unit estimates remain on hover, not repeated across the canvas.
Zero, near-zero and unavailable readings stay distinct; calculations and saved
data retain their original precision. Partial-analysis warnings remain accessible
without changing the bar height during a pull.

## Simulation Resume Fix

Fixed a reproduced cause of the Playground appearing frozen: leaving the window
automatically paused simulation, but returning did not restart it. Switching
Create/Simulate happened to restart playback, making that seem necessary.

Playback now temporarily suspends while away and resumes from the same pose/time
when the app is visible and focused again. Explicit Pause stays paused. Errors,
reset and document boundaries cannot trigger a stale automatic restart. Interrupted
pointer grabs are cancelled rather than restored.

No physics retuning, relaxed constraint tolerance, saved-model migration or
authentication change. Existing example models retain their exact values.

1126 domain/30 tooling tests, final G4/G7 checks in both engines and all ten normal
production browser suites pass. The earlier resume-only checkpoint passed the
full24-run cumulative suite and48 independent CAD parses. Later UI qualification
is recorded separately, not presented as another full cumulative run.
Hosted deployment and all ten required actual public Chrome/WebKit suites pass.
An extra public late native-focus case lacked an OS blur event and is recorded
as unqualified, not a pass; same-source local native focus/capture checks pass.
See [qualification and before/after evidence](https://github.com/mikanzui/LinkageStudio/blob/v17.2.3/docs/rebuild/evidence/v17.2.3/acceptance.md).
Native Chrome focus cycles and WebKit code-route checks are distinct evidence;
physical iPad/iPadOS/Pencil testing remains unverified. Numerical and idle stress
did not reproduce a solver stop; this release addresses the reproduced lifecycle case.

[Open Slinker](https://mikanzui.github.io/LinkageStudio/)

Coauthored by Jake Whiting and Hugo Wilson.
