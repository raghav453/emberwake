import fs from 'node:fs';import {execFileSync} from 'node:child_process';import {startServer} from './dev-server.mjs';import {launch} from './pw.mjs';
const {server,url}=await startServer(0),{browser,page}=await launch({width:1366,height:768});
const reports=[];
try{
 await page.addInitScript(()=>localStorage.clear());
 const old=execFileSync('git',['show','37b2215:dist/game.js'],{maxBuffer:10*1048576});
 const route=/\/dist\/game\.js/;
 const profiles=process.argv.includes('--current')?[['after','/?dev=1&profile=after'],['performance','/?dev=1&q=performance&profile=smooth']]:[['before','/?dev=1&profile=before'],['after','/?dev=1&profile=after'],['performance','/?dev=1&q=performance&profile=smooth']];
 for(const [label,path]of profiles){
  if(label==='before')await page.route(route,r=>r.fulfill({body:old,contentType:'text/javascript',headers:{'Cache-Control':'no-store'}}));else await page.unroute(route);
  const start=Date.now();await page.goto(url+path);await page.waitForFunction(()=>window.DONE,null,{timeout:180000});const loading=(Date.now()-start)/1000;
  await page.getByRole('button',{name:'Begin',exact:true}).click();
  await page.getByRole('button',{name:'Continue  →',exact:true}).click();await page.getByRole('button',{name:'Continue  →',exact:true}).click();await page.getByRole('button',{name:'Enter Veyr  →',exact:true}).click();
  await page.waitForTimeout(2500);await page.keyboard.press('Space');await page.waitForFunction(()=>TP.game.state.mode==='play');await page.waitForTimeout(1000);
  const before=await page.evaluate(()=>TP.game.player.pos.z);
  await page.keyboard.down('KeyW');await page.waitForTimeout(1000);await page.keyboard.up('KeyW');
  const travel=await page.evaluate(start=>start-TP.game.player.pos.z,before);
  await page.waitForTimeout(2000);
  const result=await page.evaluate(()=>({mode:TP.game.state.mode,pointerLocked:!!document.pointerLockElement,fps:TP.engine.stats.fps,frameMs:TP.engine.stats.ms,calls:TP.engine.stats.calls,triangles:TP.engine.stats.tris,quality:TP.engine.quality,scale:TP.engine.renderScale,gpu:TP.engine.gpu}));
  reports.push({label,loadingSeconds:loading,oneSecondTravelMetres:travel,...result});console.log(label,JSON.stringify(reports.at(-1)));
 }
 fs.mkdirSync('shots/perf',{recursive:true});fs.writeFileSync('shots/perf/real-clock.json',JSON.stringify(reports,null,2));
}finally{await browser.close();server.close();}
