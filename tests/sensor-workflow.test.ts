import test from 'node:test';
import assert from 'node:assert/strict';
import type { ForceAnalysisResult, ForceSensor, MechanismState } from '../src/types';
import { useEditorStore as editor } from '../src/store/editor-store';
import { useMechanismStore as mechanism } from '../src/store/mechanism-store';
import { snapshotMechanism } from '../src/core/compile-mechanism';
import { sensorReading } from '../src/core/sensor-reading';
import { attachForceSensor, chooseSensorTarget, placeForceSensor } from '../src/interaction/sensor-tools';
import { handleMouseDown, handleMouseUp, handleKeyDown } from '../src/interaction/tool-manager';
import { switchMode } from '../src/utils/mode-switch';

Object.assign(globalThis, { __APP_VERSION__: 'sensor-workflow-test', document: { querySelector: () => null }, HTMLElement: class {} });
function scene(overlap = false): MechanismState {
  const x = overlap ? 200 : 400;
  return { joints: Object.fromEntries([['a',200,100],['b',200,300],['c',x,100],['d',x,300]].map(([id,x,y]) => [id, {
    id: String(id), type: id === 'a' || id === 'c' ? 'fixed' as const : 'revolute' as const, position: { x: Number(x), y: Number(y) }, connectedLinkIds: [id === 'a' || id === 'b' ? 'first' : 'second'],
  }])), links: { first: { id: 'first', jointIds: ['a','b'], restLength: 200, mass: 1 }, second: { id: 'second', jointIds: ['c','d'], restLength: 200, mass: 1 } },
  bodies: Object.fromEntries([['base',['a','c']],['arm',['a','b']],['other',['c','d']]].map(([id,ids]) => [String(id), {
    id: String(id), name: String(id), jointIds: ids as string[], color: '#4caf50', showLinks: true, useOutlineCOM: false,
  }])), baseBodyId: 'base', outlines: {}, images: {}, sliders: {}, colliders: {}, tracers: {}, springs: {}, forceSensors: {} };
}
function reset(overlap = false) {
  handleMouseUp(); mechanism.getState().loadState(scene(overlap)); editor.getState().setMode('create');
  editor.setState({ camera: { zoom: 1, pan: { x: 0, y: 0 } } }); editor.getState().setCreateTool('force-sensor');
}

test('isolated placement stays one-click, editable and one undo transaction', () => {
  reset(); const before = snapshotMechanism(mechanism.getState());
  placeForceSensor({ x: 200, y: 200 }, 'mouse');
  const id = [...editor.getState().selectedIds][0];
  assert.equal(mechanism.getState().forceSensors[id].linkId, 'first'); assert.equal(editor.getState().forceSensorPlacement, null);
  mechanism.getState().undo(); assert.deepEqual(snapshotMechanism(mechanism.getState()), before);
  mechanism.getState().redo(); assert.equal(mechanism.getState().forceSensors[id].linkId, 'first');
});

test('finger targeting accepts a near link without requiring hover', () => {
  reset(); placeForceSensor({ x: 216, y: 200 }, 'touch');
  assert.equal(Object.values(mechanism.getState().forceSensors)[0].linkId, 'first');
});

test('overlap defers mutation until an explicit target is chosen and attached', () => {
  reset(true); const before = snapshotMechanism(mechanism.getState()), history = mechanism.getState().past.length;
  placeForceSensor({ x: 200, y: 200 }, 'mouse');
  assert.deepEqual(editor.getState().forceSensorPlacement?.candidateLinkIds, ['first','second']);
  assert.equal(editor.getState().forceSensorPlacement?.targetLinkId, '');
  chooseSensorTarget('second'); assert.equal(editor.getState().forceSensorPlacement?.targetLinkId, 'second');
  assert.deepEqual(snapshotMechanism(mechanism.getState()), before); assert.equal(mechanism.getState().past.length, history);
  assert(attachForceSensor('second', mechanism.getState().documentEpoch));
  assert.equal(Object.values(mechanism.getState().forceSensors)[0].linkId, 'second');
  assert.equal(mechanism.getState().past.length, history + 1);
});

for (const boundary of ['Escape','tool','mode','project'] as const) test(`pending targeting cancels without a model edit on ${boundary}`, () => {
  reset(true); const before = snapshotMechanism(mechanism.getState()); placeForceSensor({ x: 200, y: 200 }, 'touch');
  const epoch = mechanism.getState().documentEpoch;
  if (boundary === 'Escape') handleKeyDown({ key: 'Escape', target: null, ctrlKey: false, metaKey: false } as KeyboardEvent);
  if (boundary === 'tool') editor.getState().setSelectMode('single');
  if (boundary === 'mode') editor.getState().setMode('simulate');
  if (boundary === 'project') { mechanism.getState().loadState(scene()); assert.equal(attachForceSensor('first', epoch), false); }
  assert.equal(editor.getState().forceSensorPlacement, null);
  if (boundary !== 'project') assert.deepEqual(snapshotMechanism(mechanism.getState()), before);
  assert.equal(Object.keys(mechanism.getState().forceSensors).length, 0);
});

