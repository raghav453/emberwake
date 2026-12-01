// Emberwake's own front end and field-desk layout. Rendering quality is unchanged.
export const ARCHIVE_CSS = /* css */ `
.ew-archive-mark { width: 92px; height: 92px; overflow: visible; }
.ew-orbit { fill: none; stroke: #b8a486; stroke-width: .85; opacity: .72; }
.ew-lens-mark { fill: rgba(125,200,174,.12); stroke: #96cfb9; stroke-width: 1.15; }
.ew-loading { background: #081316; overflow: hidden; }
.ew-load-image { position: absolute; width: 100%; height: 100%; object-fit: cover; object-position: 73% 50%; opacity: .78; }
.ew-load-shade { position: absolute; inset: 0; background: linear-gradient(90deg,#071114 0%,rgba(7,17,20,.9) 26%,rgba(7,17,20,.2) 68%,rgba(7,17,20,.28)),linear-gradient(0deg,#071114 0%,transparent 30%); }
.ew-load-header,.ew-load-footer { position: absolute; left: 4%; right: 4%; display: flex; justify-content: space-between; gap: 24px; font: 10px/1.5 var(--tp-sans); letter-spacing: .16em; text-transform: uppercase; color: #a8b6ac; }
.ew-load-header { top: 4%; padding-bottom: 19px; border-bottom: 1px solid rgba(174,181,156,.2); }
.ew-load-footer { bottom: 4%; letter-spacing: .03em; text-transform: none; font-size: 10px; }
.ew-load-copy { position: absolute; top: 49%; left: 8%; width: 44%; max-width: 660px; transform: translateY(-50%); }
.ew-load-copy .ew-archive-mark { margin: 0 0 26px -9px; }
.ew-load-over { font: 10px var(--tp-sans); letter-spacing: .28em; color: #d5b384; }
#ui.tp .ew-load-copy h1 { margin: 16px 0 8px; font: 500 clamp(46px,6.5vw,100px)/.95 var(--tp-display); letter-spacing: -.03em; color: #f0e5d1; }
#ui.tp .ew-load-subtitle { font: italic 26px var(--tp-display); color: #d5b384; }
#ui.tp .ew-load-line { margin-top: 25px; font: 13px/1.8 var(--tp-sans); color: #b3c1b4; }
.ew-load-progress { margin-top: 35px; max-width: 410px; }
.ew-load-progress-top { display: flex; justify-content: space-between; align-items: center; font: 11px var(--tp-sans); color: #c1cec1; }
.ew-load-number { font-size: 27px; font-variant-numeric: tabular-nums; color: #d5b384; margin-right: 4px; }
.ew-load-progress-top small { font-size: 11px; color: #889b91; }
.ew-load-track { height: 2px; background: rgba(167,190,171,.23); margin-top: 14px; }
.ew-load-track i { width: 100%; height: 100%; background: #b8aa7d; transform: scaleX(0); transform-origin: left; transition: transform .45s ease; }
.ew-load-fragments { display: grid; grid-template-columns: 1fr 1fr; gap: 13px 22px; margin-top: 26px; max-width: 410px; font: 10px var(--tp-sans); color: #93aa9c; }
.ew-load-fragments span { display: flex; gap: 13px; }
.ew-load-fragments b { color: #c7b28d; font-size: 9px; letter-spacing: .12em; }
/* The main menu is a masthead over the new archive, with a separate bottom navigation. */
.tp-title::before { background: linear-gradient(0deg,rgba(4,13,15,.88) 0%,rgba(4,13,15,.05) 45%,rgba(4,13,15,.53) 100%); }
.tp-title .tp-menu-col { inset: 0; display: block; }
.tp-title .ew-masthead { position: absolute; left: 0; right: 0; top: 7%; align-items: center; text-align: center; }
.ew-title-over { font: 10px var(--tp-sans); letter-spacing: .29em; text-transform: uppercase; color: #d9c2a1; }
.ew-title-mark { width: 49px; height: 49px; margin: 15px 0 10px; }
.tp-title .tp-wordmark { font-size: clamp(50px,7vw,100px); letter-spacing: .045em; text-transform: none; }
.tp-title .ew-title-sub { margin-top: 10px; font-size: 25px; }
.tp-title .ew-title-description { margin-top: 14px !important; color: #d3ddd1; font-size: 11px; max-width: none; text-shadow: var(--tp-shadow); }
.tp-title .tp-menu { position: absolute; left: 50%; bottom: 10%; transform: translateX(-50%); margin: 0; flex-direction: row; align-items: center; gap: 35px; }
.tp-title .tp-menu-item { font-family: var(--tp-sans); font-size: 11px; text-transform: uppercase; letter-spacing: .16em; padding: 11px 0; }
.tp-title .tp-menu-item:first-child { padding: 16px 30px; border: 1px solid #d1ba91; background: rgba(4,13,15,.42); color: #f5dfbb; }
.tp-title .tp-menu-item.is-sel { padding-left: 0; }
.tp-title .tp-menu-item:first-child.is-sel { padding-left: 30px; }
.tp-title .tp-menu-item::before { display: none; }
.ew-title-credit { position: absolute; left: 4%; bottom: 4%; font: 10px/1.6 var(--tp-sans); color: #b4c3b5; text-shadow: var(--tp-shadow); }
.tp-title.has-pane .ew-masthead { opacity: .3; }
.tp-title .tp-pane-host { left: 25%; right: 25%; }
/* Field HUD: current lead on the right, field kit on the left, heading below. */
.tp-hud .tp-obj { left: auto; right: 28px; top: 28px; max-width: 300px; padding: 16px 20px; border-right: 2px solid #bbaa80; background: linear-gradient(90deg,transparent,rgba(5,17,18,.75)); text-align: right; }
.ew-objective-kicker { font: 9px var(--tp-sans); letter-spacing: .22em; color: #98b5a5; margin-bottom: 9px; }
.tp-hud .tp-obj-title { color: #e2cba5; letter-spacing: .09em; font-size: 11px; }
.tp-hud .tp-obj-text { font: 12px/1.7 var(--tp-sans); margin-top: 8px; color: #e0e8da; }
.tp-hud .tp-obj-primes { justify-content: flex-end; }
.tp-hud .tp-compass { top: auto; bottom: 26px; width: clamp(280px,32vw,490px); height: 42px; border-top: 1px solid rgba(158,179,151,.4); background: linear-gradient(0deg,rgba(3,13,16,.65),transparent); }
.tp-hud .tp-belt { left: 28px; bottom: 34px; transform: none; gap: 9px; }
.tp-hud .tp-slot { width: 48px; height: 58px; border: 1px solid rgba(169,187,159,.2); background: rgba(6,17,17,.7); }
.tp-hud .tp-slot.is-sel { border-color: #c7aa76; }
.tp-hud .tp-belt-name { left: 28px; bottom: 102px; transform: none; font-size: 17px; }
.tp-hud .tp-health { left: auto; right: 30px; bottom: 35px; transform: none; width: 150px; height: 4px; opacity: 1; }
.tp-health::before { content: 'VITALITY'; position: absolute; left: 0; top: -20px; color: #bfceba; font: 9px var(--tp-sans); letter-spacing: .15em; }
.tp-hud .tp-statuses { left: auto; right: 30px; bottom: 165px; transform: none; }
.ew-evidence-tracker { left: auto; right: 30px; bottom: 130px; font-size: 9px; color: #c7d5c3; }
.ew-lens-status { position: absolute; right: 30px; bottom: 91px; text-align: right; color: #a5c9b8; font: 10px/1.6 var(--tp-sans); text-shadow: var(--tp-shadow); opacity: 0; }
.ew-lens-status.is-on { opacity: 1; }
.ew-lens-status b { display: block; font-weight: 500; letter-spacing: .14em; color: #d5c19c; }
.tp-hud .tp-hint { bottom: 115px; max-width: 560px; font: 12px/1.7 var(--tp-sans); padding: 9px 18px; background: rgba(3,14,16,.68); border-left: 1px solid #acb59c; }
.tp-cards { display: block; }
.tp-card { left: 28px; right: auto; top: 32px; bottom: auto; transform: none; text-align: left; max-width: 410px; }
.tp-card .tp-card-over { font-size: 9px; }
.tp-card .tp-card-name { font-size: 28px; letter-spacing: .02em; margin-right: 0; text-transform: none; animation: none; }
.tp-card .tp-card-sub { font-size: 16px; margin-top: 9px; }
/* The notebook becomes a field desk with navigation and labelled working surfaces. */
.tp-book.ew-desk { display: grid; grid-template-columns: 200px minmax(0,1fr); padding: 0; align-items: stretch; background: rgba(6,17,20,.97); }
.ew-desk-sidebar { padding: 45px 26px; border-right: 1px solid #2b403a; background: #0a171b; }
.ew-desk-brand { font: 11px/1.8 var(--tp-sans); text-transform: uppercase; letter-spacing: .19em; color: #c5b38e; margin-bottom: 42px; }
.ew-desk-sidebar .tp-tabs { flex-direction: column; align-items: stretch; gap: 9px; }
.ew-desk-sidebar .tp-tab { text-align: left; font: 11px/1.5 var(--tp-sans); letter-spacing: .09em; text-transform: uppercase; padding: 13px 12px; color: #8ba498; }
.ew-desk-sidebar .tp-tab.is-sel { color: #ebdcc2; background: #172a29; }
.ew-desk-sidebar .tp-tab::after { top: 0; right: auto; bottom: 0; width: 2px; height: 100%; }
.ew-desk-sidebar .tp-tab-sep { display: none; }
.ew-desk-sidebar-note { margin-top: 38px !important; font: 10px/1.8 var(--tp-sans); color: #819b8e; }
.ew-desk-main { min-width: 0; min-height: 0; padding: 35px 4% 22px; display: flex; flex-direction: column; }
.ew-desk-header { flex: none; display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 23px; border-bottom: 1px solid #2b403a; }
.ew-desk-header strong { font: 500 26px var(--tp-display); color: #dfcaa8; }
.ew-desk-header span { font: 9px var(--tp-sans); color: #8ba498; letter-spacing: .13em; text-transform: uppercase; }
.ew-desk .tp-spread { width: 100%; margin: 26px 0 22px; column-gap: 28px; grid-template-columns: minmax(0,.9fr) minmax(0,1.2fr); }
.ew-desk .tp-spread::before { display: none; }
.ew-desk .tp-spread[data-tab='map'] { grid-template-columns: minmax(0,1.25fr) minmax(0,.75fr); }
.ew-desk .tp-page { padding: 24px; background: #101f23; border-top: 1px solid #4e6456; }
.ew-desk .tp-page-r { background: #0d1b20; }
.ew-desk .tp-page-map,.ew-desk .tp-page-chart { padding: 14px; }
.ew-desk .tp-page .tp-h2 { font-size: clamp(23px,2.2vw,34px); }
.ew-desk .tp-page .tp-lead { font-size: 19px; }
.ew-desk .ew-casefile { border: 0; margin-top: 0; padding-top: 0; }
.ew-desk .ew-evidence { padding: 12px 0; margin: 0; border-bottom: 1px solid #283d36; }
.ew-desk .ew-evidence-note { font-size: 11px; }
.ew-desk .tp-book-foot { justify-content: flex-end; }
.tp-brew-panel { background: linear-gradient(90deg,rgba(5,18,18,.1),rgba(5,18,18,.94) 18%); border-left: 1px solid rgba(125,165,139,.25); }
.tp-reader-sheet { background: #122124; border-top: 2px solid #b4a075; }
.tp-pause { background: rgba(5,18,21,.9); }
@media (max-height:700px) { .ew-load-copy .ew-archive-mark { width: 58px; height: 58px; margin-bottom: 16px; } .ew-load-line { margin-top: 16px !important; } .ew-load-progress { margin-top: 22px; } .ew-load-fragments { margin-top: 18px; } .ew-masthead { top: 5% !important; } .ew-desk-sidebar { padding-top: 25px; } .ew-desk-brand { margin-bottom: 23px; } .ew-desk-main { padding-top: 22px; } .ew-desk-header { padding-bottom: 15px; } }
@media (max-width:1000px) { .ew-load-copy { left: 6%; width: 48%; } .ew-load-fragments { font-size: 9px; } .ew-load-copy h1 { font-size: 62px !important; } .tp-title .tp-menu { gap: 22px; } .tp-book.ew-desk { grid-template-columns: 156px minmax(0,1fr); } .ew-desk-sidebar { padding-left: 16px; padding-right: 16px; } .ew-desk .tp-page { padding: 16px; } .ew-desk .tp-spread { column-gap: 15px; } .tp-hud .tp-obj { max-width: 235px; padding: 12px; } .tp-hud .tp-slot { width: 37px; height: 49px; } .tp-hud .tp-belt { gap: 5px; } .ew-desk-header span { display: none; } }
@media (max-width:650px) { .ew-load-copy { width: 86%; } .ew-load-header span:last-child,.ew-load-footer span:last-child { display: none; } .ew-load-shade { background: rgba(4,15,19,.75); } .ew-load-image { opacity: .45; } .tp-title .tp-menu { flex-wrap: wrap; justify-content: center; width: 88%; gap: 13px 20px; } .ew-title-credit { max-width: 60%; } }
`;
