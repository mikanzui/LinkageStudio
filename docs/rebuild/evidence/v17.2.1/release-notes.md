# Slinker 17.2.1

New mechanical components now start with the Mechanism Playground presets:

| Component | Stiffness | Damping | Rest Setting |
| --- | --- | --- | --- |
| Linear spring |1200|10|50 model units|
| Damper |0|40|0|
| Torsion spring |8000|3000|0.5 radians, about28.65 degrees|

All offsets start at0 and every setting remains editable in Properties. Spring
placement no longer silently makes the placed pose the relaxed rest setting.
Existing designs, example files and user-edited parameters are not retuned.
Reattachment keeps its established natural-rest behavior and preserves parameters.

A damper resists motion rather than creating it. Springs at equilibrium or on a
fully constrained assembly cannot guarantee movement. Forces remain model units,
not engineering-certified SI loads. No solver or authentication change.

Qualification includes exact example provenance, default motion without manual
edits at30/60/120Hz, both0.5/0.98 project damping, placement/history, reattachment,
and retained browser/regression gates. See the
[qualification record](https://github.com/mikanzui/LinkageStudio/blob/v17.2.1/docs/rebuild/evidence/v17.2.1/acceptance.md)
for final results and hardware limits. Physical iPad/Pencil remains unverified.

The requested force-sensor targeting/readout improvement is a separate follow-up,
not a claim that this defaults patch fixes that workflow.

[Open Slinker](https://mikanzui.github.io/LinkageStudio/)

Coauthored by Jake Whiting and Hugo Wilson.
