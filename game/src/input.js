// Mouse input: buttons first, then board tiles by current mode.
import { pixelToTile } from './config.js';
import { buttonAt } from './buttons.js';
import { unitAt } from './pathfind.js';
import { selectUnit, deselect, moveSelectedTo, openForecast, confirmAttack, confirmHeal, waitSelected, endPlayerTurn, targetsInRange, alliesInHealRange, useConvoyItem } from './actions.js';
import { buyItem, recruitHero } from './economy.js';
import { RECRUITS } from './roster.js';
import { sfx, ensureAudio } from './audio.js';
import { saveCampaign } from './save.js';
export function handleClick(app, px, py, hooks) {
  ensureAudio(app.campaign.sound);
  const btn = buttonAt(app.buttons.filter(b => !b.invisible), px, py) || buttonAt(app.buttons, px, py);
  if (btn && handleButton(app, btn.id, hooks)) return;
  if (app.screen !== 'battle' || !app.battle || app.battle.over || app.campaign.help || app.campaign.paused) return;
  const G = app.battle;
  const tile = pixelToTile(px, py);
  if (!tile) return;
  G.cursor = tile;
  const clicked = unitAt(G.units, tile.col, tile.row);
  if (G.mode === 'forecast') {
    if (clicked && G.forecast && clicked === G.forecast.defender) { confirmAttack(G); hooks.afterAction(); }
    else { G.mode = 'action'; G.forecast = null; }
    return;
  }
  if (G.mode === 'action' && G.selected) {
    if (clicked && clicked.side === 'enemy' && targetsInRange(G, G.selected).includes(clicked)) { openForecast(G, clicked); return; }
    if (clicked && clicked.side === 'player' && alliesInHealRange(G, G.selected).includes(clicked)) { confirmHeal(G, clicked); hooks.afterAction(); return; }
    if (tile.col === G.selected.col && tile.row === G.selected.row) { waitSelected(G); hooks.afterAction(); return; }
    return;
  }
  if (G.mode === 'move' && G.selected) {
    if (clicked === G.selected) { G.mode = 'action'; return; }
    if (moveSelectedTo(G, tile.col, tile.row)) return;
  }
  if (clicked && clicked.side === 'player' && !clicked.acted) selectUnit(G, clicked);
  else if (!clicked) deselect(G);
}
function handleButton(app, id, hooks) {
  const C = app.campaign;
  if (id === 'campaign') { app.screen = 'campaign'; return true; }
  if (id === 'title') { app.screen = 'title'; return true; }
  if (id === 'shop') { app.screen = 'shop'; return true; }
  if (id === 'roster') { app.screen = 'roster'; return true; }
  if (id === 'codex') { app.screen = 'codex'; return true; }
  if (id === 'help') { C.help = true; return true; }
  if (id === 'close-help') { C.help = false; return true; }
  if (id === 'resume') { C.paused = false; return true; }
  if (id === 'quick-battle') { hooks.startBattle(Math.min(7, C.stats.wins)); return true; }
  if (id === 'retry') { hooks.startBattle(app.battle.mapIndex); return true; }
  if (id.startsWith('battle-')) { hooks.startBattle(Number(id.slice(7))); return true; }
  if (id.startsWith('buy-')) { if (buyItem(C, id.slice(4))) { sfx.coin(); saveCampaign(C); } return true; }
  if (id.startsWith('recruit-')) {
    const r = RECRUITS.find(x => x.id === id.slice(8));
    if (r && recruitHero(C, r)) { sfx.level(); saveCampaign(C); }
    return true;
  }
  if (id === 'end-turn' && app.battle) { endPlayerTurn(app.battle); hooks.afterAction(); return true; }
  if (id === 'threat') { C.showThreat = !C.showThreat; return true; }
  if (id === 'wait' && app.battle) { waitSelected(app.battle); hooks.afterAction(); return true; }
  if (id === 'confirm-attack' && app.battle) { confirmAttack(app.battle); hooks.afterAction(); return true; }
  if (id === 'cancel-forecast' && app.battle) { app.battle.mode = 'action'; app.battle.forecast = null; return true; }
  if (id.startsWith('item-') && app.battle) { useConvoyItem(app.battle, id.slice(5)); hooks.afterAction(); return true; }
  return false;
}
export function actionButtons(app) {
  const G = app.battle; if (!G || G.over) return [];
  const out = [];
  if (G.mode === 'forecast') {
    out.push({ id: 'confirm-attack', label: '⚔  STRIKE!', accent: true });
    out.push({ id: 'cancel-forecast', label: 'CANCEL' });
  } else if (G.mode === 'action' && G.selected) {
    const foes = targetsInRange(G, G.selected);
    out.push({ id: 'wait', label: foes.length ? 'WAIT (or click red foe)' : 'WAIT', accent: true });
    for (const itemId of Object.keys(app.campaign.convoy)) {
      if (app.campaign.convoy[itemId] > 0) out.push({ id: 'item-' + itemId, label: 'USE ' + itemId.toUpperCase() + ' ×' + app.campaign.convoy[itemId] });
    }
  }
  return out;
}
