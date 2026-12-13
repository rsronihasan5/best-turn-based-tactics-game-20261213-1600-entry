// Weather rules per battle: small modifiers that change the plan.
export function weatherMods(mapName) {
  if (mapName.includes('Bells')) return { hitFar: -10, label: 'Mist: -10 Hit beyond 2 tiles' };
  if (mapName.includes('Bridge')) return { flyerMov: -2, label: 'Rain: fliers -2 Move' };
  if (mapName.includes('Sand')) return { sandDouble: true, label: 'Heat haze: sand costs double' };
  if (mapName.includes('Gate')) return { crit: 5, label: 'Dusk: +5 Crit for all' };
  if (mapName.includes('Bannerfall')) return { avo: -10, label: 'Storm: -10 Avoid for all' };
  return { label: 'Clear skies' };
}
export function weatherHitBonus(map, distance) {
  const w = weatherMods(map.name);
  return (w.hitFar && distance > 2) ? w.hitFar : 0;
}
export function weatherCritBonus(map) { return weatherMods(map.name).crit || 0; }
export function weatherAvoidBonus(map) { return weatherMods(map.name).avo || 0; }
