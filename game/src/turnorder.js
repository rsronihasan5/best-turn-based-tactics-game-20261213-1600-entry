// Turn order strip data: fastest first, acted units dimmed.
export function turnOrder(units) {
  return units.filter(u => u.hp > 0).slice().sort((a, b) => (b.spd - a.spd) || a.name.localeCompare(b.name));
}
export function nextToAct(units, side) {
  return turnOrder(units).find(u => u.side === side && !u.acted) || null;
}
export function phaseLabel(G) {
  if (G.over) return G.victory ? 'VICTORY' : 'DEFEAT';
  return G.phase === 'player' ? 'PLAYER PHASE' : 'ENEMY PHASE';
}
export function aliveCount(units, side) { return units.filter(u => u.side === side && u.hp > 0).length; }
