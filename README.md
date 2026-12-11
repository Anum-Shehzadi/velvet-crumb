# Velvet Crumb

Premium dark-themed bakery website starter built with HTML5, CSS3 and Vanilla JavaScript ES modules.

## Run locally
1. Open this folder in Visual Studio Code.
2. Install/enable the Live Server extension.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Do not open the page using `file://`; ES modules and the future local JSON Fetch API should be served over HTTP.

## Included in this delivery
- Section 1: separate first-visit promotional popup.
- Hero: six dynamically rendered compact rounded promotional slides, with autoplay, arrows and pagination.
- Section 2: pickup/delivery choice modal, address/branch selection and localStorage preference.
- Section 3: responsive shared header, navigation drawer, empty cart drawer and demo sign-in/OTP modal.
- Supporting page shells and planned project folders.

## Demo sign-in
Use any valid-looking email/mobile value, then enter `123456` as the demo OTP. This does not create a real account.

## Notes
- Product/cart behaviour, live ordering, authentication, payments and backend integrations are not implemented yet.
- Most product photos, six category banners, two hero slides and the home-page banners are local WebP files. Some images (about 60 products, the other category banners, four hero slides, the promo popup and the blog page) still use Unsplash URLs and need an internet connection until local photos are added (see "Images" below).
- The pickup branches and contact details are demo placeholders based on the project brief.
- Clear the browser's localStorage for this site to replay the first-visit promotional popup.


## Product details and cart
- Click any product card to open its responsive product details popup.
- Select an option, adjust quantity, add special instructions, and add the item to the cart.
- The share button uses the device share panel where supported; otherwise it copies the product link.
- The cart drawer supports quantity changes and item removal. Cart contents are saved in localStorage.
- Product options currently share the product's listed price because `products.json` does not include separate option prices.
- This is a front-end demo cart. A real checkout requires a backend, order validation and payment integration.

## CSS architecture (beginner guide)
- `css/tokens.css` is the single source for global design tokens: theme colors, fonts, spacing, border radii and shared palette values. The dark theme is the default; the light theme is enabled with `data-theme="light"` on the root HTML element.
- `css/style.css` contains the global reset, base typography and page-level foundation styles.
- `css/components.css` contains reusable UI components shared across pages.
- `css/brand-pages.css` contains styles for About, Contact, Feedback, Blog, Locations and other brand pages.
- `css/checkout.css` contains checkout-only styles.
- `css/responsive.css` is the single home for viewport-specific `@media` rules. It is loaded last so responsive adjustments can correctly override base styles.
- `css/custom-overrides.css` contains the existing site-wide refinements that are not page-specific. Prefer editing the original component rule when making future changes rather than adding another override.

### How to change the theme colors
Open `css/tokens.css` and edit the semantic variables such as `--bg-primary`, `--bg-card`, `--color-primary`, `--text-primary` and `--border-color`. The light theme has its own values in the `:root[data-theme="light"]` block. Most shared components read these variables automatically.

### How to add responsive styling
Add new viewport rules to `css/responsive.css`, not to individual component stylesheets. Keep the normal desktop/base rule in the relevant component stylesheet, then add only the required mobile/tablet adjustment in `responsive.css`.

## Loading skeletons and shimmer

- Skeleton colors live in `css/tokens.css` (`--skeleton-base`, `--skeleton-glow`, dark and light).
- Skeleton and shimmer styles live in the "Loading skeletons and shimmer" block at the end of `css/components.css`.
- `createProductSkeletons()` in `js/utils/helpers.js` builds placeholder product cards that reuse the real card markup, so their size always matches the real cards. `watchShimmer()` animates only cards near the screen, and `trackCardImages()` stops each image shimmer when its image has loaded.
- Timing is controlled by three constants at the top of `js/components/categories.js`. To preview the skeleton on localhost, set `DEBUG_EXTRA_DELAY_MS` to about 2000 and set it back to 0 afterwards.
- The hero banner and `product-details.html` use the same shimmer while they load.

## Images (WebP)
- All local photos are WebP (about 3.5 MB in total instead of 113 MB of JPG). Keep every new image small and in WebP.
- To convert a JPG/PNG, use `tools/convert-to-webp.py` (needs `pip install pillow`; the usage is written at the top of the file).
- Product photos: convert, then put the `.webp` path in `data/products.json`. Use lowercase file names so the site also works on Linux hosting.
- Banners: `--banner` mode makes three sizes (`name-640.webp`, `name-1024.webp`, `name-1600.webp`).
  - Category banner: in `js/components/categories.js` set the 4th value of the category row to `{ local: "assets/images/banners/name" }`.
  - Hero slide: in `js/components/hero.js` replace `image: "https://..."` with `localImage: "assets/images/hero/name"`.
- Banners are real `<img>` elements, not CSS backgrounds. A relative URL stored in a CSS variable is resolved from the CSS file's folder (`css/assets/...`), which is why local banner paths used to show blank.

## Accessibility helpers
- `js/utils/modal.js` gives every popup (promo, location, sign-in, product options) the same behaviour: focus moves into the popup, Tab stays inside it, Esc closes it and focus returns to the button that opened it. A new popup only needs `release = openModal(overlay, { onRequestClose: close })` and one close function that calls `release()`.
- One global `:focus-visible` ring lives at the top of `css/style.css`. Do not add `outline: none` to controls.
- `prefers-reduced-motion` is respected: the hero carousel does not autoplay, CSS animations and smooth scrolling are switched off, and JS scrolling uses `scrollBehavior()` from `js/utils/helpers.js`.
- Product cards are plain `<article>` elements. The product name is a real link stretched over the card by CSS, and "Add to Cart" is a separate button.
- The search box is a real `<form role="search">`: typing filters without scrolling, Enter or the search button scrolls once to the results.
