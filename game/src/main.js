import { SIZE, places, drawWorld, onLand } from './world.js';
import { SKIFF_MOORING, nearSkiff, canDisembark, moveSkiff, canWalkOnFoot, configureShotState } from './mechanics.js';

const canvas = document.querySelector('#world');
const ctx = canvas.getContext('2d', { alpha: false });
const ui = {
  start: document.querySelector('#start'), begin: document.querySelector('#begin'),
  quest: document.querySelector('#quest'), detail: document.querySelector('#detail'),
  tide: document.querySelector('#tide'), note: document.querySelector('#tidenote'), fill: document.querySelector('#fill'),
  target: document.querySelector('#target'), toast: document.querySelector('#toast'), steps: [...document.querySelectorAll('.step')],
  travel: document.querySelector('#travel'),
};
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const keys = new Set();
let last = performance.now(), elapsed = 0, toastTimer = 0;

function freshState() {
  return { player: { x: 364, y: 435 }, skiff: { ...SKIFF_MOORING }, sailing: false, moving: false, heading: 0, started: false, stage: 0, shards: [false,false,false], lit: false, low: true, tideTime: 0 };
}
const state = freshState();

function announce(message) {
  ui.toast.textContent = message; ui.toast.classList.add('show'); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ui.toast.classList.remove('show'), 2300);
}

function nearest() {
  const p = state.player;
  const candidates = [
    { at: places.village, stage: 0, distance: 1e4, kind: 'keeper' },
    { at: places.shardA, stage: 1, distance: 1e4, kind: 'shard', index: 0 },
    { at: places.shardB, stage: 2, distance: 1e4, kind: 'shard', index: 1 },
    { at: places.wreck, stage: 3, distance: 1e4, kind: 'shard', index: 2 },
    { at: places.beacon, stage: 4, distance: 1e4, kind: 'beacon' },
  ];
  for (const c of candidates) c.distance = Math.hypot(p.x-c.at.x,p.y-c.at.y);
  return candidates.filter(c => c.stage === state.stage && c.distance < 42).sort((a,b)=>a.distance-b.distance)[0];
}

function setCopy() {
  const copy = [
    ['Wake the old signal','Find the keeper in Greyhook village. The beacon has been dark for a generation.','THE BEACON'],
    ['A lens in the pines','Recover the first glass shard at the old stone ring in Pinewatch.','PINEWATCH'],
    ['Read the salt road','Cross while the tide ebbs. A shard glints beside the low pools.','SALT ROAD'],
    ['The bell below','The wreck is only reachable by the exposed causeway. Find the last shard.','DROWNED BELL'],
    ['Bring back Northlight','Climb to the beacon and set the keeper’s lens in its cradle.','NORTHLIGHT'],
    ['The coast remembers','Northlight sweeps the islands. Your voyage is complete.','HOME'],
  ][state.stage];
  ui.quest.textContent = copy[0]; ui.detail.textContent = copy[1]; ui.target.textContent = copy[2];
  ui.steps.forEach((el,i)=>el.classList.toggle('on',i<state.shards.filter(Boolean).length));
}

function interact() {
  if (!state.started) return;
  if (state.sailing) { announce('Beach the skiff before approaching the keeper or a lens.'); return; }
  const c = nearest();
  if (!c) { announce('Nothing close enough to answer. Follow the little gold glints.'); return; }
  if (c.kind === 'keeper') {
    state.stage = 1; announce('Keeper Mara: “The tide keeps what the sea has not taken.”');
  } else if (c.kind === 'shard') {
    if ((c.index === 1 || c.index === 2) && !state.low) { announce('The water is too high. Wait for the ebb.'); return; }
    state.shards[c.index] = true; state.stage++;
    announce(['','First light, found beneath the pines.','A warm glimmer from the salt road.','The bell rings once, under the waves.'][c.index+1]);
  } else if (c.kind === 'beacon') {
    state.lit = true; state.stage = 5; announce('NORTHLIGHT IS RESTORED — the coast remembers.');
  }
  setCopy();
}

