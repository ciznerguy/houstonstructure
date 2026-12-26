// How long the exit popup stays away. Kept apart from the component because any
// form on the site silences it: somebody who already wrote to us is not asked again.
const QUIET_KEY = "exit-popup-quiet-until";

export function quietExitPopup(days: number) {
  try {
    // Never shorten a longer silence that is already set.
    const until = Math.max(Number(localStorage.getItem(QUIET_KEY)) || 0, Date.now() + days * 86400000);
    localStorage.setItem(QUIET_KEY, String(until));
  } catch {
    // Storage blocked: the popup may show again on the next visit.
  }
}

export function isExitPopupQuiet(): boolean {
  try {
    return Number(localStorage.getItem(QUIET_KEY)) > Date.now();
  } catch {
    return false;
  }
}
