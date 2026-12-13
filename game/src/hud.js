// Battle HUD: objective bar, turn-order strip, unit card, forecast and chronicle.
import { VIEW_W, PANEL_X, PANEL_W } from './config.js';
import { PAL, sideColour } from './palette.js';
import { drawPanel, drawHpBar } from './panels.js';
import { drawLabel, drawWrapped, drawStatRow } from './text.js';
import { makeButton, drawButtons } from './buttons.js';
import { CLASSES } from './classes.js';
import { WEAPONS, TRIANGLE_TEXT } from './weapons.js';
import { terrainAt } from './terrain.js';
import { turnOrder, phaseLabel, aliveCount } from './turnorder.js';
import { objectiveProgress } from './objectives.js';
import { recentLog } from './log.js';
import { supportBonus, moraleLabel } from './supports.js';
import { rivalForMap, rivalTaunt } from './rivals.js';
import { drawUnit } from './unitart.js';
import { goldText } from './util.js';
export function drawTopBar(ctx, app) {
  const G = app.battle, C = app.campaign;
  ctx.fillStyle = 'rgba(24,17,10,0.96)'; ctx.fillRect(0, 0, VIEW_W, 92);
  ctx.fillStyle = PAL.gold; ctx.fillRect(0, 90, VIEW_W, 2);
  drawLabel(ctx, '⚜ BANNERFALL', 24, 34, 24, PAL.goldBright, true);
  drawLabel(ctx, G.map.name + '  ·  ' + G.map.objectiveText, 24, 60, 16, PAL.textLight, true);
  drawLabel(ctx, G.map.weather + '   ·   ' + objectiveProgress(G) + '   ·   ' + phaseLabel(G), 24, 82, 14, PAL.textDim);
  drawLabel(ctx, goldText(C.gold), 1010, 34, 19, PAL.goldBright, true);
  drawLabel(ctx, 'Morale ' + C.morale + '/10 · ' + moraleLabel(C.morale), 1010, 58, 14, PAL.textLight);
  drawLabel(ctx, 'Heroes ' + aliveCount(G.units, 'player') + '  vs  Foes ' + aliveCount(G.units, 'enemy'), 1010, 80, 14, PAL.textDim);
  drawTurnOrder(ctx, G);
}
function drawTurnOrder(ctx, G) {
  const order = turnOrder(G.units).slice(0, 14);
  drawLabel(ctx, 'TURN ORDER', 560, 24, 11, PAL.textDim, true);
  order.forEach((u, i) => {
    const x = 560 + i * 30, y = 30;
    ctx.fillStyle = sideColour(u.side); ctx.globalAlpha = u.acted ? 0.35 : 1;
    ctx.beginPath(); ctx.roundRect(x, y, 26, 26, 5); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#fff'; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(u.name[0], x + 13, y + 18); ctx.textAlign = 'left';
    if (G.selected === u) { ctx.strokeStyle = PAL.goldBright; ctx.lineWidth = 2; ctx.strokeRect(x - 1, y - 1, 28, 28); }
  });
  drawLabel(ctx, 'fastest first · dim = already acted', 560, 74, 11, PAL.textDim);
}
export function drawSidePanel(ctx, app) {
  const G = app.battle;
  drawPanel(ctx, PANEL_X, 104, PANEL_W, 504, 'Command');
  const focus = G.selected || G.units.find(u => u.col === G.cursor.col && u.row === G.cursor.row && u.hp > 0);
  let y = 150;
  if (focus) y = drawUnitCard(ctx, G, focus, y);
  else {
    drawWrapped(ctx, 'Click a blue hero to see movement (blue) and attack range (red). Red dashed arrows are enemy intent — answer the plan you can see. Press T for the full threat zone, E to end turn, H for help.', PANEL_X + 18, y + 6, PANEL_W - 36, 21, 15, PAL.textLight);
    y += 118;
  }
  if (G.mode === 'forecast' && G.forecast) y = drawForecast(ctx, G, y + 8);
  else if (G.mode === 'action' && G.selected) y = drawActionHints(ctx, G, y + 8);
  drawPanel(ctx, PANEL_X, 618, PANEL_W, 88, 'Chronicle');
  recentLog(G, 3).forEach((line, i) => drawWrapped(ctx, line, PANEL_X + 16, 668 + i * 16, PANEL_W - 32, 15, 12, i === 2 ? PAL.textLight : PAL.textDim));
  app.buttons.push(makeButton('end-turn', 'END TURN  (E)', PANEL_X + 16, 556, 188, 40, { accent: true, disabled: G.over }));
  app.buttons.push(makeButton('threat', G.campaign.showThreat ? 'THREAT: ON (T)' : 'THREAT (T)', PANEL_X + 216, 556, 196, 40));
}
function drawUnitCard(ctx, G, u, y) {
  const cls = CLASSES[u.cls];
  drawUnit(ctx, u, PANEL_X + 44, y + 26, { noHp: true });
  drawLabel(ctx, u.name + '  ·  Lv ' + u.level + (u.promoted ? ' ★' : ''), PANEL_X + 84, y + 18, 20, PAL.textLight, true);
  drawLabel(ctx, cls.name + '  ·  ' + WEAPONS[cls.weapon].name, PANEL_X + 84, y + 40, 14, PAL.textDim);
  drawHpBar(ctx, PANEL_X + 84, y + 50, 210, u.hp, u.maxHp, 10);
  drawLabel(ctx, u.hp + ' / ' + u.maxHp + ' HP', PANEL_X + 304, y + 60, 14, PAL.textLight, true);
  y += 78;
  const stats = [['Attack', u.atk], ['Defence', u.def], ['Resistance', u.res], ['Speed', u.spd], ['Move', u.mov], ['Range', cls.range[0] + (cls.range[1] > cls.range[0] ? '–' + cls.range[1] : '')]];
  stats.forEach(([label, value], i) => {
    drawStatRow(ctx, label, value, PANEL_X + 18 + (i % 3) * 136, y + Math.floor(i / 3) * 24, 118);
  });
  y += 56;
  const terr = terrainAt(G.map, u.col, u.row);
  drawLabel(ctx, 'Tile: ' + terr.name + ' — ' + terr.blurb, PANEL_X + 18, y, 13, PAL.goldBright);
  y += 20;
  drawWrapped(ctx, 'Skill: ' + cls.skill, PANEL_X + 18, y, PANEL_W - 36, 18, 13, PAL.textDim);
  y += 40;
  const sup = supportBonus(u, G.units);
  if (sup.label) { drawLabel(ctx, sup.label, PANEL_X + 18, y, 13, '#8fe3a8'); y += 20; }
  if (u.side === 'enemy' && G.plans && G.plans.get(u.id)) {
    drawLabel(ctx, 'Intent: ' + G.plans.get(u.id).label, PANEL_X + 18, y, 14, '#ff9a8a', true); y += 22;
  }
  if (u.quote) { drawWrapped(ctx, '\u201C' + u.quote + '\u201D', PANEL_X + 18, y, PANEL_W - 36, 18, 13, PAL.textDim); y += 24; }
  return y;
}
function drawActionHints(ctx, G, y) {
  drawLabel(ctx, G.selected.name + ' has moved. Choose:', PANEL_X + 18, y, 15, PAL.goldBright, true);
  drawWrapped(ctx, 'Click a red foe to see the forecast, a wounded ally to heal (cleric), or press Wait. ' + TRIANGLE_TEXT + '.', PANEL_X + 18, y + 24, PANEL_W - 36, 19, 13.5, PAL.textLight);
  return y + 84;
}
export function drawForecast(ctx, G, y) {
  const fc = G.forecast;
  drawPanel(ctx, PANEL_X + 12, y, PANEL_W - 24, 168, 'Combat forecast — no lies');
  const a = fc.atk, c = fc.counter;
  drawLabel(ctx, fc.attacker.name + '  →  ' + fc.defender.name, PANEL_X + 28, y + 56, 16, PAL.textLight, true);
  drawLabel(ctx, 'Damage ' + a.damage + (a.doubles ? ' ×2 (doubles!)' : '') + '   Hit ' + a.hit + '%   Crit ' + a.crit + '%', PANEL_X + 28, y + 80, 15, PAL.goldBright, true);
  drawLabel(ctx, c ? 'Counter: ' + c.damage + ' dmg · ' + c.hit + '% hit · ' + c.crit + '% crit' : 'No counterattack possible', PANEL_X + 28, y + 102, 14, c ? '#ff9a8a' : '#8fe3a8');
  drawWrapped(ctx, a.reasons.join(' · ') || 'Clean matchup. Terrain and triangle are neutral.', PANEL_X + 28, y + 124, PANEL_W - 56, 17, 12.5, PAL.textDim);
  return y + 176;
}
export function drawRivalStrip(ctx, G) {
  const rival = rivalForMap(G.mapIndex);
  drawLabel(ctx, 'Rival: ' + rival.name + ' — ' + rival.style + '. ' + rival.tell + '.', 24, 700, 13, PAL.textDim);
  drawLabel(ctx, rivalTaunt(G.mapIndex, G.turn), 24, 716 - 4, 12, 'rgba(203,185,138,0.75)');
}
export { drawButtons };
