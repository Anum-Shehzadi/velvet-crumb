import { openProductDetailPopup } from "./product-details.js";
import { createProductSkeletons, watchShimmer, trackCardImages, escapeHTML, scrollBehavior } from "../utils/helpers.js";

// Every category has an ID, a display name, an icon and its own banner image.
// The banner images are only visual headers; product information comes from products.json.
const categoryProductLimits = {
  cakes: 10,
  "custom-cakes": 11,
  baklava: 9,
  "bento-cakes": 6,
  brownies: 7,
  cupcakes: 8,
  muffins: 7,
  pastries: 10,
  tarts: 5,
  cookies: 12,
  biscuits: 3,
  desserts: 9,
  "table-desserts": 3,
  "value-packs": 2,
  "hi-tea": 5,
  savouries: 11,
  sandwiches: 10,
  focaccia: 9,
  patties: 8,
  samosas: 5,
  breads: 4,
  buns: 6,
  croissants: 7,
  rusk: 3,
  beverages: 9,
  gifting: 2
};

// Skeleton timing. Fast loads never show a skeleton flash; slow loads show it smoothly.
const SKELETON_FLICKER_MS = 150;  // data arrived sooner than this: swap straight away
const SKELETON_MIN_MS = 500;      // once the skeleton has been seen, keep it at least this long
const DEBUG_EXTRA_DELAY_MS = 0;   // testing only: set e.g. 2000 to preview the skeleton on localhost

// The 4th value of each row is the category banner image. Use one of:
//   { local: "assets/images/banners/name" } -> your own WebP files (name-640.webp, name-1024.webp, name-1600.webp)
//   "https://..."                            -> a single remote image
const BANNER_WIDTHS = [640, 1024, 1600];

// The banner is a real <img> (not a CSS background) so relative paths always work and srcset can pick the right size.
function bannerImageMarkup(banner) {
  const attributes = 'class="catalog-category__banner-img" alt="" loading="lazy" decoding="async"';
  if (typeof banner === "string") return `<img ${attributes} src="${banner}">`;
  const srcset = BANNER_WIDTHS.map(width => `${banner.local}-${width}.webp ${width}w`).join(", ");
  return `<img ${attributes} src="${banner.local}-1024.webp" srcset="${srcset}" sizes="(min-width: 1240px) 1240px, 100vw">`;
}

const categories = [
  ["cakes", "Cakes", "🎂", { local: "assets/images/banners/cakes" }],
  ["custom-cakes", "Custom Cakes", "🎂", { local: "assets/images/banners/custom-cakes" }],
  ["baklava", "Baklava", "🥮", "https://images.unsplash.com/photo-1772729294786-7a264601887b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"],
  ["bento-cakes", "Bento Cakes", "🧁", "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=1600&q=85"],
  ["brownies", "Brownies", "🍫", "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1600&q=85"],
  ["cupcakes", "Cupcakes", "🧁", "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1600&q=85"],
  ["muffins", "Muffins", "🥮", "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=1600&q=85"],
  ["pastries", "Pastries", "🥐", "https://images.unsplash.com/photo-1632134964015-9300cf2314cf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"],
  ["tarts", "Tarts", "🥧", { local: "assets/images/banners/tarts" }],
  ["cookies", "Cookies", "🍪", { local: "assets/images/banners/cookies" }],
  ["biscuits", "Biscuits", "🍪", { local: "assets/images/banners/biscuits" }],
  ["desserts", "Desserts", "🍮", { local: "assets/images/banners/desserts" }],
  ["table-desserts", "Table Desserts", "🍨", "https://images.unsplash.com/photo-1447195047884-0f014b0d9288?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"],
  ["value-packs", "Value Packs", "🎁", "https://images.unsplash.com/photo-1728910869936-f0ca79a4342d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"],
  ["hi-tea", "Hi-Tea", "☕", "https://images.unsplash.com/photo-1766232578330-14018a51e69f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"],
  ["savouries", "Savouries", "🥨", "https://images.unsplash.com/photo-1707322325935-4c7d6025750b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"],
  ["sandwiches", "Sandwiches", "🥪", "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1600&q=85"],
  ["focaccia", "Focaccia & Pizza", "🍕", "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1600&q=85"],
  ["patties", "Patties", "🥟", "https://images.unsplash.com/photo-1608039783021-6116a558f0c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"],
  ["samosas", "Samosas", "🥟", "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=1600&q=85"],
  ["breads", "Artisan Breads", "🍞", "https://images.unsplash.com/photo-1714735655425-3ba510c2f8f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"],
  ["buns", "Buns & Rolls", "🥯", "https://images.unsplash.com/photo-1606481793630-0b10bb3bab50?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"],
  ["croissants", "Croissants", "🥐", "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1600&q=85"],
  ["rusk", "Rusk & Toast", "🍞", "https://images.unsplash.com/photo-1597245336819-3502a0402115?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"],
  ["beverages", "Beverages", "🥤", "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1600&q=85"],
  ["gifting", "Gifting", "🎁", "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1600&q=85"]
];

