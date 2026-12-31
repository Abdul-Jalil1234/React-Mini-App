const KEY = 'demo.session';

// localStorage can throw (private mode, quota, disabled storage),
// so every access is guarded and the app still works without it.
export function loadSession() {
  try {
    const session = JSON.parse(window.localStorage.getItem(KEY));
    return typeof session?.phone === 'string' ? session : null;
  } catch {
    return null;
  }
}

export function saveSession(session) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(session));
  } catch {
    // The session then lasts only until the page is reloaded.
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // Nothing to clear if storage is unavailable.
  }
}
