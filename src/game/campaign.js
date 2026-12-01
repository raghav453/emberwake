import * as THREE from 'three';
import { DIALS, DECISIONS, SEALS, archiveCorrect, beaconAnswer, campaignStage, campaignHint } from './campaign-data.js';
import { add } from './state.js';

// Authored memory reconstruction: ghosts show the past; binding gives it collision and permanence.
export class Campaign {
  constructor(game) { this.game = game; this.pending = null; this.elapsed = 0; this.lastStage = ''; this.ghosts = []; this.lamps = []; }
  get state() { return this.game.state.campaign; }
  build() {
    const g = this.game, w = g.world, a = w.layout.archive, l = w.layout.scriptorium, h = w.layout.beacon;
    this.sites = { archive: a, library: l, beacon: h };
    this.consoles = [];
    const interact = (pos, name, use, test = () => true, owner = null) => {
      const entity = { pos, name, use, test, owner, verb: 'Use', reach: 2.8, wide: true };
      g.ents.list.push(entity); return entity;
    };
    this.interact = interact;
    const consoleAt = (x, y, z, name, use, test) => {
      const p = w.place('echo_console', x, y, z, 0, { tag: 'memory-console' });
      this.consoles.push(p); return interact(p.anchor('use'), name, use, test, p);
    };
    DIALS.forEach((d, i) => consoleAt(a.x + (i - 1) * 2.25, a.y, a.z + 1.3, d.name, () => this.turn(i), () => g.state.mystery.lens && !this.state.archiveSolved));
    this.bindConsole = consoleAt(a.x, a.y, a.z - 2.7, 'Bind the Archive', () => this.bindArchive(), () => !!g.state.mystery.lens);
    this.dialPointers=this.consoles.slice(0,3).map(p=>{
      const pointer=new THREE.Mesh(new THREE.BoxGeometry(.035,.17,.045),new THREE.MeshStandardMaterial({color:'#d3b579',metalness:.8,roughness:.45}));
      p.object.add(pointer);pointer.castShadow=true;return pointer;
    });

    const crownGeo = new THREE.TorusGeometry(2.7, .055, 10, 128);
    this.crown = new THREE.Mesh(crownGeo, new THREE.MeshStandardMaterial({ color: '#759e86', metalness: .8, roughness: .42, emissive: '#558c76', emissiveIntensity: .35 }));
    this.crown.position.set(a.x, a.y + 6.25, a.z + .2); this.crown.castShadow = true; w.scene.add(this.crown);
    this.crownGhost = this.makeGhost(this.crown);
    this.witnesses = new THREE.Group(); w.scene.add(this.witnesses);
    for (let i = 0; i < 3; i++) {
      const p = w.place('echo_witness', a.x + (i - 1) * 3, a.y, a.z - 5.6, 0, { collide: false });
      this.witnesses.add(p.object); this.witnesses.position.set(0,0,0);
      interact(new THREE.Vector3(p.x, p.y + 1.3, p.z), ['Mara · the bellmaker', 'Iven · the ferryman', 'Sol · the archivist'][i], () => {
        g.say(['“My name was Mara. I would rather grieve than be forgotten.”', '“She saved our harbour. She never asked us what it cost.”', '“A promise is the last seal. A name is the first. Remember that.”'][i], 7);
        g.audio.sfx('echo_reveal', { gain: .5 });
      }, () => this.state.archiveChoice === 'names' || g.state.mystery.ending === 'release');
    }
    for (const site of [a, l, h]) for (const side of [-1, 1]) {
      const x = site.x + side * 7.5, z = site.z + 5.7;
      const lamp = g.fx.source({ kind: 'fire', x, y: site.y + .7, z, size: .2, color: '#edb876', light: { color: '#edb876', intensity: 5, range: 11 }, on: false });
      this.lamps.push(lamp);
      w.place('echo_lamp', x, site.y, z, 0);
    }
    this.bridges = []; this.bridgeGhosts = [];
    for (let i = 0; i < 3; i++) {
      const p = w.place('memory_bridge', l.x + 9.08 + i * 6.16, l.y + .04, l.z, 0, { collide: false });
      this.bridges.push(p); this.bridgeGhosts.push(this.makeGhost(p.object));
      interact(p.anchor('use'), 'Bind crossing ' + (i + 1), () => this.bindBridge(i), () => !!this.state.archiveChoice && !this.state.bridge[i] && (i === 0 || this.state.bridge[i - 1]));
    }
    const island = w.place('memory_islet', l.x + 28, l.y, l.z, 0);
    this.ledgerInscription = this.inscription('THE KEEPER’S LEDGER', l.x+28, l.y+.99, l.z+.18, 1.3);
    this.ledger = consoleAt(l.x + 28, l.y, l.z, 'Eira’s ledger', () => this.readLedger(), () => this.state.bridge.every(Boolean));
    consoleAt(l.x + 3.6, l.y, l.z + 1.2, 'Ember reservoir', () => this.replenish(), () => !!this.state.archiveChoice);
    consoleAt(a.x + 7.4,a.y,a.z+1,'Follow the echo · Scriptorium',()=>this.journey('library'),()=>!!this.state.archiveChoice);
    consoleAt(l.x-3.4,l.y,l.z+1,'Follow the echo · Beacon Heart',()=>this.journey('beacon'),()=>!!this.state.libraryChoice);
    SEALS.forEach((name, i) => consoleAt(h.x + (i - 1) * 2.7, h.y, h.z + 1.5, name + ' seal', () => this.seal(i), () => !!this.state.libraryChoice && !this.state.beaconSolved));
    this.finalConsole = consoleAt(h.x, h.y, h.z - 2, 'The Beacon Heart', () => {
      if (!this.state.libraryChoice) { g.say('The drowned ledger must be recovered first.'); return; }
      if (this.state.beaconSolved) g.endgame.begin();
      else { this.state.sequence = []; g.say('The seals are cleared. R recalls the final night.'); }
    }, () => true);
    this.beacon = w.named.memoryBeacon;
    const at = this.beacon.anchor('heart');
    this.heartLight = g.fx.source({ kind: 'glow', x: at.x, y: at.y, z: at.z, size: .5, color: '#99dbbc', light: { color: '#99dbbc', intensity: 0, range: 24 } });
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(.18, .65, 90, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#efb96c', transparent: true, opacity: .17, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    this.beam.position.set(h.x, h.y + 47, h.z); w.scene.add(this.beam);
    this.bloom = new THREE.Group(); w.scene.add(this.bloom);
    for (const site of [a, l, h]) for (let i = 0; i < 9; i++) {
      const angle = i * 2.399, radius = 9 + (i % 3) * 1.3;
      const x = site.x + Math.cos(angle) * radius, z = site.z + Math.sin(angle) * radius;
      const p = w.place('cinderbloom', x, w.T.heightAt(x, z), z, 0, { seed: 1 + i % 3, collide: false });
      this.bloom.add(p.object);
    }
    this.reset();
  }
  inscription(text,x,y,z,width=1.8) {
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=256;
    const ctx=canvas.getContext('2d');
    const draw=text=>{ctx.fillStyle='#18221f';ctx.fillRect(0,0,1024,256);ctx.strokeStyle='#68786b';ctx.strokeRect(16,16,992,224);ctx.fillStyle='#d6c4a1';ctx.font='48px Georgia';ctx.textAlign='center';ctx.fillText(text,512,145,930);};
    draw(text);const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(width,width/4),new THREE.MeshStandardMaterial({map:texture,roughness:.85}));
    mesh.position.set(x,y,z);mesh.rotation.x=-Math.PI/2+.18;this.game.engine.scene.add(mesh);
    return {set(text){draw(text);texture.needsUpdate=true;}};
  }
  makeGhost(object) {
    const ghost = object.clone(true);
    ghost.traverse(mesh => { if (mesh.isMesh) {
      mesh.material = new THREE.MeshBasicMaterial({ color: '#9cdcca', transparent: true, opacity: .19, wireframe: true, depthWrite: false, toneMapped: false });
      mesh.castShadow = mesh.receiveShadow = false;
    } });
    this.game.engine.scene.add(ghost); this.ghosts.push(ghost); return ghost;
  }
  reset() {
    this.pending = null; this.lastStage = ''; this.applyWorld();
    for (const ghost of this.ghosts) ghost.visible = false;
  }
  applyWorld() {
    const g = this.game, c = this.state, ending = g.state.mystery.ending, ended = g.state.world.athanor >= 2;
    this.crown.visible = c.archiveSolved;
    this.witnesses.visible = c.archiveChoice === 'names' || (ended && ending === 'release');
    this.bridges.forEach((p, i) => {
      p.hidden = !c.bridge[i]; p.object.visible = c.bridge[i];
      if (c.bridge[i] && !p.colliderIds.length) p.addColliders(g.world.collision, null, { tag: 'restored-bridge', owner: p });
      else if (!c.bridge[i] && p.colliderIds.length) p.removeColliders(g.world.collision);
    });
    this.lamps.forEach((lamp, i) => g.fx.set(lamp, { on: ended || (i < 2 && c.archiveChoice === 'shelter') || (i >= 2 && c.visited[i < 4 ? 'library' : 'beacon']) }));
    this.bloom.visible = ended && ending === 'release';
    this.beam.visible = ended && ending === 'keep';
    this.ledgerInscription.set(c.libraryChoice === 'truth' ? 'THE CONFESSION IS OPEN' : c.libraryChoice === 'mercy' ? 'A VOW OF REPAIR' : 'THE KEEPER’S LEDGER');
    g.fx.set(this.heartLight, { on: c.beaconSolved, color: ending === 'keep' ? '#efb96c' : '#99dbbc' });
  }
  record(id) {
    const g = this.game; g.state.known.lore[id] = true;
    g.bus.emit('campaign', { id }); g.audio.sfx('echo_reveal');
  }
  lensClaimed() { this.record('letter'); this.game.say('Her final instruction: look through the lens where the crown broke. Press R.', 7); }
  turn(i) {
    const c = this.state; c.dials[i] = (c.dials[i] + 1) % 3;
    this.game.audio.sfx('memory_turn'); this.game.say(DIALS[i].name + ' · ' + DIALS[i].values[c.dials[i]], 2.5);
    this.commit();
  }
  bindArchive() {
    const g = this.game, c = this.state;
    if (c.archiveSolved) { if (!c.archiveChoice) this.decide('archive'); else g.say('The Archive holds your choice. Follow the eastern copper waymarks.'); return; }
    if (!c.seen.archive) { g.say('The lens has not seen the crown’s memory. Press R beside the rings.'); return; }
    if (!archiveCorrect(c)) { g.audio.sfx('brew_fail', { gain: .35 }); g.say('The crown will not bind. The remembered sky is Crescent, High tide, Ember.'); return; }
    c.archiveSolved = true; this.record('gloom');
    add(g.state.inv.potions, 'ember', 6, 12); g.state.known.potions.ember = g.state.known.charted.ember = true; g.state.inv.selected = 'ember';
    g.audio.sfx('memory_bind'); this.applyWorld(); this.commit(); this.decide('archive');
  }
  decide(id) {
    if (!DECISIONS[id]) return;
    this.pending = id; this.game.hud.decision = DECISIONS[id];
    this.game.setMode('decision'); this.game.input.releaseLock();
  }
  choose(id) {
    const which = this.pending, d = DECISIONS[which];
    if (this.game.state.mode !== 'decision' || !d?.options.some(o => o.id === id)) return;
    this.state[which + 'Choice'] = id; this.pending = null; this.game.hud.decision = null;
    this.game.setMode('play'); this.game.input.requestLock(); this.applyWorld(); this.commit();
    this.game.toast('quest', which === 'archive' ? 'The Archive remembers' : 'The ledger is restored', which === 'archive' ? 'The Drowned Scriptorium lies east. Copper waymarks follow the safe road.' : 'The Beacon Heart waits north. Your case file holds the seal order.');
  }
  cancelDecision() {
    if (this.game.state.mode !== 'decision') return;
    this.pending = null; this.game.hud.decision = null; this.game.setMode('play'); this.game.input.requestLock();
  }
  replenish() {
    const g = this.game;
    g.state.inv.potions.ember = Math.max(6, g.state.inv.potions.ember || 0); g.state.inv.selected = 'ember';
    g.audio.sfx('bottle_fill'); g.say('Six Ember phials. The reservoir renews itself; nothing is lost by experimenting.'); this.commit();
  }
  bindBridge(i) {
    const g = this.game, c = this.state;
    if (!g.memory.active) { g.say('Press R to reveal the crossing before binding it.'); return; }
    if (!c.archiveChoice || c.bridge[i] || (i && !c.bridge[i-1])) return;
    if (!(g.state.inv.potions.ember > 0)) { g.say('An Ember phial binds the crossing. The library’s reservoir can refill them.'); return; }
    add(g.state.inv.potions, 'ember', -1); c.bridge[i] = true; this.applyWorld();
    g.audio.sfx('memory_bind'); g.say('Crossing ' + (i + 1) + ' returns to the present.'); this.commit();
  }
  readLedger() {
    const c = this.state;
    if (!c.bridge.every(Boolean)) return;
    if (!c.ledgerRead) { c.ledgerRead = true; this.record('work'); this.commit(); }
    if (!c.libraryChoice) this.decide('library');
    else this.game.say(c.libraryChoice === 'truth' ? 'The confession is open. Name, Light, Promise.' : 'The vow remains. Promise, Name, Light.', 6);
  }
  seal(i) {
    const g = this.game, c = this.state;
    if (!c.libraryChoice || c.beaconSolved) return;
    if (!c.seen.beacon) { g.say('Press R beside the Heart to witness the final night first.'); return; }
    const answer = beaconAnswer(c), index = c.sequence.length;
    if (i !== answer[index]) { c.sequence = []; g.audio.sfx('brew_fail', { gain: .4 }); g.say('That memory came too soon. The sequence is cleared; consult the case file.'); this.commit(); return; }
    c.sequence.push(i); g.audio.sfx('memory_turn', { pitch: 1 + index * .18 });
    g.say(c.sequence.map(i => SEALS[i]).join(' · '));
    if (c.sequence.length === 3) {
      c.beaconSolved = true; g.state.inv.stone = true; this.record('last');
      this.applyWorld(); g.audio.sfx('stone_form'); g.bus.emit('opus:done', {});
      g.toast('quest', 'The Stone remembers', 'You have reconstructed the final night. The choice at the Heart is yours.');
    }
    this.commit();
  }
  commit() { this.game.quests.check(); this.game.save(true); }
  point(id = this.state.checkpoint) {
    const s = this.sites[id] || this.sites.archive;
    return { x: s.x, y: s.y + .1, z: s.z + (id === 'archive' ? 10 : 7), heading: 0 };
  }
  recall(id = this.state.checkpoint) {
    const g = this.game;
    if (g.state.mode !== 'play' || g.reading || g._busy || !this.state.visited[id]) return;
    if (g.ents.held) g.ents.drop(false);
    g._busy = true; g.audio.sfx('travel');
    g.fadeTo(1, .35, () => {
      const p = this.point(id); g.player.teleport(p.x, p.y, p.z, p.heading, 0); g.state.player.hp = g.state.player.hpMax;
      g._busy = false; g.fadeTo(0, .8); this.commit();
    });
  }
  journey(id) {
    const allowed=id==='library' ? !!this.state.archiveChoice : id==='beacon' && !!this.state.libraryChoice;
    if(!allowed)return;
    this.state.visited[id]=true;this.state.checkpoint=id;this.applyWorld();this.recall(id);
  }
  targets() {
    const stage = campaignStage(this.game.state), a = this.sites.archive, l = this.sites.library, h = this.sites.beacon;
    let p, name;
    if (stage === 'arrival') { p = this.game.world.named.archive.anchor('lens'); name = 'Eira’s memory lens'; }
    else if (stage === 'archive' || stage === 'archiveChoice') { p = { x:a.x, y:a.y+1, z:a.z-2.7 }; name = 'The Archive crown'; }
    else if (stage === 'crossing') { const i = this.state.bridge.findIndex(v => !v); p = this.bridges[i].anchor('use'); name = 'Drowned Scriptorium · crossing ' + (i+1); }
    else if (stage === 'ledger') { p = this.ledger.pos; name = 'Eira’s ledger'; }
    else if (stage !== 'done') { p = stage==='stone' ? this.finalConsole.pos : { x:h.x, y:h.y+1, z:h.z+7 }; name = 'The Beacon Heart'; }
    return p ? [{ id: 'campaign:' + stage, x:p.x, y:p.y, z:p.z, name }] : [];
  }
  update(dt) {
    this.elapsed += dt;
    const g = this.game, c = this.state, p = g.player.pos, active = g.memory.active && g.state.mode === 'play';
    const nearby = Object.entries(this.sites).find(([id, s]) => Math.hypot(p.x-s.x, p.z-s.z) < (id === 'library' ? 38 : 24));
    this.crownGhost.visible = active && nearby?.[0] === 'archive' && !c.archiveSolved;
    this.bridgeGhosts.forEach((ghost, i) => ghost.visible = active && nearby?.[0] === 'library' && !c.bridge[i]);
    this.crown.rotation.z = this.elapsed * .025;
    this.beacon?.parts.heart?.rotation.set(0, this.elapsed * .08, 0);
    this.beacon && Object.entries(this.beacon.parts).forEach(([name, part]) => { if (name.startsWith('orbit')) part.rotation.y = this.elapsed * .04; });
    if (nearby && g.state.mode === 'play') {
      const id = nearby[0];
      if (id === 'archive' || (id === 'library' && c.archiveChoice) || (id === 'beacon' && c.libraryChoice)) {
        if (!c.visited[id]) { c.visited[id] = true; c.checkpoint = id; this.applyWorld(); g.toast('info', 'Sanctuary remembered', 'G recalls you here. Your progress is saved.'); this.commit(); }
      }
      if (active && !c.seen[id]) {
        c.seen[id] = true;
        if (id === 'archive') g.say('The remembered sky: a Crescent. The tide at its height. Only an Ember remained.', 9);
        else if (id === 'library') g.say('Three spans once carried the keepers across this water. Ember can bind their memory.', 8);
        else g.say(c.libraryChoice === 'mercy' ? 'The vow came first. Then the names. Then the light. Promise · Name · Light.' : 'First she took our names. Then our light. Last, she made a promise. Name · Light · Promise.', 9);
        g.audio.sfx('echo_reveal'); this.commit();
      }
    }
    DIALS.forEach((d, i) => {
      const entity = g.ents.list.find(e => e.owner === this.consoles[i]); if (entity) entity.name = d.name + ' · ' + d.values[c.dials[i]];
      const a=c.dials[i]*Math.PI*2/3;this.dialPointers[i].position.set(Math.sin(a)*.12,1+Math.cos(a)*.12,.1);this.dialPointers[i].rotation.z=-a;
    });
    g.hud.memoryText = active && nearby ? (nearby[0] === 'archive' ? 'CRESCENT / HIGH TIDE / EMBER' : nearby[0] === 'library' ? 'E / BIND THE REMEMBERED CROSSING' : beaconAnswer(c).map(i => SEALS[i]).join(' / ').toUpperCase()) : '';
  }
  hint() { return campaignHint(this.game.state); }
}
