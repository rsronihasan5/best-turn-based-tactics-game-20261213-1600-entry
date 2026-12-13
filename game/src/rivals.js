// Rival commanders: the telegraphed minds behind each enemy line.
export const RIVALS = [
  { name: 'Captain Rook', style: 'Charges the weakest unit', tell: 'Red arrows mark his chosen prey', map: 0 },
  { name: 'The Bell Witch', style: 'Hides archers in forest', tell: 'Bells ring where her bows wait', map: 1 },
  { name: 'Ser Halden', style: 'Cavalry waves down the road', tell: 'Hoofbeats telegraph each wave', map: 2 },
  { name: 'Marta Coin', style: 'Raids villages for gold', tell: 'Her thieves sprint for the bell', map: 3 },
  { name: 'The Sand Fox', style: 'Kites around dunes', tell: 'Dust trails show her feints', map: 4 },
  { name: 'Warden Pask', style: 'Turtles on forts and gates', tell: 'He never leaves cover willingly', map: 5 },
  { name: 'Twin Kestrels', style: 'Fliers dive the back line', tell: 'Shadows circle your healers', map: 6 },
  { name: 'The Usurper', style: 'Aura, armour and storm', tell: 'The throne itself fights for him', map: 7 },
];
export function rivalForMap(i) { return RIVALS[i] || RIVALS[0]; }
export function rivalTaunt(i, turn) {
  const lines = ['You fight like a banner in still air.', 'The river remembers who fell here.', 'Come closer. The gate is hungry.', 'Your healer first. Always the healer.', 'Terrain is just an opinion. Mine.'];
  return rivalForMap(i).name + ': \u201C' + lines[(i + turn) % lines.length] + '\u201D';
}
