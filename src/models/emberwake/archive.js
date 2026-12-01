// Emberwake's original arrival landmark: a ruined astronomical memory archive.
// Uses the inherited high-detail material pipeline, with new geometry and composition.
import { Builder, Rng, MAT, PAL, THREE, paint, xf, box, torus, cyl, crystal, noisy, ao, strokes, circlePath } from '../kit.js';
import { register } from '../registry.js';

register('memory_archive', seed => {
  const b = new Builder(), r = new Rng(seed * 113 + 937);
  const stone = (g, tone = PAL.stone) => ao(paint(g, { color: tone, rough: .94, mat: MAT.STONE }), { height: .7, strength: .3 });
  const metal = (g, tone = PAL.brass) => paint(g, { color: tone, rough: .58, metal: .75, mat: MAT.METAL });
  // Uneven engraved paving, with a low foundation rather than a walk-blocking platform.
  for (let ix = -4; ix <= 4; ix++) for (let iz = -3; iz <= 5; iz++) {
    if ((ix === -4 || ix === 4) && r.next() < .3) continue;
    const g = box(1.3 + r.range(-.08, .08), .19, 1.25, .025, 1);
    b.add(xf(stone(g, r.next() < .25 ? PAL.slate : PAL.stoneDark), { t: [ix * 1.36, -.08 + r.range(-.015, .015), iz * 1.32], r: [0, r.range(-.025, .025), 0] }));
  }
  // Masonry pylons with iron straps and projecting buttresses.
  for (const side of [-1, 1]) {
    const x = side * 3.9;
    b.add(xf(stone(box(2.2, 1.2, 2.6, .05, 1)), { t: [x, .1, 0] }));
    for (let row = 0; row < 12; row++) {
      const width = 1.6 - row * .035;
      for (const dx of [-.38, .38]) {
        const g = noisy(box(width * .49, .48, 1.25, .02, 1), .025, 2.3, seed + row, 2);
        b.add(xf(stone(g, row % 3 ? PAL.stoneDark : PAL.stoneWarm), { t: [x + dx, .82 + row * .51, r.range(-.03, .03)] }));
      }
      if (row === 3 || row === 9) b.add(xf(metal(box(1.62, .12, 1.34, .015, 1), PAL.iron), { t: [x, .82 + row * .51, 0] }));
    }
    const fin = box(.68, 4.4, 2.1, .03, 1);
    b.add(xf(stone(fin), { t: [x + side * .94, 1.7, -.32], r: [0, 0, side * -.13] }));
    b.add(xf(stone(cyl(.42, .8, 1.5, 8)), { t: [x, 7.1, 0] }));
    b.cylCollider(x, 3.3, 0, 1.05, 6.6);
    b.boxCollider(x + side * .94, 1.7, -.32, .35, 2.2, 1.05);
  }
  // A broken upright armillary crown: layered copper, brass and verdigris.
  const hoop = (radius, thickness, arc, tilt, spin, color) => {
    const g = torus(radius, thickness, 8, 64, arc);
    g.rotateX(Math.PI / 2);
    b.add(xf(metal(g, color), { t: [0, 6.25, 0], r: [tilt, .1, spin] }));
  };
  hoop(3.9, .16, Math.PI * 1.72, 0, -.24, PAL.copperDark);
  hoop(3.56, .065, Math.PI * 1.9, .26, .21, PAL.brass);
  hoop(3.18, .045, Math.PI * 1.56, -.37, -.42, PAL.verdigris);
  for (let i = 0; i < 22; i++) {
    const a = .08 + (i / 22) * Math.PI * 1.72;
    const g = box(.1, .34, .1, .015, 1);
    b.add(xf(metal(g, PAL.brass), { t: [Math.cos(a) * 3.74, 6.25 + Math.sin(a) * 3.74, .17], r: [0, 0, a - Math.PI / 2] }));
  }
  // Broken shelves, carved niches and an abandoned clerk's bench.
  for (const side of [-1, 1]) {
    for (let row = 0; row < 5; row++) {
      b.add(xf(stone(box(3.3, .55, .58, .025, 1)), { t: [side * 5.6, .35 + row * .58, -3.55] }));
      if (row < 4) for (let i = 0; i < 7; i++) b.add(xf(paint(box(.13, .28 + r.range(0, .2), .25), { color: i % 2 ? PAL.clothBlue : PAL.woodDark, rough: .9, mat: MAT.CLOTH }), { t: [side * 5.6 - 1.25 + i * .4, .78 + row * .58, -3.1], r: [0, 0, r.range(-.1, .1)] }));
    }
    b.boxCollider(side * 5.6, 1.4, -3.55, 1.65, 1.4, .4);
    // Ember lamps guide the exit without copying the original dock set dressing.
    b.add(xf(stone(cyl(.42, .58, .9, 12)), { t: [side * 5.15, .35, 5.1] }));
    b.add(xf(metal(torus(.34, .045, 6, 24), PAL.iron), { t: [side * 5.15, .86, 5.1] }));
    b.emitter('fire', side * 5.15, .88, 5.1, { size: .18, color: '#e6a35b' });
    b.light(side * 5.15, 1.05, 5.1, '#edac66', 5, 9);
  }
  // The collectible lens sits at hand height in its own named part.
  b.add(xf(stone(cyl(.37, .55, .85, 10)), { t: [0, .42, 4.3] }));
  b.add(xf(metal(torus(.35, .025, 6, 32), PAL.brass), { t: [0, .93, 4.3] }));
  const lens = paint(crystal(.13, .37, { sides: 8, tip: .25, rng: r }), { color: '#91c9b8', emissive: 1.8, rough: .2, metal: .15, mat: MAT.CRYSTAL });
  b.part('lens', xf(lens, { t: [0, 1.12, 4.3] }));
  b.anchor('lens', 0, 1.38, 4.3);
  b.anchor('crown', 0, 6.25, 0);
  b.anchor('front', 0, 0, 12);
  b.cylCollider(0, .42, 4.3, .55, .85);
  // Fine, raised orbit lines cut across the paving and echo the loading-screen diagram.
  for (const radius of [1.5, 2.25, 3.1]) {
    const g = strokes([circlePath(0, 0, radius, 64)], .025, .008);
    b.add(xf(metal(g, PAL.verdigris), { t: [0, .03, -1.2], r: [-Math.PI / 2, 0, 0] }));
  }
  return b.build();
}, { kind: 'structure', variants: 1 });
