export const SIZE = { w: 1280, h: 800 };
export const places = {
  village: { x: 385, y: 383, name: 'Greyhook village' },
  shardA: { x: 573, y: 298, name: 'Pinewatch grove' },
  shardB: { x: 665, y: 502, name: 'The salt road' },
  wreck: { x: 883, y: 477, name: 'The drowned bell' },
  beacon: { x: 1014, y: 222, name: 'Northlight beacon' },
};

const islands = [
  { x: 382, y: 418, rx: 178, ry: 133, c: '#668c6e', edge: '#b1b27f' },
  { x: 565, y: 292, rx: 148, ry: 118, c: '#477d6e', edge: '#94aa7b' },
  { x: 661, y: 504, rx: 170, ry: 77, c: '#b89c6c', edge: '#e2c58b' },
  { x: 890, y: 482, rx: 153, ry: 115, c: '#557b72', edge: '#9eaa83' },
  { x: 1010, y: 224, rx: 148, ry: 117, c: '#687e70', edge: '#bab087' },
  { x: 173, y: 209, rx: 92, ry: 75, c: '#4c7c72', edge: '#9aaa7a' },
];

const trees = [
  [277,368,19],[312,320,22],[350,454,20],[416,337,23],[460,405,20],[320,483,16],[486,461,17],
  [518,270,23],[557,234,20],[600,306,21],[548,343,17],[616,249,15],[510,318,16],
  [824,446,20],[861,400,22],[916,409,20],[960,463,23],[845,535,16],[923,539,18],
  [957,190,22],[1011,163,20],[1061,219,18],[1003,263,16],[1085,263,17],[958,258,17],
  [140,194,17],[180,170,20],[202,228,18],
];

