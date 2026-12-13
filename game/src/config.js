// Bannerfall Tactics — board geometry and global tuning constants.
export const VIEW_W = 1280;
export const VIEW_H = 720;
export const COLS = 14;
export const ROWS = 9;
export const TILE = 56;
export const BOARD_X = 24;
export const BOARD_Y = 104;
export const PANEL_X = 828;
export const PANEL_W = 428;
export const TOP_BAR_H = 92;
export const GAME_TITLE = 'BANNERFALL TACTICS';
export const GAME_SUBTITLE = 'Eight banners. One river kingdom. Every tile a decision.';
export const STARTING_GOLD = 2400;
export const MAX_DEPLOY = 8;
export function tileCenterX(col) { return BOARD_X + col * TILE + TILE / 2; }
export function tileCenterY(row) { return BOARD_Y + row * TILE + TILE / 2; }
export function tileLeft(col) { return BOARD_X + col * TILE; }
export function tileTop(row) { return BOARD_Y + row * TILE; }
export function pixelToTile(px, py) {
  const col = Math.floor((px - BOARD_X) / TILE);
  const row = Math.floor((py - BOARD_Y) / TILE);
  if (col < 0 || row < 0 || col >= COLS || row >= ROWS) return null;
  return { col, row };
}
export function inBoard(col, row) { return col >= 0 && row >= 0 && col < COLS && row < ROWS; }
export function manhattan(a, b) { return Math.abs(a.col - b.col) + Math.abs(a.row - b.row); }
export function tileKey(col, row) { return col + ',' + row; }
