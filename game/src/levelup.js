// Experience and levelling: every exchange teaches something.
export function expForCombat(attacker, defender, killed) {
  const base = killed ? 42 : 14;
  const levelGap = Math.max(-6, Math.min(12, (defender.level - attacker.level) * 3));
  return Math.max(4, base + levelGap);
}
export function expForHeal() { return 18; }
export function gainExp(unit, amount, rng) {
  const events = [];
  unit.exp += amount;
  while (unit.exp >= 100 && unit.level < 20) {
    unit.exp -= 100; unit.level += 1;
    const gains = [];
    if (rng.chance(75)) { unit.maxHp += 1; unit.hp += 1; gains.push('HP'); }
    if (rng.chance(55)) { unit.atk += 1; gains.push('Atk'); }
    if (rng.chance(45)) { unit.def += 1; gains.push('Def'); }
    if (rng.chance(40)) { unit.res += 1; gains.push('Res'); }
    if (rng.chance(55)) { unit.spd += 1; gains.push('Spd'); }
    events.push(unit.name + ' reaches level ' + unit.level + (gains.length ? ' (+' + gains.join(', +') + ')' : ''));
  }
  return events;
}
export function canPromote(unit) { return unit.level >= 10 && !unit.promoted; }
