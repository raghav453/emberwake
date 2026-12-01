import * as THREE from 'three';
const base=()=>location.pathname.includes('/dev/')?'../assets/prepared/':'assets/prepared/';
export async function loadPreparedGround(renderer){
  if(new URLSearchParams(location.search).has('bake'))return null;
  if(typeof DecompressionStream==='undefined')return null;
  try{
    const entries=await Promise.all(['albedo','normal'].map(async name=>{
      const response=await fetch(base()+'ground-'+name+'.gz');if(!response.ok)return null;
      const data=new Uint8Array(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
      if(data.length!==512*512*4*8)throw Error('Prepared ground array size mismatch');
      const texture=new THREE.DataArrayTexture(data,512,512,8);texture.format=THREE.RGBAFormat;texture.type=THREE.UnsignedByteType;
      texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.minFilter=THREE.LinearMipmapLinearFilter;texture.magFilter=THREE.LinearFilter;
      texture.generateMipmaps=true;texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
      if(name==='albedo')texture.colorSpace=THREE.SRGBColorSpace;texture.needsUpdate=true;return [name,texture];
    }));
    return entries.every(Boolean)?Object.fromEntries(entries):null;
  }catch{return null;}
}
export async function loadPreparedIcons(){
  if(new URLSearchParams(location.search).has('bake'))return null;
  try{
    const [metaResponse,imageResponse]=await Promise.all([fetch(base()+'item-icons.json'),fetch(base()+'item-icons.png')]);
    if(!metaResponse.ok||!imageResponse.ok)return null;
    const meta=await metaResponse.json(),bitmap=await createImageBitmap(await imageResponse.blob()),cache=new Map();
    meta.keys.forEach((key,i)=>{const canvas=document.createElement('canvas');canvas.width=canvas.height=meta.size;
      canvas.getContext('2d').drawImage(bitmap,(i%meta.columns)*meta.size,Math.floor(i/meta.columns)*meta.size,meta.size,meta.size,0,0,meta.size,meta.size);cache.set(key,canvas);
    });bitmap.close();return {cache,get(kind,id){return cache.get(kind+':'+id)||null;}};
  }catch{return null;}
}
