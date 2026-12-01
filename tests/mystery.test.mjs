import test from 'node:test';
import assert from 'node:assert/strict';
import { createState, upgradeLegacyArrival } from '../src/game/state.js';
import { MYSTERY, ENDINGS, evidenceFound, canConclude, chooseConclusion } from '../src/game/mystery.js';
import { Quests } from '../src/game/quests.js';

const clues = state => { for (const echo of MYSTERY.evidence) state.known.lore[echo.id] = true; };
function harness(state) {
  const pages = MYSTERY.evidence.map((e, i) => ({ id: e.id, pos: { x: i * 10, y: 1, z: 0 } }));
  return new Quests({ state, world: { layout: { door: { x: 0, y: 0, z: 0 } }, named: {} }, player: { pos: { x: 100, z: 100 } }, ents: { pages }, bus: { emit() {} }, audio: { sfx() {} }, save() {} });
}

test('the mystery cannot be concluded with only the Stone or only the clues', () => {
  const state = createState(); state.inv.stone = true;
  assert.equal(canConclude(state), false);
  assert.equal(chooseConclusion(state, 'keep'), false);
  clues(state); state.inv.stone = false;
  assert.equal(canConclude(state), false);
  assert.equal(state.mystery.ending, null);
});

test('both endings require four clues and a Stone, and survive a saved-state round trip', () => {
  for (const id of Object.keys(ENDINGS)) {
    const state = createState(); clues(state); state.inv.stone = true; state.campaign.beaconSolved = true;
    assert.equal(chooseConclusion(state, id), true);
    assert.equal(JSON.parse(JSON.stringify(state)).mystery.ending, id);
    state.world.athanor = 2;
    assert.equal(chooseConclusion(state, id), false);
  }
});

test('invalid ending identifiers cannot be written into a valid campaign', () => {
  const state = createState(); clues(state); state.inv.stone = true;
  for (const id of ['unknown', 'constructor', '__proto__']) assert.equal(chooseConclusion(state, id), false);
  assert.equal(state.mystery.ending, null);
});

test('recovering all Primes leads to the missing clues before the Great Work', () => {
  const state = createState(); state.quest.stage = 'primes';
  state.inv.primes = { salt: true, mercury: true, sulfur: true };
  state.known.lore.letter = true;
  const quests = harness(state); quests.check(true);
  assert.equal(state.quest.stage, 'truth');
  assert.equal(quests.targets().length, 3);
  assert.ok(quests.targets().every(t => t.id !== 'echo:letter'));
  clues(state); quests.check(true);
  assert.equal(state.quest.stage, 'opus');
});

test('read recipe pages do not count as mystery evidence', () => {
  const state = createState(); state.known.lore.flame = true; state.known.lore.stillness = true;
  assert.equal(evidenceFound(state).length, 0);
});

test('the new arrival requires recovering the lens before the original journey starts', () => {
  const state = createState(); const quests = harness(state);
  quests.check(true); assert.equal(state.quest.stage, 'arrival');
  state.mystery.lens = true; quests.check(true); assert.equal(state.quest.stage, 'arrive');
  assert.equal(JSON.parse(JSON.stringify(state)).mystery.lens, true);
});

test('legacy early saves enter the new Archive while retaining read clues', () => {
  const state = createState(); state.quest.stage = 'letter'; state.known.lore.letter = true;
  upgradeLegacyArrival(state, { mystery: { ending: null } }, { x: 78, y: 3, z: 205 });
  assert.equal(state.quest.stage, 'arrival'); assert.equal(state.known.lore.letter, true);
  assert.equal(state.player.x, 78); assert.equal(state.player.z, 205);
});

test('legacy advanced saves gain the lens without losing their position or quest progress', () => {
  const state = createState(); state.quest.stage = 'primes'; state.player.x = -200;
  upgradeLegacyArrival(state, { mystery: { ending: null } }, { x: 78, y: 3, z: 205 });
  assert.equal(state.quest.stage, 'primes'); assert.equal(state.player.x, -200); assert.equal(state.mystery.lens, true);
});
