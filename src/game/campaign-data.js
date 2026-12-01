// Emberwake's authored campaign. This module is also the save/logic contract used by QA.
export const DIALS = [
  { name: 'Moon', values: ['New moon', 'Crescent', 'Full moon'], answer: 1 },
  { name: 'Tide', values: ['Ebb', 'Still water', 'High tide'], answer: 2 },
  { name: 'Flame', values: ['Ember', 'Ash', 'Blaze'], answer: 0 },
];
export const SEALS = ['Name', 'Light', 'Promise'];
export const DECISIONS = {
  archive: {
    over: 'I / The Silent Archive', title: 'What deserves to return first?',
    text: 'The crown can hold one memory. A shelter, or the names of those who once gathered here. The other will remain silent until the beacon wakes.',
    options: [
      { id: 'names', label: 'Remember the people', text: 'Restore three witnesses. Their voices will remain in the Archive.' },
      { id: 'shelter', label: 'Restore the sanctuary', text: 'Light the courtyard lamps. Make a refuge for anyone who returns.' },
    ],
  },
  library: {
    over: 'II / The Drowned Scriptorium', title: 'How should Eira be remembered?',
    text: 'She took the island’s memories to calm a murderous sea. She also chose whose grief would disappear. Her ledger can become a public confession, or a promise to repair the harm.',
    options: [
      { id: 'truth', label: 'Open the confession', text: 'Reveal the names she erased. The beacon must hear Name, Light, Promise.' },
      { id: 'mercy', label: 'Keep a promise of repair', text: 'Leave the ledger with her vow. The beacon must hear Promise, Name, Light.' },
    ],
  },
};
export function createCampaignState() {
  return { version: 1, seen: {}, dials: [0, 0, 0], archiveSolved: false, archiveChoice: null,
    bridge: [false, false, false], ledgerRead: false, libraryChoice: null,
    sequence: [], beaconSolved: false, checkpoint: 'archive', visited: { archive: true } };
}
export function campaignStage(st) {
  const c = st.campaign;
  if (st.world.athanor >= 2) return 'done';
  if (!st.mystery.lens) return 'arrival';
  if (!c.archiveSolved) return 'archive';
  if (!c.archiveChoice) return 'archiveChoice';
  if (!c.bridge.every(Boolean)) return 'crossing';
  if (!c.ledgerRead || !c.libraryChoice) return 'ledger';
  if (!c.beaconSolved) return 'beacon';
  return 'stone';
}
export function beaconAnswer(c) { return c.libraryChoice === 'mercy' ? [2, 0, 1] : [0, 1, 2]; }
export function archiveCorrect(c) { return DIALS.every((d, i) => c.dials[i] === d.answer); }
export function campaignReady(st) { return !!st.campaign?.beaconSolved && !!st.inv.stone; }
export function campaignHint(st) {
  const stage = campaignStage(st), c = st.campaign;
  if (stage === 'arrival') return 'WASD to move. E recovers the lens from the pedestal ahead.';
  if (stage === 'archive') return c.seen.archive ? 'Moon: Crescent. Tide: High tide. Flame: Ember. E turns each dial; bind them at the central console.' : 'Press R beneath the Archive’s rings. The past remembers how the three dials were set.';
  if (stage === 'archiveChoice') return 'Return to the central console to choose the memory that will live here.';
  if (stage === 'crossing') return 'Follow the copper waymarks to the Drowned Scriptorium. R reveals each missing bridge; E binds it with Ember.';
  if (stage === 'ledger') return 'Cross the restored bridge and read Eira’s ledger. Choose how her story will be told.';
  if (stage === 'beacon') return 'At the Beacon Heart, press R to hear the final night. Enter the order recorded in your case file.';
  if (stage === 'stone') return 'The Stone has formed. Return to the beacon console and choose the fate of Veyr.';
  return 'Veyr remembers your choices. Explore, brew, or recall a sanctuary with G.';
}
