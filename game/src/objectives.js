// Victory and defeat checks for every objective kind.
export function checkObjective(G) {
  const heroes = G.units.filter(u => u.side === 'player');
  const foes = G.units.filter(u => u.side === 'enemy');
  const lord = heroes.find(u => u.cls === 'lord');
  if (lord && lord.hp <= 0) return { over: true, victory: false, reason: 'Sera has fallen. The banner falls with her.' };
  if (!heroes.some(u => u.hp > 0)) return { over: true, victory: false, reason: 'The banner is broken.' };
  const obj = G.map.objective;
  if (obj === 'rout' && !foes.some(u => u.hp > 0)) return { over: true, victory: true, reason: 'Enemy routed. The field is yours.' };
  if (obj === 'boss' && !foes.some(u => u.cls === 'boss' && u.hp > 0)) return { over: true, victory: true, reason: 'The Usurper falls. Raise the banner!' };
  if (obj === 'seize' && lord && G.map.grid[lord.row][lord.col] === 'G') return { over: true, victory: true, reason: 'Gate seized. The siege is broken.' };
  if (obj === 'defend' && G.turn > G.map.turnLimit) return { over: true, victory: true, reason: 'The bridge held. Reinforcements arrive.' };
  if (obj === 'escape' && heroes.filter(u => u.hp > 0 && u.col >= 11).length >= 4) return { over: true, victory: true, reason: 'Four heroes across the flood. Safe!' };
  if (obj === 'visit' && G.visited >= 2 && !foes.some(u => u.hp > 0)) return { over: true, victory: true, reason: 'Villages saved and raiders routed.' };
  if (G.turn > G.map.turnLimit && obj !== 'defend') return { over: true, victory: false, reason: 'Turn limit reached. The enemy regroups.' };
  return { over: false, victory: false, reason: '' };
}
export function objectiveProgress(G) {
  const foesLeft = G.units.filter(u => u.side === 'enemy' && u.hp > 0).length;
  if (G.map.objective === 'defend') return 'Hold: turn ' + Math.min(G.turn, G.map.turnLimit) + ' of ' + G.map.turnLimit;
  if (G.map.objective === 'visit') return 'Villages ' + G.visited + '/2 · Foes left ' + foesLeft;
  if (G.map.objective === 'escape') return 'Across: ' + G.units.filter(u => u.side === 'player' && u.hp > 0 && u.col >= 11).length + '/4';
  return 'Foes left ' + foesLeft + ' · Turn ' + G.turn + '/' + G.map.turnLimit;
}
