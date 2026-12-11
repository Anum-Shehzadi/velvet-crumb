// Escape text before it is placed inside an HTML string (prevents broken markup / script injection).
export function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

// True when the visitor has asked their device to reduce animation.
export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Use this instead of the hard-coded "smooth" in scrollIntoView() / scrollTo().
export function scrollBehavior() {
  return prefersReducedMotion() ? "auto" : "smooth";
}

// Reusable helper for showing short status messages.
// The message is inserted as plain text, so product names can never inject HTML.
export function showToast(message) {
  const region = document.getElementById("toast-region");
  if (!region) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.textContent = message;
  region.replaceChildren(toast);
  requestAnimationFrame(() => toast.classList.add("is-visible"));
  setTimeout(() => toast.remove(), 2800);
}

// Builds placeholder product cards (skeletons) that shimmer while data loads.
// They use the same markup and classes as a real product card (the text is made
// invisible in CSS), so their size matches the real cards and the page does not jump.
export function createProductSkeletons(count = 4) {
  const card = `
    <article class="product-card product-card--skeleton" aria-hidden="true">
      <div class="product-card__image"></div>
      <div class="product-card__body">
        <h3><span>Chocolate Fudge Cake</span></h3>
        <p><span>A delightful pastel birthday cake prepared with care for every special moment</span></p>
        <div class="product-card__bottom">
          <strong><span>Rs. 1,200</span></strong>
          <button type="button" class="button button--gold product-add" tabindex="-1" disabled>Add to Cart</button>
        </div>
      </div>
    </article>`;
  return `<div class="product-grid product-grid--loading" aria-busy="true">${card.repeat(count)}</div>`;
}

// Runs the shimmer animation only for cards close to the screen, so hundreds of
// off-screen placeholders never animate. Call again after cards are re-rendered.
let shimmerObserver = null;
export function watchShimmer(root = document) {
  const cards = root.querySelectorAll(".product-card");
  if (!("IntersectionObserver" in window)) {
    cards.forEach(card => card.classList.add("is-near"));
    return;
  }
  shimmerObserver?.disconnect();
  shimmerObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle("is-near", entry.isIntersecting));
  }, { rootMargin: "300px 0px" });
  document.querySelectorAll(".product-card").forEach(card => shimmerObserver.observe(card));
}

// Stops the image shimmer as soon as each product image has loaded (or failed).
export function trackCardImages(root = document) {
  root.querySelectorAll(".product-card__image img").forEach(img => {
    const wrap = img.parentElement;
    if (!wrap || wrap.classList.contains("is-loaded")) return;
    const done = () => wrap.classList.add("is-loaded");
    if (img.complete && img.naturalWidth > 0) done();
    else {
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
    }
  });
}
