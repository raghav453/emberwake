import { h, setText, setClass, actionsOf } from './dom.js';
import { MYSTERY, ENDINGS, evidenceFound } from '../game/mystery.js';
import { SEALS, beaconAnswer, campaignHint } from '../game/campaign-data.js';

// Original vector illustrations: the same coastal silhouette, seen at three moments.
// Inline SVG keeps the prologue crisp and entirely local, without an image service.
export function storyArt(scene = 'signal') {
  const isReturn = scene === 'return', isTruth = scene === 'truth';
  const light = isTruth ? '#a2d2c3' : '#e2af6d';
  const trees = [56, 142, 196, 752, 812, 895].map((x, i) => `<path d="M${x} 690V${440 + (i % 3) * 34}m0 115-28-42m28 6 34-51m-34 9-17-39"/>`).join('');
  const stars = Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 173 + 71) % 940}" cy="${35 + (i * 57) % 320}" r="${i % 3 === 0 ? 1.4 : .7}"/>`).join('');
  const rays = isTruth ? '<path d="M554 164 792 38M554 164 278 40M554 164V20" stroke="#93c4b5" stroke-opacity=".22" stroke-width="1"/>' : '';
  const boat = isReturn ? '<g transform="translate(242 668)"><path d="M-65 0h140l-22 24H-42Z" fill="#080f14"/><path d="M7-73V4M7-73 42-16H7" stroke="#b9b8a5" stroke-opacity=".45" fill="#121e24"/><path d="M-88 34H88" stroke="#83a5a2" stroke-opacity=".2"/></g>' : '';
  return h('div', { class: 'ew-illustration', html: `<svg viewBox="0 0 960 800" role="img" aria-label="${isReturn ? 'A small boat approaching the ruined beacon of Veyr' : isTruth ? 'Four memory fragments surrounding a newly awakened beacon' : 'The dark beacon above an abandoned island'}"><defs><linearGradient id="ew-sky-${scene}" x2="0" y2="1"><stop stop-color="#0b1820"/><stop offset=".7" stop-color="#23403f"/><stop offset="1" stop-color="#3d4a43"/></linearGradient><radialGradient id="ew-halo-${scene}"><stop stop-color="${light}" stop-opacity=".28"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient><linearGradient id="ew-sea-${scene}" x2="0" y2="1"><stop stop-color="#203b3b"/><stop offset="1" stop-color="#070d13"/></linearGradient></defs><rect width="960" height="800" fill="url(#ew-sky-${scene})"/><g fill="#d1d4bd" opacity=".4">${stars}</g><circle cx="718" cy="178" r="58" fill="#a0b8aa" opacity=".15"/><circle cx="740" cy="162" r="57" fill="#12242a"/><circle cx="554" cy="164" r="${isTruth ? '205' : '130'}" fill="url(#ew-halo-${scene})"/>${rays}<path d="M0 430 89 355 191 405 268 322 334 383 417 310 520 384 630 326 729 379 832 333 960 423V680H0Z" fill="#182d2e"/><path d="M0 541 174 476 292 505 411 394 521 344 646 410 734 493 845 457 960 505V800H0Z" fill="#101e23"/><path d="M420 487 488 330 642 331 724 505 706 567H401Z" fill="#0a151b"/><g fill="#102126" stroke="#7b8d7b" stroke-opacity=".27"><path d="M518 399V209l36-51 34 51v190Z"/><path d="M504 215h100v-21H504Z"/><path d="M541 198v-37h27v37Z" fill="${isTruth ? light : '#263a38'}"/><path d="M510 209 554 126 599 209Z" fill="#0b141a"/><path d="M468 454V345l23-43 26 43v109M590 454V345l24-43 26 43v109"/><path d="M509 461v-83q44-62 88 0v83Z" fill="#071116"/></g><path d="M555 458 570 491 528 539 545 577 420 640" fill="none" stroke="#6f7770" stroke-opacity=".3" stroke-width="7"/><g stroke="#080f15" fill="none" stroke-width="9" stroke-linecap="square">${trees}</g><path d="M0 650q135-22 245 0t240 1 235-4 240 4v149H0Z" fill="url(#ew-sea-${scene})"/><g stroke="#73908b" stroke-opacity=".14" fill="none"><path d="M0 697h150m36 0h241m60 0h302M35 735h244m39 0h308m60 0h238M135 774h179m70 0h391"/></g>${boat}${isTruth ? `<g fill="${light}" stroke="${light}" opacity=".75"><path d="m368 281 5 10-5 10-5-10Zm326 17 5 10-5 10-5-10ZM424 101l5 10-5 10-5-10Zm212 1 5 10-5 10-5-10Z"/></g>` : ''}<g fill="${light}" opacity=".6"><circle cx="550" cy="399" r="2"/><circle cx="449" cy="530" r="1.5"/><circle cx="469" cy="552" r="1"/></g></svg>` });
}

