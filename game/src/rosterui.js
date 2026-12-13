// Roster screen: every hero's class, skill, support bond and promotion path.
import { VIEW_W, VIEW_H } from './config.js';
import { PAL } from './palette.js';
import { drawBackdrop, drawPanel } from './panels.js';
import { drawTitle, drawLabel, drawWrapped } from './text.js';
import { makeButton } from './buttons.js';
import { HEROES, heroById } from './roster.js';
import { CLASSES } from './classes.js';
import { drawUnit } from './unitart.js';
import { makeUnit } from './state.js';
export function drawRosterScreen(ctx, app) {
  drawBackdrop(ctx, VIEW_W, VIEW_H, '#16283d', '#24382a');
  drawTitle(ctx, 'THE BANNER ROSTER', VIEW_W / 2, 58, 38, PAL.goldBright);
  HEROES.forEach((h, i) => {
    const x = 36 + (i % 5) * 246, y = 92 + Math.floor(i / 5) * 262;
    const saved = app.campaign.heroLevels[h.id];
    const unit = makeUnit({ ...h, level: saved ? saved.level : h.level }, 'player', 0, 0);
    drawPanel(ctx, x, y, 232, 246, h.name + ' · Lv ' + unit.level);
    drawUnit(ctx, unit, x + 52, y + 86, { noHp: true });
    drawLabel(ctx, CLASSES[h.cls].name, x + 92, y + 72, 14, PAL.goldBright, true);
    drawLabel(ctx, h.trait, x + 92, y + 92, 12.5, PAL.textDim);
    drawLabel(ctx, 'Bond: ' + (heroById(h.support) || {}).name, x + 92, y + 112, 12.5, '#8fe3a8');
    drawWrapped(ctx, CLASSES[h.cls].blurb, x + 14, y + 140, 204, 17, 12.5, PAL.textLight);
    drawWrapped(ctx, 'Skill: ' + CLASSES[h.cls].skill, x + 14, y + 196, 204, 16, 11.5, PAL.textDim);
    drawLabel(ctx, '→ ' + CLASSES[h.cls].promotes, x + 14, y + 234, 12, PAL.goldBright);
  });
  app.buttons.push(makeButton('shop', 'SHOP', 40, 644, 200, 48));
  app.buttons.push(makeButton('campaign', 'CAMPAIGN MAP', 260, 644, 240, 48, { accent: true }));
  app.buttons.push(makeButton('codex', 'CODEX', 520, 644, 200, 48));
}
