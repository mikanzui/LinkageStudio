import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import type { MechanismSpring, MechanismState } from '../src/types';
import { SPRING_DEFAULTS } from '../src/core/springs/spring-defaults';
import { evaluateSpringForces } from '../src/core/springs/spring-model';
import { SimulationSession } from '../src/core/simulation-session';
import { placeSpring } from '../src/interaction/spring-tools';
import { useEditorStore as editor } from '../src/store/editor-store';
import { useMechanismStore as mechanism } from '../src/store/mechanism-store';

const parameters = (s: MechanismSpring) => ({ stiffness: s.stiffness, damping: s.damping, restLength: s.restLength, prestressDelta: s.prestressDelta });
const source = JSON.parse(readFileSync(new URL('../examples/mechanism-playground.slinker', import.meta.url), 'utf8')) as MechanismState;
const sourceIds = { linear: 'crank-return', damper: 'carriage-damper', torsional: 'gripper-torsion' } as const;

for (const kind of ['linear', 'damper', 'torsional'] as const) test(`${kind} defaults exactly match the selected Playground component`, () => {
  assert.deepEqual(SPRING_DEFAULTS[kind], parameters(source.springs![sourceIds[kind]]));
  assert(Object.isFrozen(SPRING_DEFAULTS[kind]));
});

for (const kind of ['linear', 'damper'] as const) test(`new ${kind} uses the preset in one undo step and leaves existing settings unchanged`, () => {
  mechanism.getState().clearAll(); editor.getState().setMode('create');
  const old = mechanism.getState().addSpring({ kind: 'linear', anchorA: { type: 'world', position: { x: 0, y: 0 } },
    anchorB: { type: 'world', position: { x: 80, y: 0 } }, stiffness: 7, damping: 2, restLength: 65, prestressDelta: 3 });
  const saved = structuredClone(mechanism.getState().springs[old]);
  editor.getState().setCreateTool(kind === 'linear' ? 'spring' : 'damper');
  const history = mechanism.getState().past.length;
  placeSpring({ x: 200, y: 200 }); assert.equal(mechanism.getState().past.length, history);
  placeSpring({ x: 400, y: 200 });
  const id = [...editor.getState().selectedIds][0], placed = mechanism.getState().springs[id];
  assert.deepEqual(parameters(placed), SPRING_DEFAULTS[kind]);
  assert.deepEqual(mechanism.getState().springs[old], saved);
  assert.equal(mechanism.getState().past.length, history + 1);
  mechanism.getState().undo(); assert.deepEqual(Object.keys(mechanism.getState().springs), [old]);
  mechanism.getState().redo(); assert.deepEqual(mechanism.getState().springs[id], placed);
  mechanism.getState().editSpring(id, { damping: 17 }); assert.equal(mechanism.getState().springs[id].damping, 17);
  assert.equal(SPRING_DEFAULTS[kind].damping, kind === 'linear' ? 10 : 40);
});

function twoArms(): MechanismState {
  return { joints: Object.fromEntries([['p',100,100],['a',220,100],['b',100,220]].map(([id,x,y]) => [id, {
    id: String(id), type: id === 'p' ? 'fixed' as const : 'revolute' as const, position: { x: Number(x), y: Number(y) }, connectedLinkIds: [],
  }])), links: { legA: { id: 'legA', jointIds: ['p','a'], restLength: 120, mass: 1 }, legB: { id: 'legB', jointIds: ['p','b'], restLength: 120, mass: 1 } },
  bodies: Object.fromEntries([['base',['p']],['first',['p','a']],['second',['p','b']]].map(([id,ids]) => [String(id), {
    id: String(id), name: String(id), jointIds: ids as string[], color: '#4caf50', showLinks: true, useOutlineCOM: false,
  }])), baseBodyId: 'base', outlines: {}, images: {}, sliders: {}, colliders: {}, tracers: {}, springs: {} };
}

