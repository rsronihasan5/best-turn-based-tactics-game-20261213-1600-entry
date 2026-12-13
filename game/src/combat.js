// Combat resolution: damage, hit, crit, doubling, counters and miss reasons.
import { CLASSES } from './classes.js';
import { WEAPONS, triangleBonus, effectiveAgainst, canCounter } from './weapons.js';
import { terrainDefence, terrainAvoid, terrainAt } from './terrain.js';
import { supportBonus, moraleCritBonus } from './supports.js';
import { weatherHitBonus, weatherCritBonus, weatherAvoidBonus } from './weather.js';
import { manhattan } from './config.js';
import { clamp } from './util.js';
export function strikeStats(map, attacker, defender, units, morale) {
  const aCls = CLASSES[attacker.cls], dCls = CLASSES[defender.cls];
  const weapon = WEAPONS[aCls.weapon], dWeapon = WEAPONS[dCls.weapon];
  const tri = triangleBonus(aCls.weapon, dCls.weapon);
  const eff = effectiveAgainst(aCls.weapon, dCls);
  const dist = manhattan(attacker, defender);
  const defence = aCls.magic ? defender.res : defender.def + terrainDefence(map, defender.col, defender.row);
  const kindle = attacker.cls === 'mage' ? Math.floor(terrainDefence(map, defender.col, defender.row) / 2) : 0;
  const dive = (attacker.cls === 'flyer' && ['H', 'M'].includes(map.grid[attacker.row][attacker.col])) ? 3 : 0;
  const wall = (defender.cls === 'knight' && units.some(u => u.side === defender.side && u !== defender && u.hp > 0 && manhattan(u, defender) === 1)) ? 2 : 0;
  const damage = Math.max(0, attacker.atk + weapon.might * eff.mult + tri.dmg + dive + kindle - defence - wall);
  const support = supportBonus(attacker, units);
  const dSupport = supportBonus(defender, units);
  const hillHit = map.grid[attacker.row][attacker.col] === 'H' ? 10 : 0;
  const deadeye = (attacker.cls === 'archer' && ['H', 'F'].includes(map.grid[attacker.row][attacker.col])) ? 15 : 0;
  const avoid = defender.spd * 2 + terrainAvoid(map, defender.col, defender.row) + dSupport.avo + weatherAvoidBonus(map);
  const hit = clamp(weapon.hit + attacker.spd * 2 + tri.hit + support.hit + hillHit + deadeye + weatherHitBonus(map, dist) - avoid, 5, 100);
  const brutal = (attacker.cls === 'brigand' && defender.hp < defender.maxHp / 2) ? 10 : 0;
  const crit = defender.cls === 'armor' ? 0 : clamp(weapon.crit + Math.floor(attacker.spd / 2) + brutal + moraleCritBonus(morale || 0) + weatherCritBonus(map) - defender.spd, 0, 60);
  const doubles = attacker.spd >= defender.spd + 4;
  const reasons = [];
  if (tri.label !== 'Neutral matchup') reasons.push(tri.label + ' (' + (tri.hit > 0 ? '+' : '') + tri.hit + ' Hit)');
  if (eff.label) reasons.push(eff.label);
  if (terrainAvoid(map, defender.col, defender.row)) reasons.push(defender.name + ' in ' + terrainAt(map, defender.col, defender.row).name + ': +' + terrainAvoid(map, defender.col, defender.row) + ' Avoid');
  if (support.label) reasons.push(support.label);
  if (dive) reasons.push('Dive attack: +3 damage');
  if (wall) reasons.push('Wall: -2 damage beside an ally');
  return { damage, hit, crit, doubles, dist, reasons, weaponName: weapon.name, counterWeapon: dWeapon.name };
}
export function forecast(map, attacker, defender, units, morale) {
  const atk = strikeStats(map, attacker, defender, units, morale);
  const dist = manhattan(attacker, defender);
  const counter = canCounter(defender, dist, CLASSES) ? strikeStats(map, defender, attacker, units, 0) : null;
  return { attacker, defender, atk, counter, dist };
}
export function resolveStrike(stats, rng) {
  const roll = rng.range(1, 100);
  if (roll > stats.hit) return { hit: false, crit: false, damage: 0, roll, why: 'rolled ' + roll + ' vs ' + stats.hit + ' Hit — cover and speed won' };
  const crit = rng.chance(stats.crit);
  return { hit: true, crit, damage: crit ? stats.damage * 3 : stats.damage, roll, why: crit ? 'CRITICAL x3!' : 'hit (' + roll + ' ≤ ' + stats.hit + ')' };
}
export function healAmount(healer) { return 10 + Math.floor(healer.res / 2); }
