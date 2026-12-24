export const SKIFF_MOORING = Object.freeze({ x: 302, y: 455 });
export const SKIFF_BOARD_RADIUS = 70;

export function configureShotState(state, shot) {
  state.started = shot !== 'cover';
  state.low = shot === 'ebb' || shot === 'cover' || shot === 'skiff';
  state.tideTime = shot === 'flood' ? 20 : shot === 'ebb' ? 5 : 0;
  if (shot === 'ebb') { state.stage = 2; state.shards[0] = true; state.player = { x: 578, y: 478 }; }
  if (shot === 'skiff') {
    state.stage = 2; state.shards[0] = true; state.sailing = true;
    state.skiff = { x: 700, y: 350 }; state.player = { ...state.skiff };
  }
  if (shot === 'crossing') { state.stage = 3; state.shards[0] = state.shards[1] = true; state.player = { x: 840, y: 502 }; }
  if (shot === 'beacon') { state.stage = 5; state.shards = [true, true, true]; state.lit = true; state.player = { x: 1004, y: 279 }; }
}

export function nearSkiff(player, skiff, radius = SKIFF_BOARD_RADIUS) {
  return Math.hypot(player.x - skiff.x, player.y - skiff.y) <= radius;
}

export function canDisembark(x, y, onLand) {
  return onLand(x, y);
}

export function moveSkiff(position, dx, dy, dt, speed = 190) {
  const magnitude = Math.hypot(dx, dy);
  if (!magnitude) return { ...position };
  return {
    x: Math.max(35, Math.min(1245, position.x + dx / magnitude * speed * dt)),
    y: Math.max(65, Math.min(755, position.y + dy / magnitude * speed * dt)),
  };
}

function pathDistance(x,y,ax,ay,bx,by) {
  const vx=bx-ax,vy=by-ay,wx=x-ax,wy=y-ay;
  const t=Math.max(0,Math.min(1,(wx*vx+wy*vy)/(vx*vx+vy*vy)));
  return Math.hypot(x-(ax+t*vx),y-(ay+t*vy));
}

export function canWalkOnFoot(x,y,lowTide,onLand) {
  if (!lowTide && ((x>490&&x<560&&y>425&&y<552)||(x>737&&x<812&&y>425&&y<580))) return false;
  if (onLand(x,y)) return true;
  if (pathDistance(x,y,475,420,530,317)<18) return true;
  if (pathDistance(x,y,484,461,633,515)<20 && lowTide) return true;
  if (pathDistance(x,y,633,515,812,501)<20 && lowTide) return true;
  if (pathDistance(x,y,970,297,922,381)<20) return true;
  if (pathDistance(x,y,922,381,896,410)<20) return true;
  return false;
}