test('new torsion uses the preset; subsequent edits and reattachment preserve user parameters', () => {
  mechanism.getState().loadState(twoArms()); editor.getState().setMode('create'); editor.getState().setCreateTool('torsion');
  placeSpring({ x: 100, y: 100 }); placeSpring({ x: 160, y: 100 }); placeSpring({ x: 100, y: 160 });
  const id = [...editor.getState().selectedIds][0];
  assert.deepEqual(parameters(mechanism.getState().springs[id]), SPRING_DEFAULTS.torsional);
  mechanism.getState().editSpring(id, { stiffness: 222, damping: 333, restLength: 0.75, prestressDelta: 0.1 });
  editor.getState().setCreateTool('torsion'); editor.setState({ springReattachId: id });
  placeSpring({ x: 100, y: 100 }); placeSpring({ x: 100, y: 160 }); placeSpring({ x: 160, y: 100 });
  const spring = mechanism.getState().springs[id];
  assert.equal(spring.stiffness, 222); assert.equal(spring.damping, 333); assert.equal(spring.prestressDelta, 0.1);
  assert.equal(spring.restLength, -Math.PI / 2, 'Reattachment retains its existing natural-rest behavior');
});

for (const kind of ['linear', 'damper', 'torsional'] as const) test(`unchanged ${kind} attachments cannot reset an edited rest setting or add history`, () => {
  mechanism.getState().loadState(twoArms());
  const id = mechanism.getState().addSpring({ kind, anchorA: { type: 'link', linkId: 'legA', t: 0 },
    anchorB: { type: 'link', linkId: 'legB', t: 0 }, ...SPRING_DEFAULTS[kind], restLength: kind === 'torsional' ? 0.75 : 42 });
  const before = structuredClone(mechanism.getState().springs[id]), history = mechanism.getState().past.length;
  mechanism.getState().editSpring(id, { anchorB: structuredClone(before.anchorB) });
  assert.equal(mechanism.getState().springs[id].restLength, before.restLength);
  assert.equal(mechanism.getState().past.length, history);
});

test('equivalent attachment field order does not relax a custom torsion rest angle', () => {
  mechanism.getState().loadState(twoArms());
  const id = mechanism.getState().addSpring({ kind: 'torsional', anchorA: { type: 'link', linkId: 'legA', t: 0 },
    anchorB: { type: 'link', linkId: 'legB', t: 0 }, ...SPRING_DEFAULTS.torsional, restLength: 0.75 });
  mechanism.getState().editSpring(id, { anchorB: { t: 0, linkId: 'legB', type: 'link' } });
  assert.equal(mechanism.getState().springs[id].restLength, 0.75);
});

for (const kind of ['linear', 'torsional'] as const) for (const hz of [30,60,120]) for (const damping of [0.5,0.98]) test(`${kind} preset acts immediately and stays finite at ${hz}Hz, global damping ${damping}`, () => {
  let graph = twoArms();
  const spring: MechanismSpring = kind === 'torsional'
    ? { id: 's', kind, anchorA: { type: 'link', linkId: 'legA', t: 0 }, anchorB: { type: 'link', linkId: 'legB', t: 0 }, ...SPRING_DEFAULTS[kind] }
    : { id: 's', kind, anchorA: { type: 'world', position: { x: 100, y: 220 } }, anchorB: { type: 'joint', jointId: 'a' }, ...SPRING_DEFAULTS[kind] };
  graph = { ...graph, springs: { s: spring } }; const original = structuredClone(graph), session = new SimulationSession(graph);
  let travel = 0;
  for (let i = 0; i < hz; i++) {
    const frame = session.step(graph, { dt: 1/hz, gravityEnabled: false, gravityStrength: 250, damping, dragMultiplier: 25, dragDamping: 0.25, pull: null });
    assert(frame.ok, frame.ok ? '' : frame.error); graph = { ...graph, joints: frame.joints };
    const a = graph.joints.a.position; travel = Math.max(travel, Math.hypot(a.x - 220, a.y - 100));
    assert.deepEqual(graph.joints.p.position, original.joints.p.position);
    assert(frame.result.residual < 0.001);
  }
  assert(travel > 5, `Preset must move the arm without manual parameter edits: ${travel}`);
});

test('Playground damper opposes motion but does not drive a stationary joint', () => {
  const s: MechanismSpring = { id: 's', kind: 'damper', anchorA: { type: 'world', position: { x: 0, y: 0 } },
    anchorB: { type: 'joint', jointId: 'b' }, ...SPRING_DEFAULTS.damper };
  const force = (speed: number) => evaluateSpringForces({ s }, {}, () => ({ position: { x: 100, y: 0 }, velocity: { x: speed, y: 0 } })).get('b')!;
  assert.deepEqual(force(0), { x: 0, y: 0 }); assert(force(10).x < 0); assert(force(-10).x > 0);
});
