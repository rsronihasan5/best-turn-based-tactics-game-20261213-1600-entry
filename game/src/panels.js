// Framed panels, HP bars and banners drawn behind every screen's content.
import { PAL, hpColour } from './palette.js';
export function drawPanel(ctx, x, y, w, h, title) {
  ctx.save();
  ctx.fillStyle = PAL.panel; ctx.strokeStyle = PAL.panelEdge; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(201,150,46,0.45)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(x + 5, y + 5, w - 10, h - 10, 7); ctx.stroke();
  if (title) {
    ctx.font = 'bold 15px Georgia, serif'; ctx.fillStyle = PAL.goldBright;
    ctx.fillText(title.toUpperCase(), x + 16, y + 26);
    ctx.fillStyle = PAL.gold; ctx.fillRect(x + 16, y + 33, w - 32, 1.5);
  }
  ctx.restore();
}
export function drawHpBar(ctx, x, y, w, hp, maxHp, h) {
  const frac = Math.max(0, hp / maxHp);
  ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(x - 1, y - 1, w + 2, (h || 7) + 2);
  ctx.fillStyle = '#3a2c1a'; ctx.fillRect(x, y, w, h || 7);
  ctx.fillStyle = hpColour(frac); ctx.fillRect(x, y, w * frac, h || 7);
}
export function drawBannerFlag(ctx, x, y, scale, colour, emblem) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale || 1, scale || 1);
  ctx.fillStyle = '#5a4020'; ctx.fillRect(-2, 0, 4, 92);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.moveTo(2, 2); ctx.lineTo(58, 10); ctx.lineTo(48, 26); ctx.lineTo(58, 42); ctx.lineTo(2, 48); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PAL.gold; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = PAL.goldBright; ctx.font = 'bold 22px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(emblem || '⚜', 28, 34);
  ctx.restore();
}
export function drawBackdrop(ctx, w, h, top, bottom) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, top); grad.addColorStop(1, bottom);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
}
