// Victory and defeat screens: score breakdown, rank and achievements.
import { VIEW_W, VIEW_H } from './config.js';
import { PAL } from './palette.js';
import { drawBackdrop, drawPanel, drawBannerFlag } from './panels.js';
import { drawTitle, drawLabel, drawStatRow } from './text.js';
import { makeButton } from './buttons.js';
import { battleScore, rankForScore, unlockedAchievements } from './achievements.js';
import { goldText } from './util.js';
export function drawEndScreen(ctx, app, time) {
  const G = app.battle;
  drawBackdrop(ctx, VIEW_W, VIEW_H, G.victory ? '#1c3a24' : '#3a1c1c', '#14100c');
  drawBannerFlag(ctx, 180, 140, 1.9, G.victory ? PAL.banner : PAL.crimson, G.victory ? '⚜' : '✕');
  drawBannerFlag(ctx, 1030, 140, 1.9, G.victory ? PAL.gold : '#5a4d38', '★');
  drawTitle(ctx, G.victory ? 'VICTORY — BANNER RAISED' : 'DEFEAT — BANNER FALLEN', VIEW_W / 2, 130, 48, G.victory ? PAL.goldBright : '#e06a5f');
  ctx.textAlign = 'center';
  drawLabel(ctx, G.endReason, VIEW_W / 2 - 300, 168, 18, PAL.textLight);
  ctx.textAlign = 'left';
  const survivors = G.units.filter(u => u.side === 'player' && u.hp > 0).length;
  const score = battleScore({ turnLimit: G.map.turnLimit, turns: G.turn, survivors, kills: G.kills, fallen: G.fallen });
  drawPanel(ctx, 390, 200, 500, 300, 'Battle honours');
  let y = 262;
  const rows = [['Turns taken', G.turn + ' / ' + G.map.turnLimit], ['Speed bonus', score.turnBonus], ['Heroes standing', survivors + '  (' + score.survival + ')'], ['Foes felled', G.kills + '  (' + score.rout + ')'], ['Unbroken banner bonus', score.flawless], ['Spoils', goldText(G.spoils || 0)], ['TOTAL SCORE', score.total]];
  rows.forEach(([label, value]) => { drawStatRow(ctx, label, value, 430, y, 420); y += 32; });
  drawLabel(ctx, 'Rank: ' + rankForScore(score.total, 4200), 430, y + 8, 18, PAL.goldBright, true);
  const unlocked = unlockedAchievements(app.campaign.stats);
  drawPanel(ctx, 390, 520, 500, 84, 'Achievements ' + unlocked.length + '/8');
  drawLabel(ctx, unlocked.map(a => '★ ' + a.name).join('   ') || 'Win a battle to earn honours.', 414, 572, 14, PAL.textLight);
  if (G.victory && G.mapIndex < 7) app.buttons.push(makeButton('shop', 'SHOP, THEN NEXT BATTLE', 390, 628, 300, 52, { accent: true }));
  else app.buttons.push(makeButton('campaign', 'CAMPAIGN MAP', 390, 628, 300, 52, { accent: true }));
  app.buttons.push(makeButton('retry', 'REPLAY BATTLE', 710, 628, 220, 52));
}
