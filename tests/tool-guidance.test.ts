import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHelpPreferences, HELP_PREFERENCE_KEY, readHiddenTips } from '../src/help/preferences';
import { helpTopic, helpTopics } from '../src/help/topics';

function memory(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial)), writes: string[] = [];
  return { data, writes, getItem: (key: string) => data.get(key) ?? null,
    setItem(key: string, value: string) { writes.push(key); data.set(key, value); },
    removeItem(key: string) { writes.push(key); data.delete(key); } };
}

test('temporary dismissal has no durable write, while per-topic suppression survives a fresh store', () => {
  const storage = memory({ unrelated: 'keep' }), store = createHelpPreferences(storage);
  store.getState().dismiss('spring', false);
  assert(store.getState().dismissed.has('spring')); assert.deepEqual(storage.writes, []);
  assert.equal(createHelpPreferences(storage).getState().dismissed.size, 0);
  store.getState().dismiss('spring', true);
  assert.deepEqual([...createHelpPreferences(storage).getState().hidden], ['spring']);
  assert(!store.getState().hidden.has('damper')); assert.equal(storage.data.get('unrelated'), 'keep');
});

test('manual reopening does not discard suppression; unchecking and dismissing re-enables that topic', () => {
  const storage = memory(), store = createHelpPreferences(storage);
  store.getState().dismiss('force-sensor', true); store.getState().show();
  assert(store.getState().requested); assert(store.getState().hidden.has('force-sensor'));
  store.getState().dismiss('force-sensor', false);
  assert.equal(createHelpPreferences(storage).getState().hidden.size, 0);
});

test('restoring guidance changes only its own preference key', () => {
  const storage = memory({ model: 'unchanged', [HELP_PREFERENCE_KEY]: '["torsion"]' }), store = createHelpPreferences(storage);
  store.getState().dismiss('spring', false); store.getState().restore();
  assert.equal(store.getState().hidden.size, 0); assert.equal(store.getState().dismissed.size, 0);
  assert(store.getState().requested); assert.equal(storage.data.get('model'), 'unchanged');
  assert.equal(storage.data.has(HELP_PREFERENCE_KEY), false);
});

test('malformed, unknown and inherited-name preferences are ignored safely', () => {
  for (const value of ['{broken', '{}', 'null', '["__proto__","constructor",42,null]']) assert.equal(readHiddenTips(memory({ [HELP_PREFERENCE_KEY]: value })).size, 0);
  assert.deepEqual([...readHiddenTips(memory({ [HELP_PREFERENCE_KEY]: '["spring","spring","unknown"]' }))], ['spring']);
});

test('blocked preference storage does not throw or claim durable suppression', () => {
  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() { throw new Error('blocked'); } };
  const store = createHelpPreferences(blocked);
  store.getState().dismiss('spring', true); assert(store.getState().dismissed.has('spring'));
  assert.match(store.getState().notice, /session.*unavailable/); store.getState().restore();
  assert.equal(store.getState().hidden.size, 0); assert.match(store.getState().notice, /session/);
});

test('a failed durable write is retried when storage becomes available', () => {
  const storage = memory();let blocked = true, attempts = 0;
  const port = {...storage,setItem(key:string,value:string){attempts++;if(blocked)throw new Error('blocked');storage.setItem(key,value);}};
  const store = createHelpPreferences(port);store.getState().dismiss('spring',true);
  assert.match(store.getState().notice,/session/);assert.equal(attempts,1);
  blocked=false;store.getState().show();store.getState().dismiss('spring',true);
  assert.equal(attempts,2);assert.equal(store.getState().notice,'');assert(createHelpPreferences(storage).getState().hidden.has('spring'));
});

test('a failed restore does not pretend the durable suppression was removed', () => {
  const storage=memory({[HELP_PREFERENCE_KEY]:'["spring"]'});
  const store=createHelpPreferences({...storage,removeItem(){throw new Error('blocked');}});
  store.getState().restore();assert.match(store.getState().notice,/session/);
  store.getState().dismiss('spring',false);assert.equal(createHelpPreferences(storage).getState().hidden.size,0);
});

test('the same guidance contract covers all create tools, selection, pan and simulation', () => {
  for (const topic of ['spring', 'damper', 'torsion', 'force-sensor', 'outline', 'rectangle', 'circle', 'ngon', 'trim', 'mirror', 'slider', 'collider', 'tracer', 'image', 'joints'] as const) {
    assert.equal(helpTopic('create', 'joint', topic), topic); assert(helpTopics[topic].text.length > 40);
  }
  assert.equal(helpTopic('simulate', 'joint', 'torsion'), 'simulate');
  assert.equal(helpTopic('create', 'select', 'spring'), 'select');
  assert.equal(helpTopic('create', 'pan', 'spring'), 'pan');
  assert.match(helpTopics['force-sensor'].text, /does not apply a force/);
});
