// Game state factory: campaign progress, battle units and UI mode.
import { CLASSES } from './classes.js';
import { HEROES } from './roster.js';
import { MAPS } from './maps.js';
import { makeRng, battleSeed } from './rng.js';
import { STARTING_GOLD } from './config.js';
let uid = 1;
export function makeUnit(spec, side, col, row) {
  const cls = CLASSES[spec.cls];
  const lvl = spec.level || 1;
  const bonus = Math.max(0, lvl - 1);
  return {
    uid: uid++, id: spec.id || (spec.cls + '-' + uid), name: spec.name, cls: spec.cls, side,
    col, row, level: lvl, exp: 0, promoted: false,
    maxHp: cls.hp + bonus * 2, hp: cls.hp + bonus * 2,
    atk: cls.atk + Math.floor(bonus * 0.7), def: cls.def + Math.floor(bonus * 0.5),
    res: cls.res + Math.floor(bonus * 0.5), spd: cls.spd + Math.floor(bonus * 0.6),
    mov: cls.mov, acted: false, trait: spec.trait || '', quote: spec.quote || '',
  };
}
const ENEMY_NAMES = { brigand: 'Brigand', archer: 'Raider Bow', knight: 'Usurper Knight', mage: 'Hex Mage', cavalry: 'Raider Horse', thief: 'Cutpurse', armor: 'Gate Warden', shaman: 'Mist Hexer', flyer: 'Kestrel Rider', boss: 'THE USURPER' };
export function newCampaign() {
  return {
    screen: 'title', mapIndex: 0, unlocked: 1, gold: STARTING_GOLD, morale: 5,
    convoy: { vulnerary: 3, ration: 2, torch: 1 }, recruited: [], heroLevels: {},
    stats: { wins: 0, flawless: 0, fastestWin: 99, gold: STARTING_GOLD, promotions: 0, crits: 0, healed: 0 },
    sound: true, showThreat: false, help: false, paused: false,
  };
}
export function startBattle(campaign, mapIndex) {
  const map = MAPS[mapIndex];
  const heroes = HEROES.slice(0, map.deploy.length);
  const units = heroes.map((h, i) => {
    const saved = campaign.heroLevels[h.id];
    const u = makeUnit({ ...h, level: saved ? saved.level : h.level }, 'player', map.deploy[i][0], map.deploy[i][1]);
    if (saved) Object.assign(u, saved.stats);
    return u;
  });
  map.enemies.forEach(([cls, col, row], i) => {
    units.push(makeUnit({ id: 'foe' + i, name: ENEMY_NAMES[cls] || cls, cls, level: 2 + Math.floor(mapIndex * 0.8) }, 'enemy', col, row));
  });
  return {
    campaign, map, mapIndex, units, turn: 1, phase: 'player', over: false, victory: false, endReason: '',
    selected: null, moveTiles: [], attackTiles: [], mode: 'idle', cursor: { col: 1, row: 2 },
    forecast: null, pendingDest: null, log: [map.name + ' — ' + map.objectiveText + '.'], visited: 0,
    kills: 0, fallen: 0, rng: makeRng(battleSeed(mapIndex, 1)), anim: null, floaters: [], particles: [],
    get gold() { return campaign.gold; }, get morale() { return campaign.morale; },
  };
}
export function heroSnapshot(unit) {
  return { level: unit.level, stats: { maxHp: unit.maxHp, atk: unit.atk, def: unit.def, res: unit.res, spd: unit.spd, mov: unit.mov, promoted: unit.promoted } };
}
