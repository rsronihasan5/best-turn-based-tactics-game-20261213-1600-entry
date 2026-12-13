// Procedural terrain painting: forests, rivers, forts and villages per tile.
import { TILE, tileLeft, tileTop } from './config.js';
import { TERRAIN } from './terrain.js';
import { hashString } from './rng.js';
function seeded(col, row, salt) { return (hashString(col + ':' + row + ':' + salt) % 1000) / 1000; }
export function drawTile(ctx, map, col, row, time) {
  const ch = map.grid[row][col];
  const t = TERRAIN[ch] || TERRAIN['.'];
  const x = tileLeft(col), y = tileTop(row);
  ctx.fillStyle = (col + row) % 2 === 0 ? t.colour : t.dark;
  ctx.fillRect(x, y, TILE, TILE);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, TILE, TILE); ctx.clip();
  if (ch === 'F') drawForest(ctx, x, y, col, row);
  else if (ch === 'H' || ch === 'M') drawPeak(ctx, x, y, ch);
  else if (ch === '~') drawRiver(ctx, x, y, col, row, time);
  else if (ch === '=') drawBridge(ctx, x, y);
  else if (ch === 'T' || ch === 'G' || ch === 'X') drawFort(ctx, x, y, ch);
  else if (ch === 'V') drawVillage(ctx, x, y);
  else if (ch === 'R') { ctx.fillStyle = 'rgba(120,95,55,0.55)'; ctx.fillRect(x, y + TILE / 2 - 9, TILE, 18); }
  else if (ch === 'S') drawDunes(ctx, x, y, col, row);
  else drawGrass(ctx, x, y, col, row);
  ctx.restore();
  ctx.strokeStyle = 'rgba(30,22,10,0.35)'; ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
}
function drawGrass(ctx, x, y, col, row) {
  ctx.strokeStyle = 'rgba(60,90,35,0.6)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 5; i++) {
    const gx = x + 6 + seeded(col, row, i) * (TILE - 12), gy = y + 10 + seeded(row, col, i + 9) * (TILE - 16);
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx - 2, gy - 6); ctx.moveTo(gx + 3, gy); ctx.lineTo(gx + 5, gy - 7); ctx.stroke();
  }
}
function drawForest(ctx, x, y, col, row) {
  for (let i = 0; i < 3; i++) {
    const tx = x + 13 + i * 15 + seeded(col, row, i) * 5, ty = y + 34 + (i % 2) * 10;
    ctx.fillStyle = '#4a3418'; ctx.fillRect(tx - 2, ty - 8, 4, 10);
    ctx.fillStyle = i % 2 ? '#2c5527' : '#35682e';
    ctx.beginPath(); ctx.moveTo(tx, ty - 34); ctx.lineTo(tx - 12, ty - 6); ctx.lineTo(tx + 12, ty - 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,220,0.18)';
    ctx.beginPath(); ctx.moveTo(tx, ty - 34); ctx.lineTo(tx - 5, ty - 16); ctx.lineTo(tx + 2, ty - 16); ctx.closePath(); ctx.fill();
  }
}
function drawPeak(ctx, x, y, ch) {
  ctx.fillStyle = ch === 'M' ? '#6f675a' : '#8a744a';
  ctx.beginPath(); ctx.moveTo(x + 6, y + 48); ctx.lineTo(x + 28, y + 10); ctx.lineTo(x + 50, y + 48); ctx.closePath(); ctx.fill();
  ctx.fillStyle = ch === 'M' ? '#e8e4da' : '#c9b078';
  ctx.beginPath(); ctx.moveTo(x + 21, y + 22); ctx.lineTo(x + 28, y + 10); ctx.lineTo(x + 35, y + 22); ctx.lineTo(x + 28, y + 27); ctx.closePath(); ctx.fill();
}
function drawRiver(ctx, x, y, col, row, time) {
  ctx.strokeStyle = 'rgba(220,240,255,0.55)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const wy = y + 12 + i * 16, off = Math.sin((time || 0) * 1.6 + col + i) * 4;
    ctx.beginPath(); ctx.moveTo(x + 4 + off, wy); ctx.quadraticCurveTo(x + 18 + off, wy - 5, x + 30 + off, wy); ctx.quadraticCurveTo(x + 42 + off, wy + 5, x + 52 + off, wy); ctx.stroke();
  }
}
function drawBridge(ctx, x, y) {
  ctx.fillStyle = '#3d7ea6'; ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = '#9a7b4f'; ctx.fillRect(x, y + 14, TILE, 28);
  ctx.strokeStyle = '#6e5636'; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x + 6 + i * 12, y + 14); ctx.lineTo(x + 6 + i * 12, y + 42); ctx.stroke(); }
  ctx.fillStyle = '#7a5f3a'; ctx.fillRect(x, y + 11, TILE, 4); ctx.fillRect(x, y + 41, TILE, 4);
}
function drawFort(ctx, x, y, ch) {
  ctx.fillStyle = ch === 'X' ? '#5e3a6e' : '#8f8268'; ctx.fillRect(x + 8, y + 16, 40, 32);
  ctx.fillStyle = ch === 'X' ? '#7a4a8c' : '#a99a7c';
  for (let i = 0; i < 4; i++) ctx.fillRect(x + 8 + i * 11, y + 8, 7, 10);
  ctx.fillStyle = '#3a2c1a'; ctx.fillRect(x + 23, y + 30, 10, 18);
  ctx.fillStyle = ch === 'G' ? '#f2c14e' : ch === 'X' ? '#e06a5f' : '#7db8e8';
  ctx.beginPath(); ctx.moveTo(x + 28, y + 2); ctx.lineTo(x + 42, y + 6); ctx.lineTo(x + 28, y + 12); ctx.closePath(); ctx.fill();
}
function drawVillage(ctx, x, y) {
  ctx.fillStyle = '#e8dcc0'; ctx.fillRect(x + 12, y + 26, 32, 22);
  ctx.fillStyle = '#a34a2e';
  ctx.beginPath(); ctx.moveTo(x + 8, y + 27); ctx.lineTo(x + 28, y + 12); ctx.lineTo(x + 48, y + 27); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a4020'; ctx.fillRect(x + 24, y + 36, 8, 12);
  ctx.fillStyle = '#f2c14e'; ctx.fillRect(x + 15, y + 32, 6, 6); ctx.fillRect(x + 36, y + 32, 6, 6);
}
function drawDunes(ctx, x, y, col, row) {
  ctx.strokeStyle = 'rgba(160,130,60,0.7)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const dy = y + 14 + i * 15;
    ctx.beginPath(); ctx.moveTo(x + 4, dy); ctx.quadraticCurveTo(x + 28, dy - 9, x + 52, dy); ctx.stroke();
  }
}
export function drawBoardTiles(ctx, map, time) {
  for (let r = 0; r < map.grid.length; r++) for (let c = 0; c < map.grid[r].length; c++) drawTile(ctx, map, c, r, time);
}
