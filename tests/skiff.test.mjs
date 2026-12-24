import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SKIFF_MOORING, nearSkiff, canDisembark, moveSkiff, canWalkOnFoot, configureShotState } from '../game/src/mechanics.js';
import { onLand } from '../game/src/world.js';

test('boarding requires being within the mooring radius', () => {
  assert.equal(nearSkiff(SKIFF_MOORING, SKIFF_MOORING), true);
  assert.equal(nearSkiff({ x: 373, y: 455 }, SKIFF_MOORING), false);
});

test('disembarking is allowed on an island and refused offshore', () => {
  assert.equal(canDisembark(302, 455, onLand), true);
  assert.equal(canDisembark(700, 350, onLand), false);
});

test('skiff movement crosses open water and stays inside the chart', () => {
  const moved = moveSkiff({ x: 700, y: 350 }, 1, 0, 1);
  assert.deepEqual(moved, { x: 890, y: 350 });
  assert.deepEqual(moveSkiff({ x: 1240, y: 100 }, 1, 0, 1), { x: 1245, y: 100 });
});

test('foot travel keeps the salt road tide-gated and raised trail open', () => {
  assert.equal(canWalkOnFoot(745, 497, true, onLand), true);
  assert.equal(canWalkOnFoot(745, 497, false, onLand), false);
  assert.equal(canWalkOnFoot(515, 351, false, onLand), true);
  assert.equal(canWalkOnFoot(700, 350, false, onLand), false);
});

test('skiff capture is deterministic and places the player aboard in open water', () => {
  const state = { started: false, low: true, tideTime: 0, stage: 0, shards: [false, false, false], sailing: false, skiff: { ...SKIFF_MOORING }, player: { x: 364, y: 435 }, lit: false };
  configureShotState(state, 'skiff');
  assert.equal(state.started, true);
  assert.equal(state.low, true);
  assert.equal(state.stage, 2);
  assert.deepEqual(state.shards, [true, false, false]);
  assert.equal(state.sailing, true);
  assert.deepEqual(state.skiff, { x: 700, y: 350 });
  assert.deepEqual(state.player, state.skiff);
  assert.equal(onLand(state.skiff.x, state.skiff.y), false);
});
