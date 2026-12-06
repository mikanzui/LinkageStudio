import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Body, ForceSensor, Joint, Link, Vec2 } from '../src/types';
import { sensorLinkLabel, sensorMarkers, sensorTargets, visibleSensorLinks } from '../src/interaction/sensor-targets';

const joint = (id: string, x: number, y = 0): Joint => ({ id, type: 'revolute', position: { x, y }, connectedLinkIds: [] });
const link = (id: string, a: string, b: string): Link => ({ id, jointIds: [a, b], restLength: 100, mass: 1 });
const sensor = (id: string, linkId: string, enabled = true): ForceSensor => ({ id, linkId, enabled });
const body = (id: string, name: string, jointIds: string[]): Body => ({
  id, name, jointIds, color: '#f00', useOutlineCOM: false, showLinks: true,
});
const ids = (items: { id: string }[]): string[] => items.map(item => item.id);
const reverse = <T>(record: Record<string, T>): Record<string, T> => Object.fromEntries(Object.entries(record).reverse());
const origin: Vec2 = { x: 0, y: 0 };

function scene() {
  const joints = {
    left: joint('left', -100), right: joint('right', 100),
    top: joint('top', 0, -100), bottom: joint('bottom', 0, 100),
    upperLeft: joint('upperLeft', -100, 4), upperRight: joint('upperRight', 100, 4),
  };
  const links = {
    parallel: link('parallel', 'upperLeft', 'upperRight'),
    z: link('z', 'left', 'right'), cross: link('cross', 'top', 'bottom'), a: link('a', 'right', 'left'),
  };
  return { joints, links };
}

test('crossing, coincident and parallel targets sort by distance then ID, independent of insertion', () => {
  const { joints, links } = scene();
  for (const input of [links, reverse(links)]) {
    assert.deepEqual(ids(sensorTargets(origin, input, joints, 1)), ['a', 'cross', 'z', 'parallel']);
    assert.deepEqual(ids(sensorTargets({ x: 40, y: 3 }, input, joints, 1)), ['parallel', 'a', 'z']);
    assert.deepEqual(ids(visibleSensorLinks(input, joints)), ['a', 'cross', 'parallel', 'z']);
  }
});

for (const zoom of [0.25, 0.5, 1, 2, 4]) {
  for (const radius of [8, 18]) {
    test(`segment radius ${radius}px is inclusive and screen-scaled at zoom ${zoom}`, () => {
      const joints = { a: joint('a', -100), b: joint('b', 100) }, links = { rod: link('rod', 'a', 'b') };
      for (const offset of [radius - 0.01, radius]) {
        assert.deepEqual(ids(sensorTargets({ x: 0, y: offset / zoom }, links, joints, zoom, radius)), ['rod']);
      }
      assert.deepEqual(sensorTargets({ x: 0, y: (radius + 0.01) / zoom }, links, joints, zoom, radius), []);
      assert.deepEqual(ids(sensorTargets({ x: 100 + radius / zoom, y: 0 }, links, joints, zoom, radius)), ['rod']);
      assert.deepEqual(sensorTargets({ x: 100 + (radius + 0.01) / zoom, y: 0 }, links, joints, zoom, radius), []);
    });
  }
}

test('default segment tolerance is 8px rather than the wider touch tolerance', () => {
  const { joints, links } = scene();
  assert.deepEqual(ids(sensorTargets({ x: 40, y: 12 }, links, joints, 1)), ['parallel']);
  assert.deepEqual(ids(sensorTargets({ x: 40, y: 12 }, links, joints, 1, 18)), ['parallel', 'a', 'z']);
});

test('missing, hidden and nonfinite endpoints are excluded but zero-length links remain visible and pickable', () => {
  const joints = {
    a: joint('a', 0), b: joint('b', 0), hidden: { ...joint('hidden', 0), hidden: true },
    nan: joint('nan', NaN), inf: joint('inf', 0, Infinity), negInf: joint('negInf', -Infinity),
  };
  const links = {
    zero: link('zero', 'a', 'b'), same: link('same', 'a', 'a'),
    hidden: link('hidden', 'hidden', 'a'), missing: link('missing', 'a', 'absent'),
    nan: link('nan', 'a', 'nan'), inf: link('inf', 'inf', 'a'), negInf: link('negInf', 'a', 'negInf'),
  };
  assert.deepEqual(ids(visibleSensorLinks(links, joints)), ['same', 'zero']);
  assert.deepEqual(ids(sensorTargets(origin, links, joints, 1)), ['same', 'zero']);
  assert.deepEqual(sensorTargets({ x: 9, y: 0 }, links, joints, 1), []);
  const sensors = Object.fromEntries(Object.keys(links).map(id => [id, sensor(id, id)]));
  assert.deepEqual(ids(sensorMarkers(origin, sensors, links, joints, 1)), ['same', 'zero']);
});

