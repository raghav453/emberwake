import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import * as THREE from 'three';
import { generateTerrain } from '../src/world/heightmap.js';
import { populate } from '../src/world/populate.js';
import { createMaterials, Placed, Scatter } from '../src/world/props.js';
import { CollisionWorld } from '../src/physics/collide.js';
import { buildModel, hasModel } from '../src/models/index.js';
import { preparedModels } from '../src/models/registry.js';
import '../src/models/extra.js';

const started = Date.now();
const T = await generateTerrain();
console.log('Terrain prepared.');
const scene = new THREE.Scene(), mats = createMaterials();
const world = { T, scene, mats, collision: new CollisionWorld(), placed: [], updaters: [],
  place(name, x, y, z, ry = 0, o = {}) {
    const p = new Placed(name, buildModel(name, o.seed || 1, o.opts || null), mats, x, y, z, ry, o.scale || 1);
    this.placed.push(p); return p;
  } };
world.scatter = new Scatter(scene, mats);
await populate(world);
for (const s of world.spots.ingredients) { buildModel(s.kind, s.seed); buildModel(s.kind, s.seed, { picked: true }); }
for (const name of ['bottle_ember','bottle_verdance','bottle_rime','bottle_levity','bottle_fulminate','bottle_saltspire','bottle_vitae','prime_salt','prime_mercury','prime_sulfur','stone','memory_archive','memory_scriptorium','memory_beacon','echo_console','echo_witness','echo_lamp','memory_islet','memory_bridge']) if (hasModel(name)) { buildModel(name, 1); buildModel(name, 3); }
const chunks = []; let length = 0;
function pack(array, extra = {}) {
  const pad = (4 - length % 4) % 4;
  if (pad) { chunks.push(Buffer.alloc(pad)); length += pad; }
  const descriptor = { offset: length, length: array.length, type: array.constructor.name, ...extra };
  const bytes = Buffer.from(array.buffer, array.byteOffset, array.byteLength); chunks.push(bytes); length += bytes.length;
  return descriptor;
}
function geometry(g) {
  if (!g) return null;
  g.computeBoundingBox(); g.computeBoundingSphere();
  return { attributes: Object.fromEntries(Object.entries(g.attributes).map(([name, a]) => [name, pack(a.array, { itemSize: a.itemSize, normalized: a.normalized })])),
    index: g.index ? pack(g.index.array) : null,
    box: [g.boundingBox.min.toArray(), g.boundingBox.max.toArray()], sphere: [g.boundingSphere.center.toArray(), g.boundingSphere.radius] };
}
const terrain = Object.fromEntries(['h','nrm','maskA','maskB'].map(key => [key, pack(T[key])]));
const models = preparedModels().map(([key, model]) => [key, {
  name: model.name, seed: model.seed, size: model.size, radius: model.radius, min: model.min, max: model.max,
  colliders: model.colliders, anchors: model.anchors, emitters: model.emitters, lights: model.lights,
  opaque: geometry(model.opaque), glass: geometry(model.glass), liquid: geometry(model.liquid),
  parts: Object.fromEntries(Object.entries(model.parts || {}).map(([key, g]) => [key, geometry(g)])),
}]);
const out = path.resolve('assets/prepared'); fs.mkdirSync(out, { recursive: true });
const buffer = Buffer.concat(chunks);
const binaries=[];
for(let offset=0,index=0;offset<buffer.length;offset+=32*1048576,index++) {
  const name='world-'+index+'.bin';binaries.push(name);fs.writeFileSync(path.join(out,name),buffer.subarray(offset,offset+32*1048576));
}
const old=path.join(out,'world.bin');if(fs.existsSync(old))fs.unlinkSync(old);
const zipped = zlib.gzipSync(buffer, { level: 9 }); fs.writeFileSync(path.join(out, 'world.bin.gz'), zipped);
fs.writeFileSync(path.join(out, 'world.json'), JSON.stringify({ version: 1, binary: binaries, gzip: 'world.bin.gz', terrain, models }));
console.log(`${models.length} exact model variants, ${(buffer.length/1048576).toFixed(1)} MB raw / ${(zipped.length/1048576).toFixed(1)} MB compressed, ${((Date.now()-started)/1000).toFixed(1)} s.`);
