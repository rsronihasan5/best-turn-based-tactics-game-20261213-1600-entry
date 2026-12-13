// Hit sparks, heal motes and victory confetti on the canvas.
export function burst(particles, x, y, colour, count, speed) {
  for (let i = 0; i < (count || 14); i++) {
    const a = (i / (count || 14)) * Math.PI * 2;
    particles.push({ x, y, vx: Math.cos(a) * (speed || 90), vy: Math.sin(a) * (speed || 90) - 40, life: 0.55, max: 0.55, colour, size: 3 });
  }
}
export function healMotes(particles, x, y) {
  for (let i = 0; i < 16; i++) particles.push({ x: x + (i % 5 - 2) * 8, y: y + 16, vx: 0, vy: -55 - i * 2, life: 0.9, max: 0.9, colour: '#ffe9a8', size: 3 });
}
export function confetti(particles, width) {
  const colours = ['#f2c14e', '#4e9af2', '#e4572e', '#7fb069', '#f7f3e9'];
  for (let i = 0; i < 90; i++) particles.push({ x: (i * 137) % width, y: -10 - (i % 7) * 24, vx: ((i * 31) % 41) - 20, vy: 70 + (i % 5) * 22, life: 2.6, max: 2.6, colour: colours[i % colours.length], size: 4 });
}
export function stepParticles(particles, dt) {
  for (const p of particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 160 * dt; p.life -= dt; }
  return particles.filter(p => p.life > 0);
}
export function drawParticles(ctx, particles) {
  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.max);
    ctx.fillStyle = p.colour;
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
  }
  ctx.globalAlpha = 1;
}
