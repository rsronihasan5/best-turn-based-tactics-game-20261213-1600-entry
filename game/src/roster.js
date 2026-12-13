// The named heroes of the banner: who they are, how they fight, who they trust.
export const HEROES = [
  { id: 'sera', name: 'Sera', cls: 'lord', level: 3, trait: 'Bannerbearer', support: 'bram', quote: 'We raise it again, together.' },
  { id: 'bram', name: 'Bram', cls: 'knight', level: 3, trait: 'Oathbound', support: 'sera', quote: 'Behind me. Always behind me.' },
  { id: 'wren', name: 'Wren', cls: 'archer', level: 2, trait: 'Hillborn', support: 'tomas', quote: 'Give me high ground and a clear sky.' },
  { id: 'tomas', name: 'Tomas', cls: 'cavalry', level: 2, trait: 'Riverborn', support: 'wren', quote: 'The ford is ours if we ride now.' },
  { id: 'ilya', name: 'Ilya', cls: 'mage', level: 2, trait: 'Ember-touched', support: 'noor', quote: 'Armour is just a slow oven.' },
  { id: 'noor', name: 'Noor', cls: 'healer', level: 2, trait: 'Dawn-sworn', support: 'ilya', quote: 'Hold on. I am coming.' },
  { id: 'petra', name: 'Petra', cls: 'flyer', level: 3, trait: 'Skywatch', support: 'finn', quote: 'I see their whole line from here.' },
  { id: 'finn', name: 'Finn', cls: 'thief', level: 2, trait: 'Lockwise', support: 'petra', quote: 'That gate? Already open.' },
  { id: 'oda', name: 'Oda', cls: 'armor', level: 4, trait: 'Gatekeeper', support: 'bram', quote: 'None pass. That is the whole plan.' },
  { id: 'mira', name: 'Mira', cls: 'shaman', level: 2, trait: 'Mistreader', support: 'noor', quote: 'The mist says they fear the river.' },
];
export function heroById(id) { return HEROES.find(h => h.id === id); }
export function supportPartner(unit) { const h = heroById(unit.id); return h ? h.support : null; }
export const RECRUITS = [
  { id: 'joss', name: 'Joss', cls: 'brigand', level: 4, price: 800, trait: 'Reformed', quote: 'I swung for the wrong banner. Not again.' },
  { id: 'alba', name: 'Alba', cls: 'archer', level: 5, price: 1100, trait: 'Eagle-eyed', quote: 'Two arrows. Two banners. Choose.' },
  { id: 'corin', name: 'Corin', cls: 'mage', level: 5, price: 1300, trait: 'Storm-read', quote: 'Weather is a weapon, if you listen.' },
];