// This function builds the category menu, loads products and displays the cards.
export async function initCategories() {
  const nav = document.querySelector("[data-category-grid]");
  const catalog = document.querySelector("[data-category-sections]");
  if (!nav || !catalog) return;

  // Create the scrollable category navigation buttons.
  nav.innerHTML = `<button class="category-scroll-arrow category-scroll-arrow--left" aria-label="Scroll categories left" type="button">‹</button><div class="category-track" data-category-track>${categories.map(([id, name, icon]) => `<button class="category-chip" type="button" data-category-id="${id}" aria-pressed="false"><span class="category-chip__icon" aria-hidden="true">${icon}</span><span class="category-chip__name">${name}</span></button>`).join("")}</div><button class="category-scroll-arrow category-scroll-arrow--right" aria-label="Scroll categories right" type="button">›</button>`;

  // Add one large image banner before each category's product grid.
  catalog.innerHTML = categories.map(([id, name, icon, banner]) => `
    <section class="catalog-category" id="category-${id}" data-catalog-id="${id}">
      <div class="catalog-category__layout">
        <div class="catalog-category__banner" role="img" aria-label="${name} collection">
          ${bannerImageMarkup(banner)}
          <div class="catalog-category__banner-shade"></div>
          <div class="catalog-category__banner-title"><h2>${name}</h2></div>
        </div>
        <div class="catalog-products" data-products-for="${id}">
          ${createProductSkeletons(categoryProductLimits[id] ?? 4)}
        </div>
      </div>
    </section>`).join("");

  // Show skeleton cards in Popular Items while products.json is loading.
  const popularLoading = document.getElementById("popular-products");
  if (popularLoading) popularLoading.innerHTML = createProductSkeletons(4);
  watchShimmer();
  const skeletonShownAt = performance.now();

  // One reusable card template keeps every product card looking consistent.
  // Accessibility: the card is a plain <article>. The product name is a real link, and CSS stretches
  // that link over the whole card so the card is still clickable. "Add to Cart" is a separate button,
  // so there is no button inside a link and Enter on the button never triggers the card.
  const createProductCard = product => {
    const id = escapeHTML(product.id);
    const name = escapeHTML(product.name);
    return `
    <article class="product-card" data-product-id="${id}">
      <div class="product-card__image">
        <img src="${escapeHTML(product.image)}" alt="" loading="lazy" decoding="async">
        <span class="product-card__badge">${product.popular ? "BESTSELLER" : "MADE WITH LOVE"}</span>
      </div>
      <div class="product-card__body">
        <h3><a class="product-card__link" href="product-details.html?id=${encodeURIComponent(product.id)}" data-product-link>${name}</a></h3>
        <p>${escapeHTML(product.description)}</p>
        <div class="product-card__bottom">
          <strong>Rs. ${Number(product.price).toLocaleString("en-PK")}</strong>
          <button type="button" class="button button--gold product-add" aria-label="Add to Cart: ${name}">Add to Cart</button>
        </div>
      </div>
    </article>`;
  };

  // One click listener serves every product card (Popular items, categories and search results).
  // The link opens the options popup; if the products have not loaded yet, the link simply navigates.
  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-product-link], .product-add");
    if (!trigger) return;
    // Keep normal browser behaviour for ctrl/cmd/shift-click and middle-click on the link.
    const isLink = trigger.matches("[data-product-link]");
    if (isLink && (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    const card = trigger.closest(".product-card");
    const product = window.__velvetProducts?.find(item => item.id === card?.dataset.productId);
    if (!product) return;
    event.preventDefault();
    openProductDetailPopup(product);
  });

  try {
    // fetch() requests the JSON file. await pauses here until the response arrives.
    const response = await fetch("data/products.json");

    // If the file is missing or the server returns an error, show a useful message.
    if (!response.ok) {
      throw new Error(`Could not load products. Server status: ${response.status}`);
    }

    // Convert the JSON response into a normal JavaScript array.
    const products = await response.json();

    // Avoid a skeleton flicker: if it was visible for a moment, keep it a little longer.
    if (DEBUG_EXTRA_DELAY_MS) await new Promise(resolve => window.setTimeout(resolve, DEBUG_EXTRA_DELAY_MS));
    const shownFor = performance.now() - skeletonShownAt;
    if (shownFor > SKELETON_FLICKER_MS && shownFor < SKELETON_MIN_MS) {
      await new Promise(resolve => window.setTimeout(resolve, SKELETON_MIN_MS - shownFor));
    }

    // Save products globally because the product-details modal also needs this data.
    window.__velvetProducts = products;

    // Display popular products in the Popular Items section.
    const popularContainer = document.getElementById("popular-products");
    const popularProducts = products.filter(product => product.popular).slice(0, 4);
    if (popularContainer) {
      popularContainer.innerHTML = popularProducts.length
        ? `<div class="product-grid">${popularProducts.map(createProductCard).join("")}</div>`
        : `<p class="catalog-category__empty">Popular products will appear here soon.</p>`;
    }

    // For each category, show only products whose category ID matches that section.
    categories.forEach(([categoryId, categoryName]) => {
      const categoryContainer = catalog.querySelector(`[data-products-for="${categoryId}"]`);
      if (!categoryContainer) return;

      const categoryProducts = products
        .filter(product => product.category === categoryId)
        .slice(0, categoryProductLimits[categoryId] ?? Infinity);
      categoryContainer.innerHTML = categoryProducts.length
        ? `<div class="product-grid">${categoryProducts.map(createProductCard).join("")}</div>`
        : `<p class="catalog-category__empty">Our ${categoryName.toLowerCase()} collection is being prepared. New treats will be added soon.</p>`;
    });

    trackCardImages();
    watchShimmer();

    // If a friend opens a shared product link, open that product popup automatically.
    const sharedProductId = new URLSearchParams(window.location.search).get("product");
    if (sharedProductId) {
      const sharedProduct = products.find(product => product.id === sharedProductId);
      if (sharedProduct) openProductDetailPopup(sharedProduct);
    }
  } catch (error) {
    // Keep the page usable even if the JSON file cannot be loaded.
    console.error("Product loading error:", error);
    catalog.querySelectorAll(".catalog-products").forEach(container => {
      container.innerHTML = `<p class="catalog-category__empty">Sorry, products could not be loaded. Please refresh the page and try again.</p>`;
    });
    const popularContainer = document.getElementById("popular-products");
    if (popularContainer) {
      popularContainer.innerHTML = `<p class="catalog-category__empty">Popular products could not be loaded. Please refresh the page.</p>`;
    }
  }

  const track=nav.querySelector("[data-category-track]"); const chips = [...nav.querySelectorAll("[data-category-id]")];
  nav.querySelector(".category-scroll-arrow--left").addEventListener("click",()=>track.scrollBy({left:-360,behavior:scrollBehavior()}));nav.querySelector(".category-scroll-arrow--right").addEventListener("click",()=>track.scrollBy({left:360,behavior:scrollBehavior()}));
  const activate = id => {
    chips.forEach(chip => { const on = chip.dataset.categoryId === id; chip.classList.toggle("is-active", on); chip.setAttribute("aria-pressed", String(on)); });
    const active = nav.querySelector(`[data-category-id="${id}"]`);
    // Keep the category chip visible horizontally without moving the page vertically.
    // scrollIntoView() here was pulling the whole document back up to the menu while
    // the IntersectionObserver activated categories during normal page scrolling.
    if (active) {
      const track = nav.querySelector("[data-category-track]");
      const targetLeft = active.offsetLeft - (track.clientWidth - active.offsetWidth) / 2;
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: scrollBehavior() });
    }
  };
  nav.addEventListener("click", e => { const chip=e.target.closest("[data-category-id]"); if(chip){ document.getElementById(`category-${chip.dataset.categoryId}`)?.scrollIntoView({behavior:scrollBehavior(),block:"start"}); activate(chip.dataset.categoryId); } });
  const observer = new IntersectionObserver(entries => { entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio).forEach(e=>activate(e.target.dataset.catalogId)); }, {rootMargin:"-20% 0px -62% 0px",threshold:[0,.15,.3,.5]});
  catalog.querySelectorAll("[data-catalog-id]").forEach(section=>observer.observe(section));
  // ----- Product search -----
  const search = document.querySelector("[data-category-search]");
  const searchForm = document.querySelector("[data-category-search-form]");
  const searchWrap = document.querySelector(".category-search-wrap");
  const menuFlow = document.querySelector(".menu-flow-wrapper");

  // The results panel sits directly under the search box, so the box never moves while the visitor types.
  let results = document.getElementById("product-search-results");
  if (!results && searchWrap) {
    results = document.createElement("section");
    results.id = "product-search-results";
    results.className = "product-search-results section-wrap";
    results.hidden = true;
    results.innerHTML = '<div class="categories-heading"><div><p class="eyebrow">YOUR SEARCH RESULTS</p><h2>Find your <em>favourite</em></h2></div></div><div class="product-grid" data-search-products></div><p class="search-empty" hidden>No matching product found. Try another name.</p>';
    searchWrap.after(results);
  }

  // Hiding / showing the rest of the menu changes the page height above the search box.
  // This runs a change and then scrolls by the same amount, so the box stays exactly where it was on screen.
  const keepSearchBoxInPlace = change => {
    const before = searchWrap ? searchWrap.getBoundingClientRect().top : 0;
    change();
    if (!searchWrap) return;
    const shift = searchWrap.getBoundingClientRect().top - before;
    if (Math.abs(shift) > 1) window.scrollBy({ top: shift, behavior: "instant" });
  };

  // Filters the products by name.
  //  - While typing: only the results change, the page never scrolls.
  //  - On submit (Enter or the search button): the page scrolls once, smoothly, to the search box and results.
  const runProductSearch = ({ scroll = false } = {}) => {
    if (!results) return;
    const query = search?.value.trim().toLowerCase() || "";
    if (!query) {
      keepSearchBoxInPlace(() => {
        results.hidden = true;
        menuFlow?.classList.remove("is-searching");
      });
      return;
    }
    const matches = (window.__velvetProducts || []).filter(product => product.name.toLowerCase().includes(query));
    keepSearchBoxInPlace(() => {
      results.hidden = false;
      menuFlow?.classList.add("is-searching");
      results.querySelector("[data-search-products]").innerHTML = matches.map(createProductCard).join("");
      results.querySelector(".search-empty").hidden = matches.length !== 0;
    });
    trackCardImages(results);
    watchShimmer();
    if (scroll) searchWrap?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  };

  search?.addEventListener("input", () => runProductSearch());
  searchForm?.addEventListener("submit", event => {
    event.preventDefault();
    runProductSearch({ scroll: true });
    // On phones, hide the keyboard so the results are visible.
    if (window.matchMedia("(pointer: coarse)").matches) search?.blur();
  });
  // Clicking the rounded box (icon or padding) puts the cursor in the input, like a normal search field.
  searchForm?.addEventListener("click", event => {
    if (!event.target.closest("button, input")) search?.focus();
  });
}
