// Achievements and campaign scoring: what the victory screen grades.
export const ACHIEVEMENTS = [
  { id: 'first-blood', name: 'First Blood', blurb: 'Win a battle', test: s => s.wins >= 1 },
  { id: 'flawless', name: 'Unbroken Banner', blurb: 'Win with no unit fallen', test: s => s.flawless >= 1 },
  { id: 'swift', name: 'Swift Standard', blurb: 'Win in 6 turns or fewer', test: s => s.fastestWin <= 6 },
  { id: 'rich', name: 'War Chest', blurb: 'Hold 5,000 gold', test: s => s.gold >= 5000 },
  { id: 'promoted', name: 'New Colours', blurb: 'Promote a hero', test: s => s.promotions >= 1 },
  { id: 'crit', name: 'Bannerfall Blow', blurb: 'Land 5 critical hits', test: s => s.crits >= 5 },
  { id: 'healer', name: 'Dawn Keeper', blurb: 'Heal 100 HP in total', test: s => s.healed >= 100 },
  { id: 'campaign', name: 'Banner Raised', blurb: 'Finish the campaign', test: s => s.wins >= 8 },
];
export function unlockedAchievements(stats) { return ACHIEVEMENTS.filter(a => a.test(stats)); }
export function battleScore(result) {
  const turnBonus = Math.max(0, (result.turnLimit - result.turns) * 120);
  const survival = result.survivors * 250;
  const rout = result.kills * 180;
  const flawless = result.fallen === 0 ? 800 : 0;
  return { turnBonus, survival, rout, flawless, total: turnBonus + survival + rout + flawless };
}
export function rankForScore(score, maxScore) {
  const r = maxScore ? score / maxScore : 0;
  if (r >= 0.85) return 'S — Legend of the River';
  if (r >= 0.65) return 'A — Banner Captain';
  if (r >= 0.45) return 'B — Steady Standard';
  return 'C — The banner still stands';
}
