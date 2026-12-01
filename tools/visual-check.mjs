import fs from 'node:fs';import assert from 'node:assert/strict';import zlib from 'node:zlib';import {startServer} from './dev-server.mjs';import {launch} from './pw.mjs';
const {server,url}=await startServer(0),{browser,page,logs}=await launch({width:1366,height:768});
try{
 const began=Date.now();await page.goto(url+'/dev/game.html?still=1');await page.waitForFunction(()=>window.DONE,null,{timeout:180000});console.log('startup '+((Date.now()-began)/1000).toFixed(1)+' s');
 const data=await page.evaluate(()=>{
  const g=TP.game;TP.play();TP.step(3);const grass=g.world.grass;
  const result={quality:g.engine.quality,scale:g.settings.renderScale,icons:g.icons.cache.size,cells:grass.tiles.reduce((n,t)=>n+t.mesh.geometry.instanceCount,0),valid:true,drawError:0};
  for(const base of [grass.near,grass.far]){
   const tiles=grass.tiles.filter(t=>t.mesh.material===base.material),n=base===grass.near?280:232,seen=new Uint8Array(n*n);
   for(const tile of tiles)for(const id of tile.mesh.geometry.attributes.aGrassIndex.array){if(id<0||id>=seen.length||seen[id])result.valid=false;seen[id]=1;}
   if(!seen.every(v=>v===1))result.valid=false;
  }
  const gl=g.engine.renderer.getContext();result.drawError=gl.getError();return result;
 });assert.equal(data.quality,'high');assert.equal(data.scale,1);assert.equal(data.icons,20);assert.equal(data.cells,132224);assert.ok(data.valid);assert.equal(data.drawError,0);console.log('PASS full grass lattice, High settings, all icons and shader rendering');
 const motion=await page.evaluate(()=>{
  const g=TP.game,move=(slow)=>{TP.play();g.input.down.add('KeyW');const start=g.player.pos.z;if(slow)for(let i=0;i<10;i++)g.advance(.1);else for(let i=0;i<60;i++)g.frame(1/60);g.input.down.clear();return start-g.player.pos.z;};
  const fast=move(false),slow=move(true);let draws=0;const render=g.engine.render;g.engine.render=function(...args){draws++;return render.apply(this,args);};const ready=g.engine.canRender;g.engine.canRender=()=>true;g.advance(.15);g.engine.canRender=ready;g.engine.render=render;
  return {fast,slow,draws};
 });assert.ok(motion.slow>3&&Math.abs(motion.fast-motion.slow)<.3);assert.equal(motion.draws,1);console.log('PASS movement keeps real-time speed at low frame rates, with one draw per frame');
 const busy=await page.evaluate(()=>{const g=TP.game,ready=g.engine.canRender,render=g.engine.render;let draws=0;g.engine.render=()=>draws++;g.engine.canRender=()=>false;const start=g.state.world.clock;g.advance(.1);g.engine.canRender=ready;g.engine.render=render;const advanced=g.state.world.clock-start;return {draws,advanced,lights:g.engine.lighting._n,maximum:g.fx.sources.filter(s=>s.light).length+1};});
 assert.equal(busy.draws,0);assert.ok(busy.advanced>.09);assert.ok(busy.lights<=busy.maximum);console.log('PASS busy GPU skips queued draws while simulation and lights remain correct');
 const water=await page.evaluate(async()=>{
  const g=TP.game,w=g.world.water,gl=g.engine.renderer.getContext();g.player.pitch=1.5;
  for(let i=0;i<20;i++){TP.step(1);gl.finish();await new Promise(r=>setTimeout(r,100));}
  const skipped=w.reflectionStats.skipped;
  g.player.teleport(160,6,104,Math.PI/2,-.3);let seen=0;
  for(let i=0;i<10;i++){const before=w.reflectionStats.rendered;TP.step(1);gl.finish();if(w.reflectionStats.rendered>before)seen++;await new Promise(r=>setTimeout(r,100));}
  return {skipped,seen,resolution:[w.reflRT.width,w.reflRT.height],expected:[g.engine.w>>1,g.engine.h>>1],error:gl.getError()};
 });assert.ok(water.skipped>0);assert.ok(water.seen>=8);assert.deepEqual(water.resolution,water.expected);assert.equal(water.error,0);console.log('PASS hidden-water culling and visible full-resolution reflection');
 await page.evaluate(async()=>{
  const g=TP.game,r=g.engine.renderer,gl=r.getContext(),fb=gl.createFramebuffer(),size=512;
  for(const[name,texture]of Object.entries(g.world.ground)){const bytes=new Uint8Array(size*size*4*8);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);const tex=r.properties.get(texture).__webglTexture;
   for(let layer=0;layer<8;layer++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,tex,0,layer);gl.readPixels(0,0,size,size,gl.RGBA,gl.UNSIGNED_BYTE,bytes.subarray(layer*size*size*4,(layer+1)*size*size*4));}
   await fetch('/__save?name=verified-ground-'+name+'.bin',{method:'POST',body:bytes});
  }gl.deleteFramebuffer(fb);r.resetState();r.setRenderTarget(null);
 });for(const name of ['albedo','normal'])assert.ok(fs.readFileSync('shots/verified-ground-'+name+'.bin').equals(zlib.gunzipSync(fs.readFileSync('assets/prepared/ground-'+name+'.gz'))));console.log('PASS all ground texture channels are byte-identical after GPU upload');
 await page.evaluate(()=>{TP.play();TP.step(3);});await page.screenshot({path:'shots/performance-archive.jpg',quality:94});
 assert.ok(!logs.some(l=>/^\[(error|pageerror)\]/.test(l)));console.log('PASS no browser errors');
}finally{await browser.close();server.close();}