test('marker picks use midpoint distance, enabled state and stable sensor IDs', () => {
  const { joints, links } = scene();
  const sensors = {
    z: sensor('z', 'z'), parallel: sensor('parallel', 'parallel'),
    a: sensor('a', 'a'), cross: sensor('cross', 'cross'), disabled: sensor('disabled', 'a', false),
    missing: sensor('missing', 'absent'),
  };
  for (const input of [sensors, reverse(sensors)]) {
    assert.deepEqual(ids(sensorMarkers(origin, input, reverse(links), joints, 1)), ['a', 'cross', 'z', 'parallel']);
    assert.deepEqual(ids(sensorMarkers({ x: 0, y: 3 }, input, links, joints, 1)), ['parallel', 'a', 'cross', 'z']);
    assert.deepEqual(sensorMarkers({ x: 50, y: 0 }, input, links, joints, 1), []);
  }
});

test('default marker radius is 12px and explicit marker radii scale with zoom', () => {
  const joints = { a: joint('a', -100), b: joint('b', 100) }, links = { rod: link('rod', 'a', 'b') };
  const sensors = { probe: sensor('probe', 'rod') };
  for (const zoom of [0.25, 0.5, 1, 2, 4]) {
    assert.deepEqual(ids(sensorMarkers({ x: 0, y: 12 / zoom }, sensors, links, joints, zoom)), ['probe']);
    assert.deepEqual(sensorMarkers({ x: 0, y: 12.01 / zoom }, sensors, links, joints, zoom), []);
    for (const radius of [8, 18]) {
      assert.deepEqual(ids(sensorMarkers({ x: 0, y: (radius - 0.01) / zoom }, sensors, links, joints, zoom, radius)), ['probe']);
      assert.deepEqual(ids(sensorMarkers({ x: 0, y: radius / zoom }, sensors, links, joints, zoom, radius)), ['probe']);
      assert.deepEqual(sensorMarkers({ x: 0, y: (radius + 0.01) / zoom }, sensors, links, joints, zoom, radius), []);
    }
  }
});

test('invalid world coordinates, zooms and radii fail closed for both pickers', () => {
  const { joints, links } = scene(), sensors = { probe: sensor('probe', 'a') };
  const queries = [
    ...[NaN, Infinity, -Infinity].flatMap(value => [
      { world: { x: value, y: 0 }, zoom: 1, radius: 8 }, { world: { x: 0, y: value }, zoom: 1, radius: 8 },
    ]),
    ...[0, -1, NaN, Infinity, -Infinity].map(zoom => ({ world: origin, zoom, radius: 8 })),
    ...[0, -1, NaN, Infinity, -Infinity].map(radius => ({ world: origin, zoom: 1, radius })),
  ];
  for (const { world, zoom, radius } of queries) {
    assert.deepEqual(sensorTargets(world, links, joints, zoom, radius), []);
    assert.deepEqual(sensorMarkers(world, sensors, links, joints, zoom, radius), []);
  }
});

test('labels include all shared body names, endpoint labels and full disambiguating link IDs', () => {
  const joints = { a: { ...joint('a', 0), label: 'Pivot' }, b: { ...joint('b', 100), label: 'Tip' } };
  const bodies = { z: body('z', 'Upper arm', ['a', 'b']), partial: body('partial', 'Not shared', ['a']), a: body('a', 'Lower arm', ['b', 'a']) };
  const first = sensorLinkLabel(link('coincident-full-id-1', 'a', 'b'), joints, bodies);
  assert.equal(first, 'Lower arm + Upper arm: Pivot / Tip (coincident-full-id-1)');
  assert.equal(sensorLinkLabel(link('coincident-full-id-1', 'a', 'b'), joints, reverse(bodies)), first);
  assert.equal(sensorLinkLabel(link('coincident-full-id-2', 'a', 'b'), joints, bodies),
    'Lower arm + Upper arm: Pivot / Tip (coincident-full-id-2)');
});

test('labels retain full endpoint IDs when unlabeled, blank or missing, and work without an owner', () => {
  const joints = { longJointId: { ...joint('longJointId', 0), label: '  ' } };
  assert.equal(sensorLinkLabel(link('full-link-id', 'longJointId', 'missingJointId'), joints, {}),
    'longJointId / missingJointId (full-link-id)');
});

function deepFreeze<T>(value: T): T {
  if (value !== null && typeof value === 'object') {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}

test('all helpers leave frozen inputs unchanged and return fresh arrays of original entities', () => {
  const source = deepFreeze({ ...scene(), world: { x: 0, y: 0 },
    bodies: { owner: body('owner', 'Arm', ['left', 'right']) },
    sensors: { probe: sensor('probe', 'a') },
  });
  const snapshot = structuredClone(source);
  for (let i = 0; i < 3; i++) {
    const visible = visibleSensorLinks(source.links, source.joints);
    assert.equal(visible[0], source.links.a);
    assert.equal(sensorTargets(source.world, source.links, source.joints, 1)[0], source.links.a);
    assert.equal(sensorMarkers(source.world, source.sensors, source.links, source.joints, 1)[0], source.sensors.probe);
    assert.equal(sensorLinkLabel(source.links.a, source.joints, source.bodies), 'Arm: right / left (a)');
    visible.pop();
    assert.equal(visibleSensorLinks(source.links, source.joints).length, 4);
  }
  assert.deepEqual(source, snapshot);
});

test('empty records produce empty target collections', () => {
  assert.deepEqual(visibleSensorLinks({}, {}), []);
  assert.deepEqual(sensorTargets(origin, {}, {}, 1), []);
  assert.deepEqual(sensorMarkers(origin, {}, {}, {}, 1), []);
});
