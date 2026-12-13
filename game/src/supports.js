// Support bonds and morale: fighting beside a friend makes heroes braver.
import { supportPartner } from './roster.js';
export function supportBonus(unit, units) {
  const partnerId = supportPartner(unit);
  if (!partnerId) return { hit: 0, avo: 0, label: '' };
  const partner = units.find(u => u.id === partnerId && u.hp > 0);
  if (!partner) return { hit: 0, avo: 0, label: '' };
  const dist = Math.abs(partner.col - unit.col) + Math.abs(partner.row - unit.row);
  if (dist <= 1) return { hit: 10, avo: 10, label: 'Support with ' + partner.name + ': +10 Hit/Avoid' };
  return { hit: 0, avo: 0, label: partner.name + ' is ' + dist + ' tiles away' };
}
export function moraleCritBonus(morale) { return morale >= 8 ? 10 : morale >= 5 ? 5 : 0; }
export function moraleLabel(morale) {
  if (morale >= 8) return 'Blazing — +10 Crit';
  if (morale >= 5) return 'Steady — +5 Crit';
  if (morale >= 2) return 'Wavering';
  return 'Breaking — hold the line!';
}
export function adjustMorale(holder, delta, reason) {
  const target = holder.campaign || holder;
  target.morale = Math.max(0, Math.min(10, target.morale + delta));
  if (reason && holder.log) holder.log.push('Morale ' + (delta > 0 ? '+' : '') + delta + ': ' + reason);
}
