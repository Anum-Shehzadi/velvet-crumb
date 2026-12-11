import { prefersReducedMotion } from "../utils/helpers.js";

// Six promotional slides. The content is kept in an array so the carousel
// can be updated without writing six separate blocks of HTML.
//
// Each slide uses ONE of these two image fields:
//   image: "https://..."                  -> a single remote image
//   localImage: "assets/images/hero/name" -> your own WebP files. The browser picks the right size from
//                                            name-640.webp, name-1024.webp and name-1600.webp (srcset).
const HERO_WIDTHS = [640, 1024, 1600];
const HERO_SIZES = "(min-width: 1240px) 1240px, 100vw";

const heroSlides = [
  {
    eyebrow: "MADE FOR SHARING",
    title: "A sweeter kind<br>of gathering.",
    description: "Bring everyone to the table with desserts made to be remembered.",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1800&q=85",
    position: "center 48%"
  },
  {
    eyebrow: "SIGNATURE CAKES",
    title: "Make every moment<br><em>worth celebrating.</em>",
    description: "Beautiful cakes for birthdays, milestones and everything in between.",
    localImage: "assets/images/hero/slide",
    position: "center 45%"
  },
  {
    eyebrow: "LITTLE EVERYDAY LUXURIES",
    title: "A treat just<br><em>because.</em>",
    description: "Turn an ordinary day into a delicious occasion.",
    localImage: "assets/images/hero/slide2",
    position: "center 50%"
  },
  {
    eyebrow: "FRESH FROM THE OVEN",
    title: "Warm moments.<br><em>Golden bites.</em>",
    description: "Discover bakery favourites crafted with care and a little magic.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1800&q=85",
    position: "center 54%"
  },
  {
    eyebrow: "SOMETHING TO SHARE",
    title: "Sweeten the<br><em>celebration.</em>",
    description: "Thoughtful treats that make every get-together feel special.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1800&q=85",
    position: "center 50%"
  },
  {
    eyebrow: "THE VELVET CRUMB EDIT",
    title: "Your next favourite<br><em>is waiting.</em>",
    description: "Explore a world of rich flavours, delicate layers and beautiful details.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1800&q=85",
    position: "center 50%"
  }
];

// Builds the <img> tag for one slide. The first slide loads immediately; the others load lazily.
function heroImageMarkup(slide, index) {
  const loading = index === 0 ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
  const style = `object-position:${slide.position}`;
  if (!slide.localImage) {
    return `<img class="hero-slide__image" src="${slide.image}" alt="" style="${style}" ${loading}>`;
  }
  const srcset = HERO_WIDTHS.map(width => `${slide.localImage}-${width}.webp ${width}w`).join(", ");
  return `<img class="hero-slide__image" src="${slide.localImage}-1024.webp" srcset="${srcset}" sizes="${HERO_SIZES}" alt="" style="${style}" ${loading}>`;
}

export function initHeroCarousel() {
  const carousel = document.getElementById("hero-carousel");
  if (!carousel) return;

  let activeIndex = 0;
  let autoplayId = null;

  carousel.innerHTML = `
    <div class="hero-carousel__slides" aria-live="off">
      ${heroSlides.map((slide, index) => `
        <article class="hero-slide ${index === 0 ? "is-active" : ""}" aria-hidden="${index !== 0}">
          ${heroImageMarkup(slide, index)}
          <div class="hero-slide__shade"></div>
          <div class="hero-slide__content">
            <p class="eyebrow">${slide.eyebrow}</p>
            <h1>${slide.title}</h1>
            <p class="hero-slide__description">${slide.description}</p>
          </div>
        </article>
      `).join("")}
    </div>
    <button class="hero-carousel__arrow hero-carousel__arrow--prev" type="button" aria-label="Previous slide">‹</button>
    <button class="hero-carousel__arrow hero-carousel__arrow--next" type="button" aria-label="Next slide">›</button>
    <div class="hero-carousel__pagination" aria-label="Choose a promotional slide">
      ${heroSlides.map((_, index) => `<button type="button" class="hero-carousel__dot ${index === 0 ? "is-active" : ""}" data-slide="${index}" aria-label="Go to slide ${index + 1}" aria-current="${index === 0 ? "true" : "false"}"></button>`).join("")}
    </div>`;

  // Shimmer stays behind the banner until the first slide image has loaded (or failed).
  const firstImage = carousel.querySelector(".hero-slide__image");
  const finishLoading = () => {
    carousel.classList.remove("is-loading");
    carousel.removeAttribute("aria-busy");
  };
  if (!firstImage || (firstImage.complete && firstImage.naturalWidth > 0)) finishLoading();
  else {
    firstImage.addEventListener("load", finishLoading, { once: true });
    firstImage.addEventListener("error", finishLoading, { once: true });
  }

  const slides = [...carousel.querySelectorAll(".hero-slide")];
  const dots = [...carousel.querySelectorAll(".hero-carousel__dot")];

  function showSlide(nextIndex) {
    activeIndex = (nextIndex + heroSlides.length) % heroSlides.length;
    slides.forEach((slide, index) => {
      const isActive = index === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });
    dots.forEach((dot, index) => {
      const isActive = index === activeIndex;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-current", String(isActive));
    });
  }

  function stopAutoplay() {
    if (autoplayId) window.clearInterval(autoplayId);
    autoplayId = null;
  }
  function startAutoplay() {
    stopAutoplay();
    // Visitors who asked their device to reduce motion get no automatic sliding.
    // The arrows and dots still work for them.
    if (prefersReducedMotion()) return;
    autoplayId = window.setInterval(() => showSlide(activeIndex + 1), 5000);
  }

  carousel.querySelector(".hero-carousel__arrow--prev")
    .addEventListener("click", () => { showSlide(activeIndex - 1); startAutoplay(); });
  carousel.querySelector(".hero-carousel__arrow--next")
    .addEventListener("click", () => { showSlide(activeIndex + 1); startAutoplay(); });
  dots.forEach(dot => dot.addEventListener("click", () => {
    showSlide(Number(dot.dataset.slide));
    startAutoplay();
  }));

  // If the setting changes while the page is open, react straight away.
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", startAutoplay);

  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);
  carousel.addEventListener("focusin", stopAutoplay);
  carousel.addEventListener("focusout", startAutoplay);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });

  startAutoplay();
}
