// Title screen: the fallen banner, the river kingdom and the campaign pitch.
import { VIEW_W, VIEW_H, GAME_TITLE, GAME_SUBTITLE } from './config.js';
import { PAL } from './palette.js';
import { drawBackdrop, drawBannerFlag, drawPanel } from './panels.js';
import { drawTitle, drawLabel, drawWrapped } from './text.js';
import { makeButton } from './buttons.js';
import { drawUnit } from './unitart.js';
import { HEROES } from './roster.js';
import { makeUnit } from './state.js';
export function drawTitleScreen(ctx, app, time) {
  drawBackdrop(ctx, VIEW_W, VIEW_H, '#16283d', '#2c4a2e');
  drawHills(ctx, time);
  drawBannerFlag(ctx, 150, 120, 1.7, PAL.banner, '⚜');
  drawBannerFlag(ctx, 1080, 120, 1.7, PAL.crimson, '♞');
  drawTitle(ctx, GAME_TITLE, VIEW_W / 2, 150, 64, PAL.goldBright);
  ctx.textAlign = 'center';
  drawLabel(ctx, GAME_SUBTITLE, VIEW_W / 2 - 330, 190, 19, PAL.textLight);
  ctx.textAlign = 'left';
  drawPanel(ctx, 340, 216, 600, 150, 'A complete turn-based tactics campaign');
  drawWrapped(ctx, 'Grid battles with terrain that matters, ten unit classes, a weapon triangle, telegraphed enemy intent, damage forecasts that never lie, supports, morale, weather, a shop, promotion — and eight maps ending at the Usurper\u2019s throne.', 366, 262, 548, 23, 16, PAL.textLight);
  const heroes = HEROES.slice(0, 6).map((h, i) => makeUnit(h, 'player', 0, 0));
  heroes.forEach((u, i) => {
    const x = 330 + i * 124, y = 440 + Math.sin(time * 2 + i) * 4;
    drawUnit(ctx, u, x, y, {});
    ctx.textAlign = 'center'; drawLabel(ctx, u.name, x - 24, y + 58, 14, PAL.textLight, true); ctx.textAlign = 'left';
  });
  app.buttons.push(makeButton('campaign', '▶  CAMPAIGN MAP', 490, 540, 300, 52, { accent: true }));
  app.buttons.push(makeButton('quick-battle', 'QUICK BATTLE', 490, 604, 300, 44));
  app.buttons.push(makeButton('codex', 'CODEX', 810, 540, 150, 52));
  app.buttons.push(makeButton('help', 'HOW TO PLAY (H)', 810, 604, 150, 44));
  drawLabel(ctx, 'Mouse + keyboard · Enter: campaign · H: help · M: sound ' + (app.campaign.sound ? 'on' : 'off'), 24, 700, 14, PAL.textDim);
}
function drawHills(ctx, time) {
  ctx.fillStyle = '#22402a';
  ctx.beginPath(); ctx.moveTo(0, 520);
  for (let x = 0; x <= VIEW_W; x += 80) ctx.lineTo(x, 500 - Math.sin(x * 0.008 + 1) * 46);
  ctx.lineTo(VIEW_W, VIEW_H); ctx.lineTo(0, VIEW_H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(140,200,240,0.5)'; ctx.lineWidth = 16;
  ctx.beginPath(); ctx.moveTo(0, 660);
  for (let x = 0; x <= VIEW_W; x += 60) ctx.lineTo(x, 650 + Math.sin(x * 0.01 + time * 0.7) * 12);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,240,200,0.9)';
  ctx.beginPath(); ctx.arc(1150, 90, 34, 0, Math.PI * 2); ctx.fill();
}
