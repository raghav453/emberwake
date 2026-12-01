// A staged gameplay trailer: real High rendering, reconstruction logic and original score.
export default async function(f){
 await f.begin(48,27);
 await f.ev(()=>{const el=document.createElement('div');el.id='film-copy';el.style.cssText='position:fixed;bottom:9%;left:0;width:100%;text-align:center;color:#e9dcc5;font:28px Georgia;letter-spacing:.12em;pointer-events:none;text-shadow:0 2px 12px #000;z-index:50';document.body.append(el);});
 const caption=text=>f.ev(text=>document.getElementById('film-copy').textContent=text,text);
 const camera=async(site,dx,dz,dy,ty=3)=>f.ev(([site,dx,dz,dy,ty])=>{const g=TP.game,s=g.campaign.sites[site],x=s.x+dx,z=s.z+dz,y=s.y+dy,vx=s.x-x,vz=s.z-z;g.debugCam={x,y,z,heading:Math.atan2(vx,-vz),pitch:Math.atan2(s.y+ty-y,Math.hypot(vx,vz))};g.player.teleport(s.x,s.y+.1,s.z+7,0);},[site,dx,dz,dy,ty]);
 f.cut('A keeper’s last memory');await f.wait(3);
 await f.ev(()=>{TP.play();const g=TP.game;g._fade.v=g._fade.to=0;g.state.time.hour=18.1;g.engine.hour=18.1;});
 await camera('archive',12,20,6,4);await caption('A keeper vanished. Her memories did not.');await f.wait(4);
 await f.ev(()=>{const g=TP.game;g.memory.claim();g.memory.toggle();});await caption('SEE WHAT ONCE STOOD HERE');await f.wait(3);
 await f.ev(()=>{const c=TP.game.campaign;c.turn(0);c.turn(1);c.turn(1);c.bindArchive();});await caption('');await f.wait(2);
 await f.ev(()=>TP.game.actions.chooseMemory('names'));await caption('CHOOSE WHAT RETURNS');await f.wait(3);
 f.cut('The lost crossing');await f.ev(()=>TP.game.campaign.journey('library'));await f.wait(1.5);
 await camera('library',18,12,6,1);await caption('BIND THE PAST INTO THE PRESENT');await f.wait(3);
 for(let i=0;i<3;i++){await f.ev(i=>TP.game.campaign.bindBridge(i),i);await f.wait(.5);}
 await caption('');await f.wait(2);
 await f.ev(()=>{const g=TP.game,l=g.world.layout.scriptorium;g.debugCam=null;g.player.teleport(l.x+8,l.y+.1,l.z,Math.PI/2,0);});
 f.down('KeyW');await f.wait(2.5);f.up('KeyW');
 await f.ev(()=>TP.game.campaign.readLedger());await f.wait(2);await f.ev(()=>TP.game.actions.chooseMemory('truth'));
 f.cut('The final night');await f.ev(()=>TP.game.campaign.journey('beacon'));await f.wait(1.5);
 await camera('beacon',13,20,7,4);await caption('RECONSTRUCT THE FINAL NIGHT');await f.wait(3);
 for(let i=0;i<3;i++){await f.ev(i=>TP.game.campaign.seal(i),i);await f.wait(.5);}
 await f.ev(()=>{TP.game.debugCam=null;TP.game.endgame.begin();});await caption('');await f.wait(2);
 await f.ev(()=>TP.game.actions.chooseEnding('release'));await f.wait(5);
 await f.ev(()=>{const g=TP.game;g._cut=null;g._busy=false;g.player.frozen=false;g.setMode('play');g.state.time.hour=6.4;g.engine.hour=6.4;g._cleared=1;for(const r in g.state.world.gloom)g.state.world.gloom[r]=0;g.campaign.applyWorld();g.bus.emit('ending',{phase:null});});
 await camera('beacon',15,21,8,4);await caption('EVERY MEMORY LEAVES A TRACE');await f.wait(2.5);
 await caption('EMBERWAKE  /  ECHOES OF VEYR');await f.until(48);
}
