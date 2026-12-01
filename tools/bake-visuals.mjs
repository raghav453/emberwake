import fs from 'node:fs';import zlib from 'node:zlib';import {startServer} from './dev-server.mjs';import {launch} from './pw.mjs';
const {server,url}=await startServer(0),{browser,page}=await launch({width:1366,height:768});
try{
 await page.goto(url+'/dev/game.html?still=1&bake=1');await page.waitForFunction(()=>window.DONE,null,{timeout:180000});
 await page.evaluate(async()=>{
  const g=TP.game,r=g.engine.renderer,gl=r.getContext(),fb=gl.createFramebuffer(),size=512;
  for(const [name,texture]of Object.entries(g.world.ground)){
   const bytes=new Uint8Array(size*size*4*8);
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
   const tex=r.properties.get(texture).__webglTexture;
   for(let layer=0;layer<8;layer++){
    gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,tex,0,layer);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Ground array framebuffer incomplete');
    gl.readPixels(0,0,size,size,gl.RGBA,gl.UNSIGNED_BYTE,bytes.subarray(layer*size*size*4,(layer+1)*size*size*4));
   }
   const response=await fetch('/__save?name=ground-'+name+'.bin',{method:'POST',body:bytes});if(!response.ok)throw Error('Ground export failed');
  }
  gl.deleteFramebuffer(fb);r.resetState();r.setRenderTarget(null);
  const atlas=document.createElement('canvas');atlas.width=1024;atlas.height=1280;const ctx=atlas.getContext('2d'),keys=[];
  let i=0;for(const [key,canvas]of g.icons.cache){ctx.drawImage(canvas,(i%4)*256,Math.floor(i/4)*256);keys.push(key);i++;}
  const blob=await new Promise(resolve=>atlas.toBlob(resolve,'image/png'));
  const response=await fetch('/__save?name=item-icons.png',{method:'POST',body:blob});if(!response.ok)throw Error('Icon export failed');
  await fetch('/__save?name=item-icons.json',{method:'POST',body:JSON.stringify({size:256,columns:4,keys})});
 });
 fs.mkdirSync('assets/prepared',{recursive:true});
 for(const name of ['albedo','normal']){const raw=fs.readFileSync('shots/ground-'+name+'.bin');fs.writeFileSync('assets/prepared/ground-'+name+'.gz',zlib.gzipSync(raw,{level:9}));}
 for(const name of ['item-icons.png','item-icons.json'])fs.copyFileSync('shots/'+name,'assets/prepared/'+name);
 console.log('Prepared full-resolution ground arrays and all 256-pixel item icons.');
}finally{await browser.close();server.close();}
