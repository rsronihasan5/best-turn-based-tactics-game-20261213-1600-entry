// Clickable parchment buttons with hover glow; hit-testing shared by all screens.
import { PAL } from './palette.js';
export function makeButton(id, label, x, y, w, h, opts) {
  return Object.assign({ id, label, x, y, w, h: h || 42, disabled: false, accent: false }, opts || {});
}
export function drawButton(ctx, btn, hover) {
  const { x, y, w, h } = btn;
  ctx.save();
  ctx.fillStyle = btn.disabled ? '#5a4d38' : btn.accent ? PAL.bannerDark : '#3a2c1a';
  ctx.strokeStyle = hover && !btn.disabled ? PAL.goldBright : PAL.gold;
  ctx.lineWidth = hover && !btn.disabled ? 3 : 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill(); ctx.stroke();
  ctx.font = 'bold 16px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = btn.disabled ? '#9a8a68' : PAL.textLight;
  ctx.fillText(btn.label, x + w / 2, y + h / 2 + 1);
  ctx.restore();
}
export function buttonAt(buttons, px, py) {
  return buttons.find(b => !b.disabled && px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) || null;
}
export function drawButtons(ctx, buttons, mouse) {
  for (const b of buttons) drawButton(ctx, b, mouse && mouse.x >= b.x && mouse.x <= b.x + b.w && mouse.y >= b.y && mouse.y <= b.y + b.h);
}
