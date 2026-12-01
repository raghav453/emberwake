import assert from 'node:assert/strict';import {startServer} from './dev-server.mjs';import {launch} from './pw.mjs';
const {server,url}=await startServer(0);const {browser,page}=await launch({width:1280,height:720});
try{
 await page.addInitScript(()=>localStorage.setItem('emberwake.settings.v1',JSON.stringify({quality:'high',renderScale:1,autoQuality:true})));
 await page.goto(url+'/?still=1&dev=1');await page.waitForFunction(()=>window.DONE,null,{timeout:180000});
 assert.ok(await page.evaluate(()=>TP.game.settings.quality==='high'&&TP.game.settings.renderScale===1&&!TP.game.settings.autoQuality));
 assert.ok(await page.evaluate(()=>{TP.game.actions.setSetting('autoQuality',true);return !TP.game.settings.autoQuality;}));
 console.log('PASS legacy settings and setting changes cannot re-enable automatic quality reduction.');
 assert.ok(await page.evaluate(()=>{const g=TP.game,before={...g.engine.q},size=[g.engine.w,g.engine.h];g.actions.setSetting('quality','performance');return ['scale','pixels','detail'].every(k=>g.engine.q[k]===before[k])&&g.engine.w===size[0]&&g.engine.h===size[1]&&!g.engine.q.vol&&!g.engine.q.reflect&&g.settings.renderScale===1&&g.engine.post.fxaa;}));
 console.log('PASS optional Performance mode preserves full resolution and model detail, with explicit lighter scenery and effects.');
}finally{await browser.close();server.close();}
