// Battlefield composition: tiles, overlays, units, intents and effects in order.
import { COLS, ROWS, TILE, BOARD_X, BOARD_Y, tileCenterX, tileCenterY } from './config.js';
import { drawBoardTiles } from './terrainart.js';
import { drawMoveTiles, drawAttackTiles, drawThreatTiles, drawCursor, drawIntentArrows } from './overlays.js';
import { drawUnit } from './unitart.js';
import { threatTiles } from './pathfind.js';
import { PAL } from './palette.js';
export function drawBoard(ctx, G, time) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(BOARD_X - 6, BOARD_Y - 6, COLS * TILE + 12, ROWS * TILE + 12);
  ctx.strokeStyle = PAL.panelEdge; ctx.lineWidth = 3;
  ctx.strokeRect(BOARD_X - 6, BOARD_Y - 6, COLS * TILE + 12, ROWS * TILE + 12);
  drawBoardTiles(ctx, G.map, time);
  if (G.campaign.showThreat) drawThreatTiles(ctx, threatTiles(G.map, G.units.filter(u => u.side === 'enemy'), G.units));
  if (G.mode === 'move' || G.mode === 'action' || G.mode === 'target' || G.mode === 'forecast') drawMoveTiles(ctx, G.moveTiles);
  if (G.mode === 'target' || G.mode === 'forecast') drawAttackTiles(ctx, G.attackTiles);
  if (G.plans) drawIntentArrows(ctx, G.units, G.plans, u => ({ x: tileCenterX(u.col), y: tileCenterY(u.row) }));
  const sorted = G.units.filter(u => u.hp > 0).slice().sort((a, b) => a.row - b.row);
  for (const u of sorted) {
    drawUnit(ctx, u, tileCenterX(u.col), tileCenterY(u.row) - 4, {
      selected: G.selected === u,
      dim: u.side === 'player' && u.acted && G.phase === 'player',
    });
    if (u.side === 'player' && !u.acted && G.phase === 'player') {
      ctx.fillStyle = PAL.goldBright;
      ctx.beginPath(); ctx.arc(tileCenterX(u.col) + 20, tileCenterY(u.row) - 24, 5, 0, Math.PI * 2); ctx.fill();
    }
  }
  drawCursor(ctx, G.cursor, time);
  ctx.restore();
}
export function boardPixelSize() { return { w: COLS * TILE, h: ROWS * TILE }; }
