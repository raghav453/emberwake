import * as THREE from 'three';
import { MYSTERY } from './mystery.js';

export class MemorySense {
  constructor(game) { this.game = game; this.active = false; this.target = null; this.time = 0; }
  build() {
    const g = this.game, archive = g.world.named.archive;
    if (!archive) throw new Error('The Silent Archive is missing from the arrival scene.');
    this.archive = archive;
    g.fx.attach(archive, { far: 110 });
    const at = archive.anchor('lens');
    this.light = g.fx.source({ kind: 'glow', x: at.x, y: at.y, z: at.z, size: .18, color: [.46, .9, .75], light: { color: '#8bd7bf', intensity: 2, range: 4 }, far: 80 });
    g.ents.list.push({ pos: at, reach: 2.8, verb: 'Recover', name: 'Eira’s memory lens', test: () => !g.state.mystery.lens, use: () => this.claim(), owner: archive, wide: true });
    this.trail = new THREE.Group();
    const geometry = new THREE.IcosahedronGeometry(.045, 1);
    const material = new THREE.MeshBasicMaterial({ color: '#8fe0c6', transparent: true, opacity: .8, toneMapped: false, depthWrite: false });
    for (let i = 0; i < 12; i++) this.trail.add(new THREE.Mesh(geometry, material));
    this.trail.visible = false; g.engine.scene.add(this.trail);
    this.reset();
  }
  reset() {
    this.active = false; this.target = null;
    if (this.trail) this.trail.visible = false;
    if (this.archive.parts.lens) this.archive.parts.lens.visible = !this.game.state.mystery.lens;
    this.game.fx.set(this.light, { on: !this.game.state.mystery.lens });
  }
  claim() {
    const g = this.game;
    if (g.state.mystery.lens) return;
    g.state.mystery.lens = true; this.reset();
    g.campaign?.lensClaimed();
    g.audio.sfx('pickup_rare');
    g.toast('info', 'The memory lens is yours', 'R reveals remembered architecture and puzzle clues. E binds a memory into the present.');
    g.quests.check(); g.save(true);
  }
  toggle() {
    const g = this.game;
    if (!g.state.mystery.lens) { g.say('Recover Eira’s lens from the Silent Archive first.'); return; }
    this.active = !this.active; g.audio.sfx('ui_open', { gain: .3 });
  }
  update(dt) {
    const g = this.game; this.time += dt;
    this.target = null;
    const use = this.active && g.state.mode === 'play' && !g.reading;
    if (use) {
      const missing = MYSTERY.evidence.filter(e => !g.state.known.lore[e.id]).map(e => {
        const p = g.ents.pages.find(p => p.id === e.id);
        return p ? { id: 'echo:' + e.id, x: p.pos.x, y: p.pos.y, z: p.pos.z, name: e.name, dist: Math.hypot(p.pos.x - g.player.pos.x, p.pos.z - g.player.pos.z) } : null;
      }).filter(Boolean).sort((a, b) => a.dist - b.dist);
      this.target = g.campaign ? g.campaign.targets()[0] || null : missing[0] || null;
      if (this.target) this.target.dist = Math.hypot(this.target.x-g.player.pos.x, this.target.z-g.player.pos.z);
    }
    this.trail.visible = !!this.target;
    g.hud.echo = { active: this.active, name: this.target?.name || '', dist: this.target?.dist || 0 };
    if (!this.target) return;
    const p = g.player.pos, t = this.target;
    const length = Math.min(18, t.dist), dx = (t.x - p.x) / Math.max(.1, t.dist), dz = (t.z - p.z) / Math.max(.1, t.dist);
    this.trail.children.forEach((dot, i) => {
      const d = 2 + (i / 12) * Math.max(0, length - 2);
      const x = p.x + dx * d, z = p.z + dz * d;
      dot.position.set(x, Math.max(0, g.world.T.heightAt(x, z)) + .28 + Math.sin(this.time * 2.2 - i * .5) * .07, z);
      dot.scale.setScalar(.7 + .3 * Math.sin(this.time * 3 - i * .4));
    });
  }
}
