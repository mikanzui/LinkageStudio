import { test } from 'node:test';
import assert from 'node:assert/strict';
import { useEditorStore as editor } from '../src/store/editor-store';
import { useMechanismStore as mechanism } from '../src/store/mechanism-store';
import { handleKeyDown, handleMouseUp } from '../src/interaction/tool-manager';
import { snapshotMechanism } from '../src/core/compile-mechanism';

Object.assign(globalThis,{document:{querySelector:()=>null},HTMLElement:class {}});
for(const partial of [false,true])test('Escape cancels reattachment ownership without model/history changes; partial='+partial,()=>{
  mechanism.getState().clearAll();editor.getState().setMode('create');
  const id=mechanism.getState().addSpring({kind:'linear',anchorA:{type:'world',position:{x:0,y:0}},anchorB:{type:'world',position:{x:100,y:0}},stiffness:150,damping:12,restLength:100,prestressDelta:0});
  editor.getState().setCreateTool('spring');editor.setState({springReattachId:id,springPlacement:partial?{anchorA:{type:'world',position:{x:50,y:50}}}:null});
  const before=snapshotMechanism(mechanism.getState()),history=mechanism.getState().past.length;
  handleKeyDown({key:'Escape',target:null,ctrlKey:false,metaKey:false} as KeyboardEvent);handleMouseUp();
  assert.equal(editor.getState().springPlacement,null);assert.equal(editor.getState().springReattachId,null);
  assert.deepEqual(snapshotMechanism(mechanism.getState()),before);assert.equal(mechanism.getState().past.length,history);
});
