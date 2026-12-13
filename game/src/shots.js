// Deterministic screenshot scenes (?shot=cover|campaign|shop|codex) for the dossier.
import { startBattle } from './state.js';
import { selectUnit, moveSelectedTo, openForecast, refreshPlans } from './actions.js';
import { pushLog } from './log.js';
export function applyShot(app, shot) {
  if (!shot) return false;
  const C = app.campaign;
  C.gold = 3850; C.morale = 7; C.unlocked = 6; C.stats.wins = 4; C.stats.crits = 3; C.stats.healed = 64;
  C.convoy = { vulnerary: 4, ration: 2, elixir: 1, tonic: 1, seal: 1, torch: 2 };
  if (shot === 'campaign') { app.screen = 'campaign'; return true; }
  if (shot === 'shop') { app.screen = 'shop'; return true; }
  if (shot === 'codex') { app.screen = 'codex'; return true; }
  if (shot === 'roster') { app.screen = 'roster'; return true; }
  // cover / battle: mid-fight on the siege map, archer forecast open, intents showing.
  const G = startBattle(C, 5);
  app.battle = G; app.screen = 'battle';
  G.turn = 4;
  const byId = id => G.units.find(u => u.id === id);
  const place = (id, col, row, hp) => { const u = byId(id); if (u) { u.col = col; u.row = row; if (hp) u.hp = hp; } return u; };
  place('sera', 5, 5); place('bram', 6, 4, 19); place('wren', 4, 4); place('tomas', 3, 6, 16);
  place('ilya', 4, 6); place('noor', 5, 7); place('petra', 8, 3, 15);
  const foes = G.units.filter(u => u.side === 'enemy');
  const foeSpots = [[10,1,30],[11,2,18],[9,3,22],[12,3,14],[8,5,17],[11,6,20],[10,4,13],[9,1,16]];
  foes.forEach((f, i) => { const s = foeSpots[i]; if (s) { f.col = s[0]; f.row = s[1]; f.hp = Math.min(f.maxHp, s[2]); } });
  G.log = [
    'Petra dives from the hill and strikes the Hex Mage for 11.',
    'Bram holds the fort: counter hits Raider Horse for 7.',
    'Noor mends Bram for 12 HP. Support bond +10 Hit/Avoid.',
    'Wren takes the forest. Deadeye ready — choose her target.',
  ];
  refreshPlans(G);
  const wren = byId('wren');
  selectUnit(G, wren);
  moveSelectedTo(G, 6, 5);
  const target = foes.find(f => Math.abs(f.col - 6) + Math.abs(f.row - 5) === 2) || foes[4];
  target.col = 8; target.row = 5;
  refreshPlans(G);
  openForecast(G, target);
  pushLog(G, 'Forecast open: Wren vs ' + target.name + ' — terrain, triangle and crit shown.');
  app.frozenTime = 2.4;
  return true;
}
export function shotFromUrl() {
  try { return new URLSearchParams(window.location.search).get('shot'); } catch (e) { return null; }
}
