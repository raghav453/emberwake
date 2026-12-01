// Original Emberwake landmarks and restoration pieces, using the inherited material detail.
import { Builder, Rng, MAT, PAL, THREE, paint, xf, box, cyl, torus, noisy, ao, crystal, tube } from '../kit.js';
import { register } from '../registry.js';
const stone = g => ao(paint(g, { color: PAL.stoneDark, rough: .94, mat: MAT.STONE }), { height: .8, strength: .28 });
const metal = (g, color = PAL.brass) => paint(g, { color, rough: .54, metal: .8, mat: MAT.METAL });
const timber = g => paint(g, { color: PAL.woodGrey, rough: .86, mat: MAT.WOOD });
const S = (b, g, t, r = [0, 0, 0]) => b.add(xf(stone(g), { t, r }));

register('echo_lamp', seed => {
  const b = new Builder(); S(b, cyl(.25, .4, .6, 10), [0, .3, 0]);
  b.add(xf(metal(torus(.32, .04, 8, 32), PAL.copperDark), { t: [0, .63, 0] }));
  for (let i=0;i<6;i++) { const a=i*Math.PI/3; b.add(xf(metal(cyl(.025,.025,.35,6)), {t:[Math.sin(a)*.27,.78,Math.cos(a)*.27]})); }
  return b.build();
}, { kind: 'prop', variants: 1 });
register('echo_witness', seed => {
  const b = new Builder();
  const profile=[[0,.34],[.2,.32],[.65,.22],[1.05,.19],[1.28,.27],[1.44,.23],[1.5,.09]];
  const points=profile.map(([y,r])=>new THREE.Vector2(r,y));
  const body=new THREE.LatheGeometry(points,64);const p=body.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=p.getY(i),a=Math.atan2(z,x),fold=1+.11*Math.sin(a*13+y*1.2)+.04*Math.sin(a*23-y*2);p.setXYZ(i,x*fold,y+(y<.2?.035*Math.sin(a*9):0),z*fold);}
  body.computeVertexNormals();b.add(paint(body,{color:'#546a65',rough:.96,emissive:.025,mat:MAT.CLOTH}));
  const hood=new THREE.SphereGeometry(.19,32,20,0,Math.PI*2,0,Math.PI*.73);hood.scale(.85,1.23,1);hood.rotateX(-.45);
  b.add(xf(paint(hood,{color:'#77847b',rough:.93,emissive:.03,mat:MAT.CLOTH}),{t:[0,1.68,0]}));
  const face=new THREE.SphereGeometry(.12,24,16);face.scale(.74,1.17,.68);
  b.add(xf(paint(face,{color:'#263632',rough:1,mat:MAT.STONE}),{t:[0,1.63,.08]}));
  for (const s of [-1,1]) {
    b.add(paint(tube([[s*.23,1.33,0],[s*.3,1.15,.05],[s*.31,.89,.13]],t=>.11-.04*t,24,{samples:18}),{color:'#5f7770',rough:.96,mat:MAT.CLOTH}));
    b.add(xf(paint(new THREE.SphereGeometry(.055,16,12),{color:'#899d92',rough:.97,mat:MAT.STONE}),{t:[s*.31,.82,.13],s:[.65,1.6,.7]}));
  }
  return b.build();
}, { kind: 'prop', variants: 1 });
register('memory_islet', seed => {
  const b=new Builder();
  for(let i=0;i<12;i++) { const a=i*Math.PI/6; S(b,box(2.2,5,1.6,.04,2),[Math.sin(a)*2.6,-2.55,Math.cos(a)*2.6],[0,a,0]); }
  S(b,cyl(4,4,.2,48),[0,-.05,0]); b.cylCollider(0,-.06,0,4,.22);
  for(const r of [3.5,3.85]) b.add(xf(metal(torus(r,.035,8,64)),{t:[0,.07,0]}));
  return b.build();
}, {kind:'structure',variants:1});

register('echo_console', seed => {
  const b = new Builder();
  S(b, cyl(.55, .7, .65, 12), [0, .32, 0]);
  S(b, box(1.55, .2, .9, .04, 2), [0, .86, 0], [.18, 0, 0]);
  for (let i = 0; i < 3; i++) {
    const g = metal(torus(.19, .035, 8, 32), i === 1 ? PAL.verdigris : PAL.brass);
    b.part('dial' + i, xf(g, { t: [(i - 1) * .43, 1.0, .06] }));
    b.add(xf(metal(box(.03, .18, .04)), { t: [(i - 1) * .43, 1.04, .07] }));
  }
  b.anchor('use', 0, 1.25, .12); b.cylCollider(0, .4, 0, .7, .8);
  return b.build();
}, { kind: 'prop', variants: 1 });

