// Movement ranges: Dijkstra over terrain costs, blocked by enemy bodies.
import { COLS, ROWS, inBoard, tileKey } from './config.js';
import { moveCost } from './terrain.js';
import { CLASSES } from './classes.js';
export function unitAt(units, col, row) { return units.find(u => u.hp > 0 && u.col === col && u.row === row) || null; }
export function movementRange(map, unit, units) {
  const cls = CLASSES[unit.cls];
  const budget = unit.mov;
  const dist = new Map(); const prev = new Map();
  const start = tileKey(unit.col, unit.row);
  dist.set(start, 0);
  const queue = [{ col: unit.col, row: unit.row, cost: 0 }];
  while (queue.length) {
    queue.sort((a, b) => a.cost - b.cost);
    const cur = queue.shift();
    if (cur.cost > dist.get(tileKey(cur.col, cur.row))) continue;
    for (const [dc, dr] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const col = cur.col + dc, row = cur.row + dr;
      if (!inBoard(col, row)) continue;
      const step = moveCost(map, col, row, cls);
      if (step >= 90) continue;
      const occupant = unitAt(units, col, row);
      if (occupant && occupant.side !== unit.side) continue;
      const total = cur.cost + step;
      const key = tileKey(col, row);
      if (total <= budget && (dist.get(key) === undefined || total < dist.get(key))) {
        dist.set(key, total); prev.set(key, tileKey(cur.col, cur.row));
        queue.push({ col, row, cost: total });
      }
    }
  }
  const tiles = [];
  for (const [key, cost] of dist) {
    const [col, row] = key.split(',').map(Number);
    const occupant = unitAt(units, col, row);
    tiles.push({ col, row, cost, stoppable: !occupant || occupant === unit });
  }
  return { tiles, dist, prev };
}
export function attackTilesFrom(col, row, range) {
  const out = [];
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
    const d = Math.abs(c - col) + Math.abs(r - row);
    if (d >= range[0] && d <= range[1]) out.push({ col: c, row: r });
  }
  return out;
}
export function threatTiles(map, enemies, units) {
  const set = new Set();
  for (const e of enemies) {
    if (e.hp <= 0) continue;
    const range = CLASSES[e.cls].range;
    for (const t of movementRange(map, e, units).tiles) {
      if (!t.stoppable) continue;
      for (const a of attackTilesFrom(t.col, t.row, range)) set.add(tileKey(a.col, a.row));
    }
  }
  return set;
}
export function pathTo(prev, unit, col, row) {
  const path = []; let key = tileKey(col, row);
  const start = tileKey(unit.col, unit.row);
  while (key && key !== start) { const [c, r] = key.split(',').map(Number); path.unshift({ col: c, row: r }); key = prev.get(key); }
  return path;
}
