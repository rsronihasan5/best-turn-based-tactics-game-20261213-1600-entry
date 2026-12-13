// Colour palette: parchment, ink, banner blue and usurper crimson.
export const PAL = {
  ink: '#241a10', parchment: '#f3e5c3', parchmentDark: '#e2cf9f', gold: '#c9962e', goldBright: '#f2c14e',
  banner: '#2e6fb7', bannerLight: '#7db8e8', bannerDark: '#1c4a7d',
  crimson: '#b7372f', crimsonLight: '#e06a5f', crimsonDark: '#7d211c',
  moveBlue: 'rgba(66,140,230,0.45)', attackRed: 'rgba(230,70,55,0.5)', healGreen: 'rgba(90,200,120,0.5)',
  threat: 'rgba(230,70,55,0.22)', panel: 'rgba(36,26,16,0.92)', panelEdge: '#6b5322',
  hpGreen: '#58b368', hpYellow: '#e8c33c', hpRed: '#d64541', textLight: '#f7efda', textDim: '#cbb98a',
};
export function sideColour(side) { return side === 'player' ? PAL.banner : PAL.crimson; }
export function sideLight(side) { return side === 'player' ? PAL.bannerLight : PAL.crimsonLight; }
export function hpColour(frac) { return frac > 0.5 ? PAL.hpGreen : frac > 0.25 ? PAL.hpYellow : PAL.hpRed; }
