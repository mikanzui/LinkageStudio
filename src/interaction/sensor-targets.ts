import type { Body, ForceSensor, Joint, Link, Vec2 } from '../types';
import { distance, distToSegment } from '../core/math/vec2';

const compareIds = (a: { id: string }, b: { id: string }): number => a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
const finitePoint = (point: Vec2): boolean => Number.isFinite(point.x) && Number.isFinite(point.y);

function visibleLink(link: Link, joints: Record<string, Joint>): boolean {
  return link.jointIds.every(id => {
    const joint = joints[id];
    return !!joint && !joint.hidden && finitePoint(joint.position);
  });
}

function validQuery(world: Vec2, zoom: number, radiusPx: number): boolean {
  return finitePoint(world) && Number.isFinite(zoom) && zoom > 0 && Number.isFinite(radiusPx) && radiusPx > 0;
}

export function visibleSensorLinks(links: Record<string, Link>, joints: Record<string, Joint>): Link[] {
  return Object.values(links).filter(link => visibleLink(link, joints)).sort(compareIds);
}

/** Radius is inclusive, in CSS pixels; ties use code-unit ID order, not insertion order. */
export function sensorTargets(world: Vec2, links: Record<string, Link>, joints: Record<string, Joint>, zoom: number, radiusPx = 8): Link[] {
  if (!validQuery(world, zoom, radiusPx)) return [];
  return visibleSensorLinks(links, joints).map(link => ({
    link, distance: distToSegment(world, joints[link.jointIds[0]].position, joints[link.jointIds[1]].position),
  })).filter(hit => Number.isFinite(hit.distance) && hit.distance <= radiusPx / zoom)
    .sort((a, b) => a.distance - b.distance || compareIds(a.link, b.link)).map(hit => hit.link);
}

export function sensorLinkLabel(link: Link, joints: Record<string, Joint>, bodies: Record<string, Body>): string {
  const names = Object.values(bodies).filter(body => link.jointIds.every(id => body.jointIds.includes(id)))
    .sort(compareIds).map(body => body.name.trim() || body.id);
  const endpoints = link.jointIds.map(id => joints[id]?.label?.trim() || id).join(' / ');
  return `${names.length ? `${names.join(' + ')}: ` : ''}${endpoints} (${link.id})`;
}

export function sensorMarkers(world: Vec2, sensors: Record<string, ForceSensor>, links: Record<string, Link>, joints: Record<string, Joint>, zoom: number, radiusPx = 12): ForceSensor[] {
  if (!validQuery(world, zoom, radiusPx)) return [];
  return Object.values(sensors).filter(sensor => {
    const link = links[sensor.linkId];
    return sensor.enabled && !!link && visibleLink(link, joints);
  }).map(sensor => {
    const link = links[sensor.linkId], a = joints[link.jointIds[0]].position, b = joints[link.jointIds[1]].position;
    const midpoint = { x: a.x / 2 + b.x / 2, y: a.y / 2 + b.y / 2 };
    return { sensor, distance: distance(world, midpoint) };
  }).filter(hit => Number.isFinite(hit.distance) && hit.distance <= radiusPx / zoom)
    .sort((a, b) => a.distance - b.distance || compareIds(a.sensor, b.sensor)).map(hit => hit.sensor);
}
