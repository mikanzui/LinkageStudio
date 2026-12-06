# Slinker 17.2.0

## Placement That Fits The Editor

- Dark contextual controls replace the white strip.
- Clear attachment steps for springs/dampers, three-stage torsion placement and
  a visible link target for the force sensor.
- Snapped markers, mechanism-shaped previews, Back/Cancel/Finish and direct
  Properties access without changing saved models or the solver.
- Invalid and degenerate targets leave the design unchanged; Escape also cancels
  unfinished reattachment ownership.

## Contextual Tool Help

Consistent, nonmodal help across18 editor topics. Dismiss a tip for this session,
choose Do not show again per tool, reopen it with Tool help or restore hidden tips.
Small screens keep help on demand. Preferences stay in the browser, not projects;
storage failures never block editing. Force-sensor help explains that the gauge
measures axial force in model units and does not apply a force.

## Compatibility And Qualification

Original examples, solver, force units, saved-document semantics and Microsoft
authentication are retained. Three compatible build-tool security patches are
included. See the
[qualification record](https://github.com/mikanzui/LinkageStudio/blob/v17.2.0/docs/rebuild/evidence/v17.2/acceptance.md)
for final automated results, comparisons and publication evidence.

Verified:1,037 domain tests,30 tooling tests,24 retained browser gates and48
independently parsed CAD downloads. The hosted pipeline and actual public
Chrome/WebKit checks pass, including four placement/help viewport profiles per
engine and blocked/malformed preference-storage cases.

Physical latest iPad/iPadOS, Pencil and VoiceOver are not hardware-certified;
WebKit, touch/viewport and cancellation regressions qualify code/browser behavior.
Full tutorial lessons and Azure hardening remain documented follow-up work.

## Examples

All seven existing examples remain in Projects and the examples folder, including
the exact supplied Winged Airer and Working Screen files. The attached ZIP contains
the catalog, README and same seven models; it is not a new model format.

[Open Slinker](https://mikanzui.github.io/LinkageStudio/)

Coauthored by Jake Whiting and Hugo Wilson.
