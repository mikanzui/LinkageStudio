import type { CreateTool, Joint, Link, MechanismSpring, SpringAnchor, Vec2 } from '../types';
import { pickSpringAnchor, pivotLinks, createTorsionCandidate } from '../interaction/placement-targets';
import { hitTestJoint, hitTestLink } from '../interaction/hit-test';
import { resolveSpringAnchor } from '../core/springs/spring-model';
import { springPolyline } from '../core/spring-geometry';
import { drawSensors } from './draw-loads';
import { SPRING_DEFAULTS } from '../core/springs/spring-defaults';
import { sensorTargets, visibleSensorLinks } from '../interaction/sensor-targets';

export type PendingSpring = { anchorA?: SpringAnchor; pivotId?: string; linkAId?: string } | null;
export function drawPlacement(ctx: CanvasRenderingContext2D, tool: CreateTool | null, pending: PendingSpring, cursor: Vec2 | null,
  joints: Record<string, Joint>, links: Record<string, Link>, zoom: number, divisions: number, sensorTargetLinkId?: string | null): void {
  if (!tool || !['spring', 'damper', 'torsion', 'force-sensor'].includes(tool) || (!cursor && !sensorTargetLinkId)) return;
  ctx.save();
  const strokeLink = (link: Link, color: string) => {
    const a = joints[link.jointIds[0]], b = joints[link.jointIds[1]];
    if (!a || !b) return;
    ctx.strokeStyle = color; ctx.lineWidth = 4 / zoom;
    ctx.beginPath(); ctx.moveTo(a.position.x, a.position.y); ctx.lineTo(b.position.x, b.position.y); ctx.stroke();
  };
  const marker = (point: Vec2, label: string, valid = true) => {
    ctx.lineWidth = 2 / zoom; ctx.strokeStyle = valid ? '#1976d2' : '#c43838'; ctx.fillStyle = '#fff'; ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(point.x, point.y, 8 / zoom, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = `${11 / zoom}px sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const width = ctx.measureText(label).width + 12 / zoom, x = point.x + 13 / zoom, y = point.y - 20 / zoom;
    ctx.fillStyle = '#252525'; ctx.fillRect(x, y - 10 / zoom, width, 20 / zoom);
    ctx.fillStyle = '#f2f2f2'; ctx.fillText(label, x + 6 / zoom, y);
  };
  const ghost = (spring: Omit<MechanismSpring, 'id'>) => {
    const points = springPolyline({ ...spring, id: 'placement-preview' }, joints, links, zoom);
    ctx.strokeStyle = '#1976d2'; ctx.lineWidth = 2 / zoom; ctx.setLineDash([4 / zoom, 3 / zoom]);
    ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); ctx.setLineDash([]);
  };
  if (tool === 'force-sensor') {
    const link = sensorTargetLinkId ? visibleSensorLinks(links, joints).find(link => link.id === sensorTargetLinkId) : cursor ? sensorTargets(cursor, links, joints, zoom)[0] : undefined;
    if (link) {
      strokeLink(link, '#1976d277');
      drawSensors(ctx, { preview: { id: 'preview', linkId: link.id, enabled: true } }, links, joints, zoom, new Set(['preview']));
    }
    ctx.restore(); return;
  }
  if (!cursor) { ctx.restore(); return; }
  if (tool === 'torsion') {
    const pivot = joints[pending?.pivotId ?? ''];
    const joint = hitTestJoint(cursor, joints, zoom), link = hitTestLink(cursor, links, joints, zoom);
    if (!pivot) {
      if (joint) marker(joint.position, 'Shared pivot', pivotLinks(joint.id, joints, links).length >= 2);
    } else {
      const eligible = pivotLinks(pivot.id, joints, links);
      for (const candidate of eligible) strokeLink(candidate, candidate.id === pending?.linkAId ? '#1976d2' : '#1976d244');
      const candidate = link && pending?.linkAId ? createTorsionCandidate(pivot.id, pending.linkAId, link.id, joints, links) : null;
      const valid = !!link && eligible.some(l => l.id === link.id) && link.id !== pending?.linkAId && (!pending?.linkAId || !!candidate);
      if (valid && link) {
        strokeLink(link, '#26854a');
        if (candidate) ghost(candidate);
      }
      marker(pivot.position, pending?.linkAId ? 'Choose second link' : 'Choose first link');
    }
  } else {
    const anchor = pickSpringAnchor(cursor, joints, links, zoom, divisions);
    const target = anchor && resolveSpringAnchor(anchor, joints, links);
    const first = pending?.anchorA && resolveSpringAnchor(pending.anchorA, joints, links);
    if (target && anchor) {
      const valid = !first || Math.hypot(target.x - first.x, target.y - first.y) >= 1e-8;
      if (anchor.type === 'link' && links[anchor.linkId]) strokeLink(links[anchor.linkId], '#1976d255');
      if (first && pending?.anchorA) {
        const kind = tool === 'damper' ? 'damper' : 'linear';
        ghost({ kind, anchorA: pending.anchorA, anchorB: anchor, ...SPRING_DEFAULTS[kind] });
        marker(first, 'A');
      }
      marker(target, `${first ? 'B: ' : 'A: '}${anchor.type === 'joint' ? 'Joint' : anchor.type === 'link' ? `Link ${Math.round(anchor.t * 100)}%` : 'Fixed world point'}`, valid);
    }
  }
  ctx.restore();
}
