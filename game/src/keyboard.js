// Keyboard play: cursor, select, end turn, threat, help, sound, pause.
import { COLS, ROWS, tileCenterX, tileCenterY } from './config.js';
import { handleClick } from './input.js';
import { endPlayerTurn, deselect } from './actions.js';
export function handleKey(app, key, hooks) {
  const C = app.campaign;
  const k = key.toLowerCase();
  if (k === 'h') { C.help = !C.help; return; }
  if (k === 'm') { C.sound = !C.sound; return; }
  if (C.help) { if (k === 'escape') C.help = false; return; }
  if (app.screen !== 'battle' || !app.battle) {
    if (k === 'enter') app.screen = 'campaign';
    return;
  }
  const G = app.battle;
  if (k === 'escape') {
    if (G.mode === 'forecast') { G.mode = 'action'; G.forecast = null; }
    else if (G.selected) deselect(G);
    else C.paused = !C.paused;
    return;
  }
  if (C.paused) return;
  if (k === 't') { C.showThreat = !C.showThreat; return; }
  if (k === 'e' && !G.over) { endPlayerTurn(G); hooks.afterAction(); return; }
  const moves = { arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1], arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0] };
  if (moves[k]) {
    G.cursor.col = Math.max(0, Math.min(COLS - 1, G.cursor.col + moves[k][0]));
    G.cursor.row = Math.max(0, Math.min(ROWS - 1, G.cursor.row + moves[k][1]));
    return;
  }
  if (k === 'enter' || k === ' ') {
    handleClick(app, tileCenterX(G.cursor.col), tileCenterY(G.cursor.row), hooks);
  }
}
