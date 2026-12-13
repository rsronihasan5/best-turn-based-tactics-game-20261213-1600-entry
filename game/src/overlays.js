// Range overlays: movement in blue, attacks in red, threat in washed crimson.
import { TILE, tileLeft, tileTop, tileKey } from './config.js';
import { PAL } from './palette.js';
export function drawMoveTiles(ctx, tiles) {
  for (const t of tiles) {
    if (!t.stoppable) continue;
    ctx.fillStyle = PAL.moveBlue;
    ctx.fillRect(tileLeft(t.col) + 2, tileTop(t.row) + 2, TILE - 4, TILE - 4);
    ctx.strokeStyle = 'rgba(160,205,255,0.8)'; ctx.lineWidth = 1.4;
    ctx.strokeRect(tileLeft(t.col) + 2.5, tileTop(t.row) + 2.5, TILE - 5, TILE - 5);
  }
}
export function drawAttackTiles(ctx, tiles) {
  for (const t of tiles) {
    ctx.fillStyle = PAL.attackRed;
    ctx.fillRect(tileLeft(t.col) + 3, tileTop(t.row) + 3, TILE - 6, TILE - 6);
    ctx.strokeStyle = 'rgba(255,180,160,0.9)'; ctx.lineWidth = 1.6;
    ctx.strokeRect(tileLeft(t.col) + 3.5, tileTop(t.row) + 3.5, TILE - 7, TILE - 7);
  }
}
export function drawThreatTiles(ctx, threatSet) {
  ctx.fillStyle = PAL.threat;
  for (const key of threatSet) {
    const [c, r] = key.split(',').map(Number);
    ctx.fillRect(tileLeft(c), tileTop(r), TILE, TILE);
  }
}
export function drawCursor(ctx, cursor, time) {
  const x = tileLeft(cursor.col), y = tileTop(cursor.row);
  const pulse = 2 + Math.sin((time || 0) * 5) * 1.2;
  ctx.strokeStyle = PAL.goldBright; ctx.lineWidth = 3;
  const L = 14;
  for (const [cx, cy, dx, dy] of [[x, y, 1, 1], [x + TILE, y, -1, 1], [x, y + TILE, 1, -1], [x + TILE, y + TILE, -1, -1]]) {
    ctx.beginPath();
    ctx.moveTo(cx + dx * pulse, cy + dy * L); ctx.lineTo(cx + dx * pulse, cy + dy * pulse); ctx.lineTo(cx + dx * L, cy + dy * pulse);
    ctx.stroke();
  }
}
export function drawIntentArrows(ctx, units, plans, centerOf) {
  ctx.save();
  for (const u of units) {
    if (u.side !== 'enemy' || u.hp <= 0) continue;
    const plan = plans.get(u.id);
    if (!plan || plan.kind !== 'attack' || !plan.target) continue;
    const a = centerOf(u), b = centerOf(plan.target);
    ctx.strokeStyle = 'rgba(230,60,45,0.75)'; ctx.lineWidth = 2.4; ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.moveTo(a.x, a.y - 14);
    ctx.quadraticCurveTo((a.x + b.x) / 2, Math.min(a.y, b.y) - 46, b.x, b.y - 18); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#e63c2d';
    ctx.beginPath(); ctx.arc(b.x, b.y - 22, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('!', b.x, b.y - 18);
  }
  ctx.restore(); ctx.textAlign = 'left';
}
export { tileKey };