register('memory_scriptorium', seed => {
  const b = new Builder(), r = new Rng(seed * 223);
  for (let x = -5; x <= 5; x++) for (let z = -4; z <= 4; z++) S(b, box(.94, .16, .94, .02, 1), [x, -.06, z]);
  // Buttressed, ribbed library shell; its open eastern side looks onto the lost crossing.
  for (const side of [-1, 1]) for (const z of [-4.1, 0, 4.1]) {
    if(side===1 && z===0)continue;
    for (let row = 0; row < 11; row++) S(b, noisy(box(.8, .48, .85, .025, 1), .022, 2, seed + row), [side * 5.5, .35 + row * .5, z]);
    S(b, box(.6, 3.8, 1.5, .04, 2), [side * 6.15, 1.6, z], [0, 0, side * -.12]);
    S(b, cyl(.16, .35, 1.15, 8), [side * 5.5, 6.3, z]);
    b.boxCollider(side * 5.5, 2.75, z, .45, 2.75, .5);
  }
  for (const z of [-4.1, 4.1]) {
    const arch = torus(5.45, .19, 8, 64, Math.PI); arch.rotateX(Math.PI / 2);
    b.add(xf(stone(arch), { t: [0, 4.25, z] }));
    const rib = torus(5.1, .05, 6, 64, Math.PI); rib.rotateX(Math.PI / 2);
    b.add(xf(metal(rib, PAL.verdigris), { t: [0, 4.28, z + .14] }));
  }
  // Shelves remain readable in silhouette: vellum spines, warped timber, copper latches.
  for (const z of [-3.7, 3.7]) for (let shelf = 0; shelf < 5; shelf++) {
    b.add(xf(timber(box(8, .12, .7, .02, 1)), { t: [0, .55 + shelf * .66, z] }));
    for (let i = 0; i < 26; i++) {
      const g = paint(box(.12 + r.range(0, .05), .32 + r.range(0, .18), .35, .01, 1), { color: i % 4 ? PAL.vellum : PAL.clothBlue, rough: .92, mat: MAT.CLOTH });
      b.add(xf(g, { t: [-3.65 + i * .28, .78 + shelf * .66, z], r: [0, 0, r.range(-.08, .08)] }));
    }
    b.boxCollider(0, 1.7, z, 4, 1.7, .45);
  }
  for (const x of [-3, 3]) {
    b.add(xf(metal(cyl(.16, .18, 2.7, 12), PAL.copperDark), { t: [x, 1.35, -1.8] }));
    b.add(xf(metal(torus(.7, .035, 6, 40)), { t: [x, 2.7, -1.8] }));
    b.emitter('fire', x, 2.75, -1.8, { size: .15 }); b.light(x, 2.8, -1.8, '#d6aa72', 4, 8);
  }
  b.anchor('front', 0, 0, 7); b.anchor('crossing', 7.7, 1.2, 0);
  return b.build();
}, { kind: 'structure', variants: 1 });

register('memory_bridge', seed => {
  const b = new Builder();
  for (let x = 0; x < 8; x++) S(b, box(.75, .26, 3, .025, 2), [(x - 3.5) * .77, -.1, 0]);
  for (const z of [-1.4, 1.4]) {
    for (const x of [-2.6, 0, 2.6]) {
      b.add(xf(metal(cyl(.065, .08, 1.0, 8), PAL.copperDark), { t: [x, .5, z] }));
      b.add(xf(metal(torus(.13, .025, 6, 16)), { t: [x, 1.0, z], r: [Math.PI / 2, 0, 0] }));
    }
    b.add(xf(metal(box(6.15, .045, .06), PAL.verdigris), { t: [0, 1.0, z] }));
    S(b, box(.38, 4.5, .5, .02, 2), [0, -2.35, z]);
  }
  b.boxCollider(0, -.12, 0, 3.08, .13, 1.5);
  b.anchor('use', -2.5, .9, 0);
  return b.build();
}, { kind: 'structure', variants: 1 });

register('memory_beacon', seed => {
  const b = new Builder(), r = new Rng(seed * 313);
  // A six-sided open lantern tower. The player can enter the Heart at ground level.
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3, x = Math.sin(a) * 4.4, z = Math.cos(a) * 4.4;
    for (let row = 0; row < 18; row++) S(b, noisy(box(.8, .53, .85, .025, 1), .02, 2, seed + row), [x, .32 + row * .55, z], [0, a, 0]);
    S(b, cyl(.2, .5, 1.3, 10), [x, 10.7, z]);
    b.cylCollider(x, 4.9, z, .62, 9.8);
    const rib = torus(4.45, .1, 6, 64, Math.PI); rib.rotateX(Math.PI / 2);
    b.add(xf(metal(rib, PAL.copperDark), { t: [0, 8.1, 0], r: [0, a, 0] }));
    for (let j = 0; j < 3; j++) b.add(xf(metal(cyl(.025, .025, 3, 6), PAL.iron), { t: [x * .65, 6 + j, z * .65], r: [0, a, .05] }));
  }
  for (const y of [.12, 4.4, 8.1]) b.add(xf(metal(torus(4.4, .095, 8, 80)), { t: [0, y, 0] }));
  for (let i = 0; i < 30; i++) {
    const a = i * Math.PI / 15;
    b.add(xf(metal(box(.1, .26, .12)), { t: [Math.sin(a) * 4.35, 8.28, Math.cos(a) * 4.35], r: [0, a, 0] }));
  }
  for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) if (x*x+z*z < 24) S(b, box(.96, .15, .96, .02, 1), [x, -.05, z]);
  S(b, cyl(.55, .8, 1, 12), [0, .5, 0]); b.cylCollider(0, .5, 0, .8, 1);
  const heart = paint(crystal(.52, 1.6, { sides: 12, rng: r }), { color: PAL.verdigris, emissive: 1.1, rough: .23, metal: .3, mat: MAT.CRYSTAL });
  b.part('heart', xf(heart, { t: [0, 2.1, 0] }));
  for (const radius of [1.2, 1.65, 2.2]) b.part('orbit' + radius, xf(metal(torus(radius, .045, 8, 64)), { t: [0, 2.1, 0], r: [.5, 0, radius] }));
  b.anchor('heart', 0, 2.1, 0); b.anchor('front', 0, 0, 8);
  return b.build();
}, { kind: 'structure', variants: 1 });
