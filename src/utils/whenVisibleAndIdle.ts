/**
 * Runs `task` once, as soon as the browser tab is visible and the browser has
 * nothing else to do. A page in a background tab does not start work nobody
 * sees, and the rest of the page loads first. Returns a cancel function.
 */
export const whenVisibleAndIdle = (task: () => void) => {
  let cancelled = false;
  const run = () => {
    if (!cancelled) task();
  };
  const start = () => {
    if (document.visibilityState !== "visible") return;
    document.removeEventListener("visibilitychange", start);
    if ("requestIdleCallback" in window)
      window.requestIdleCallback(run, { timeout: 2000 });
    else setTimeout(run, 200);
  };
  document.addEventListener("visibilitychange", start);
  start();
  return () => {
    cancelled = true;
    document.removeEventListener("visibilitychange", start);
  };
};
