const KEY = 'smart-trip-planner-v1';
export async function loadTrip() { try { const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) : null; } catch { return null; } }
export async function saveTrip(state) { try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; } }
export function clearTrip() { localStorage.removeItem(KEY); }
