// Prepared geometry retains every original vertex and quality tier. Only construction moves
// from the visitor's browser to the production build.
import * as THREE from 'three';
import { installPreparedModels } from '../models/registry.js';

export async function loadPreparedWorld() {
  const base = location.pathname.includes('/dev/') ? '../assets/prepared/' : 'assets/prepared/';
  const manifestResponse = await fetch(base + 'world.json');
  if (!manifestResponse.ok) throw new Error('Prepared world manifest could not be loaded.');
  const manifest = await manifestResponse.json();
  const compressed = typeof DecompressionStream !== 'undefined';
  let buffer;
  if (compressed) {
    const response = await fetch(base + manifest.gzip);
    if (!response.ok) throw new Error('Prepared world geometry could not be loaded.');
    buffer = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  } else {
    const chunks=await Promise.all(manifest.binary.map(async name=>{const r=await fetch(base+name);if(!r.ok)throw Error('Prepared world geometry could not be loaded.');return new Uint8Array(await r.arrayBuffer());}));
    const bytes=new Uint8Array(chunks.reduce((size,c)=>size+c.length,0));let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}buffer=bytes.buffer;
  }
  const array = a => new ({ Float32Array, Uint8Array, Uint16Array, Uint32Array }[a.type])(buffer, a.offset, a.length);
  const geometry = source => {
    if (!source) return null;
    const g = new THREE.BufferGeometry();
    for (const [name, a] of Object.entries(source.attributes)) g.setAttribute(name, new THREE.BufferAttribute(array(a), a.itemSize, !!a.normalized));
    if (source.index) g.setIndex(new THREE.BufferAttribute(array(source.index), 1));
    if (source.box) g.boundingBox = new THREE.Box3(new THREE.Vector3(...source.box[0]), new THREE.Vector3(...source.box[1]));
    if (source.sphere) g.boundingSphere = new THREE.Sphere(new THREE.Vector3(...source.sphere[0]), source.sphere[1]);
    return g;
  };
  const entries = manifest.models.map(([key, data]) => [key, { ...data, opaque: geometry(data.opaque), glass: geometry(data.glass), liquid: geometry(data.liquid), parts: Object.fromEntries(Object.entries(data.parts).map(([key, value]) => [key, geometry(value)])) }]);
  installPreparedModels(entries);
  return { h: array(manifest.terrain.h), nrm: array(manifest.terrain.nrm), maskA: array(manifest.terrain.maskA), maskB: array(manifest.terrain.maskB), modelCount: entries.length };
}
