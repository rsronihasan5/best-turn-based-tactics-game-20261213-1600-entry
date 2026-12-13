// The eight-battle campaign: hand-drawn grids, objectives, weather and enemy lines.
// Legend: . plain  F forest  H hill  M mountain  ~ river  = bridge  T fort  V village
//         G gate   S sand    R road  X throne
export const MAPS = [
  { name: '1 · The Burned Ford', objective: 'rout', objectiveText: 'Rout the brigands holding the ford', weather: 'Clear dawn', turnLimit: 12, gold: 600,
    grid: ['..FF....~~....','..FF..H.~~.FF.','.RRRRR==RRRR..','....F..~~...F.','.V..F..~~..T..','....HH.~~.....','..F....~~..FF.','..F..V.~~..FF.','......R~~.....'],
    deploy: [[1,2],[1,3],[1,4],[2,5],[0,4],[2,3]], enemies: [['brigand',11,2],['brigand',12,4],['archer',12,1],['brigand',10,6],['knight',12,6],['brigand',9,3]] },
  { name: '2 · Forest of Bells', objective: 'rout', objectiveText: 'Rout the ambush in the bell forest', weather: 'Mist: -10 Hit beyond 2 tiles', turnLimit: 14, gold: 800,
    grid: ['FFF....FFFF...','F.F..HH..F.F..','.F..FFFF...F..','...FF..FF..V..','.V.F....F.....','...F.TT.F..FF.','..FF.TT...FF..','.F....HH......','FFF..F....FFF.'],
    deploy: [[1,7],[2,7],[3,7],[1,6],[4,7],[2,8]], enemies: [['brigand',11,2],['archer',12,1],['brigand',9,4],['mage',12,5],['thief',8,2],['brigand',11,7],['archer',10,0]] },
  { name: '3 · Hold the Bridge', objective: 'defend', objectiveText: 'Defend the bridge for 6 turns', weather: 'Rain: fliers -2 Move', turnLimit: 6, gold: 900,
    grid: ['....~~....FF..','..F.~~..H.....','....~~....F...','RRRR==RRRRRR..','....~~....T...','.V..~~........','....~~..HH....','..F.~~....FF..','....~~........'],
    deploy: [[3,3],[2,2],[2,4],[3,2],[3,4],[1,3]], enemies: [['cavalry',12,3],['cavalry',12,2],['brigand',11,4],['archer',12,5],['mage',11,1],['knight',12,4],['brigand',10,3]] },
  { name: '4 · The Village Bell', objective: 'visit', objectiveText: 'Visit both villages, then rout the raiders', weather: 'Clear noon', turnLimit: 12, gold: 1000,
    grid: ['..V....FF.....','....FF....H...','.F......FF....','...RRRRRR...V.','.F.R....R.F...','...R.TT.R.....','..F....FF..F..','....HH....FF..','..F......F....'],
    deploy: [[1,7],[2,7],[3,8],[1,6],[4,7],[2,6]], enemies: [['brigand',11,3],['brigand',12,4],['archer',11,1],['cavalry',10,5],['brigand',8,2],['mage',12,6],['thief',6,3]] },
  { name: '5 · Sand and Signal Fires', objective: 'rout', objectiveText: 'Rout the desert company', weather: 'Heat haze: sand costs double', turnLimit: 14, gold: 1200,
    grid: ['SSS....HH..SS.','SS..FF....SSS.','S....T....S...','..SS....SS..V.','.V..SSSS......','....S..S..FF..','..HH....SS....','.S....FF...S..','SSS......SSS..'],
    deploy: [[1,4],[2,5],[1,6],[3,4],[2,3],[0,5]], enemies: [['cavalry',12,4],['archer',12,2],['brigand',11,6],['mage',12,7],['knight',10,4],['shaman',11,1],['brigand',9,5],['flyer',12,0]] },
  { name: '6 · Siege of the Gate', objective: 'seize', objectiveText: 'Seize the gate with Sera', weather: 'Dusk: torches lit, +5 Crit', turnLimit: 16, gold: 1500,
    grid: ['....MMMM..G...','..FF....TT....','......FF......','.RRRRRRRRRRR..','....F....F....','..V...TT...V..','......FF......','..HH......HH..','....F....F....'],
    deploy: [[1,7],[2,7],[3,7],[1,6],[4,7],[2,8],[5,7]], enemies: [['armor',10,1],['archer',11,2],['knight',9,3],['mage',12,3],['brigand',8,5],['cavalry',11,6],['shaman',10,4],['archer',9,1]] },
  { name: '7 · The River in Flood', objective: 'escape', objectiveText: 'Reach the far bank road with 4 units', weather: 'Flood: bridges only', turnLimit: 12, gold: 1600,
    grid: ['....~~....FF..','..F.~~..H.....','....~~....F...','RRRR==RRRRRR..','....~~....T...','.V..~~..FF....','....~~..HH....','..F.~~....FF..','RRRR==RRRRRR..'],
    deploy: [[1,3],[1,4],[2,3],[1,2],[2,4],[0,3]], enemies: [['flyer',11,1],['flyer',12,6],['archer',12,3],['mage',11,4],['cavalry',10,3],['shaman',12,8],['brigand',9,8]] },
  { name: '8 · Bannerfall', objective: 'boss', objectiveText: 'Defeat the Usurper on his throne', weather: 'Storm: lightning, -10 Avoid', turnLimit: 18, gold: 3000,
    grid: ['..FF..TT..FF..','....F....F....','.H....XX....H.','....F....F....','..RRRRRRRRRR..','.F....TT....F.','....FF..FF....','..V........V..','....F....F....'],
    deploy: [[2,7],[3,7],[4,7],[5,7],[2,6],[6,7],[7,7],[8,7]], enemies: [['boss',6,2],['armor',5,3],['armor',7,3],['mage',4,2],['shaman',8,2],['archer',3,1],['archer',9,1],['knight',6,4],['cavalry',10,5]] },
];
export function mapByIndex(i) { return MAPS[Math.max(0, Math.min(MAPS.length - 1, i))]; }
export const CAMPAIGN_BLURB = 'The usurper pulled the river banner down. Eight battles raise it again.';
