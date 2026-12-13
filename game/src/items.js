// Consumables, stat boosters and promotion seals carried in the convoy.
export const ITEMS = {
  vulnerary: { name: 'Vulnerary', price: 300, kind: 'heal', amount: 10, blurb: 'Restores 10 HP. The soldier\u2019s best friend.' },
  elixir: { name: 'Elixir', price: 900, kind: 'heal', amount: 99, blurb: 'Restores all HP. Brewed by Dawn clerics.' },
  tonic: { name: 'Power Tonic', price: 1200, kind: 'stat', stat: 'atk', amount: 2, blurb: 'Permanently +2 Attack.' },
  ward: { name: 'Ward Charm', price: 1200, kind: 'stat', stat: 'res', amount: 2, blurb: 'Permanently +2 Resistance.' },
  boots: { name: 'March Boots', price: 1600, kind: 'stat', stat: 'mov', amount: 1, blurb: 'Permanently +1 Movement.' },
  seal: { name: 'Banner Seal', price: 2500, kind: 'promote', blurb: 'Promotes a level 10+ unit to its advanced class.' },
  torch: { name: 'Signal Torch', price: 200, kind: 'morale', amount: 2, blurb: '+2 Morale for the whole banner.' },
  ration: { name: 'Field Ration', price: 150, kind: 'heal', amount: 6, blurb: 'Restores 6 HP. Tastes like duty.' },
};
export function itemName(id) { return ITEMS[id] ? ITEMS[id].name : id; }
export function applyItem(unit, id) {
  const item = ITEMS[id]; if (!item) return '';
  if (item.kind === 'heal') { const before = unit.hp; unit.hp = Math.min(unit.maxHp, unit.hp + item.amount); return unit.name + ' recovers ' + (unit.hp - before) + ' HP.'; }
  if (item.kind === 'stat') { unit[item.stat] += item.amount; return unit.name + ' gains +' + item.amount + ' ' + item.stat.toUpperCase() + ' for good.'; }
  if (item.kind === 'promote') { unit.promoted = true; unit.maxHp += 6; unit.hp += 6; unit.atk += 3; unit.def += 2; unit.spd += 2; return unit.name + ' promotes! Stats surge.'; }
  return item.blurb;
}
export const SHOP_STOCK = ['vulnerary', 'ration', 'elixir', 'tonic', 'ward', 'boots', 'seal', 'torch'];
