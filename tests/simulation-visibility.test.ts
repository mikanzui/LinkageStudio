import assert from 'node:assert/strict';
import test from 'node:test';
import { resetRuntimeForDocument, useSimulationStore as simulation } from '../src/store/simulation-store';

test('only automatic background suspension resumes, without resetting simulation time', () => {
  simulation.getState().reset(); simulation.getState().play(); simulation.getState().advanceTime(37);
  simulation.getState().suspendForBackground();
  assert.equal(simulation.getState().isPlaying, false); assert.equal(simulation.getState().backgroundSuspended, true);
  simulation.getState().suspendForBackground(); simulation.getState().resumeFromBackground();
  assert.equal(simulation.getState().isPlaying, true); assert.equal(simulation.getState().backgroundSuspended, false);
  assert.equal(simulation.getState().time, 37);
});

test('manual pause never acquires automatic-resume intent', () => {
  simulation.getState().reset(); simulation.getState().play(); simulation.getState().pause();
  simulation.getState().suspendForBackground(); simulation.getState().resumeFromBackground();
  assert.equal(simulation.getState().isPlaying, false); assert.equal(simulation.getState().backgroundSuspended, false);
});

test('an explicit pause cancels an already suspended automatic resume', () => {
  simulation.getState().reset(); simulation.getState().play(); simulation.getState().suspendForBackground();
  simulation.getState().pause(); simulation.getState().resumeFromBackground();
  assert.equal(simulation.getState().isPlaying, false);
});

test('a solver error cannot be resumed by a focus event', () => {
  simulation.getState().reset(); simulation.getState().play(); simulation.getState().suspendForBackground();
  simulation.setState({ stepError: 'Constraint error' }); simulation.getState().resumeFromBackground();
  assert.equal(simulation.getState().isPlaying, false); assert.equal(simulation.getState().backgroundSuspended, false);
  assert.equal(simulation.getState().stepError, 'Constraint error');
  simulation.getState().suspendForBackground(); simulation.getState().resumeFromBackground();
  assert.equal(simulation.getState().isPlaying, false);
});

for (const boundary of ['reset','document'] as const) test(`${boundary} discards stale background-resume intent`, () => {
  simulation.getState().reset(); simulation.getState().play(); simulation.getState().suspendForBackground();
  if (boundary === 'reset') simulation.getState().reset(); else resetRuntimeForDocument();
  simulation.getState().resumeFromBackground(); assert.equal(simulation.getState().isPlaying, false);
  assert.equal(simulation.getState().backgroundSuspended, false);
});

test('manual play clears background suspension and the error, and duplicate focus is inert', () => {
  simulation.getState().reset(); simulation.getState().play(); simulation.getState().suspendForBackground();
  simulation.setState({ stepError: 'Old error' }); simulation.getState().play();
  assert.equal(simulation.getState().backgroundSuspended, false); assert.equal(simulation.getState().stepError, null);
  simulation.getState().pause(); simulation.getState().resumeFromBackground(); simulation.getState().resumeFromBackground();
  assert.equal(simulation.getState().isPlaying, false);
});