export function createCampaign(game) {
  const A = actionsOf(game);
  const artHost = h('div', { class: 'ew-story-art' });
  const over = h('div', { class: 'ew-eyebrow' });
  const title = h('h2', { class: 'ew-story-title' });
  const prose = h('p', { class: 'ew-story-prose' });
  const note = h('p', { class: 'ew-story-note' });
  const progress = h('div', { class: 'ew-story-progress', 'aria-label': 'Prologue progress' });
  const next = h('button', { class: 'ew-primary', type: 'button' });
  const back = h('button', { class: 'ew-secondary', type: 'button', text: 'Back' });
  const skip = h('button', { class: 'ew-skip', type: 'button', text: 'Skip prologue' });
  const controls = h('p', { class: 'ew-story-controls', text: 'WASD · Move     E · Interact     R · Echo sight     Tab · Investigation desk' });
  const story = h('section', { class: 'tp-layer ew-story', 'aria-label': 'Emberwake prologue' }, artHost,
    h('div', { class: 'ew-story-copy', 'aria-live': 'polite' }, h('span', { class: 'ew-small-brand', text: 'Emberwake / Echoes of Veyr' }), over, title, prose, note, progress, h('div', { class: 'ew-story-actions' }, next, back), controls), skip);
  let page = 0;
  function paint() {
    const chapter = MYSTERY.prologue[page];
    setText(over, chapter.over); setText(title, chapter.title); setText(prose, chapter.text); setText(note, chapter.note);
    setText(next, page === 2 ? 'Enter Veyr  →' : 'Continue  →');
    controls.hidden = page !== 2;
    progress.replaceChildren(...MYSTERY.prologue.map((_, i) => h('span', { class: i <= page ? 'is-read' : '', text: `0${i + 1}` })));
    artHost.replaceChildren(storyArt(chapter.scene));
    story.dataset.chapter = String(page + 1);
  }
  function advance() { if (page === 2) A.startJourney(); else { page++; paint(); } }
  function previous() { if (page === 0) A.cancelPrologue(); else { page--; paint(); } }
  next.addEventListener('click', advance); back.addEventListener('click', previous); skip.addEventListener('click', () => A.startJourney());

  const choice = h('section', { class: 'tp-layer ew-choice', 'aria-label': 'Choose the fate of Veyr' },
    h('div', { class: 'ew-choice-inner' }, h('div', { class: 'ew-eyebrow', text: 'Four echoes · One choice' }),
      h('h2', { class: 'ew-story-title', text: 'What should the light keep?' }),
      h('p', { class: 'ew-story-prose', text: 'You know what Eira hid. The Stone is warm in your hand. For the first time, the choice belongs to someone who knows the truth.' }),
      h('div', { class: 'ew-endings' }, Object.entries(ENDINGS).map(([id, ending], i) => h('button', { type: 'button', class: 'ew-ending-option', 'data-ending': id, on: { click: () => A.chooseEnding(id) } },
        h('span', { class: 'ew-eyebrow', text: `0${i + 1} / ${ending.name}` }), h('strong', { text: ending.label }), h('span', { class: 'ew-ending-desc', text: ending.description })))),
      h('button', { class: 'ew-secondary', type: 'button', text: 'Not yet. Return to the island.', on: { click: () => A.cancelEnding() } })));

  const tracker = h('div', { class: 'ew-evidence-tracker', 'aria-live': 'polite' });
  const decisionOver=h('div',{class:'ew-eyebrow'}), decisionTitle=h('h2',{class:'ew-story-title'}), decisionText=h('p',{class:'ew-story-prose'}), decisionOptions=h('div',{class:'ew-endings'});
  const decision=h('section',{class:'tp-layer ew-choice ew-decision','aria-label':'Choose a memory'},h('div',{class:'ew-choice-inner'},decisionOver,decisionTitle,decisionText,decisionOptions,h('button',{class:'ew-secondary',text:'Return to the island',on:{click:()=>A.cancelMemory()}})));
  const memoryText=h('div',{class:'ew-memory-caption','aria-live':'polite'});
  let decisionShown=null;
  const lensLabel = h('b');
  const lensDetail = h('span');
  const lensStatus = h('div', { class: 'ew-lens-status', 'aria-live': 'polite' }, lensLabel, lensDetail);
  let count = -1, mode = null;
  function update() {
    const m = game.state.mode;
    const d = game.hud.decision;
    if(d && d !== decisionShown) {
      decisionShown=d;setText(decisionOver,d.over);setText(decisionTitle,d.title);setText(decisionText,d.text);
      decisionOptions.replaceChildren(...d.options.map((o,i)=>h('button',{type:'button',class:'ew-ending-option',on:{click:()=>A.chooseMemory(o.id)}},h('span',{class:'ew-eyebrow',text:'0'+(i+1)}),h('strong',{text:o.label}),h('span',{class:'ew-ending-desc',text:o.text}))));
    }
    if (m !== mode) {
      if (m === 'story') { page = 0; paint(); }
      mode = m;
    }
    const found = evidenceFound(game.state).length;
    if (found !== count) { count = found; setText(tracker, `THE KEEPER’S ECHOES   ${found} / 4`); }
    setClass(tracker, 'is-on', m === 'play' && !game.reading);
    const owned = !!game.state.mystery?.lens, echo = game.hud.echo;
    setText(lensLabel, owned ? (echo?.active ? 'R / ECHO SIGHT ACTIVE' : 'R / MEMORY LENS READY') : 'THE MEMORY LENS');
    setText(lensDetail, !owned ? 'Recover it at the Silent Archive' : echo?.name ? `${echo.name} · ${Math.round(echo.dist)} m` : 'Reveal the past · G recalls your sanctuary');
    setClass(lensStatus, 'is-on', m === 'play' && !game.reading);
    setText(memoryText,game.hud.memoryText||'');setClass(memoryText,'is-on',m==='play' && !!game.hud.memoryText && !game.reading);
  }
  paint(); update();
  return { story, choice, decision, memoryText, tracker, lensStatus, update, key(e) {
    if (e.repeat) return true;
    if (game.state.mode === 'story') {
      if (['Enter', 'NumpadEnter', 'Space', 'ArrowRight'].includes(e.code)) advance();
      else if (e.code === 'ArrowLeft') previous();
      else if (e.code === 'Escape') A.cancelPrologue();
    } else if (game.state.mode === 'decision') {
      if (e.code === 'Digit1') A.chooseMemory(game.hud.decision.options[0].id);
      else if (e.code === 'Digit2') A.chooseMemory(game.hud.decision.options[1].id);
      else if (e.code === 'Escape') A.cancelMemory();
    } else if (game.state.mode === 'choice') {
      if (e.code === 'Digit1') A.chooseEnding('keep');
      else if (e.code === 'Digit2') A.chooseEnding('release');
      else if (e.code === 'Escape') A.cancelEnding();
    }
    return true;
  } };
}

