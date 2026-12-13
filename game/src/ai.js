// Enemy phase execution: foes carry out the plans they telegraphed.
import { planEnemy } from './intents.js';
import { forecast, resolveStrike } from './combat.js';
import { unitAt } from './pathfind.js';
export function runEnemyPhase(G, hooks) {
  const foes = G.units.filter(u => u.side === 'enemy' && u.hp > 0);
  for (const foe of foes) {
    if (G.over) break;
    const plan = planEnemy(G.map, foe, G.units);
    if (plan.dest && !unitAt(G.units, plan.dest.col, plan.dest.row)) { foe.col = plan.dest.col; foe.row = plan.dest.row; }
    if (plan.kind === 'attack' && plan.target && plan.target.hp > 0) {
      hooks.strike(foe, plan.target);
    } else {
      G.log.push(foe.name + ' ' + (plan.kind === 'march' ? 'marches closer.' : 'holds cover.'));
    }
    foe.acted = true;
  }
}
export function enemyStrike(G, foe, target) {
  const fc = forecast(G.map, foe, target, G.units, 0);
  const res = resolveStrike(fc.atk, G.rng);
  if (res.hit) { target.hp -= res.damage; G.log.push(foe.name + ' hits ' + target.name + ' for ' + res.damage + (res.crit ? ' (CRIT!)' : '') + '.'); }
  else G.log.push(foe.name + ' misses ' + target.name + ' — ' + res.why + '.');
  return res;
}
