// Shared bits for the page transitions. The animations themselves are in globals.css
// ("Page transitions"); links pick one by tagging the navigation with a type:
//   open  - home → page: the window grows out of the tapped icon
//   close - page → home: it shrinks back into that icon
//   next / prev - page → page: slide in the order of the dock
import type { AppId } from "./apps";

const MENU_BAR = 48; // px, where the window starts

let closing: { id: AppId; windowTop: number } | null = null;

/** Point the open/close animation at an element (as an offset from the window's top-left). */
export function aimWindowAt(el: Element, windowTop = MENU_BAR) {
  const r = el.getBoundingClientRect();
  const root = document.documentElement.style;
  root.setProperty("--window-x", `${r.left + r.width / 2}px`);
  root.setProperty("--window-y", `${r.top + r.height / 2 - windowTop}px`);
}

/** Remember what's closing; home finds the matching icon once it has rendered. */
export function startClosing(id: AppId) {
  closing = { id, windowTop: MENU_BAR - window.scrollY };
}

export function finishClosing() {
  if (!closing) return;
  const { id, windowTop } = closing;
  closing = null;
  const icon = [...document.querySelectorAll(`[data-app="${id}"] svg`)].find(
    (el) => el.getClientRects().length > 0, // skip whichever icon set is hidden at this size
  );
  if (icon) aimWindowAt(icon, windowTop);
}
