import type { Joint, Link, SpringAnchor, Vec2, MechanismSpring } from '../types';
import { hitTestJoint, hitTestLink } from './hit-test';
import { torsionGeometry } from '../core/springs/spring-model';

export function pickSpringAnchor(world: Vec2, joints: Record<string, Joint>, links: Record<string, Link>, zoom: number, divisions: number): SpringAnchor | null {
  if (!Number.isFinite(world.x) || !Number.isFinite(world.y) || !Number.isFinite(zoom) || zoom <= 0 || !Number.isInteger(divisions) || divisions < 2 || divisions > 1000) return null;
  const joint = hitTestJoint(world, joints, zoom);
  if (joint) return { type: 'joint', jointId: joint.id };
  const link = hitTestLink(world, links, joints, zoom);
  if (!link) return { type: 'world', position: { ...world } };
  const a = joints[link.jointIds[0]].position, b = joints[link.jointIds[1]].position;
  const dx = b.x - a.x, dy = b.y - a.y, length2 = dx * dx + dy * dy;
  const t = length2 ? Math.max(0, Math.min(1, ((world.x - a.x) * dx + (world.y - a.y) * dy) / length2)) : 0;
  return { type: 'link', linkId: link.id, t: Math.round(t * divisions) / divisions };
}

export function pivotLinks(pivotId: string, joints: Record<string, Joint>, links: Record<string, Link>): Link[] {
  return Object.values(links).filter(link => {
    if (!link.jointIds.includes(pivotId) || !link.jointIds.every(id => joints[id] && !joints[id].hidden)) return false;
    const a = joints[link.jointIds[0]].position, b = joints[link.jointIds[1]].position;
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    return Number.isFinite(length) && length >= 1e-9;
  });
}

export function torsionLeg(pivotId: string, link: Link): SpringAnchor {
  return { type: 'link', linkId: link.id, t: link.jointIds[0] === pivotId ? 0 : 1 };
}

export function createTorsionCandidate(pivotId: string, firstId: string, secondId: string, joints: Record<string, Joint>, links: Record<string, Link>): Omit<MechanismSpring, 'id'> | null {
  const first = links[firstId], second = links[secondId];
  if (!first?.jointIds.includes(pivotId) || !second?.jointIds.includes(pivotId)) return null;
  const spring = { kind: 'torsional' as const, anchorA: torsionLeg(pivotId, first), anchorB: torsionLeg(pivotId, second), stiffness: 20, damping: 4, restLength: 0, prestressDelta: 0 };
  const geometry = torsionGeometry({ ...spring, id: 'placement-preview' }, joints, links);
  if (!geometry) return null;
  const { pivot, a, b } = geometry;
  spring.restLength = Math.atan2((a.x - pivot.x) * (b.y - pivot.y) - (a.y - pivot.y) * (b.x - pivot.x), (a.x - pivot.x) * (b.x - pivot.x) + (a.y - pivot.y) * (b.y - pivot.y));
  return spring;
}
