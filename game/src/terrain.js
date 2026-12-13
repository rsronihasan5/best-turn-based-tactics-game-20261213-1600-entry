// Terrain table: movement cost, defence, avoid, healing and passability per tile kind.
export const TERRAIN = {
  '.': { name: 'Plain', cost: 1, def: 0, avo: 0, heal: 0, colour: '#7fa653', dark: '#6d9046', blurb: 'Open grass. No cover.' },
  'F': { name: 'Forest', cost: 2, def: 1, avo: 20, heal: 0, colour: '#3e6b35', dark: '#33592c', blurb: '+1 Def, +20 Avoid. Slow going.' },
  'H': { name: 'Hill', cost: 2, def: 1, avo: 10, heal: 0, colour: '#a98f57', dark: '#937c49', blurb: '+1 Def, +10 Avoid, +10 Hit from above.' },
  'M': { name: 'Mountain', cost: 99, def: 2, avo: 20, heal: 0, colour: '#8d8578', dark: '#746d60', blurb: 'Only fliers may cross.' },
  '~': { name: 'River', cost: 99, def: 0, avo: 0, heal: 0, colour: '#3d7ea6', dark: '#326a8c', blurb: 'Deep water. Fliers only.' },
  '=': { name: 'Bridge', cost: 1, def: 0, avo: 0, heal: 0, colour: '#9a7b4f', dark: '#82663f', blurb: 'A chokepoint worth holding.' },
  'T': { name: 'Fort', cost: 1, def: 2, avo: 20, heal: 6, colour: '#b8a888', dark: '#9d8f6f', blurb: '+2 Def, +20 Avoid, heals 6 HP a turn.' },
  'V': { name: 'Village', cost: 1, def: 1, avo: 10, heal: 4, colour: '#c2a15c', dark: '#a8894c', blurb: 'Visit for gold and supplies.' },
  'G': { name: 'Gate', cost: 1, def: 3, avo: 20, heal: 6, colour: '#a39a8a', dark: '#8a8172', blurb: 'Seize the gate to end the siege.' },
  'S': { name: 'Sand', cost: 2, def: 0, avo: 5, heal: 0, colour: '#d9c07a', dark: '#c4aa64', blurb: 'Loose sand drags at boots and hooves.' },
  'R': { name: 'Road', cost: 1, def: 0, avo: 0, heal: 0, colour: '#b39b6d', dark: '#9c855c', blurb: 'The old king-road. Fast and exposed.' },
  'X': { name: 'Throne', cost: 1, def: 3, avo: 25, heal: 8, colour: '#7a4a8c', dark: '#653d75', blurb: 'Where the usurper makes his stand.' },
};
export function terrainAt(map, col, row) { return TERRAIN[map.grid[row][col]] || TERRAIN['.']; }
export function moveCost(map, col, row, unitClass) {
  const t = terrainAt(map, col, row);
  if (unitClass && unitClass.flying) return 1;
  if (unitClass && unitClass.mounted && t.name === 'Forest') return 3;
  if (unitClass && unitClass.mounted && t.name === 'Sand') return 3;
  return t.cost;
}
export function isPassable(map, col, row, unitClass) { return moveCost(map, col, row, unitClass) < 90; }
export function terrainDefence(map, col, row) { return terrainAt(map, col, row).def; }
export function terrainAvoid(map, col, row) { return terrainAt(map, col, row).avo; }
export function terrainHeal(map, col, row) { return terrainAt(map, col, row).heal; }
export function terrainBlurb(ch) { const t = TERRAIN[ch]; return t ? t.name + ' — ' + t.blurb : ''; }
export const TERRAIN_LEGEND = ['.', 'F', 'H', 'M', '~', '=', 'T', 'V', 'G', 'S', 'R', 'X'];
