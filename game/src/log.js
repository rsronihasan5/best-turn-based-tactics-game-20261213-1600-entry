// Battle log: the running chronicle shown in the side panel.
export function pushLog(G, line) {
  G.log.push(line);
  if (G.log.length > 60) G.log.splice(0, G.log.length - 60);
}
export function recentLog(G, count) { return G.log.slice(-count); }
export function turnBanner(G) { return '— Turn ' + G.turn + ' · ' + (G.phase === 'player' ? 'Your move, Captain' : 'Enemy phase') + ' —'; }
