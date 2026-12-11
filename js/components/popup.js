import { readText, writeText } from "../utils/storage.js";
import { getOrderPreference, openLocationModal } from "./location.js";
import { openModal } from "../utils/modal.js";

const PROMO_SEEN_KEY = "velvetCrumbPromoSeen";

export function initPromoPopup() {
  // A returning visitor who has already closed the offer does not see it again.
  if (readText(PROMO_SEEN_KEY) === "true") {
    if (!getOrderPreference()) openLocationModal();
    return;
  }

  const root = document.getElementById("modal-root");
  if (!root) return;

  root.innerHTML = `
    <div class="overlay" id="promo-overlay" role="dialog" aria-modal="true" aria-labelledby="promo-title">
      <section class="modal-card promo-card">
        <button class="modal-close" type="button" id="close-promo" aria-label="Close promotion">×</button>
        <div class="promo-card__image" role="img" aria-label="A beautifully decorated berry and cream dessert"></div>
        <div class="promo-card__content">
          <a class="brand" href="index.html" aria-label="Velvet Crumb home">
            <span class="brand__mark">V</span>
            <span class="brand__name">VELVET <b>CRUMB</b><small>THE ART OF INDULGENCE</small></span>
          </a>
          <p class="eyebrow">FRESH FROM OUR BAKERY</p>
          <h2 id="promo-title">A Fresh Batch<br><em>of Happiness</em></h2>
          <div class="promo-ornament"></div>
          <p>Discover delicate layers, comforting flavours and freshly baked favourites, made to bring a little joy to your day.</p>
          <button class="button button--gold" id="explore-desserts" type="button">Explore our treats <span>→</span></button>
        </div>
      </section>
    </div>`;

  const overlay = document.getElementById("promo-overlay");
  const closeButton = document.getElementById("close-promo");
  const exploreButton = document.getElementById("explore-desserts");

  // release() is set when the popup opens. It stops the Esc / Tab handling and returns focus.
  let release = null;

  // One close function for every way of closing: X button, backdrop click, Esc key and the CTA button.
  function closePromotion() {
    if (!release) return; // already closing
    release();
    release = null;
    writeText(PROMO_SEEN_KEY, "true");
    overlay.classList.remove("is-visible");
    window.setTimeout(() => {
      overlay.remove();
      document.body.classList.remove("is-locked");
      // The order preference modal opens only after the promotional popup closes.
      if (!getOrderPreference()) openLocationModal();
    }, 350);
  }

  closeButton.addEventListener("click", closePromotion);
  exploreButton.addEventListener("click", closePromotion);
  overlay.addEventListener("click", event => {
    if (event.target === overlay) closePromotion();
  });

  requestAnimationFrame(() => {
    overlay.classList.add("is-visible");
    document.body.classList.add("is-locked");
    release = openModal(overlay, { onRequestClose: closePromotion, initialFocus: exploreButton });
  });
}
