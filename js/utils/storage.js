// Safe wrappers around localStorage / sessionStorage.
//
// Browsers can throw on ANY storage call: Private / Incognito mode in some browsers, a full quota
// (QuotaExceededError), storage blocked by the visitor's privacy settings, or a corrupted value.
// Every read and write in the site goes through this file, so a storage problem can never crash the page.
//
// If a write fails, the value is kept in memory for the current page visit, so things like the cart
// still work until the visitor navigates away or refreshes (they just are not remembered afterwards).

const memoryStore = { local: new Map(), session: new Map() };
const failedKeys = { local: new Set(), session: new Set() };

// Returns the real storage object, or null if the browser does not allow access to it.
function getArea(area) {
  try { return area === "session" ? window.sessionStorage : window.localStorage; }
  catch { return null; }
}

// Read a plain text value. Returns `fallback` when nothing is saved or storage cannot be used.
export function readText(key, fallback = null, area = "local") {
  const storage = getArea(area);
  if (storage) {
    try {
      const value = storage.getItem(key);
      if (value !== null) return value;
      // Nothing in storage: only use the memory copy if an earlier write could not reach storage.
      if (failedKeys[area].has(key) && memoryStore[area].has(key)) return memoryStore[area].get(key);
      return fallback;
    } catch { /* fall through to the memory copy */ }
  }
  return memoryStore[area].has(key) ? memoryStore[area].get(key) : fallback;
}

// Save a plain text value. Returns true if it reached real storage, false if only memory was used.
export function writeText(key, value, area = "local") {
  const text = String(value);
  memoryStore[area].set(key, text);
  const storage = getArea(area);
  if (storage) {
    try {
      storage.setItem(key, text);
      failedKeys[area].delete(key);
      return true;
    } catch (error) {
      console.warn(`Could not save "${key}" to ${area}Storage (private mode or storage full):`, error);
    }
  }
  failedKeys[area].add(key);
  return false;
}

// Remove a saved value from storage and from the memory copy.
export function removeItem(key, area = "local") {
  memoryStore[area].delete(key);
  failedKeys[area].delete(key);
  const storage = getArea(area);
  if (!storage) return;
  try { storage.removeItem(key); } catch { /* nothing else to do */ }
}

// Read a JSON value. Invalid or missing data returns `fallback`.
export function readJSON(key, fallback = null, area = "local") {
  const text = readText(key, null, area);
  if (text === null) return fallback;
  try { return JSON.parse(text) ?? fallback; }
  catch { return fallback; }
}

// Save a JSON value. Returns true if it reached real storage.
export function writeJSON(key, value, area = "local") {
  try { return writeText(key, JSON.stringify(value), area); }
  catch (error) {
    console.warn(`Could not convert "${key}" to JSON:`, error);
    return false;
  }
}
