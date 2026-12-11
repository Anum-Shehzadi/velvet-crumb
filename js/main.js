import { initHeader } from "./components/header.js";
import { initPromoPopup } from "./components/popup.js";
import { initHeroCarousel } from "./components/hero.js";
import { initCategories } from "./components/categories.js";
import { initProductDetails } from "./components/product-details.js";
import { scrollBehavior } from "./utils/helpers.js";

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initHeroCarousel();
  initCategories();
  initProductDetails();

  // Only the home page starts the first-visit promotional flow.
  if (document.body.classList.contains("home-page")) {
    initPromoPopup();
  }

  // Floating shortcuts remain hidden at the top and appear after a short scroll.
  const shortcutSearch = document.querySelector("[data-scroll-search]");
  const shortcutTop = document.querySelector("[data-scroll-top]");
  const updateShortcuts = () => {
    const visible = window.scrollY > 260;
    document.body.classList.toggle("has-scrolled", visible);
  };
  window.addEventListener("scroll", updateShortcuts, { passive: true });
  updateShortcuts();

  shortcutSearch?.addEventListener("click", () => {
    const searchInput = document.querySelector("[data-category-search]");
    searchInput?.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
    window.setTimeout(() => searchInput?.focus(), 450);
  });
  shortcutTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
