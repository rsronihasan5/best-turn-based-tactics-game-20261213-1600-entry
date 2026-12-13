// Floating combat text: damage numbers, MISS, CRIT, heals and level-ups.
export function addFloater(floaters, x, y, text, colour, big) {
  floaters.push({ x, y, text, colour: colour || '#ffffff', life: 1.15, big: !!big });
}
export function stepFloaters(floaters, dt) {
  for (const f of floaters) { f.y -= 34 * dt; f.life -= dt; }
  return floaters.filter(f => f.life > 0);
}
export function drawFloaters(ctx, floaters) {
  ctx.textAlign = 'center';
  for (const f of floaters) {
    ctx.globalAlpha = Math.min(1, f.life * 1.6);
    ctx.font = 'bold ' + (f.big ? 30 : 20) + 'px Georgia, serif';
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(20,12,4,0.85)';
    ctx.strokeText(f.text, f.x, f.y);
    ctx.fillStyle = f.colour; ctx.fillText(f.text, f.x, f.y);
  }
  ctx.globalAlpha = 1; ctx.textAlign = 'left';
}
