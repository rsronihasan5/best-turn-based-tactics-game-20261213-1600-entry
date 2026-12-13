// Unit silhouettes: every class reads at a glance by shape, not just colour.
import { CLASSES } from './classes.js';
import { PAL, sideColour, sideLight } from './palette.js';
import { drawHpBar } from './panels.js';
export function drawUnit(ctx, unit, cx, cy, opts) {
  const o = opts || {};
  const cls = CLASSES[unit.cls];
  const main = sideColour(unit.side), light = sideLight(unit.side);
  ctx.save(); ctx.translate(cx, cy);
  if (o.dim) ctx.globalAlpha = 0.55;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 20, 17, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = o.selected ? PAL.goldBright : 'rgba(20,12,4,0.7)';
  ctx.lineWidth = o.selected ? 3 : 1.6;
  ctx.fillStyle = main;
  ctx.beginPath(); ctx.arc(0, 8, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = light;
  ctx.beginPath(); ctx.arc(0, 3, 10, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#f2d5b8';
  ctx.beginPath(); ctx.arc(0, -6, 7.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(20,12,4,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
  drawGlyph(ctx, cls.glyph, main, light);
  ctx.restore();
  if (!o.noHp) {
    drawHpBar(ctx, cx - 18, cy + 22, 36, unit.hp, unit.maxHp, 6);
    ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(0,0,0,0.8)'; ctx.lineWidth = 3;
    const label = unit.hp + '/' + unit.maxHp;
    ctx.strokeText(label, cx, cy + 40); ctx.fillText(label, cx, cy + 40);
    ctx.textAlign = 'left';
  }
}
function drawGlyph(ctx, glyph, main, light) {
  ctx.lineWidth = 2.6; ctx.strokeStyle = '#f7efda'; ctx.fillStyle = '#f7efda';
  if (glyph === 'crown') {
    ctx.fillStyle = PAL.goldBright;
    ctx.beginPath(); ctx.moveTo(-8, -12); ctx.lineTo(-8, -20); ctx.lineTo(-3, -15); ctx.lineTo(0, -22); ctx.lineTo(3, -15); ctx.lineTo(8, -20); ctx.lineTo(8, -12); ctx.closePath(); ctx.fill();
  } else if (glyph === 'shield') {
    ctx.fillStyle = light; ctx.strokeStyle = PAL.gold;
    ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(-4, -4); ctx.lineTo(-4, 8); ctx.lineTo(-9, 15); ctx.lineTo(-14, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (glyph === 'bow') {
    ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(11, 2, 13, -1.2, 1.2); ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(15.5, -10); ctx.lineTo(15.5, 14); ctx.stroke();
  } else if (glyph === 'horse') {
    ctx.fillStyle = '#7a5230';
    ctx.beginPath(); ctx.ellipse(0, 16, 18, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(12, 12); ctx.lineTo(20, 0); ctx.lineTo(25, 3); ctx.lineTo(17, 14); ctx.closePath(); ctx.fill();
  } else if (glyph === 'hat') {
    ctx.fillStyle = '#5e3a6e';
    ctx.beginPath(); ctx.moveTo(-9, -11); ctx.lineTo(2, -27); ctx.lineTo(9, -11); ctx.closePath(); ctx.fill();
    ctx.fillRect(-12, -12, 24, 3);
  } else if (glyph === 'cross') {
    ctx.fillStyle = '#fff';
    ctx.fillRect(9, -8, 5, 16); ctx.fillRect(4, -3, 15, 5);
  } else if (glyph === 'wings') {
    ctx.fillStyle = 'rgba(240,248,255,0.92)';
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(s * 6, -2); ctx.quadraticCurveTo(s * 26, -20, s * 30, -6); ctx.quadraticCurveTo(s * 18, -4, s * 8, 6); ctx.closePath(); ctx.fill();
    }
  } else if (glyph === 'dagger') {
    ctx.strokeStyle = '#e8eef4'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(9, 10); ctx.lineTo(19, -8); ctx.stroke();
    ctx.strokeStyle = '#5a4020'; ctx.beginPath(); ctx.moveTo(6, 13); ctx.lineTo(10, 8); ctx.stroke();
  } else if (glyph === 'helm') {
    ctx.fillStyle = '#9aa4ae';
    ctx.beginPath(); ctx.arc(0, -6, 10, Math.PI, 0); ctx.fill(); ctx.fillRect(-10, -7, 20, 5);
    ctx.fillStyle = main; ctx.fillRect(-2, -20, 4, 9);
  } else if (glyph === 'hood') {
    ctx.fillStyle = '#3d5a66';
    ctx.beginPath(); ctx.arc(0, -6, 11, Math.PI * 0.95, Math.PI * 2.05); ctx.lineTo(9, 4); ctx.lineTo(-9, 4); ctx.closePath(); ctx.fill();
  } else if (glyph === 'axe') {
    ctx.strokeStyle = '#7a5230'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(10, 14); ctx.lineTo(16, -12); ctx.stroke();
    ctx.fillStyle = '#c8d2dc';
    ctx.beginPath(); ctx.moveTo(16, -14); ctx.quadraticCurveTo(27, -8, 22, 2); ctx.lineTo(15, -2); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = PAL.goldBright;
  ctx.beginPath(); ctx.arc(0, 9, 3, 0, Math.PI * 2); ctx.fill();
}
export function classGlyph(cls) { return CLASSES[cls].glyph; }
