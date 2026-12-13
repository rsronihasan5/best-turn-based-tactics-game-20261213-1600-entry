// How-to-play and pause overlays, plus settings toggles.
import { VIEW_W, VIEW_H } from './config.js';
import { PAL } from './palette.js';
import { drawPanel } from './panels.js';
import { drawTitle, drawLabel, drawWrapped } from './text.js';
import { makeButton } from './buttons.js';
const LINES = [
  '1. Click a blue hero (gold dot = ready). Blue tiles are movement, red tiles are attack range.',
  '2. Click a blue tile to move, then click a red foe for the combat forecast — damage, hit, crit, doubling and counter, with reasons. Confirm or cancel; the forecast never lies.',
  '3. Red dashed arrows are enemy intent: who each foe will strike. Press T to shade every threatened tile.',
  '4. Terrain matters: forests and forts grant defence and avoid, hills grant hit, rivers and mountains stop all but fliers. Villages give gold; forts heal.',
  '5. Sword > Axe > Lance > Sword. Bows double fliers. Tomes hit Resistance. Clerics heal adjacent allies; cavalry move again after attacking (Canto).',
  '6. Keys: arrows/WASD move cursor · Enter/Space select · E end turn · T threat · H help · M sound · Esc cancel/pause.',
  '7. Between battles: shop for vulneraries, tonics, boots and Banner Seals (promote at level 10), recruit heroes, check the roster and codex.',
  '8. If Sera falls, the campaign ends. Protect Noor the cleric — the enemy AI hunts healers first, and tells you so.',
];
export function drawHelpOverlay(ctx, app) {
  ctx.fillStyle = 'rgba(10,8,5,0.82)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  drawPanel(ctx, 190, 60, 900, 600, 'How to play Bannerfall Tactics');
  drawTitle(ctx, 'CAPTAIN\u2019S MANUAL', VIEW_W / 2, 130, 34, PAL.goldBright);
  let y = 168;
  for (const line of LINES) y = drawWrapped(ctx, line, 230, y, 820, 22, 15.5, PAL.textLight) + 12;
  app.buttons.push(makeButton('close-help', 'CLOSE  (H / Esc)', 520, 592, 240, 48, { accent: true }));
}
export function drawPauseOverlay(ctx, app) {
  ctx.fillStyle = 'rgba(10,8,5,0.78)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  drawPanel(ctx, 440, 190, 400, 340, 'Paused');
  drawTitle(ctx, 'PAUSED', VIEW_W / 2, 262, 40, PAL.goldBright);
  drawLabel(ctx, 'Sound: ' + (app.campaign.sound ? 'ON' : 'OFF') + '   (M)', 540, 306, 16, PAL.textLight);
  drawLabel(ctx, 'Threat zone: ' + (app.campaign.showThreat ? 'ON' : 'OFF') + '   (T)', 540, 334, 16, PAL.textLight);
  app.buttons.push(makeButton('resume', 'RESUME', 540, 364, 200, 48, { accent: true }));
  app.buttons.push(makeButton('campaign', 'ABANDON TO MAP', 540, 424, 200, 44));
}
