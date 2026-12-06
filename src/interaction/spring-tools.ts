import type { Vec2, MechanismSpring } from '../types';
import { useMechanismStore } from '../store/mechanism-store';
import { useEditorStore } from '../store/editor-store';
import { hitTestJoint, hitTestLink } from './hit-test';
import { resolveSpringAnchor } from '../core/springs/spring-model';
import { setProjectMessage } from '../document/project';
import { pickSpringAnchor, pivotLinks, createTorsionCandidate } from './placement-targets';

export function placeSpring(world: Vec2): boolean {
  const e = useEditorStore.getState(), m = useMechanismStore.getState();
  if (!['spring', 'damper', 'torsion'].includes(e.createTool)) return false;
  const pending = e.springPlacement;
  const joint = hitTestJoint(world, m.joints, e.camera.zoom);
  const link = hitTestLink(world, m.links, m.joints, e.camera.zoom);
  try {
    let spring: Omit<MechanismSpring, 'id'>;
    if (e.createTool === 'torsion') {
      if (!pending?.pivotId) {
        if (joint && pivotLinks(joint.id, m.joints, m.links).length >= 2) {
          useEditorStore.setState({ springPlacement: { pivotId: joint.id } }); setProjectMessage('');
        } else setProjectMessage('Choose a shared pivot where two links meet.');
        return true;
      }
      if (!link || !pivotLinks(pending.pivotId, m.joints, m.links).some(candidate => candidate.id === link.id) || link.id === pending.linkAId) { setProjectMessage('Choose a different nonzero-length link meeting the selected pivot.'); return true; }
      if (!pending.linkAId) {
        useEditorStore.setState({ springPlacement: { ...pending, linkAId: link.id } }); setProjectMessage(''); return true;
      }
      const candidate = createTorsionCandidate(pending.pivotId, pending.linkAId, link.id, m.joints, m.links);
      if (!candidate) { setProjectMessage('Choose two nonzero-length links sharing only their pivot.'); return true; }
      spring = candidate;
    } else {
      const anchor = pickSpringAnchor(world, m.joints, m.links, e.camera.zoom, e.springSnapSteps);
      if (!anchor) return true;
      if (!pending?.anchorA) {
        useEditorStore.setState({ springPlacement: { anchorA: anchor } }); setProjectMessage(''); return true;
      }
      const a = resolveSpringAnchor(pending.anchorA, m.joints, m.links), b = resolveSpringAnchor(anchor, m.joints, m.links);
      if (!a || !b || Math.hypot(b.x - a.x, b.y - a.y) < 1e-8) { setProjectMessage('Choose a different attachment for B.'); return true; }
      spring = { kind: e.createTool === 'damper' ? 'damper' : 'linear', anchorA: pending.anchorA, anchorB: anchor,
        stiffness: e.createTool === 'damper' ? 0 : 150, damping: 12, restLength: Math.hypot(b.x - a.x, b.y - a.y), prestressDelta: 0 };
    }
    let number = 1;
    const names = new Set(Object.values(m.springs).map(s => s.name));
    while (names.has(`Spring ${number}`)) number++;
    const id = e.springReattachId && m.springs[e.springReattachId] ? e.springReattachId : m.addSpring({ ...spring, name: `Spring ${number}` });
    if (e.springReattachId && m.springs[e.springReattachId]) m.editSpring(id, { anchorA: spring.anchorA, anchorB: spring.anchorB });
    useEditorStore.setState({ springPlacement: null, springReattachId: null, placementCommitted: true }); e.select(id);
  } catch (error) { setProjectMessage(error instanceof Error ? error.message : 'Could not place spring.', 'alert'); }
  return true;
}
