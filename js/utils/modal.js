// Shared accessibility helper for every popup (modal) on the site.
//
// openModal(overlay, options) does three jobs for the modal that is passed in:
//   1. Moves keyboard focus into the modal when it opens.
//   2. Keeps Tab / Shift+Tab inside the modal (focus trap).
//   3. Closes the modal when Escape is pressed, by calling options.onRequestClose().
//
// It returns a release() function. Call release() inside the modal's own close
// function: it removes the keyboard listener and puts focus back on the element
// that opened the modal. release() is safe to call more than once.
//
// Usage pattern (one close function for every way of closing: X, backdrop, Esc, buttons):
//   let release = null;
//   function closeMyModal() {
//     if (!release) return;          // already closed
//     release(); release = null;     // removes listener + restores focus
//     ...hide / remove the overlay...
//   }
//   release = openModal(overlay, { onRequestClose: closeMyModal });

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])"
].join(",");

// Open modals, newest last. Only the top-most modal reacts to the keyboard.
const openModals = [];

function getFocusable(container) {
  return [...container.querySelectorAll(FOCUSABLE)]
    .filter(element => !element.closest("[hidden]") && element.getClientRects().length > 0);
}

function forgetClosedModals() {
  for (let index = openModals.length - 1; index >= 0; index--) {
    if (!openModals[index].overlay.isConnected) openModals.splice(index, 1);
  }
}

function handleKeydown(event) {
  forgetClosedModals();
  const top = openModals[openModals.length - 1];
  if (!top) return;

  if (event.key === "Escape") {
    event.preventDefault();
    top.onRequestClose();
    return;
  }
  if (event.key !== "Tab") return;

  const items = getFocusable(top.overlay);
  if (items.length === 0) {
    event.preventDefault();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;

  if (!top.overlay.contains(active)) {
    event.preventDefault();
    first.focus();
  } else if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

export function openModal(overlay, { onRequestClose, initialFocus } = {}) {
  forgetClosedModals();

  const entry = {
    overlay,
    onRequestClose: onRequestClose || (() => {}),
    returnFocusTo: document.activeElement,
    active: true
  };
  if (openModals.length === 0) document.addEventListener("keydown", handleKeydown);
  openModals.push(entry);

  // Move focus into the modal (the chosen element, otherwise the first focusable one).
  // While the overlay's fade-in has not started yet it is still "visibility: hidden", and the browser
  // refuses to focus hidden elements. So if the first try fails, try again on the next frame.
  const focusInside = () => {
    const target = initialFocus || getFocusable(overlay)[0];
    if (target) target.focus({ preventScroll: true });
    return overlay.contains(document.activeElement);
  };
  if (!focusInside()) {
    requestAnimationFrame(() => {
      if (entry.active && !focusInside()) window.setTimeout(() => { if (entry.active) focusInside(); }, 60);
    });
  }

  return function release() {
    const index = openModals.indexOf(entry);
    if (index === -1) return; // already released
    entry.active = false;
    openModals.splice(index, 1);
    if (openModals.length === 0) document.removeEventListener("keydown", handleKeydown);

    // Give focus back to whatever opened the modal (if it is still on the page).
    const back = entry.returnFocusTo;
    if (back instanceof HTMLElement && back.isConnected && typeof back.focus === "function") {
      back.focus({ preventScroll: true });
    }
  };
}