function island(ctx, item, phase) {
  ctx.save(); ctx.translate(item.x, item.y);
  ctx.fillStyle = '#082c3a55'; ctx.beginPath(); ctx.ellipse(3, 13, item.rx * 1.04, item.ry * 1.04, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = item.edge; ctx.beginPath(); ctx.ellipse(0, 0, item.rx, item.ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = item.c; ctx.beginPath(); ctx.ellipse(0, -5, item.rx - 8, item.ry - 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8d09b33'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, -8, item.rx - 19, item.ry - 18, 0, .18, Math.PI * 1.77); ctx.stroke();
  ctx.restore();
}

function tree(ctx, x, y, s, dark = false) {
  ctx.fillStyle = '#183b3d75'; ctx.beginPath(); ctx.ellipse(x + 4, y + 8, s * .72, s * .42, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#705640'; ctx.fillRect(x - 2, y - 1, 5, s * .8);
  ctx.fillStyle = dark ? '#285649' : '#28614d'; ctx.beginPath(); ctx.arc(x, y - s * .27, s * .76, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = dark ? '#42745a' : '#588360'; ctx.beginPath(); ctx.arc(x - s * .2, y - s * .45, s * .51, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c4cb8a55'; ctx.beginPath(); ctx.arc(x - s * .28, y - s * .62, s * .19, 0, Math.PI * 2); ctx.fill();
}

function label(ctx, text, x, y, sub = '') {
  ctx.textAlign = 'center'; ctx.font = '700 11px ui-sans-serif,system-ui'; ctx.fillStyle = '#fff0c9'; ctx.shadowColor = '#082a37'; ctx.shadowBlur = 8; ctx.fillText(text.toUpperCase(), x, y);
  if (sub) { ctx.font = '10px ui-sans-serif,system-ui'; ctx.fillStyle = '#d4e1c4'; ctx.fillText(sub, x, y + 15); }
  ctx.shadowBlur = 0;
}

function building(ctx, x, y, roof, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.fillStyle = '#334743'; ctx.fillRect(-18, -23, 36, 26); ctx.fillStyle = '#dbcea7'; ctx.fillRect(-15, -20, 30, 22);
  ctx.fillStyle = roof; ctx.beginPath(); ctx.moveTo(-23,-20); ctx.lineTo(0,-39); ctx.lineTo(23,-20); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#513d31'; ctx.fillRect(-4,-13,8,15); ctx.fillStyle = '#a8c7bd'; ctx.fillRect(8,-13,5,6); ctx.restore();
}

function beacon(ctx, x, y, lit, time) {
  ctx.fillStyle = '#293d3b'; ctx.beginPath(); ctx.moveTo(x-22,y+40); ctx.lineTo(x-17,y-19); ctx.lineTo(x+17,y-19); ctx.lineTo(x+22,y+40); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#dfd4b1'; ctx.fillRect(x-15,y-20,30,57); ctx.fillStyle = '#b56f4b'; ctx.fillRect(x-17,y-8,34,8);
  ctx.fillStyle = '#253b3d'; ctx.beginPath(); ctx.moveTo(x-21,y-20); ctx.lineTo(x,y-38); ctx.lineTo(x+21,y-20); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lit ? '#ffe7a5' : '#738779'; ctx.fillRect(x-8,y-30,16,12);
  if (lit) { ctx.save(); ctx.globalAlpha = .13 + Math.sin(time * 2) * .025; const g=ctx.createRadialGradient(x,y-25,5,x,y-25,178); g.addColorStop(0,'#fff3bd');g.addColorStop(1,'#fff3bd00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y-25,178,0,Math.PI*2);ctx.fill();ctx.restore(); }
}

function keeper(ctx, x, y, time) {
  // Mara stands beside the Greyhook notice post, facing the harbour path.
  ctx.fillStyle='#092a3488';ctx.beginPath();ctx.ellipse(x,y+10,11,5,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#4c6960';ctx.fillRect(x-7,y-11,14,18);
  ctx.fillStyle='#d7a56d';ctx.beginPath();ctx.arc(x,y-16,6,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#e2d2a1';ctx.beginPath();ctx.arc(x,y-18,7,Math.PI,Math.PI*2);ctx.fill();
  ctx.fillStyle='#f1d790';ctx.fillRect(x-12,y-31,24,2);
  ctx.fillStyle='#fff0c7';ctx.font='700 9px ui-sans-serif,system-ui';ctx.textAlign='center';ctx.shadowColor='#082a37';ctx.shadowBlur=6;ctx.fillText('MARA',x,y-36);ctx.shadowBlur=0;
  ctx.globalAlpha=.45+Math.sin(time*2)*.12;ctx.fillStyle='#f2d98f';ctx.beginPath();ctx.arc(x+10,y-5,2,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
}

function skiff(ctx, x, y, heading, moving, time) {
  ctx.save();ctx.translate(x,y);ctx.rotate(heading||0);
  if(moving){ctx.strokeStyle='#c6e7dc88';ctx.lineWidth=2;for(let i=1;i<=3;i++){const drift=8+i*9+Math.sin(time*5+i)*2;ctx.beginPath();ctx.moveTo(-drift,-i*4);ctx.quadraticCurveTo(-drift-9,0,-drift, i*4);ctx.stroke();}}
  ctx.fillStyle='#082c3a88';ctx.beginPath();ctx.ellipse(0,10,24,8,0,0,Math.PI*2);ctx.fill();
  // Narrow clinker-built hull, pointed at the bow.
  ctx.fillStyle='#704b35';ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(15,9);ctx.quadraticCurveTo(0,13,-18,8);ctx.lineTo(-25,0);ctx.lineTo(-17,-8);ctx.quadraticCurveTo(1,-11,17,-7);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#d5ad70';ctx.lineWidth=2;ctx.stroke();ctx.strokeStyle='#a9794b';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-16,0);ctx.lineTo(19,0);ctx.moveTo(-11,-5);ctx.lineTo(-11,6);ctx.stroke();
  ctx.fillStyle='#ddc38c';ctx.fillRect(-3,-3,9,6);
  ctx.strokeStyle='#e4d5ae';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-12,-5);ctx.lineTo(13,-15);ctx.stroke();
  ctx.fillStyle='#f2e6c5';ctx.beginPath();ctx.moveTo(-10,-6);ctx.lineTo(9,-13);ctx.lineTo(5,-2);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#c99a62';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-10,4);ctx.lineTo(-23,14);ctx.stroke();
  ctx.restore();
}

export function drawWorld(ctx, state, time) {
  ctx.clearRect(0,0,SIZE.w,SIZE.h);
  const bg=ctx.createLinearGradient(0,0,0,SIZE.h);bg.addColorStop(0,'#174858');bg.addColorStop(.57,'#176078');bg.addColorStop(1,'#0c4358');ctx.fillStyle=bg;ctx.fillRect(0,0,SIZE.w,SIZE.h);
  for(let i=0;i<66;i++) { const x=(i*197+40)%SIZE.w,y=(i*113+32)%SIZE.h;ctx.strokeStyle=`rgba(184,220,206,${.07+((i%4)*.018)})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y+Math.sin(time*.5+i)*2);ctx.quadraticCurveTo(x+13,y-3,x+28,y+1);ctx.stroke(); }
  islands.forEach((p,i)=>island(ctx,p,i));
  if (!state.low) {
    // Floodwater cuts the two overlapping island silhouettes into separate shores.
    ctx.lineCap='round';ctx.strokeStyle='#176078';ctx.lineWidth=34;ctx.beginPath();ctx.moveTo(489,423);ctx.bezierCurveTo(513,443,529,462,532,484);ctx.bezierCurveTo(534,507,550,531,563,552);ctx.stroke();
    ctx.beginPath();ctx.moveTo(737,423);ctx.bezierCurveTo(765,444,780,466,780,489);ctx.bezierCurveTo(779,514,795,539,809,563);ctx.stroke();
    ctx.strokeStyle='#8bd0cf66';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(494,442);ctx.quadraticCurveTo(518,458,525,482);ctx.moveTo(745,442);ctx.quadraticCurveTo(772,464,775,489);ctx.stroke();
  }
  // The pale sandbar is a real route only while the water is ebbing.
  ctx.save();ctx.lineCap='round';ctx.lineWidth=state.low?16:11;ctx.strokeStyle=state.low?'#ead59a':'#82b2b06e';ctx.setLineDash(state.low?[]:[8,10]);ctx.beginPath();ctx.moveTo(484,461);ctx.quadraticCurveTo(565,535,633,515);ctx.quadraticCurveTo(730,489,812,501);ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=3;ctx.strokeStyle=state.low?'#fff0bd88':'#cbe5d344';ctx.beginPath();ctx.moveTo(484,461);ctx.quadraticCurveTo(565,535,633,515);ctx.quadraticCurveTo(730,489,812,501);ctx.stroke();ctx.restore();
  // A raised forest causeway remains open; the outer salt route vanishes at flood.
  ctx.lineCap='round';ctx.strokeStyle='#9caa7a';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(489,381);ctx.quadraticCurveTo(515,329,525,321);ctx.stroke();ctx.strokeStyle='#d4c48a';ctx.lineWidth=3;ctx.stroke();
  trees.forEach(([x,y,s],i)=>tree(ctx,x,y,s,i%4===0));
  // Greyhook: roofs and a small sheltered harbour.
  building(ctx,354,397,'#a95f48',.88);building(ctx,408,425,'#b96e50',.78);building(ctx,435,371,'#8e5947',.68);
  ctx.fillStyle='#244e52';ctx.beginPath();ctx.ellipse(285,457,34,18,-.2,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#b6d3c577';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#e5cc91';ctx.fillRect(279,442,13,26);ctx.fillStyle='#c57951';ctx.beginPath();ctx.moveTo(276,443);ctx.lineTo(285,431);ctx.lineTo(295,443);ctx.closePath();ctx.fill();
  if(!state.sailing)skiff(ctx,state.skiff.x,state.skiff.y,-.12,false,time);
  keeper(ctx,393,399,time);
  label(ctx,'Greyhook',386,485,'keepers’ village');
  // Pinewatch ridge and old stone ring.
  ctx.fillStyle='#526d60';ctx.beginPath();ctx.moveTo(518,293);ctx.lineTo(553,211);ctx.lineTo(580,276);ctx.lineTo(604,222);ctx.lineTo(629,302);ctx.closePath();ctx.fill();
  ctx.fillStyle='#90a184';ctx.beginPath();ctx.moveTo(553,211);ctx.lineTo(565,241);ctx.lineTo(546,231);ctx.closePath();ctx.fill();
  for(let i=0;i<5;i++){const a=i*Math.PI*2/5;ctx.fillStyle='#aab895';ctx.beginPath();ctx.ellipse(570+Math.cos(a)*27,295+Math.sin(a)*16,5,8,a,0,Math.PI*2);ctx.fill();}
  label(ctx,'Pinewatch',569,371,'the high trail');
  // Salt road marker and tidal pools.
  for(let i=0;i<7;i++){const x=542+i*37,y=526-Math.sin(i*.6)*12;ctx.fillStyle=i%2?'#d3ba80':'#b9a06c';ctx.beginPath();ctx.ellipse(x,y,13,5,-.2,0,Math.PI*2);ctx.fill();}
  ctx.fillStyle='#456c6a';ctx.beginPath();ctx.ellipse(630,471,24,9,.1,0,Math.PI*2);ctx.fill();ctx.fillStyle='#8dd1c4';ctx.beginPath();ctx.ellipse(626,469,12,4,.1,0,Math.PI*2);ctx.fill();
  label(ctx,'Salt road',665,574,state.low?'road above water':'flooded causeway');
  // Wreck timbers and its bell tower.
  ctx.save();ctx.translate(890,482);ctx.rotate(-.2);ctx.fillStyle='#493d35';ctx.fillRect(-42,-8,86,9);ctx.fillRect(-25,-25,8,46);ctx.fillRect(17,-29,7,50);ctx.strokeStyle='#bd966a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-25,-20);ctx.lineTo(19,13);ctx.moveTo(23,-20);ctx.lineTo(-24,14);ctx.stroke();ctx.fillStyle='#cfb270';ctx.beginPath();ctx.arc(0,-28,7,0,Math.PI*2);ctx.fill();ctx.restore();
  label(ctx,'The drowned bell',891,565,'wreck of the Aster');
  // Northlight is visible from most of the chart.
  beacon(ctx,1012,237,state.lit,time);label(ctx,'Northlight',1014,319,state.lit?'the coast is awake':'last signal · dark');
  // Shards pulse at a distance so their objective is readable before interaction.
  const shards=[{p:places.shardA,got:state.shards[0]},{p:places.shardB,got:state.shards[1]},{p:places.wreck,got:state.shards[2]}];
  shards.forEach(({p,got},i)=>{if(got)return;const r=11+Math.sin(time*3+i)*2;ctx.save();ctx.shadowColor='#f4df9b';ctx.shadowBlur=17;ctx.fillStyle='#f2d98f';ctx.beginPath();ctx.moveTo(p.x,p.y-r);ctx.lineTo(p.x+r*.55,p.y);ctx.lineTo(p.x,p.y+r);ctx.lineTo(p.x-r*.55,p.y);ctx.closePath();ctx.fill();ctx.restore();});
  // Painted sea lanes lead the eye from home to the beacon.
  ctx.save();ctx.setLineDash([3,10]);ctx.lineWidth=2;ctx.strokeStyle='#d4e9d044';ctx.beginPath();ctx.moveTo(426,385);ctx.quadraticCurveTo(720,197,945,221);ctx.stroke();ctx.restore();
  // Player has a clear silhouette and a ground shadow.
  if(state.sailing){
    skiff(ctx,state.skiff.x,state.skiff.y,state.heading,state.moving,time);
    ctx.fillStyle='#e5b66f';ctx.beginPath();ctx.ellipse(state.player.x-2,state.player.y-1,7,10,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#f4e6bf';ctx.beginPath();ctx.arc(state.player.x-2,state.player.y-10,5,0,Math.PI*2);ctx.fill();ctx.fillStyle='#435856';ctx.beginPath();ctx.arc(state.player.x-2,state.player.y-11,5,Math.PI,Math.PI*2);ctx.fill();
  } else {
    ctx.fillStyle='#092a3488';ctx.beginPath();ctx.ellipse(state.player.x,state.player.y+11,14,7,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#e5b66f';ctx.beginPath();ctx.ellipse(state.player.x,state.player.y-4,9,13,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#f4e6bf';ctx.beginPath();ctx.arc(state.player.x,state.player.y-12,6,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#435856';ctx.beginPath();ctx.arc(state.player.x,state.player.y-13,6,Math.PI,Math.PI*2);ctx.fill();
    ctx.fillStyle='#fff1c4';ctx.beginPath();ctx.arc(state.player.x+2,state.player.y-12,1.3,0,Math.PI*2);ctx.fill();
  }
  // Soft chart edge vignette and a north mark.
  const v=ctx.createRadialGradient(640,400,270,640,400,780);v.addColorStop(0,'#001b2600');v.addColorStop(1,'#061e2b65');ctx.fillStyle=v;ctx.fillRect(0,0,SIZE.w,SIZE.h);
}

export function onLand(x,y) {
  return islands.some(i => ((x-i.x)/i.rx)**2 + ((y-i.y)/i.ry)**2 < .92);
}