function walkable(x,y) {
  return canWalkOnFoot(x,y,state.low,onLand);
}

function move(dt) {
  if (!state.started) return;
  state.moving=false;
  let dx=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0);
  let dy=(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('w')||keys.has('arrowup')?1:0);
  if (!dx && !dy) return;
  const n=Math.hypot(dx,dy);
  if (state.sailing) {
    state.heading = Math.atan2(dy, dx);
    state.moving=true;
    state.skiff = moveSkiff(state.skiff, dx, dy, dt);
    state.player = { ...state.skiff };
    return;
  }
  const speed=160;
  dx=dx/n*speed*dt; dy=dy/n*speed*dt;
  const p=state.player;
  if(walkable(p.x+dx,p.y))p.x+=dx;
  if(walkable(p.x,p.y+dy))p.y+=dy;
  p.x=Math.max(50,Math.min(1225,p.x));p.y=Math.max(80,Math.min(730,p.y));
}

function resize() {
  const ratio=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(innerWidth*ratio);canvas.height=Math.round(innerHeight*ratio);
  ctx.setTransform(canvas.width/SIZE.w,0,0,canvas.height/SIZE.h,0,0);
}

function render(now) {
  const dt=Math.min(.05,(now-last)/1000);last=now;elapsed+=dt;
  if(state.started && !shot) {
    state.tideTime=(state.tideTime+dt)%28;
    const low=state.tideTime<14;
    if(low!==state.low){state.low=low;announce(low?'The water draws back. The salt road opens.':'Flood tide — the outer causeway is going under.');}
  }
  move(dt);
  drawWorld(ctx,state,elapsed);
  ui.travel.textContent=state.sailing?'SAILING · SKIFF':'ON FOOT';
  ui.travel.classList.toggle('sailing',state.sailing);
  const pos=state.tideTime/28*100;ui.fill.style.width=`${Math.max(4,Math.min(100,pos))}%`;
  ui.tide.textContent=state.low?'EBB · LOW WATER':'FLOOD · HIGH WATER';
  ui.note.textContent=state.low?'The salt road is open':'The outer causeway is underwater';
  requestAnimationFrame(render);
}

function start() { if(state.started)return;state.started=true;ui.start.classList.add('hidden');setCopy(); }
function toggleSkiff() {
  if (!state.started) { start(); return; }
  if (state.sailing) {
    if (!canDisembark(state.skiff.x,state.skiff.y,onLand)) { announce('Too far offshore to leave the skiff. Beach on an island first.'); return; }
    state.sailing=false; announce('You step ashore. The skiff waits at the waterline.'); return;
  }
  if (!nearSkiff(state.player,state.skiff)) { announce('The skiff is moored at Greyhook harbour.'); return; }
  state.sailing=true; state.player={...state.skiff}; announce('You board the skiff. Steer with WASD or the arrow keys.');
}
function restart() { Object.assign(state,freshState());ui.start.classList.remove('hidden');ui.toast.classList.remove('show');setCopy(); }
ui.begin.addEventListener('click',start);
window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();if(e.repeat&&k===' ')return;if(k==='e'){interact();return;}if(k==='r'){restart();return;}if(k===' '){toggleSkiff();return;}keys.add(k);});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
window.addEventListener('blur',()=>keys.clear());window.addEventListener('resize',resize);

// Deterministic capture states are normal game states with a known starting tide and progress.
if (shot) {
  configureShotState(state,shot);
  ui.start.classList.toggle('hidden',state.started);
  setCopy();
}
resize();requestAnimationFrame(render);

// A read-only state contract makes browser checks report what the running game believes.
window.__tidebound = Object.freeze({ snapshot: () => Object.freeze({ stage:state.stage, shards:[...state.shards], lit:state.lit, lowTide:state.low, sailing:state.sailing, skiff:{...state.skiff}, player:{...state.player} }) });
