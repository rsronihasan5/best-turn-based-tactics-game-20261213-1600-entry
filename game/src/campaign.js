// Campaign map: eight banners along the river, rival commanders and unlocks.
import { VIEW_W, VIEW_H } from './config.js';
import { PAL } from './palette.js';
import { drawBackdrop, drawPanel, drawBannerFlag } from './panels.js';
import { drawTitle, drawLabel, drawWrapped } from './text.js';
import { makeButton } from './buttons.js';
import { MAPS, CAMPAIGN_BLURB } from './maps.js';
import { rivalForMap } from './rivals.js';
import { goldText } from './util.js';
const NODES = [[140,500],[300,420],[430,490],[560,390],[690,470],[820,370],[950,440],[1100,320]];
export function drawCampaignScreen(ctx, app, time) {
  drawBackdrop(ctx, VIEW_W, VIEW_H, '#1b2f22', '#31492c');
  drawRiverPath(ctx, time);
  drawTitle(ctx, 'THE RIVER CAMPAIGN', VIEW_W / 2, 66, 42, PAL.goldBright);
  ctx.textAlign = 'center'; drawLabel(ctx, CAMPAIGN_BLURB, VIEW_W / 2, 96, 16, PAL.textLight); ctx.textAlign = 'left';
  drawLabel(ctx, 'War chest: ' + goldText(app.campaign.gold) + '   ·   Morale ' + app.campaign.morale + '/10   ·   Battles won: ' + app.campaign.stats.wins + '/8', 24, 128, 16, PAL.goldBright, true);
  MAPS.forEach((map, i) => {
    const [x, y] = NODES[i];
    const unlocked = i < app.campaign.unlocked;
    const done = i < app.campaign.stats.wins;
    ctx.fillStyle = done ? PAL.gold : unlocked ? PAL.banner : '#4a4033';
    ctx.strokeStyle = PAL.goldBright; ctx.lineWidth = unlocked ? 3 : 1.5;
    ctx.beginPath(); ctx.arc(x, y, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 24px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(done ? '★' : unlocked ? String(i + 1) : '🔒', x, y + 8); ctx.textAlign = 'left';
    drawBannerFlag(ctx, x - 8, y - 96, 0.62, done ? PAL.gold : unlocked ? PAL.banner : '#5a4d38', String(i + 1));
    const labelY = y + 58;
    ctx.textAlign = 'center';
    drawLabel(ctx, map.name.split('·')[1].trim(), x, labelY, 13.5, unlocked ? PAL.textLight : PAL.textDim, true);
    drawLabel(ctx, map.objectiveText, x, labelY + 18, 11, PAL.textDim);
    ctx.textAlign = 'left';
    if (unlocked) app.buttons.push(makeButton('battle-' + i, '', x - 40, y - 40, 80, 80, { invisible: true }));
  });
  const next = Math.min(7, app.campaign.stats.wins);
  drawPanel(ctx, 24, 600, 760, 96, 'Next battle — ' + MAPS[next].name);
  drawWrapped(ctx, MAPS[next].objectiveText + '. Weather: ' + MAPS[next].weather + '. Rival ' + rivalForMap(next).name + ' — ' + rivalForMap(next).style.toLowerCase() + '. Spoils ' + goldText(MAPS[next].gold) + ' plus 90 G per foe felled.', 44, 646, 720, 20, 14.5, PAL.textLight);
  app.buttons.push(makeButton('battle-' + next, '▶  TO BATTLE', 820, 600, 200, 52, { accent: true }));
  app.buttons.push(makeButton('shop', 'SHOP & ROSTER', 1040, 600, 200, 52));
  app.buttons.push(makeButton('title', 'TITLE', 1040, 660, 200, 36));
}
function drawRiverPath(ctx, time) {
  ctx.strokeStyle = 'rgba(90,160,210,0.55)'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(60, 640);
  ctx.bezierCurveTo(340, 420, 560, 620, 800, 430);
  ctx.bezierCurveTo(980, 300, 1080, 420, 1240, 260);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(240,220,160,0.8)'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
  ctx.beginPath();
  NODES.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
  ctx.stroke(); ctx.setLineDash([]);
}
