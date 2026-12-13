// Bannerfall Tactics entry point: screen routing, render loop and input wiring.
import { VIEW_W, VIEW_H } from './config.js';
import { newCampaign, startBattle } from './state.js';
import { loadCampaign, saveCampaign } from './save.js';
import { drawBoard } from './board.js';
import { drawTopBar, drawSidePanel, drawRivalStrip } from './hud.js';
import { drawTitleScreen } from './title.js';
import { drawCampaignScreen } from './campaign.js';
import { drawShopScreen } from './shop.js';
import { drawRosterScreen } from './rosterui.js';
import { drawCodexScreen } from './codex.js';
import { drawEndScreen } from './victory.js';
import { drawHelpOverlay, drawPauseOverlay } from './help.js';
import { drawBackdrop } from './panels.js';
import { makeButton, drawButtons } from './buttons.js';
import { handleClick, actionButtons } from './input.js';
import { handleKey } from './keyboard.js';
import { refreshPlans } from './actions.js';
import { stepParticles, drawParticles, confetti } from './particles.js';
import { stepFloaters, drawFloaters } from './floaters.js';
import { applyShot, shotFromUrl } from './shots.js';
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const saved = loadCampaign();
const campaign = Object.assign(newCampaign(), saved || {});
campaign.help = false; campaign.paused = false;
const app = { campaign, battle: null, screen: 'title', buttons: [], mouse: { x: -99, y: -99 }, frozenTime: null, confettiDone: false };
const hooks = {
  startBattle(mapIndex) {
    app.battle = startBattle(campaign, mapIndex);
    refreshPlans(app.battle);
    app.screen = 'battle'; app.confettiDone = false;
    saveCampaign(campaign);
  },
  afterAction() {
    if (app.battle && app.battle.over) {
      app.screen = 'end';
      if (app.battle.victory && !app.confettiDone) { confetti(app.battle.particles, VIEW_W); app.confettiDone = true; }
    }
    saveCampaign(campaign);
  },
};
applyShot(app, shotFromUrl());
function drawBattle(time) {
  drawBackdrop(ctx, VIEW_W, VIEW_H, '#1d2b1e', '#14100c');
  drawBoard(ctx, app.battle, time);
  drawTopBar(ctx, app);
  drawSidePanel(ctx, app);
  const acts = actionButtons(app);
  acts.slice(0, 4).forEach((a, i) => {
    app.buttons.push(makeButton(a.id, a.label, 24 + i * 204, 622, 192, 42, { accent: a.accent }));
  });
  if (!acts.length) {
    app.buttons.push(makeButton('campaign', 'CAMPAIGN MAP', 24, 622, 192, 42));
    app.buttons.push(makeButton('help', 'HELP (H)', 228, 622, 192, 42));
  }
  drawRivalStrip(ctx, app.battle);
  drawParticles(ctx, app.battle.particles);
  drawFloaters(ctx, app.battle.floaters);
}
function frame(now) {
  const time = app.frozenTime !== null ? app.frozenTime : now / 1000;
  app.buttons = [];
  if (app.screen === 'title') drawTitleScreen(ctx, app, time);
  else if (app.screen === 'campaign') drawCampaignScreen(ctx, app, time);
  else if (app.screen === 'shop') drawShopScreen(ctx, app);
  else if (app.screen === 'roster') drawRosterScreen(ctx, app);
  else if (app.screen === 'codex') drawCodexScreen(ctx, app);
  else if (app.screen === 'end' && app.battle) { drawEndScreen(ctx, app, time); drawParticles(ctx, app.battle.particles); }
  else if (app.battle) drawBattle(time);
  else drawTitleScreen(ctx, app, time);
  drawButtons(ctx, app.buttons.filter(b => !b.invisible), app.mouse);
  if (campaign.help) { const keep = app.buttons; app.buttons = []; drawHelpOverlay(ctx, app); drawButtons(ctx, app.buttons, app.mouse); app.buttons = app.buttons.concat(keep); }
  else if (campaign.paused) { const keep = app.buttons; app.buttons = []; drawPauseOverlay(ctx, app); drawButtons(ctx, app.buttons, app.mouse); app.buttons = app.buttons.concat(keep); }
  if (app.battle && app.frozenTime === null) {
    app.battle.particles = stepParticles(app.battle.particles, 1 / 60);
    app.battle.floaters = stepFloaters(app.battle.floaters, 1 / 60);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return { x: (event.clientX - rect.left) * VIEW_W / rect.width, y: (event.clientY - rect.top) * VIEW_H / rect.height };
}
canvas.addEventListener('pointermove', event => { app.mouse = toGameCoords(event); });
canvas.addEventListener('pointerdown', event => {
  const p = toGameCoords(event);
  handleClick(app, p.x, p.y, hooks);
});
window.addEventListener('keydown', event => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(event.key)) event.preventDefault();
  handleKey(app, event.key, hooks);
});
export { app, hooks };
