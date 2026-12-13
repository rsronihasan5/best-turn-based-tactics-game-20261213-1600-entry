// Campaign persistence in localStorage; failures are silent and safe.
const KEY = 'bannerfall-tactics-save-v1';
export function saveCampaign(campaign) {
  try {
    const { screen, ...rest } = campaign;
    localStorage.setItem(KEY, JSON.stringify(rest));
    return true;
  } catch (e) { return false; }
}
export function loadCampaign() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}
export function clearSave() { try { localStorage.removeItem(KEY); } catch (e) { /* offline-safe */ } }
export function hasSave() { return !!loadCampaign(); }
