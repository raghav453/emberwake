// Original Emberwake score: a falling second and a rising fourth, the memory/return motif.
// Reuses Tria Prima's instrument synthesis, written with new melodies, forms and harmonies.
const motif = '3 2 - 5 | 4 - 2 - | 1 - 3 2 | 1 - - -';
const tracks = {
  pad: { inst:'pad', auto:3, lo:49, hi:68, g:.75 },
  lute: { inst:'pluck', bright:.4, pan:-.25, g:.8 },
  viol: { inst:'viol', oct:1, from:.2, pan:.18, g:.55 },
  flute: { inst:'flute', oct:2, from:.4, pan:-.2, g:.45 },
  bell: { inst:'chime', oct:2, pan:.3, g:.7 },
  choir: { inst:'choir', auto:2, from:.65, lo:56, hi:71, g:.7 },
};
function piece(key, mode, bpm, sections, form, wet=.55) { return { key, mode, bpm, beats:4, wet, tracks, sections, form, loop:1 }; }
const A={prog:'1 | 4 | 6 | 5s',pad:true,lute:"R . F T | R F . T | R . F T | R F . T",viol:motif,dyn:'mp'};
const B={prog:'6 | 3 | 4 | 1',pad:true,lute:"R F R' .",flute:'6 5 - 3 | 2 - 4 3 | 2 1 - 5, | 1 - - -',dyn:'mp'};
export const EMBERWAKE_PIECES = {
  title: piece('E3','aeolian',72,{I:{prog:'1 | 1 | 4 | 5s',pad:true,bell:'3 . . . | 2 . . . | 5, . . . | 1 . . .',dyn:'p'},A,B,R:{...A,choir:true,flute:'=viol'}},['I','A','B','R']),
  archive: piece('E3','dorian',66,{I:{prog:'1 | 4',pad:true,lute:'R . F .',dyn:'p'},A:{...A,viol:'. | 3 2 - 5 | 4 - 2 - | 1 - - -'},B:{...B,bell:'3 . . . | 2 . . . | 5 . . . | 1 . . .'}},['I','A','B','A']),
  scriptorium: piece('B2','aeolian',61,{I:{prog:'1 | 6',pad:true,bell:'3 . . . | 2 . . .',dyn:'pp'},A:{...A,lute:'R . . F',viol:'3 - 2 - | 5 - 4 - | 2 - 1 - | 1 - - -',dyn:'p'},B:{...B,flute:'5 . 4 . | 2 - - - | 3 . 2 . | 1 - - -',dyn:'p'}},['I','A','B','A'],.7),
  beacon: piece('E3','aeolian',78,{I:{prog:'1 | 5s',pad:true,bell:'1 . 3 . | 2 . 5 .'},A:{...A,choir:true,bell:'3 . 2 . | 5 . 4 . | 2 . 1 . | 1 . . .'},B:{...B,viol:motif,choir:true}},['I','A','B','A']),
  ending: piece('E3','dorian',72,{I:{prog:'1 | 4',pad:true,bell:'3 . 2 . | 5 . 1 .'},A:{...A,flute:'=viol',choir:true},B:{...B,viol:motif,choir:true},R:{prog:'4 | 1 | 4 | 1',pad:true,viol:'4 - 3 2 | 1 - - - | 3 2 - 5 | 1 - - -',bell:"1' . . .",dyn:'p'}},['I','A','B','R']),
};
