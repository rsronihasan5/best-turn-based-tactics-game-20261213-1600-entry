// Weapons and the triangle: sword beats axe, axe beats lance, lance beats sword.
export const WEAPONS = {
  sword: { name: 'Banner Sword', might: 6, hit: 90, crit: 5, range: [1, 1], colour: '#d8e2ec' },
  lance: { name: 'River Lance', might: 7, hit: 80, crit: 0, range: [1, 1], colour: '#bcd6f2' },
  axe:   { name: 'Gate Axe', might: 9, hit: 70, crit: 0, range: [1, 1], colour: '#e8c9a0' },
  bow:   { name: 'Yew Longbow', might: 7, hit: 85, crit: 5, range: [2, 2], colour: '#d9b878' },
  tome:  { name: 'Ember Tome', might: 7, hit: 85, crit: 5, range: [1, 2], colour: '#f2a65a' },
  staff: { name: 'Dawn Staff', might: 0, hit: 100, crit: 0, range: [1, 1], colour: '#ffe9a8' },
};
export const TRIANGLE = { sword: 'axe', axe: 'lance', lance: 'sword' };
export function triangleBonus(attackerWeapon, defenderWeapon) {
  if (TRIANGLE[attackerWeapon] === defenderWeapon) return { hit: 15, dmg: 1, label: 'Triangle advantage' };
  if (TRIANGLE[defenderWeapon] === attackerWeapon) return { hit: -15, dmg: -1, label: 'Triangle disadvantage' };
  return { hit: 0, dmg: 0, label: 'Neutral matchup' };
}
export function weaponOf(unit, classes) { return WEAPONS[classes[unit.cls].weapon]; }
export function canCounter(defender, distance, classes) {
  const w = weaponOf(defender, classes);
  return distance >= w.range[0] && distance <= w.range[1] && w.might > 0;
}
export function effectiveAgainst(attackerWeapon, defenderClass) {
  if (attackerWeapon === 'bow' && defenderClass.flying) return { mult: 2, label: 'Bow vs flier: double might!' };
  if (attackerWeapon === 'tome' && defenderClass.name.includes('Warden')) return { mult: 1, label: 'Magic vs armour: hits Resistance' };
  return { mult: 1, label: '' };
}
export const TRIANGLE_TEXT = 'Sword > Axe > Lance > Sword  (+15 Hit, +1 damage)';
