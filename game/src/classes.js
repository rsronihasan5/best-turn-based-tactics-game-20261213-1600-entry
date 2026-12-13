// Unit classes: base stats, movement type, weapon, silhouette key and promotion path.
export const CLASSES = {
  lord:    { name: 'Banner Lord', hp: 24, atk: 8, def: 6, res: 4, spd: 8, mov: 5, weapon: 'sword', range: [1, 1], glyph: 'crown', promotes: 'Banner Sovereign', skill: 'Rally: allies within 2 tiles +10 Hit', blurb: 'The heir who carries the fallen banner. If she falls, the campaign ends.' },
  knight:  { name: 'Oath Knight', hp: 26, atk: 9, def: 8, res: 2, spd: 5, mov: 4, weapon: 'lance', range: [1, 1], glyph: 'shield', promotes: 'Oath Paladin', skill: 'Wall: takes 2 less damage when beside an ally', blurb: 'Sworn shield of the river towns. Slow, immovable, kind.' },
  archer:  { name: 'Longbow Archer', hp: 20, atk: 8, def: 4, res: 3, spd: 9, mov: 5, weapon: 'bow', range: [2, 2], glyph: 'bow', promotes: 'Storm Sniper', skill: 'Deadeye: +15 Hit from a hill or forest', blurb: 'Cannot counter up close. Devastating from high ground.' },
  cavalry: { name: 'River Cavalier', hp: 24, atk: 8, def: 6, res: 3, spd: 9, mov: 7, weapon: 'lance', range: [1, 1], glyph: 'horse', mounted: true, promotes: 'River Dragoon', skill: 'Canto: may move again after attacking', blurb: 'Seven tiles of thunder. Forests and sand slow the charge.' },
  mage:    { name: 'Ember Mage', hp: 19, atk: 10, def: 3, res: 7, spd: 7, mov: 5, weapon: 'tome', range: [1, 2], glyph: 'hat', magic: true, promotes: 'Ember Sage', skill: 'Kindle: ignores half of terrain defence', blurb: 'Fire answers armour. Fragile, brilliant, always singed.' },
  healer:  { name: 'Dawn Cleric', hp: 20, atk: 6, def: 4, res: 9, spd: 8, mov: 5, weapon: 'staff', range: [1, 1], glyph: 'cross', heals: true, promotes: 'Dawn Bishop', skill: 'Mend: heals 12 HP; blessing grants +10 Avoid', blurb: 'Keeps the banner standing. Protect her at all costs.' },
  flyer:   { name: 'Sky Lancer', hp: 22, atk: 8, def: 5, res: 6, spd: 11, mov: 7, weapon: 'lance', range: [1, 1], glyph: 'wings', flying: true, promotes: 'Sky Marshal', skill: 'Dive: +3 damage when attacking from a hill or mountain', blurb: 'Crosses rivers and peaks alike. Bows are her bane.' },
  thief:   { name: 'Lock Thief', hp: 21, atk: 7, def: 4, res: 4, spd: 12, mov: 6, weapon: 'sword', range: [1, 1], glyph: 'dagger', promotes: 'Lock Assassin', skill: 'Plunder: villages and chests give double gold', blurb: 'Opens gates, empties purses, vanishes into treelines.' },
  armor:   { name: 'Gate Warden', hp: 30, atk: 10, def: 12, res: 1, spd: 3, mov: 4, weapon: 'axe', range: [1, 1], glyph: 'helm', promotes: 'Gate Marshal', skill: 'Bulwark: immune to critical hits', blurb: 'A walking portcullis. Magic is the only key.' },
  shaman:  { name: 'Mist Shaman', hp: 20, atk: 9, def: 4, res: 8, spd: 6, mov: 5, weapon: 'tome', range: [1, 2], glyph: 'hood', magic: true, promotes: 'Mist Oracle', skill: 'Hex: target loses 10 Avoid for a turn', blurb: 'Speaks to the river mist, and the mist answers.' },
  brigand: { name: 'Road Brigand', hp: 25, atk: 9, def: 5, res: 1, spd: 6, mov: 5, weapon: 'axe', range: [1, 1], glyph: 'axe', promotes: 'Road Warlord', skill: 'Brutal: +10 Crit against wounded foes', blurb: 'Hired muscle of the usurper. Hits hard, folds to lances.' },
  boss:    { name: 'Usurper Guard', hp: 34, atk: 12, def: 9, res: 6, spd: 7, mov: 4, weapon: 'sword', range: [1, 1], glyph: 'crown', promotes: '—', skill: 'Tyrant Aura: foes within 2 tiles -10 Hit', blurb: 'The hand that pulled the banner down.' },
};
export function classOf(unit) { return CLASSES[unit.cls]; }
export function className(cls) { return CLASSES[cls] ? CLASSES[cls].name : cls; }
export function isFlying(cls) { return !!(CLASSES[cls] && CLASSES[cls].flying); }
export function isMounted(cls) { return !!(CLASSES[cls] && CLASSES[cls].mounted); }
export const PLAYER_CLASSES = ['lord', 'knight', 'archer', 'cavalry', 'mage', 'healer', 'flyer', 'thief', 'armor', 'shaman'];
