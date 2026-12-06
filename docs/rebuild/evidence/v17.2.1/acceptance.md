# 17.2.1 Defaults Qualification

2026-12-06. Status: focused defaults checkpoint PASS and accepted for integration.
Final integrated release qualification remains PENDING after the sensor patch.
Starting commit1e29c54ad37ba04ea09ec0c93c5281a4d8c836c7. No publication claimed yet.
Scope and C03/C06/C07/C08/C11/C12 comparisons: [defaults plan](../../v17.2.1-defaults.md).

New linear defaults1200/10/rest50/offset0 come from Playground crank-return;
damper0/40/rest0/offset0 from carriage dashpot; torsion8000/3000/rest0.5rad/offset0
from gripper torsion. All remain editable. The preview and placement share one
table. No import migration or existing model retuning. Reattachment's established
natural-rest capture and preserved user parameters remain unchanged.

## Verified So Far

-1060 domain tests PASS, including23 added provenance, placement/history/edit,
  reattachment and30/60/120Hz immediate-motion regressions. Stationary damper has
  zero force and moving damper opposes either direction. No force/solver change.
  Motion is checked at default-project global damping0.5 and Playground0.98.
-30 tooling tests, lint, typecheck/normal production build PASS. Audit reports0.
- Initial cumulative through-g10-YSniq7 is NOT accepted:16 runs passed, then G6
  WebKit exposed an unchanged-attachment update recapturing the rest setting.
  [Failed report](initial-cumulative-failed.json) is retained. The old relaxed
  default hid this case. Capture natural rest only when the attachment changes;
  identical attachments preserve custom rest and normal same-order updates add no
  history. Semantic comparison also handles reordered attachment fields.
- Browser G6 now checks the exact presets and actual default motion before edits,
  while retaining explicit neutral-rest and edited signed-target baselines.
- Final focused G6 both profiles/engines PASS on stable source:
  [ChromiumZhUHIT](g6-chromium.json), [WebKitYQkpHW](g6-webkit.json).
  Exact presets, motion without edits, neutral/edited baselines, retained custom
  rest, cancellation, history, reattachment and save/reopen PASS.
- Final checkpoint real-boundary SHA256:
  `3a506cba6bc996c6f808d19c17ce353f1a7f1e96f2aac7d34f214addadb79cca`;
  mock `5cfc5eb5e32f3ff876a317c2c8e4855b2e8e20988798d5f1be27528b55c214c0`.
  G6 build/typecheck and lint PASS. Initial normal production build/audit0 and30
  tooling tests passed; final normal production/cumulative/CAD/hosted gates will
  run on the combined sensor update, not be inferred from this checkpoint.

No standalone17.2.1 deployment is planned: preserve this implementation commit,
then apply the separately requested sensor patch and publish one qualified update.

## Limits

Springs cannot move a fully constrained assembly or one at equilibrium. Dampers
resist motion, not create it. Existing sensor/model-unit engineering limitations
remain. Physical latest iPad/iPadOS, Pencil and VoiceOver are UNVERIFIED; code,
WebKit and touch/viewport regressions remain required. Authentication is unchanged.
