// Between-battle shop: supplies, stat boosters, seals and recruits.
import { VIEW_W, VIEW_H } from './config.js';
import { PAL } from './palette.js';
import { drawBackdrop, drawPanel } from './panels.js';
import { drawTitle, drawLabel, drawWrapped } from './text.js';
import { makeButton } from './buttons.js';
import { ITEMS, SHOP_STOCK } from './items.js';
import { RECRUITS } from './roster.js';
import { CLASSES } from './classes.js';
import { goldText } from './util.js';
export function drawShopScreen(ctx, app) {
  drawBackdrop(ctx, VIEW_W, VIEW_H, '#241a10', '#3a2c1a');
  drawTitle(ctx, 'THE WAR MARKET', VIEW_W / 2, 62, 40, PAL.goldBright);
  ctx.textAlign = 'center';
  drawLabel(ctx, 'Spend spoils before the next banner falls. War chest: ' + goldText(app.campaign.gold), VIEW_W / 2 - 300, 92, 16, PAL.textLight);
  ctx.textAlign = 'left';
  SHOP_STOCK.forEach((id, i) => {
    const item = ITEMS[id];
    const x = 40 + (i % 4) * 300, y = 120 + Math.floor(i / 4) * 168;
    drawPanel(ctx, x, y, 280, 152, item.name);
    drawWrapped(ctx, item.blurb, x + 16, y + 62, 248, 19, 13.5, PAL.textLight);
    drawLabel(ctx, 'Owned: ' + (app.campaign.convoy[id] || 0), x + 16, y + 108, 13, PAL.textDim);
    app.buttons.push(makeButton('buy-' + id, 'BUY · ' + goldText(item.price), x + 16, y + 112, 150, 32, { disabled: app.campaign.gold < item.price, accent: true }));
  });
  drawPanel(ctx, 40, 472, 1200, 150, 'Recruit to the banner');
  RECRUITS.forEach((r, i) => {
    const x = 64 + i * 400;
    const owned = app.campaign.recruited.includes(r.id);
    drawLabel(ctx, r.name + ' · ' + CLASSES[r.cls].name + ' Lv ' + r.level, x, 522, 16, PAL.textLight, true);
    drawWrapped(ctx, '\u201C' + r.quote + '\u201D', x, 546, 360, 18, 13, PAL.textDim);
    app.buttons.push(makeButton('recruit-' + r.id, owned ? 'JOINED ★' : 'RECRUIT · ' + goldText(r.price), x, 578, 190, 34, { disabled: owned || app.campaign.gold < r.price, accent: !owned }));
  });
  app.buttons.push(makeButton('roster', 'ROSTER', 40, 644, 200, 48));
  app.buttons.push(makeButton('campaign', 'CAMPAIGN MAP', 260, 644, 240, 48, { accent: true }));
  app.buttons.push(makeButton('codex', 'CODEX', 520, 644, 200, 48));
}
