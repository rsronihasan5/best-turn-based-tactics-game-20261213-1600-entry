// War-chest economy: battle spoils, village gifts and shop transactions.
import { ITEMS } from './items.js';
export function battleSpoils(map, result) {
  return map.gold + result.kills * 90 + (result.fallen === 0 ? 400 : 0);
}
export function villageGift(unit) {
  const base = 500;
  return unit.cls === 'thief' ? base * 2 : base;
}
export function buyItem(campaign, itemId) {
  const item = ITEMS[itemId];
  if (!item || campaign.gold < item.price) return false;
  campaign.gold -= item.price;
  campaign.convoy[itemId] = (campaign.convoy[itemId] || 0) + 1;
  campaign.stats.gold = campaign.gold;
  return true;
}
export function sellItem(campaign, itemId) {
  if (!campaign.convoy[itemId]) return false;
  campaign.convoy[itemId] -= 1;
  campaign.gold += Math.floor(ITEMS[itemId].price / 2);
  return true;
}
export function recruitHero(campaign, recruit) {
  if (campaign.gold < recruit.price || campaign.recruited.includes(recruit.id)) return false;
  campaign.gold -= recruit.price;
  campaign.recruited.push(recruit.id);
  return true;
}
