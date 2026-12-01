// Emberwake's original narrative layer. Pure data, shared by gameplay and the UI.
export const MYSTERY = {
  title: 'Emberwake',
  subtitle: 'Echoes of Veyr',
  evidence: [
    { id: 'letter', name: 'The summons', hint: 'Eira’s lens at the Silent Archive', finding: 'Eira asked you to return. The disappearance was planned.' },
    { id: 'gloom', name: 'The stolen names', hint: 'Restore the Archive crown', finding: 'The Hush is made of memories the beacon took from its people.' },
    { id: 'work', name: 'The binding', hint: 'The ledger beyond the lost crossing', finding: 'The three Primes can hold the memories, or give them back.' },
    { id: 'last', name: 'The keeper\'s confession', hint: 'Reconstruct the Beacon Heart’s final night', finding: 'Eira could keep the light, but could no longer choose for everyone.' },
  ],
  prologue: [
    { scene: 'signal', over: 'I · The silence', title: 'The light went out.', text: 'For a hundred years, the beacon of Veyr kept the sea quiet. Three nights ago, its light vanished. Every bell on the mainland rang once.', note: 'Then a letter arrived. In the handwriting of a dead woman.' },
    { scene: 'return', over: 'II · The summons', title: 'You were asked to return.', text: 'Eira Vale taught you to turn ash into flame. You left her island ten years ago. Now her final letter leads you back to an empty shore.', note: '“Find what I hid. Do not relight the beacon until you know what it holds.”' },
    { scene: 'truth', over: 'III · The investigation', title: 'Some things should be remembered.', text: 'See what once stood here. Restore the Archive’s sky, the library’s crossing and the beacon’s final night. Each memory changes the present. Then decide what the light should keep.', note: 'The island will remember your choice.' },
  ],
};

export const ENDINGS = {
  keep: {
    name: 'The Keeper', label: 'Keep the light',
    description: 'Bind the memories into the beacon. Become their guardian, until Veyr is ready to remember.',
    lines: ['You keep the light.', 'The sanctuary lamps wake. A thousand names settle into the warmth of the Stone. Beyond their light, the Hush still waits.', 'Eira is gone. The watch is yours now, and no memory will be taken without a voice.', 'An amber beam rises over Veyr. The watch is yours.'],
  },
  release: {
    name: 'The Witness', label: 'Return the memories',
    description: 'Let the island remember everything. Free the voices, even if their truth changes Veyr forever.',
    lines: ['You return the memories.', 'The Hush breaks into voices. Every abandoned house remembers who lived there.', 'The light becomes a promise, not a prison. You leave Eira\'s letter where anyone can read it.', 'At last, Veyr can tell its own story.'],
  },
};

export function evidenceFound(state) {
  return MYSTERY.evidence.filter((e) => !!state.known.lore[e.id]);
}

export function hasAllEvidence(state) {
  return evidenceFound(state).length === MYSTERY.evidence.length;
}

export function canConclude(state) {
  return !!state.inv.stone && state.world.athanor < 2 && hasAllEvidence(state) && (!state.campaign || state.campaign.beaconSolved);
}

export function chooseConclusion(state, id) {
  if (!Object.hasOwn(ENDINGS, id) || !canConclude(state)) return false;
  state.mystery ||= { ending: null };
  state.mystery.ending = id;
  return true;
}