for (const pointerType of ['mouse','touch']) test(`${pointerType} gauge inspection in Simulate cannot start a pull or history edit`, () => {
  reset(); const id = mechanism.getState().addForceSensor('first'); editor.getState().setMode('simulate');
  const before = snapshotMechanism(mechanism.getState()), history = mechanism.getState().past.length;
  handleMouseDown({ button: 0, clientX: pointerType === 'touch' ? 216 : 200, clientY: 200, pointerType, shiftKey: false } as PointerEvent,
    { getBoundingClientRect: () => ({ left: 0, top: 0, width: 800, height: 600 }) } as HTMLCanvasElement);
  assert.deepEqual([...editor.getState().selectedIds], [id]); assert.equal(editor.getState().simDrag, null);
  handleMouseUp(); assert.deepEqual(snapshotMechanism(mechanism.getState()), before); assert.equal(mechanism.getState().past.length, history);
});

test('mode transitions retain only a selected sensor, not unrelated selections', () => {
  reset(); const id = mechanism.getState().addForceSensor('first'); editor.getState().select(id);
  switchMode('simulate'); assert.deepEqual([...editor.getState().selectedIds], [id]);
  switchMode('create'); assert.deepEqual([...editor.getState().selectedIds], [id]);
  editor.getState().select('b'); switchMode('simulate'); assert.equal(editor.getState().selectedIds.size, 0);
});

test('disabled existing sensor is selected without duplication or silent enabling', () => {
  reset(); const id = mechanism.getState().addForceSensor('first'); mechanism.getState().editForceSensor(id, { enabled: false });
  const history = mechanism.getState().past.length; placeForceSensor({ x: 200, y: 200 }, 'mouse');
  assert.deepEqual([...editor.getState().selectedIds], [id]); assert.equal(mechanism.getState().forceSensors[id].enabled, false);
  assert.equal(Object.keys(mechanism.getState().forceSensors).length, 1); assert.equal(mechanism.getState().past.length, history);
});

test('duplicate-link reassignment rejects atomically, including other bundled edits', () => {
  reset(); mechanism.getState().addForceSensor('first'); const other = mechanism.getState().addForceSensor('second');
  const before = snapshotMechanism(mechanism.getState()), history = mechanism.getState().past.length;
  assert.throws(() => mechanism.getState().editForceSensor(other, { linkId: 'first', name: 'Do not partially save' }), /already has/);
  assert.deepEqual(snapshotMechanism(mechanism.getState()), before); assert.equal(mechanism.getState().past.length, history);
});

const sensor: ForceSensor = { id: 'gauge', linkId: 'first', enabled: true };
function analysis(value: number | null, complete = true): ForceAnalysisResult {
  return { units: 'model', complete, limitations: complete ? [] : ['Partial test analysis'], linkForces: new Map([['first', {
    linkId: 'first', axialForce: value, forceAtA: { x: 0, y: 0 }, forceAtB: { x: 0, y: 0 },
  }]]), jointReactions: new Map(), maxLinkForce: 0, maxJointReaction: 0 };
}
test('readout distinguishes live, paused, genuine zero and partial analysis', () => {
  assert.deepEqual(sensorReading(sensor, analysis(250), true, true, null), { value: 250, status: 'Live', partial: false });
  assert.deepEqual(sensorReading(sensor, analysis(0), false, true, null), { value: 0, status: 'Paused', partial: false });
  assert.deepEqual(sensorReading(sensor, analysis(250, false), false, true, null), { value: 250, status: 'Paused', partial: true });
});
test('disabled, missing and nonfinite readings never become a fabricated zero', () => {
  for (const value of [null, NaN, Infinity]) assert.deepEqual(sensorReading(sensor, analysis(value), true, true, null), { value: null, status: 'Unavailable', partial: false });
  assert.deepEqual(sensorReading({ ...sensor, enabled: false }, analysis(250), true, true, null), { value: null, status: 'Disabled', partial: false });
  assert.equal(sensorReading(sensor, undefined, true, false, null).status, 'Awaiting reading');
  assert.equal(sensorReading(sensor, undefined, false, false, null).status, 'Unavailable');
});
test('stopped simulations identify a retained valid reading rather than calling it live', () => {
  assert.deepEqual(sensorReading(sensor, analysis(250), false, true, 'Stopped'), { value: 250, status: 'Stopped - last reading', partial: false });
  assert.equal(sensorReading(sensor, undefined, false, false, 'Stopped').status, 'Stopped - no reading');
});
