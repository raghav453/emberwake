import fs from 'node:fs';import {startServer} from './dev-server.mjs';import {launch} from './pw.mjs';
const {server,url}=await startServer(0),{browser,page,logs}=await launch({width:1366,height:768});
const report={label:process.argv[2]||'baseline',locations:[]};
try{
 const began=Date.now();await page.goto(url+(process.argv.includes('--dev')?'/dev/game.html?still=1&dev=1':'/?still=1&dev=1'));await page.waitForFunction(()=>window.DONE,null,{timeout:180000});report.startupSeconds=(Date.now()-began)/1000;
 const sample=async(label,flags={})=>{
  const result=await page.evaluate(async flags=>{
   const g=TP.game,e=g.engine,r=e.renderer,gl=r.getContext(),ext=gl.getExtension('EXT_disjoint_timer_query_webgl2');
   const reflect=e.hooks.reflect,post=e.post.render,env=e.sky.updateEnvironment;
   if(flags.noGrass)g.world.grass.group.visible=false;
   if(flags.noReflection)e.hooks.reflect=null;
   if(flags.noPost)e.post.render=()=>{};
   if(flags.noEnvironment)e.sky.updateEnvironment=()=>{};
   const measure=async n=>{
    const cpu=[],gpu=[];let calls=0,tris=0;
    for(let i=0;i<n;i++){
     const q=ext?gl.createQuery():null;
     const t=performance.now(),draw=e.render;e.render=()=>{};g.frame(1/60);e.render=draw;
     if(flags.noGrass)g.world.grass.group.visible=false;
     if(q)gl.beginQuery(ext.TIME_ELAPSED_EXT,q);e.render(1/60);if(q)gl.endQuery(ext.TIME_ELAPSED_EXT);
     gl.finish();calls+=e.stats.calls;tris+=e.stats.tris;
     if(q){for(let poll=0;poll<100&&!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE);poll++)await new Promise(r=>setTimeout(r,1));if(!gl.getParameter(ext.GPU_DISJOINT_EXT)&&gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE))gpu.push(gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6);gl.deleteQuery(q);}
     cpu.push(performance.now()-t);
    }
    cpu.sort((a,b)=>a-b);gpu.sort((a,b)=>a-b);
    return {medianMs:cpu[Math.floor(cpu.length/2)],p95Ms:cpu[Math.floor(cpu.length*.95)],gpuMedianMs:gpu[Math.floor(gpu.length/2)]||null,calls:Math.round(calls/n),triangles:Math.round(tris/n)};
   };
   await measure(4);const data=await measure(16);
   e.hooks.reflect=reflect;e.post.render=post;e.sky.updateEnvironment=env;g.world.grass.group.visible=true;
   return {...data,gpu:e.gpu,size:[e.w,e.h],quality:e.quality,scale:e.renderScale};
  },flags);report.locations.push({label,...result});console.log(label,JSON.stringify(result));
 };
 await page.evaluate(()=>{TP.play();TP.step(4);});
 await sample('archive');await sample('archive-no-grass',{noGrass:true});await sample('archive-no-reflection',{noReflection:true});await sample('archive-no-post',{noPost:true});
 await page.evaluate(()=>{const g=TP.game,s=g.world.layout.scriptorium;g.player.teleport(s.x,s.y+.1,s.z+7,0);TP.step(3);});await sample('scriptorium');
 report.errors=logs.filter(l=>/^\[(error|pageerror)\]/.test(l));fs.mkdirSync('shots/perf',{recursive:true});fs.writeFileSync('shots/perf/'+report.label+'.json',JSON.stringify(report,null,2));
 console.log('startup',report.startupSeconds);
}finally{await browser.close();server.close();}
