import assert from 'node:assert/strict';import {startServer} from './dev-server.mjs';import {launch} from './pw.mjs';
const {server,url}=await startServer(0);const {browser,page}=await launch({width:1280,height:720});
try{
 await page.addInitScript(()=>localStorage.setItem('emberwake.settings.v1',JSON.stringify({quality:'high',renderScale:1,autoQuality:true})));
 await page.goto(url+'/?still=1&dev=1');await page.waitForFunction(()=>window.DONE,null,{timeout:180000});
 assert.ok(await page.evaluate(()=>TP.game.settings.quality==='high'&&TP.game.settings.renderScale===1&&!TP.game.settings.autoQuality));
 assert.ok(await page.evaluate(()=>{TP.game.actions.setSetting('autoQuality',true);return !TP.game.settings.autoQuality;}));
 console.log('PASS legacy settings and setting changes cannot re-enable automatic quality reduction.');
}finally{await browser.close();server.close();}
