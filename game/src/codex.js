// Codex screen: classes, terrain legend, triangle and the field manual.
import { VIEW_W, VIEW_H } from './config.js';
import { PAL } from './palette.js';
import { drawBackdrop, drawPanel } from './panels.js';
import { drawTitle, drawLabel, drawWrapped } from './text.js';
import { makeButton } from './buttons.js';
import { CODEX } from './codexdata.js';
import { CLASSES, PLAYER_CLASSES } from './classes.js';
import { TERRAIN, TERRAIN_LEGEND } from './terrain.js';
import { TRIANGLE_TEXT } from './weapons.js';
import { drawUnit } from './unitart.js';
import { makeUnit } from './state.js';
export function drawCodexScreen(ctx, app) {
  drawBackdrop(ctx, VIEW_W, VIEW_H, '#1d2b1e', '#2c2416');
  drawTitle(ctx, 'FIELD CODEX', VIEW_W / 2, 56, 38, PAL.goldBright);
  drawPanel(ctx, 32, 80, 590, 300, 'Unit classes — silhouettes you can read');
  PLAYER_CLASSES.forEach((cls, i) => {
    const x = 58 + (i % 5) * 112, y = 150 + Math.floor(i / 5) * 118;
    const unit = makeUnit({ id: cls, name: CLASSES[cls].name, cls, level: 3 }, 'player', 0, 0);
    drawUnit(ctx, unit, x + 30, y, { noHp: true });
    ctx.textAlign = 'center';
    drawLabel(ctx, CLASSES[cls].name.replace('Banner ', '').replace('River ', ''), x + 30, y + 44, 11, PAL.textLight, true);
    drawLabel(ctx, 'Mov ' + CLASSES[cls].mov + ' · Rng ' + CLASSES[cls].range.join('–'), x + 30, y + 60, 10.5, PAL.textDim);
    ctx.textAlign = 'left';
  });
  drawPanel(ctx, 646, 80, 602, 300, 'Terrain — the second army');
  TERRAIN_LEGEND.forEach((ch, i) => {
    const t = TERRAIN[ch];
    const x = 670 + (i % 2) * 292, y = 132 + Math.floor(i / 2) * 40;
    ctx.fillStyle = t.colour; ctx.fillRect(x, y - 16, 26, 26);
    ctx.strokeStyle = PAL.gold; ctx.strokeRect(x, y - 16, 26, 26);
    drawLabel(ctx, t.name, x + 34, y, 14, PAL.textLight, true);
    drawLabel(ctx, t.blurb, x + 34, y + 17, 11, PAL.textDim);
  });
  drawLabel(ctx, TRIANGLE_TEXT, 670, 368, 14, PAL.goldBright, true);
  CODEX.slice(0, 3).forEach((entry, i) => {
    const x = 32 + i * 412;
    drawPanel(ctx, x, 400, 392, 216, entry.title);
    drawWrapped(ctx, entry.body, x + 16, 452, 360, 20, 13.5, PAL.textLight);
  });
  app.buttons.push(makeButton('title', 'TITLE', 40, 644, 200, 48));
  app.buttons.push(makeButton('campaign', 'CAMPAIGN MAP', 260, 644, 240, 48, { accent: true }));
  app.buttons.push(makeButton('roster', 'ROSTER', 520, 644, 200, 48));
}
