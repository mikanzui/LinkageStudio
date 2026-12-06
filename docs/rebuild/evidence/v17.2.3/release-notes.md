# Slinker 17.2.3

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

See [qualification and before/after evidence](https://github.com/mikanzui/LinkageStudio/blob/v17.2.3/docs/rebuild/evidence/v17.2.3/acceptance.md).
Native Chrome focus cycles and WebKit code-route checks are distinct evidence;
physical iPad/iPadOS/Pencil testing remains unverified. Numerical and idle stress
did not reproduce a solver stop; this release addresses the reproduced lifecycle case.

[Open Slinker](https://mikanzui.github.io/LinkageStudio/)

Coauthored by Jake Whiting and Hugo Wilson.
