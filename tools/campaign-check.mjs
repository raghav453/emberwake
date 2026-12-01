import assert from 'node:assert/strict';
import fs from 'node:fs';
import { startServer } from './dev-server.mjs';
import { launch } from './pw.mjs';
const {server,url}=await startServer(0);
const {browser,page,logs}=await launch({width:1600,height:900});
const checks=[]; const check=(name,value)=>{assert.ok(value,name);checks.push(name);console.log('PASS '+name);};
async function ev(fn,arg){return page.evaluate(fn,arg);}
async function step(n=2){return ev(n=>TP.step(n),n);}
async function key(code){await page.keyboard.press(code);await step();}
async function use(name,fromWest=false){
  const focus=await ev(([name,west])=>{
    const g=TP.game,e=g.ents.list.find(e=>e.name.startsWith(name)&&e.test());
    if(!e)throw Error('Missing interaction '+name);
    const dx=west?-1.8:0,dz=west?0:1.8;
    g.player.teleport(e.pos.x+dx,e.pos.y-1.25,e.pos.z+dz,0,0);TP.step(2);
    const c=g.engine.camera.position,v=e.pos.clone().sub(c);
    g.player.heading=Math.atan2(v.x,-v.z);g.player.pitch=Math.atan2(v.y,Math.hypot(v.x,v.z));TP.step(2);
    return g.hud.focus;
  },[name,fromWest]);
  check('reachable interaction: '+name,focus?.name.startsWith(name));await key('KeyE');
}
try{
 const started=Date.now();await page.goto(url+'/?still=1&dev=1');await page.waitForFunction(()=>window.DONE,null,{timeout:180000});
 console.log('Cold startup '+((Date.now()-started)/1000).toFixed(1)+'s');
 check('High quality, full scale and no automatic reduction',await ev(()=>TP.engine.quality==='high'&&TP.game.settings.renderScale===1&&!TP.game.settings.autoQuality));
 const quick=process.argv.includes('--quick');
 for(const archive of quick?['names']:['names','shelter'])for(const ledger of quick?['truth']:['truth','mercy'])for(const ending of quick?['release']:['keep','release']){
  console.log('CAMPAIGN '+[archive,ledger,ending].join('/'));
  await ev(()=>TP.play());await step();
  await use('Eira’s memory lens');
  check('lens records the summons',await ev(()=>TP.game.state.known.lore.letter&&TP.game.state.quest.stage==='archive'));
  await key('KeyR');check('past architecture is visible',await ev(()=>TP.game.campaign.crownGhost.visible&&TP.game.state.campaign.seen.archive));
  await use('Moon');await use('Tide');await use('Tide');
  await use('Bind the Archive');
  check('Archive choice panel opened',await ev(()=>TP.game.state.mode==='decision'));
  await ev(id=>TP.game.actions.chooseMemory(id),archive);await step();
  check('Archive choice changes the world',await ev(id=>TP.game.campaign.crown.visible&&TP.game.campaign.witnesses.visible===(id==='names'),archive));
  if(archive==='names'&&ledger==='truth'&&ending==='keep')await page.screenshot({path:'shots/campaign-archive.jpg',quality:94});
  await use('Follow the echo · Scriptorium');await step(35);
  check('memory passage and checkpoint work',await ev(()=>TP.game.state.campaign.checkpoint==='library'&&Math.abs(TP.game.player.pos.x-146)<1));
  // R can be retained while travelling. The physical bridge starts absent regardless of lens.
  check('unrestored bridge has no collision',await ev(()=>TP.game.campaign.bridges.every(p=>!p.colliderIds.length)));
  await use('Bind crossing 1',true);await use('Bind crossing 2',true);await use('Bind crossing 3',true);
  check('all restored spans are solid',await ev(()=>TP.game.campaign.bridges.every(p=>p.colliderIds.length>0&&!p.hidden)));
  // Walk the entire crossing using the player physics and collision world.
  await ev(()=>{const g=TP.game,l=g.world.layout.scriptorium;g.player.teleport(l.x+7,l.y+.05,l.z,Math.PI/2,0);g.input.down.add('KeyW');});
  await step(160);await ev(()=>TP.game.input.down.clear());
  check('the restored crossing carries the player',await ev(()=>TP.game.player.pos.x>170&&TP.game.player.pos.y>2));
  await use('Eira’s ledger');await ev(id=>TP.game.actions.chooseMemory(id),ledger);await step();
  await use('Follow the echo · Beacon Heart');await step(35);
  check('the final memory is witnessed',await ev(()=>TP.game.state.campaign.seen.beacon));
  await use('Light seal');check('an incorrect seal safely resets',await ev(()=>TP.game.state.campaign.sequence.length===0&&!TP.game.state.inv.stone));
  const order=ledger==='truth'?['Name','Light','Promise']:['Promise','Name','Light'];
  for(const seal of order)await use(seal+' seal');
  check('reconstructing the night forms the Stone',await ev(()=>TP.game.state.inv.stone&&TP.game.state.campaign.beaconSolved&&TP.game.state.quest.stage==='stone'));
  await use('The Beacon Heart',true);await ev(id=>TP.game.actions.chooseEnding(id),ending);
  // Advance the ending's simulation without spending hundreds of render frames.
  await ev(()=>{const g=TP.game;g._cut.t=40;g._ending(40,g._cut);g._cut.t=80;g._ending(40,g._cut);});
  await ev(()=>TP.game.actions.resume());await step(60);
  check('ending persists and exploration resumes',await ev(id=>TP.game.state.mode==='play'&&TP.game.state.mystery.ending===id&&TP.game.state.quest.stage==='done',ending));
  check('endings have distinct world states',await ev(id=>TP.game.campaign.beam.visible===(id==='keep')&&TP.game.campaign.bloom.visible===(id==='release'),ending));
  const snap=await ev(()=>{const g=TP.game;g.save(true);return JSON.parse(localStorage.getItem('emberwake.save.v1'));});
  await ev(save=>{const g=TP.game;g._load(save);const p=g.campaign.point();g.player.teleport(p.x,p.y,p.z,0);g._beginPlay();},snap);await step();
  check('saved campaign restores collision and ending',await ev(id=>TP.game.state.mystery.ending===id&&TP.game.campaign.bridges.every(p=>p.colliderIds.length)&&TP.game.campaign.beam.visible===(id==='keep'),ending));
 }
 // Empty supplies always recover, decisions can be reopened, and a fresh game removes old bridges.
 await ev(()=>{const g=TP.game;g.debugStart();g.campaign.replenish();});
 check('new game clears bridge collision',await ev(()=>TP.game.campaign.bridges.every(p=>!p.colliderIds.length)));
 check('reservoir supplies six phials',await ev(()=>TP.game.state.inv.potions.ember===6));
 await key('Tab');await step();
 check('case file retains reconstruction notes',await page.locator('.ew-memory-notebook').count()===1);
 await page.screenshot({path:'shots/campaign-casefile.jpg',quality:94});
 check('no browser errors',!logs.some(l=>/^\[(error|pageerror)\]/.test(l)));
 fs.mkdirSync('docs',{recursive:true});fs.writeFileSync(quick?'docs/PERFORMANCE-CAMPAIGN-QA.json':'docs/QA-RESULTS.json',JSON.stringify({date:'2026-12-01',checks:checks.length,passed:checks,browser:'Installed Chrome, isolated headless context',humanPlaytesting:false},null,2));
}finally{await browser.close();server.close();}
