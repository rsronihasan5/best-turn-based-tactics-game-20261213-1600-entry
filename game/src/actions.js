// Player actions: select, move, attack, heal, wait, items and ending the turn.
import { CLASSES } from './classes.js';
import { movementRange, attackTilesFrom, unitAt } from './pathfind.js';
import { forecast, resolveStrike, healAmount } from './combat.js';
import { expForCombat, expForHeal, gainExp } from './levelup.js';
import { checkObjective } from './objectives.js';
import { planAllEnemies } from './intents.js';
import { runEnemyPhase } from './ai.js';
import { terrainHeal, terrainAt } from './terrain.js';
import { villageGift, battleSpoils } from './economy.js';
import { applyItem, ITEMS } from './items.js';
import { adjustMorale } from './supports.js';
import { pushLog, turnBanner } from './log.js';
import { sfx, ensureAudio } from './audio.js';
import { burst, healMotes } from './particles.js';
import { addFloater } from './floaters.js';
import { tileCenterX, tileCenterY, manhattan } from './config.js';
import { heroSnapshot } from './state.js';
import { saveCampaign } from './save.js';
export function refreshPlans(G) { G.plans = planAllEnemies(G.map, G.units); }
export function selectUnit(G, unit) {
  G.selected = unit; G.mode = 'move'; G.forecast = null;
  G.moveTiles = movementRange(G.map, unit, G.units).tiles;
  G.attackTiles = attackTilesFrom(unit.col, unit.row, CLASSES[unit.cls].range);
  ensureAudio(G.campaign.sound); sfx.select();
}
export function deselect(G) { G.selected = null; G.mode = 'idle'; G.forecast = null; G.moveTiles = []; G.attackTiles = []; }
export function moveSelectedTo(G, col, row) {
  const u = G.selected; if (!u) return false;
  const tile = G.moveTiles.find(t => t.col === col && t.row === row && t.stoppable);
  if (!tile) return false;
  u.col = col; u.row = row; G.mode = 'action'; G.pendingDest = { col, row };
  G.attackTiles = attackTilesFrom(col, row, CLASSES[u.cls].range);
  sfx.move();
  const ch = G.map.grid[row][col];
  if (ch === 'V' && u.side === 'player') {
    const gift = villageGift(u);
    G.campaign.gold += gift; G.visited += 1;
    pushLog(G, u.name + ' visits the village: +' + gift + ' G and grateful supplies.');
    addFloater(G.floaters, tileCenterX(col), tileCenterY(row) - 34, '+' + gift + ' G', '#f2c14e', true);
    sfx.coin(); adjustMorale(G, 1, 'a village saved');
    G.map = { ...G.map, grid: G.map.grid.map((r, i) => i === row ? r.substring(0, col) + '.' + r.substring(col + 1) : r) };
  }
  return true;
}
export function targetsInRange(G, unit) {
  const range = CLASSES[unit.cls].range;
  return G.units.filter(u => u.hp > 0 && u.side !== unit.side && manhattan(unit, u) >= range[0] && manhattan(unit, u) <= range[1]);
}
export function alliesInHealRange(G, unit) {
  return G.units.filter(u => u.hp > 0 && u.side === unit.side && u !== unit && manhattan(unit, u) === 1 && u.hp < u.maxHp);
}
export function openForecast(G, defender) {
  G.forecast = forecast(G.map, G.selected, defender, G.units, G.campaign.morale);
  G.mode = 'forecast';
}
function fxAt(G, unit, colour) { burst(G.particles, tileCenterX(unit.col), tileCenterY(unit.row) - 6, colour, 16, 110); }
function applyStrike(G, attacker, defender, stats, isCounter) {
  const res = resolveStrike(stats, G.rng);
  const weapon = CLASSES[attacker.cls].weapon;
  if (res.hit) {
    defender.hp -= res.damage;
    if (weapon === 'bow') sfx.bow(); else if (weapon === 'tome') sfx.magic(); else sfx.sword();
    if (res.crit) { sfx.crit(); if (attacker.side === 'player') G.campaign.stats.crits += 1; }
    fxAt(G, defender, res.crit ? '#f2c14e' : '#e4572e');
    addFloater(G.floaters, tileCenterX(defender.col), tileCenterY(defender.row) - 36, (res.crit ? 'CRIT ' : '') + '-' + res.damage, res.crit ? '#f2c14e' : '#ff8a7a', res.crit);
    pushLog(G, attacker.name + (isCounter ? ' counters ' : ' strikes ') + defender.name + ' for ' + res.damage + (res.crit ? ' — CRITICAL!' : '') + ' (' + defender.hp + ' HP left)');
  } else {
    sfx.miss();
    addFloater(G.floaters, tileCenterX(defender.col), tileCenterY(defender.row) - 36, 'MISS', '#d8e2ec', false);
    pushLog(G, attacker.name + ' misses ' + defender.name + ' — ' + res.why + '.');
  }
  return res;
}
export function confirmAttack(G) {
  const fc = G.forecast; if (!fc) return;
  const { attacker, defender } = fc;
  applyStrike(G, attacker, defender, fc.atk, false);
  if (defender.hp > 0 && fc.counter) applyStrike(G, defender, attacker, fc.counter, true);
  if (defender.hp > 0 && fc.atk.doubles) { pushLog(G, attacker.name + ' doubles (Spd advantage)!'); applyStrike(G, attacker, defender, fc.atk, false); }
  finishCombat(G, attacker, defender);
}
function finishCombat(G, attacker, defender) {
  if (defender.hp <= 0) {
    defender.hp = 0;
    if (defender.side === 'enemy') { G.kills += 1; pushLog(G, defender.name + ' is defeated!'); adjustMorale(G, 1, 'a foe defeated'); }
    else { G.fallen += 1; pushLog(G, defender.name + ' has fallen!'); adjustMorale(G, -2, defender.name + ' fell'); }
  }
  if (attacker.hp <= 0) { attacker.hp = 0; if (attacker.side === 'player') { G.fallen += 1; adjustMorale(G, -2, attacker.name + ' fell'); } else G.kills += 1; }
  if (attacker.side === 'player' && attacker.hp > 0) {
    const events = gainExp(attacker, expForCombat(attacker, defender, defender.hp <= 0), G.rng);
    events.forEach(e => { pushLog(G, e); addFloater(G.floaters, tileCenterX(attacker.col), tileCenterY(attacker.row) - 52, 'LEVEL UP!', '#f2c14e', true); sfx.level(); });
  }
  attacker.acted = !(attacker.cls === 'cavalry' && attacker.side === 'player');
  if (attacker.cls === 'cavalry' && attacker.side === 'player' && attacker.hp > 0) pushLog(G, attacker.name + ' uses Canto and may move again.');
  G.forecast = null; deselect(G); refreshPlans(G); checkEnd(G);
}
export function confirmHeal(G, ally) {
  const healer = G.selected; if (!healer) return;
  const amount = Math.min(healAmount(healer), ally.maxHp - ally.hp);
  ally.hp += amount; G.campaign.stats.healed += amount;
  sfx.heal(); healMotes(G.particles, tileCenterX(ally.col), tileCenterY(ally.row));
  addFloater(G.floaters, tileCenterX(ally.col), tileCenterY(ally.row) - 36, '+' + amount, '#8fe3a8', true);
  pushLog(G, healer.name + ' mends ' + ally.name + ' for ' + amount + ' HP.');
  gainExp(healer, expForHeal(), G.rng).forEach(e => pushLog(G, e));
  healer.acted = true; deselect(G); refreshPlans(G); checkEnd(G);
}
export function waitSelected(G) {
  if (!G.selected) return;
  pushLog(G, G.selected.name + ' waits on ' + terrainAt(G.map, G.selected.col, G.selected.row).name + '.');
  G.selected.acted = true; deselect(G); refreshPlans(G); checkEnd(G);
}
export function useConvoyItem(G, itemId) {
  const u = G.selected; if (!u || !G.campaign.convoy[itemId]) return;
  const msg = applyItem(u, itemId);
  G.campaign.convoy[itemId] -= 1;
  if (ITEMS[itemId].kind === 'promote') G.campaign.stats.promotions += 1;
  if (ITEMS[itemId].kind === 'morale') adjustMorale(G, ITEMS[itemId].amount, 'signal torch lit');
  pushLog(G, msg); sfx.heal();
  u.acted = true; deselect(G); refreshPlans(G);
}
export function endPlayerTurn(G) {
  if (G.over) return;
  deselect(G); G.phase = 'enemy';
  pushLog(G, turnBanner(G));
  runEnemyPhase(G, { strike: (foe, target) => {
    const fc = forecast(G.map, foe, target, G.units, 0);
    applyStrike(G, foe, target, fc.atk, false);
    if (target.hp > 0 && fc.counter) applyStrike(G, target, foe, fc.counter, true);
    if (target.hp <= 0) { target.hp = 0; G.fallen += 1; pushLog(G, target.name + ' has fallen!'); adjustMorale(G, -2, target.name + ' fell'); }
    if (foe.hp <= 0) { foe.hp = 0; G.kills += 1; pushLog(G, foe.name + ' is defeated on the counter!'); }
  }});
  G.turn += 1; G.phase = 'player';
  for (const u of G.units) {
    u.acted = false;
    if (u.hp > 0) { const heal = terrainHeal(G.map, u.col, u.row); if (heal && u.hp < u.maxHp) { u.hp = Math.min(u.maxHp, u.hp + heal); pushLog(G, u.name + ' recovers ' + heal + ' HP on ' + terrainAt(G.map, u.col, u.row).name + '.'); } }
  }
  pushLog(G, turnBanner(G));
  sfx.turn(); refreshPlans(G); checkEnd(G);
}
export function checkEnd(G) {
  const result = checkObjective(G);
  if (!result.over || G.over) return;
  G.over = true; G.victory = result.victory; G.endReason = result.reason;
  if (result.victory) {
    const spoils = battleSpoils(G.map, G);
    G.spoils = spoils; G.campaign.gold += spoils; G.campaign.stats.gold = G.campaign.gold;
    G.campaign.stats.wins = Math.max(G.campaign.stats.wins, G.mapIndex + 1);
    if (G.fallen === 0) G.campaign.stats.flawless += 1;
    G.campaign.stats.fastestWin = Math.min(G.campaign.stats.fastestWin, G.turn);
    G.campaign.unlocked = Math.max(G.campaign.unlocked, Math.min(8, G.mapIndex + 2));
    for (const u of G.units.filter(x => x.side === 'player' && x.hp > 0)) G.campaign.heroLevels[u.id] = heroSnapshot(u);
    sfx.victory();
  } else sfx.defeat();
  saveCampaign(G.campaign);
}
export { unitAt };
