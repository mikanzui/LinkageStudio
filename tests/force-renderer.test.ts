import test from 'node:test';
import assert from 'node:assert/strict';
import { drawForceVectors } from '../src/renderer/draw-overlays';
import { drawLoads } from '../src/renderer/draw-loads';
import type { ForceAnalysisResult, ForceVector, Joint, Link } from '../src/types';

function canvas() {
  const lines: number[][] = [], labels: { text: string; x: number; y: number }[] = [];
  const context = { save() {}, restore() {}, closePath() {}, beginPath() {}, moveTo() {}, lineTo(x: number, y: number) { lines.push([x, y]); },
    stroke() {}, arc() {}, fill() {}, setLineDash() {}, measureText: (s: string) => ({ width: s.length * 6 }),
    fillText(text: string, x: number, y: number) { labels.push({ text, x, y }); } } as unknown as CanvasRenderingContext2D;
  return { context, lines, labels };
}
const vector: ForceVector = { origin: { x: 0, y: 0 }, force: { x: 0, y: 1e6 }, color: '#42A5F5', magnitude: 250 };
test('force arrows are bounded in screen pixels without changing model readout', () => {
  for (const zoom of [.1, 1, 2, 10]) {
    const c = canvas(); drawForceVectors(c.context, [vector], zoom, true);
    assert.equal(c.lines[0][1] * zoom, 100); assert.equal(c.labels[0].text, '250');
    assert(c.labels[0].x + '250'.length * 6 / 2 < -10 / zoom);
  }
});

test('canvas force labels use the same compact display without altering vector values', () => {
  const source = { ...vector, magnitude: 1234.567 }, before = structuredClone(source), c = canvas();
  drawForceVectors(c.context, [source], 1, true);
  assert.equal(c.labels[0].text, '1.2K'); assert.deepEqual(source, before);
});

test('load and reaction labels are compact and retain signed raw analysis', () => {
  const joints: Record<string, Joint> = { a: { id: 'a', type: 'fixed', position: { x: 0, y: 0 }, connectedLinkIds: ['rod'] }, b: { id: 'b', type: 'revolute', position: { x: 200, y: 0 }, connectedLinkIds: ['rod'] } };
  const links: Record<string, Link> = { rod: { id: 'rod', jointIds: ['a','b'], restLength: 200, mass: 1 } };
  const analysis: ForceAnalysisResult = { units: 'model', complete: true, limitations: [], maxLinkForce: 1234.567, maxJointReaction: 1234.567,
    linkForces: new Map([['rod', { linkId: 'rod', axialForce: -1234.567, forceAtA: { x: 1, y: 0 }, forceAtB: { x: -1, y: 0 } }]]),
    jointReactions: new Map([['a', { jointId: 'a', kind: 'support', magnitude: 1234.567, reactionForce: { x: 0, y: 1234.567 }, appliedForce: { x: 0, y: 0 }, contributions: [] }]]) };
  const before = structuredClone(analysis), load = canvas(), reaction = canvas();
  drawLoads(load.context, analysis, joints, links, 1, true, false, true); assert.equal(load.labels[0].text, '-1.2K');
  drawLoads(reaction.context, analysis, joints, links, 1, false, true, true); assert.equal(reaction.labels[0].text, '1.2K');
  assert.deepEqual(analysis, before);
});
test('force labels suppress collocated duplicates and omit unavailable/invalid values', () => {
  const c = canvas(); drawForceVectors(c.context, [vector, vector, { ...vector, origin: { x: NaN, y: 0 } }], 1, true);
  assert.equal(c.labels.length, 1);
  const noMagnitude = canvas(); drawForceVectors(noMagnitude.context, [{ ...vector, magnitude: undefined }], 1, true);
  assert.equal(noMagnitude.labels.length, 0);
});
