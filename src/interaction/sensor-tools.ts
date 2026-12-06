import type { Vec2 } from '../types';
import { useEditorStore } from '../store/editor-store';
import { useMechanismStore } from '../store/mechanism-store';
import { setProjectMessage } from '../document/project';
import { sensorTargets, visibleSensorLinks } from './sensor-targets';

export function attachForceSensor(linkId: string, documentEpoch: number): boolean {
  const m = useMechanismStore.getState(), e = useEditorStore.getState();
  if (e.mode !== 'create' || e.activeTool !== 'joint' || e.createTool !== 'force-sensor' || documentEpoch !== m.documentEpoch
    || !visibleSensorLinks(m.links, m.joints).some(link => link.id === linkId)) {
    useEditorStore.setState({ forceSensorPlacement: null });
    setProjectMessage('Choose a current visible link for the sensor.'); return false;
  }
  e.select(m.addForceSensor(linkId));
  useEditorStore.setState({ forceSensorPlacement: null, placementCommitted: true });
  setProjectMessage(''); return true;
}

export function chooseSensorTarget(linkId: string): void {
  const m = useMechanismStore.getState(), e = useEditorStore.getState();
  if (e.mode !== 'create' || e.activeTool !== 'joint' || e.createTool !== 'force-sensor') return;
  const visible = visibleSensorLinks(m.links, m.joints);
  if (!visible.some(link => link.id === linkId)) return;
  const draft = e.forceSensorPlacement;
  useEditorStore.setState({ forceSensorPlacement: {
    candidateLinkIds: draft?.documentEpoch === m.documentEpoch ? draft.candidateLinkIds.filter(id => visible.some(link => link.id === id)) : [],
    targetLinkId: linkId, documentEpoch: m.documentEpoch,
  } });
  setProjectMessage('');
}

export function placeForceSensor(world: Vec2, pointerType: string): void {
  const m = useMechanismStore.getState(), e = useEditorStore.getState();
  if (e.mode !== 'create' || e.activeTool !== 'joint' || e.createTool !== 'force-sensor') return;
  const targets = sensorTargets(world, m.links, m.joints, e.camera.zoom, pointerType === 'touch' ? 18 : 8);
  if (targets.length === 1) { attachForceSensor(targets[0].id, m.documentEpoch); return; }
  useEditorStore.setState({ forceSensorPlacement: targets.length ? {
    candidateLinkIds: targets.map(link => link.id), targetLinkId: '', documentEpoch: m.documentEpoch,
  } : null });
  setProjectMessage(targets.length ? 'Multiple links here. Choose Target, then Attach.' : 'Choose a link on the canvas or in Target.');
}
