import fs from 'node:fs';import zlib from 'node:zlib';import assert from 'node:assert/strict';
import {generateTerrain} from '../src/world/heightmap.js';import {buildModel} from '../src/models/index.js';import '../src/models/extra.js';
const manifest=JSON.parse(fs.readFileSync('assets/prepared/world.json'));const buffer=zlib.gunzipSync(fs.readFileSync('assets/prepared/world.bin.gz'));
const bytes=d=>buffer.subarray(d.offset,d.offset+d.length*({Float32Array:4,Uint8Array:1,Uint16Array:2,Uint32Array:4}[d.type]));
const equal=(a,d,label)=>assert.ok(Buffer.from(a.buffer,a.byteOffset,a.byteLength).equals(bytes(d)),label);
const T=await generateTerrain();for(const name of ['h','nrm','maskA','maskB'])equal(T[name],manifest.terrain[name],'terrain '+name);
function compare(g,d,label){if(!g&&!d)return;assert.ok(g&&d,label);for(const [name,a]of Object.entries(g.attributes))equal(a.array,d.attributes[name],label+' '+name);if(g.index)equal(g.index.array,d.index,label+' index');}
for(const [key,d]of manifest.models){const [name,seed,...rest]=key.split('#');const m=buildModel(name,+seed,rest.length?JSON.parse(rest.join('#')):null);for(const k of ['opaque','glass','liquid'])compare(m[k],d[k],key+' '+k);for(const[k,g]of Object.entries(m.parts))compare(g,d.parts[k],key+' part '+k);assert.equal(JSON.stringify(m.colliders),JSON.stringify(d.colliders),key+' colliders');}
const chunks=Buffer.concat(manifest.binary.map(name=>fs.readFileSync('assets/prepared/'+name)));assert.ok(chunks.equals(buffer),'fallback chunks equal the compressed world');
console.log('PASS exact terrain, attributes, indices, parts and colliders for '+manifest.models.length+' model variants; fallback bytes identical.');
