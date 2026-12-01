export const CAMPAIGN_CSS = /* css */ `
.ew-memory-caption{position:absolute;left:50%;top:24%;transform:translateX(-50%);font:12px var(--tp-sans);letter-spacing:.22em;color:#b6e5d5;text-shadow:0 2px 14px #000;opacity:0;transition:opacity .3s;white-space:nowrap;pointer-events:none}
.ew-memory-caption.is-on{opacity:1}.ew-memory-notebook{border-top:1px solid var(--tp-line);margin-top:22px;padding-top:18px}
#ui.tp { --tp-ember: #dba45f; --tp-ember-hot: #f1c591; --tp-gloom: #69a59d; }
.tp-title .tp-wordmark { font-size: clamp(44px, 7.5vw, 112px); letter-spacing: .09em; }
.ew-title-sub { margin-top: 15px; font-family: var(--tp-display); font-style: italic; font-size: clamp(21px, 2.1vw, 32px); color: #d1bd9b; }
.ew-title-description { max-width: 29em; margin-top: 20px !important; font: 14px/1.75 var(--tp-sans); color: #aabbb6; }
.ew-title-note { margin-top: 19px !important; font: 10px/1.6 var(--tp-sans); letter-spacing: .17em; text-transform: uppercase; color: #aabbb6; }
.tp-title .tp-menu-col { left: 7%; bottom: 13%; }
.tp-title .tp-sigil-title { width: 85px; margin-bottom: 28px; }
.tp-title .tp-menu { margin-top: 28px; gap: 8px; }
.tp-title .tp-menu-item:first-child { color: #f1c591; }
.ew-small-brand { font: 11px/1.6 var(--tp-sans); letter-spacing: .2em; text-transform: uppercase; color: #91aca2; }
.ew-eyebrow { font: 11px/1.4 var(--tp-sans); letter-spacing: .23em; text-transform: uppercase; color: #dba45f; }
.ew-story, .ew-choice { background: #081217; pointer-events: none; }
.ew-story.is-on, .ew-choice.is-on { pointer-events: auto; }
.ew-story-art { position: absolute; inset: 0 0 0 34%; opacity: .9; }
.ew-illustration, .ew-illustration svg { width: 100%; height: 100%; display: block; }
.ew-illustration svg { object-fit: cover; }
.ew-story::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, #081217 0%, #081217 24%, rgba(8,18,23,.94) 39%, rgba(8,18,23,.22) 68%, transparent 100%); }
.ew-story-copy { position: absolute; z-index: 1; left: 8%; top: 50%; transform: translateY(-50%); width: 41%; max-width: 560px; }
.ew-story-copy .ew-small-brand { display: block; margin-bottom: 60px; }
.ew-story-title { margin: 18px 0 24px; font: 500 clamp(34px, 4.4vw, 68px)/1.03 var(--tp-display); letter-spacing: -.015em; color: #e5dfca; text-wrap: balance; }
#ui.tp .ew-story-prose { font: 15px/1.85 var(--tp-sans); color: #a7bbb4; max-width: 34em; }
#ui.tp .ew-story-note { margin-top: 20px; font: italic 22px/1.45 var(--tp-display); color: #d8b78c; max-width: 26em; }
.ew-story-progress { display: flex; gap: 22px; margin: 32px 0; }
.ew-story-progress span { display: block; border-top: 1px solid #304341; width: 48px; padding-top: 10px; font: 10px var(--tp-sans); letter-spacing: .15em; color: #5f7b74; }
.ew-story-progress .is-read { color: #d9b680; border-color: #d9b680; }
.ew-story-actions { display: flex; align-items: center; gap: 24px; }
#ui.tp .ew-primary { padding: 15px 28px; border: 1px solid #dba45f; color: #f1d3a7; background: rgba(178,119,53,.09); font: 12px var(--tp-sans); letter-spacing: .08em; }
#ui.tp .ew-primary:hover { background: rgba(178,119,53,.22); }
#ui.tp .ew-secondary { padding: 12px 0; font: 12px var(--tp-sans); color: #9bb2a9; }
#ui.tp .ew-secondary:hover { color: #e5dfca; }
#ui.tp .ew-skip { position: absolute; z-index: 2; top: 32px; right: 42px; font: 11px var(--tp-sans); letter-spacing: .08em; color: #b0c1b6; padding: 10px; }
#ui.tp .ew-story-controls { margin-top: 24px; max-width: 33em; font: 10px/1.8 var(--tp-sans); color: #8fa99f; }
.ew-choice { background: radial-gradient(ellipse at 50% 100%, #22352c, #081217 75%); overflow-y: auto; }
.ew-choice-inner { max-width: 950px; margin: auto; padding: clamp(45px, 9vmin, 110px) 7%; text-align: center; }
.ew-choice-inner .ew-story-prose { margin: auto; }
.ew-endings { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin: 38px 0 20px; text-align: left; }
#ui.tp .ew-ending-option { padding: 28px; border-top: 1px solid #587267; border-bottom: 1px solid #253c34; transition: background .2s, border-color .2s; }
#ui.tp .ew-ending-option:hover { background: rgba(192,158,102,.06); border-color: #dba45f; }
.ew-ending-option strong { display: block; margin: 15px 0 12px; font: 500 30px/1.1 var(--tp-display); color: #eee0c7; }
.ew-ending-desc { display: block; font: 13px/1.8 var(--tp-sans); color: #a2b8ac; }
.ew-evidence-tracker { position: absolute; left: var(--hud-m); bottom: calc(var(--hud-m) + 4px); font: 10px var(--tp-sans); letter-spacing: .18em; color: #d6c3a5; text-shadow: var(--tp-shadow); opacity: 0; transition: opacity .4s; }
.ew-evidence-tracker.is-on { opacity: 1; }
.ew-casefile { border-top: 1px solid var(--tp-line); margin-top: 28px; padding-top: 21px; }
.ew-evidence { display: flex; gap: 14px; margin-top: 14px; color: #748d85; }
.ew-evidence.is-found { color: #d2b98d; }
.ew-evidence-mark { padding-top: 3px; font-size: 14px; }
#ui.tp .ew-evidence-note { margin-top: 5px; font: 11px/1.7 var(--tp-sans); color: #95aaa2; }
.ew-credits-link { display: inline-block; margin-top: 18px; color: #d6b787; font: 12px var(--tp-sans); }
@media (max-height: 700px) { .ew-story-copy .ew-small-brand { margin-bottom: 24px; } .ew-story-title { font-size: 42px; margin-bottom: 18px; } #ui.tp .ew-story-prose { font-size: 13px; } #ui.tp .ew-story-note { font-size: 19px; } .ew-story-progress { margin: 22px 0; } .tp-title .tp-sigil-title { width: 55px; margin-bottom: 14px; } .ew-title-description { margin-top: 12px !important; } }
@media (max-width: 1000px) { .ew-story-copy { width: 48%; left: 6%; } .ew-story-art { left: 25%; } .tp-title .tp-menu-col { left: 6%; bottom: 10%; } .ew-title-description { max-width: 25em; font-size: 12px; } }
@media (max-width: 680px) { .ew-story-copy { width: 86%; top: 53%; } .ew-story-art { left: 0; opacity: .28; } .ew-story::after { background: rgba(8,18,23,.65); } .ew-story-title { font-size: 39px; } .ew-endings { grid-template-columns: 1fr; gap: 15px; } .ew-story-copy .ew-small-brand { margin-bottom: 24px; } }
@media (prefers-reduced-motion: reduce) { .tp-layer { transition: none; } .ew-illustration { animation: none; } }
`;
