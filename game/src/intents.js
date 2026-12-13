// Telegraphed enemy intent: every foe declares its plan before you commit.
import { CLASSES } from './classes.js';
import { movementRange, attackTilesFrom, unitAt } from './pathfind.js';
import { strikeStats } from './combat.js';
import { manhattan, tileKey } from './config.js';
export function planEnemy(map, enemy, units) {
  const heroes = units.filter(u => u.side === 'player' && u.hp > 0);
  if (!heroes.length) return { kind: 'hold', label: 'Holds position' };
  const range = CLASSES[enemy.cls].range;
  let best = null;
  for (const t of movementRange(map, enemy, units).tiles) {
    if (!t.stoppable) continue;
    const ghost = Object.assign({}, enemy, { col: t.col, row: t.row });
    for (const hero of heroes) {
      const d = manhattan(ghost, hero);
      if (d < range[0] || d > range[1]) continue;
      const stats = strikeStats(map, ghost, hero, units, 0);
      const score = stats.damage * (stats.hit / 100) + (hero.cls === 'healer' ? 6 : 0) + (hero.hp <= stats.damage ? 20 : 0) - t.cost * 0.2;
      if (!best || score > best.score) best = { kind: 'attack', target: hero, dest: { col: t.col, row: t.row }, damage: stats.damage, hit: stats.hit, score, label: 'Will strike ' + hero.name + ' for ~' + stats.damage };
    }
  }
  if (best) return best;
  const nearest = heroes.slice().sort((a, b) => manhattan(enemy, a) - manhattan(enemy, b))[0];
  let dest = { col: enemy.col, row: enemy.row }; let bestDist = manhattan(enemy, nearest);
  for (const t of movementRange(map, enemy, units).tiles) {
    if (!t.stoppable) continue;
    const d = manhattan(t, nearest);
    if (d < bestDist) { bestDist = d; dest = { col: t.col, row: t.row }; }
  }
  if (dest.col === enemy.col && dest.row === enemy.row) return { kind: 'hold', label: 'Holds cover', dest };
  return { kind: 'march', target: nearest, dest, label: 'Marches toward ' + nearest.name };
}
export function planAllEnemies(map, units) {
  const plans = new Map();
  for (const e of units.filter(u => u.side === 'enemy' && u.hp > 0)) plans.set(e.id, planEnemy(map, e, units));
  return plans;
}
export function intentIcon(plan) { return plan.kind === 'attack' ? '!' : plan.kind === 'march' ? '➤' : '⛨'; }
export { unitAt, tileKey, attackTilesFrom };
