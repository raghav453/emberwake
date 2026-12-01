import { h, s, setText, setStyle } from './dom.js';

export function archiveMark(cls = '') {
  return s('svg', { class: 'ew-archive-mark ' + cls, viewBox: '0 0 160 160', 'aria-hidden': 'true' },
    s('circle', { cx: 80, cy: 80, r: 54, class: 'ew-orbit' }),
    s('ellipse', { cx: 80, cy: 80, rx: 29, ry: 65, transform: 'rotate(35 80 80)', class: 'ew-orbit' }),
    s('ellipse', { cx: 80, cy: 80, rx: 29, ry: 65, transform: 'rotate(-35 80 80)', class: 'ew-orbit' }),
    s('path', { d: 'M80 56 91 80 80 104 69 80Z', class: 'ew-lens-mark' }),
    s('path', { d: 'M80 7v13m0 120v13M7 80h13m120 0h13', class: 'ew-orbit' }));
}

export function createArchiveLoading(game) {
  const progress = h('span', { class: 'ew-load-number', text: '00' });
  const fill = h('i');
  const status = h('span', { text: 'Listening for a lost memory' });
  const path = location.pathname.includes('/dev/') ? '../media/archive-cover.jpg' : 'media/archive-cover.jpg';
  const el = h('section', { class: 'tp-layer tp-loading ew-loading', 'aria-label': 'Preparing Emberwake' },
    h('img', { class: 'ew-load-image', src: path, alt: '' }),
    h('div', { class: 'ew-load-shade' }),
    h('header', { class: 'ew-load-header' }, h('span', { text: 'VEYR / THE SILENT ARCHIVE' }), h('span', { text: 'A DARK-FANTASY MYSTERY' })),
    h('div', { class: 'ew-load-copy' }, archiveMark(), h('div', { class: 'ew-load-over', text: 'EVERY MEMORY LEAVES A TRACE' }),
      h('h1', { text: 'Emberwake' }), h('p', { class: 'ew-load-subtitle', text: 'Echoes of Veyr' }),
      h('p', { class: 'ew-load-line', text: 'The keeper vanished. Her last memory did not.' }),
      h('div', { class: 'ew-load-progress', role: 'progressbar', 'aria-label': 'Island preparation', 'aria-valuemin': 0, 'aria-valuemax': 100 },
        h('div', { class: 'ew-load-progress-top' }, status, h('span', null, progress, h('small', { text: '%' }))), h('div', { class: 'ew-load-track' }, fill)),
      h('div', { class: 'ew-load-fragments' }, ['A summons', 'Stolen names', 'A binding', 'A confession'].map((text, i) => h('span', null, h('b', { text: `0${i + 1}` }), text)))),
    h('footer', { class: 'ew-load-footer' }, h('span', { text: 'Keyboard + mouse · Progress saved on this device' }), h('span', { text: 'Built on Tria Prima · Original foundation by winchxyz' })));
  const bar = el.querySelector('[role="progressbar"]');
  const phases = ['Charting a forgotten island', 'Restoring the Silent Archive', 'Following the keeper’s echoes', 'Opening the first memory'];
  return { el, set(p) {
    p = Math.max(0, Math.min(1, p || 0));
    const n = Math.round(p * 100);
    setText(progress, String(n).padStart(2, '0'));
    setText(status, phases[p < .25 ? 0 : p < .65 ? 1 : p < .94 ? 2 : 3]);
    setStyle(fill, 'transform', `scaleX(${p})`);
    bar.setAttribute('aria-valuenow', String(n));
  } };
}

export function createArchiveTitle(data) {
  return h('div', { class: 'tp-title-head ew-masthead' },
    h('span', { class: 'ew-title-over', text: 'A keeper’s last memory' }),
    archiveMark('ew-title-mark'), h('h1', { class: 'tp-wordmark', text: data.GAME_TITLE }),
    h('p', { class: 'ew-title-sub', text: data.GAME_SUBTITLE }),
    h('p', { class: 'ew-title-description', text: 'Enter the Silent Archive. Follow the lost echoes. Choose what survives.' }));
}