export function evidenceJournal(state) {
  const c=state.campaign;
  return h('div', { class: 'ew-casefile' }, h('div', { class: 'tp-label', text: 'The keeper’s echoes' }),
    MYSTERY.evidence.map((e) => h('div', { class: 'ew-evidence' + (state.known.lore[e.id] ? ' is-found' : '') },
      h('span', { class: 'ew-evidence-mark', text: state.known.lore[e.id] ? '◆' : '◇' }), h('div', null,
        h('div', { class: 'tp-small', text: e.name }), h('p', { class: 'ew-evidence-note', text: state.known.lore[e.id] ? e.finding : e.hint })))),
    c ? h('div',{class:'ew-memory-notebook'},h('div',{class:'tp-label',text:'Reconstruction notes'}),h('p',{class:'ew-evidence-note',text:campaignHint(state)}),
      c.seen.archive ? h('p',{class:'ew-evidence-note',text:'Archive sky · Crescent / High tide / Ember.'}):null,
      c.archiveChoice ? h('p',{class:'ew-evidence-note',text:'Archive · '+(c.archiveChoice==='names'?'The witnesses returned.':'The sanctuary lamps returned.')}):null,
      c.libraryChoice ? h('p',{class:'ew-evidence-note',text:'Ledger · '+(c.libraryChoice==='truth'?'The confession is public.':'Eira’s vow remains.')+' Beacon order · '+beaconAnswer(c).map(i=>SEALS[i]).join(' → ')}):null):null,
    h('p', { class: 'ew-evidence-note', text: state.mystery?.ending ? `Your conclusion: ${ENDINGS[state.mystery.ending]?.name || 'Unwritten'}.` : 'Restore the three places. The Stone forms from their memories.' }));
}
