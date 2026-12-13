// Codex entries: the field manual shown on the codex screen.
export const CODEX = [
  { title: 'The Weapon Triangle', body: 'Sword beats axe, axe beats lance, lance beats sword. Advantage grants +15 Hit and +1 damage; disadvantage costs the same. Bows shred fliers for double might, and tomes strike Resistance instead of Defence — the answer to any Gate Warden.' },
  { title: 'Terrain Is a Second Army', body: 'Forests grant +1 Defence and +20 Avoid but cost 2 movement. Hills add +10 Hit from above. Forts and gates heal and harden. Rivers and mountains stop everyone except Sky Lancers. A unit on a fort is worth two on a plain.' },
  { title: 'Reading Enemy Intent', body: 'Every enemy shows its intent before your turn ends: a red arrow to its chosen target, a boot for a march, a shield for holding cover. Press T to shade every tile the enemy can strike next turn. Tactics is answering a plan you can see.' },
  { title: 'Supports and Morale', body: 'Bonded heroes fighting side by side gain +10 Hit and +10 Avoid. Victories, villages and signal torches raise Morale; fallen heroes lower it. At high Morale the whole banner crits more often.' },
  { title: 'The Forecast Never Lies', body: 'Before any attack, the forecast shows damage, hit chance, crit chance, doubling, counterattack and terrain effects — and exactly why a shot might miss. If the numbers frighten you, the tile is wrong, not the dice.' },
  { title: 'Promotion and the Shop', body: 'Between battles, spend gold on vulneraries, tonics, boots and Banner Seals. A level 10 hero with a seal promotes: +6 HP, +3 Attack, +2 Defence and Speed, and a new title. Recruit Joss, Alba and Corin when the war chest allows.' },
];
export function codexEntry(i) { return CODEX[i % CODEX.length]; }
