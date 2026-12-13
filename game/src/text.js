// Canvas text helpers: titles, labels, wrapped paragraphs with ink shadows.
import { PAL } from './palette.js';
import { wrapText } from './util.js';
export function drawTitle(ctx, text, x, y, size, colour) {
  ctx.font = 'bold ' + (size || 40) + 'px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(20,12,4,0.8)';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = colour || PAL.goldBright; ctx.fillText(text, x, y);
  ctx.textAlign = 'left';
}
export function drawLabel(ctx, text, x, y, size, colour, bold) {
  ctx.font = (bold ? 'bold ' : '') + (size || 15) + 'px Georgia, serif';
  ctx.fillStyle = colour || PAL.textLight;
  ctx.fillText(text, x, y);
}
export function drawWrapped(ctx, text, x, y, maxWidth, lineHeight, size, colour) {
  ctx.font = (size || 15) + 'px Georgia, serif';
  ctx.fillStyle = colour || PAL.textLight;
  const lines = wrapText(ctx, text, maxWidth);
  lines.forEach((line, i) => ctx.fillText(line, x, y + i * (lineHeight || 20)));
  return y + lines.length * (lineHeight || 20);
}
export function drawStatRow(ctx, label, value, x, y, w) {
  drawLabel(ctx, label, x, y, 14, PAL.textDim);
  ctx.textAlign = 'right';
  drawLabel(ctx, String(value), x + w, y, 15, PAL.textLight, true);
  ctx.textAlign = 'left';
}
