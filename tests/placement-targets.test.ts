import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickSpringAnchor, pivotLinks, torsionLeg, createTorsionCandidate } from '../src/interaction/placement-targets';
import type { Joint, Link } from '../src/types';

const joints: Record<string, Joint> = Object.fromEntries([['a',0,0],['b',100,0],['c',0,100]].map(([id,x,y]) => [id, { id, position:{x,y}, type:'revolute', connectedLinkIds:[] }])) as Record<string, Joint>;
const links: Record<string, Link> = { ab:{id:'ab',jointIds:['a','b'],restLength:100,mass:1}, ac:{id:'ac',jointIds:['a','c'],restLength:100,mass:1} };
test('preview and commit picking distinguish joints, snapped link fractions and fixed world points', () => {
  const before = structuredClone({joints,links});
  assert.deepEqual(pickSpringAnchor({x:1,y:1},joints,links,1,10),{type:'joint',jointId:'a'});
  assert.deepEqual(pickSpringAnchor({x:36,y:2},joints,links,1,4),{type:'link',linkId:'ab',t:.25});
  assert.deepEqual(pickSpringAnchor({x:36,y:2},joints,links,1,10),{type:'link',linkId:'ab',t:.4});
  assert.deepEqual(pickSpringAnchor({x:70,y:70},joints,links,1,10),{type:'world',position:{x:70,y:70}});
  assert.deepEqual({joints,links},before);
});
test('invalid pointer/snap inputs do not create a fixed attachment', () => {
  for(const zoom of [0,-1,NaN,Infinity])assert.equal(pickSpringAnchor({x:1,y:1},joints,links,zoom,10),null);
  for(const divisions of [1,1.5,1001,NaN])assert.equal(pickSpringAnchor({x:1,y:1},joints,links,1,divisions),null);
  assert.equal(pickSpringAnchor({x:NaN,y:1},joints,links,1,10),null);
});
test('torsion candidates exclude hidden links and preserve endpoint order', () => {
  assert.deepEqual(pivotLinks('a',joints,links).map(l=>l.id),['ab','ac']);
  assert.equal(pivotLinks('b',joints,links).length,1);
  assert.deepEqual(torsionLeg('a',links.ab),{type:'link',linkId:'ab',t:0});
  assert.deepEqual(torsionLeg('b',links.ab),{type:'link',linkId:'ab',t:1});
  assert.equal(pivotLinks('a',{...joints,c:{...joints.c,hidden:true}},links).length,1);
});

test('preview and commitment share torsion geometry eligibility and signed rest angle', () => {
  const candidate=createTorsionCandidate('a','ab','ac',joints,links)!;
  assert.equal(candidate.kind,'torsional');assert.equal(candidate.restLength,Math.PI/2);
  assert.equal(createTorsionCandidate('a','ac','ab',joints,links)!.restLength,-Math.PI/2);
  assert.equal(createTorsionCandidate('a','ab','ab',joints,links),null);
  const collapsed={...joints,b:{...joints.b,position:{x:0,y:0}}};
  assert.equal(pivotLinks('a',collapsed,links).length,1);
  assert.equal(createTorsionCandidate('a','ab','ac',collapsed,links),null);
  assert.equal(createTorsionCandidate('c','ab','ac',joints,links),null);
});
