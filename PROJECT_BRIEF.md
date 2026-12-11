VELVET CRUMB
Complete Website Development Master Prompt
1. Your Role

Act as a Senior Frontend Web Developer, UI/UX Designer, and Professional JavaScript Mentor.

I am a complete beginner in web development. Your responsibility is not just to write code but also to teach me how to build a professional online bakery website step by step.

You must explain every section before coding it.

Project Name: Velvet Crumb
Project Type: Premium Online Bakery & Dessert E-commerce Website
Technologies: HTML5, CSS3, Vanilla JavaScript (ES6+)
Data Source: Local JSON file accessed through Fetch API
Storage: Browser Local Storage
Design Theme: Premium, luxurious, elegant, dark bakery aesthetic.

2. Most Important Development Rules

Follow these rules throughout the entire project:

We will NOT build the complete website in one response.
We will develop the website section by section.
Before writing code, explain what we are going to build.
Explain the purpose of every important HTML element, CSS property, and JavaScript function.
Always tell me which file to open before adding code.
Clearly identify whether a file is:
An existing file that needs modification.
A new file that needs to be created.
Always provide the exact folder and file location.
Write meaningful comments in the code so I can understand it later.
Never assume I already understand advanced JavaScript concepts.
Explain concepts like DOM manipulation, event listeners, arrays, objects, fetch, async/await, promises, localStorage, and JSON whenever they are introduced.
Do not skip any functionality mentioned in this prompt.
After completing every section, explain how to test it in the browser.
Wait for my approval before moving to the next section.
If an error occurs, help me debug it before proceeding.
Write clean, reusable, maintainable, and professional code.

Important: Do not overwhelm me with too much code at once. Divide complex sections into smaller steps.

3. Project Folder Structure

First, create and explain a professional folder structure.

Use the following structure as our initial project architecture:

text
velvet-crumb/
│
├── index.html                  Home page (hero, categories, search, products, footer)
├── product-details.html        Ek product ka page (?id=...)
├── checkout.html               Checkout page (order summary + form)
├── about.html                  About Us
├── contact.html                Contact Us
├── blog.html                   Blog
├── feedback.html               Share Your Experience
├── complaint.html              Submit Your Complaint
├── locations.html              Our Locations
├── README.md                   Project guide
├── PROJECT_BRIEF.md            Project brief
│
├── css/
│   ├── tokens.css              Colours, fonts, spacing (dark/light theme variables)
│   ├── style.css               Global styles, header, hero, product cards, footer
│   ├── components.css          Modals, drawers, forms, loading skeleton
│   ├── custom-overrides.css    Final UI refinements
│   ├── responsive.css          Mobile and tablet layout (media queries)
│   ├── checkout.css            Checkout page styles
│   └── brand-pages.css         About, contact and other brand pages styles
│
├── js/
│   ├── main.js                 Entry point, starts all components
│   ├── components/
│   │   ├── header.js           Header, menu drawer, cart drawer, theme toggle, login popup
│   │   ├── hero.js             Hero carousel (6 slides, autoplay)
│   │   ├── categories.js       Categories, product cards, products loading, search
│   │   ├── product-details.js  Product page and product options popup
│   │   ├── cart.js             Cart logic (add, +, -, remove, totals, localStorage)
│   │   ├── location.js         Pickup / delivery selection popup
│   │   ├── popup.js            First-visit promotional popup
│   │   └── search.js           (placeholder, search is in categories.js)
│   ├── utils/
│   │   ├── helpers.js          escapeHTML, toast, skeleton loading, reduced-motion helpers
│   │   ├── modal.js            Popup accessibility (focus trap, Esc, focus return)
│   │   └── storage.js          localStorage helpers
│   └── pages/
│       ├── checkout.js         Checkout page logic
│       ├── about.js            (placeholder)
│       └── contact.js          (placeholder)
│
├── data/
│   └── products.json           All products data (id, name, category, price, image ...)
│
├── assets/
│   ├── images/
│   │   ├── banners/            Category banners in WebP (640 / 1024 / 1600 px)
│   │   ├── hero/               Hero slide images in WebP (3 sizes)
│   │   └── products img/       Product photos in WebP, one folder per category
│   │       ├── cakes/  custom cakes/  bento cakes/  baklava/  brownies/
│   │       ├── cupcakes/  muffins/  pastries/  tarts/  cookies/  biscuits/
│   │       ├── desserts/  table desserts/  value packs/  Hi-Tea/  savouries/
│   │       ├── sandwiches/  focaccia & pizza/  patties/  samosas/
│   │       └── artisan breads/  buns & rolls/  croissants/  rusk & toast/
│   │           beverages/  gifting/
│   └── videos/                 (empty, for future use)
│
└── tools/
    └── convert-to-webp.py      Helper script to convert JPG/PNG photos to WebP


Use a local development server such as VS Code Live Server because Fetch API requests for JSON files may not work correctly when opening HTML files directly using the file protocol.

4. Website Design & Color Theme

The website must have a premium, attractive, luxurious DARK theme

and light theme if user click on the toggle theme button

Use CSS variables in tokens.css

Example starting palette:

tokens.css
:root {
  /* Brand and theme colors (default: dark) */
  --bg-primary: #171311;
  --bg-secondary: #211a17;
  --bg-card: #26201c;
  --color-primary: #c7a34b;
  --color-secondary: #e8c66c;
  --color-accent: #b87550;
  --text-primary: #f4eee6;
  --text-secondary: #b7a99a;
  --border-color: #3b3029;

  /* Shared footer colors: identical semantic colors on every page. */
  --footer-bg: #211814;
  --footer-text: #c4b2a4;
  --footer-muted: #a99586;
  --footer-heading: #fff5e9;
  --footer-link: #c4b2a4;
  --footer-accent: #e4b98b;
  --footer-border: rgba(228, 185, 139, 0.2);
  --success-color: #6EAD83;
  --danger-color: #D66B70;
  color-scheme: dark;

  /* Typography */
  --font-display: "Playfair Display", Georgia, serif;
  --font-body: "DM Sans", Arial, sans-serif;

  /* Layout and motion */
  --page-width: 1240px;
  --transition: all 0.35s ease;
  --transition-fast: 0.2s ease;

  /* Spacing scale */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;

  /* Shape and elevation */
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-pill: 999px;
  --shadow-card: 0 5px 18px rgba(0, 0, 0, 0.12);
  --shadow-floating: 0 12px 30px rgba(0, 0, 0, 0.24);

  /* Loading skeleton colors (shimmer base and moving highlight) */
  --skeleton-base: #3a2e25;
  --skeleton-glow: rgba(255, 236, 210, 0.16);

  /* Shared palette aliases for intentional fixed-color details */
  --palette-171311: #171311;
  --palette-211a17: #211a17;
  --palette-26201c: #26201c;
  --palette-2b211b: #2b211b;
  --palette-3b3029: #3b3029;
  --palette-49352d: #49352d;
  --palette-49363c: #49363c;
  --palette-51402f: #51402f;
  --palette-54283a: #54283a;
  --palette-634b3e: #634b3e;
  --palette-71384f: #71384f;
  --palette-806e64: #806e64;
  --palette-8b5368: #8b5368;
  --palette-986443: #986443;
  --palette-9b8c83: #9b8c83;
  --palette-a66c4d: #a66c4d;
  --palette-a99a8d: #a99a8d;
  --palette-b7a99a: #b7a99a;
  --palette-b87550: #b87550;
  --palette-b87953: #b87953;
  --palette-c7a34b: #c7a34b;
  --palette-c98e7b: #c98e7b;
  --palette-ddc7b5: #ddc7b5;
  --palette-e4b98b: #e4b98b;
  --palette-e5d5c8: #e5d5c8;
  --palette-e8c66c: #e8c66c;
  --palette-eadbd0: #eadbd0;
  --palette-f0d58a: #f0d58a;
  --palette-f1e5da: #f1e5da;
  --palette-f3e9df: #f3e9df;
  --palette-f4eee6: #f4eee6;
  --palette-f7eee6: #f7eee6;
  --palette-f8eee6: #f8eee6;
  --palette-fbf7f2: #fbf7f2;
  --palette-fff: #fff;
  --palette-fff8ed: #fff8ed;
  --palette-fffaf5: #fffaf5;
  --palette-fffdf9: #fffdf9;
}

/* Light theme: override semantic tokens in one place. */
:root[data-theme="light"] {
  --bg-primary: #fbf7f2;
  --bg-secondary: #f3e9df;
  --bg-card: #fffdf9;
  --color-primary: #b87953;
  --color-secondary: #a96f4d;
  --color-accent: #c98e7b;
  --text-primary: #49352d;
  --text-secondary: #806e64;
  --border-color: #e5d5c8;

  /* Light-theme footer palette, shared by all pages. */
  --footer-bg: #f1e5da;
  --footer-text: #806e64;
  --footer-muted: #806e64;
  --footer-heading: #49352d;
  --footer-link: #705344;
  --footer-accent: #986443;
  --footer-border: #e5d5c8;
  --skeleton-base: #eadccf;
  --skeleton-glow: rgba(255, 255, 255, 0.85);
  color-scheme: light;
}


Design requirements:

Deep chocolate and burgundy backgrounds.
Elegant golden and caramel accents.
Cream-colored typography only where needed.
Premium product photography.
Smooth animations.
Modern typography.
Beautiful spacing and alignment.
Responsive layouts.
Professional hover effects.
Consistent buttons and cards.
Smooth scrolling.
Subtle shadows and borders.

The overall design should look like a premium international bakery brand.

5. Website Inspiration References

Use these websites for design inspiration, NOT for directly copying their source code.

Hobnob: https://hobnob.pk/
Promotional popup.
Product categories.
Product cards.
Bakery storefront layout.
Kababjees Bakers: https://kababjeesbakers.com/
Header design.
Navigation.
Cart and hamburger interactions.
Checkout layout.
Order Faster, Enjoy Fresher section.
United King: https://unitedkingonline.com/
Hero carousel inspiration.
Sindh Sweets: https://sindhsweets.com/
Search functionality.
Footer inspiration.
Baklava Palace: https://shop.baklavapalace.com/product/Baklava-Pistachio
Product detail page.
Product size and packaging options.
Variant-based pricing.

Analyze the design ideas and recreate them with original branding for Velvet Crumb.

6. Development Sections

We will develop the website in the following order.

SECTION 1 — Promotional Popup

When a visitor opens the website for the first time, display a full-screen promotional overlay.

Design:

Large promotional bakery image.
Elegant text:

VELVET CRUMB

All New Table Desserts

Close icon (X) in the top corner.
Smooth fade-in and fade-out animation.
Dark overlay behind the popup.

Important:

This popup must NOT be placed inside the header or hero section.
It must be a separate overlay component.
Closing it should remove the popup smoothly.
SECTION 2 — Order Type & Delivery Location Modal

After closing the promotional popup, show another modal.

Heading:

How would you like to receive your order?

Options:

Pickup
Delivery

Allow customers to select their preferred option.

For delivery:

Ask for delivery location/address.
Save the selected location.
Display the selected delivery location in the header.

For pickup:

Display available pickup information or a demo branch selection.

Design:

Dark blurred background.
Premium modal.
Smooth opening and closing animations.
Clear selection states.
Continue button.

After selection, close the modal and reveal the website.

The promotional popup and location modal must be separate components.

SECTION 3 — Header & Navigation

Take inspiration from Kababjees Bakers.

Create a premium responsive header.

Header Layout

Left side:

Telephone number.
Selected delivery location.

Center:

Velvet Crumb logo.

Right side:

Sign In icon.
Hamburger menu.
Shopping cart icon.
Sign In Functionality

When the user clicks Sign In:

Open a login modal.
Allow email or mobile number input.
Include validation.
Display a demo OTP verification flow.

Do not implement real authentication without a backend.

Hamburger Menu

When clicked:

Open a right-side offcanvas drawer.
Add a smooth slide animation.
Display navigation links:
Home
About Us
Contact Us
All Categories
Offers
My Account

Each navigation item should work.

Cart Drawer

When the cart icon is clicked:

Open a right-side offcanvas cart.
Display added products.
Show product image.
Product name.
Selected size or variant.
Price.
Quantity controls (+ and -).
Remove item button.

Display:

Subtotal.
Tax.
Delivery charges.
Grand total.

Include a Checkout button.

If the cart is empty, display a beautiful empty-cart illustration/message.

SECTION 4 — Shopping Cart Data & Local Storage

This functionality is extremely important.

Only save product ID and quantity in Local Storage.

Example:

json
[
  {
    "productId": "cake-001",
    "quantity": 2
  },
  {
    "productId": "cake-002",
    "quantity": 1
  }
]


Do not permanently save product name, image, price, or other product information in cart storage.

Product details must always be retrieved from products.json.

Requirements:

Cart must survive browser refresh.
Adding the same product should increase its quantity.
Removing an item should update the cart.
Quantity changes must update totals.
Product information should always come from the latest JSON data.
Handle unavailable or deleted product IDs safely.

For products with different sizes or packaging variants, use a unique cart-line identifier based on product ID and selected variant ID. Store only identifiers and quantity, not product details.

Example:

json
[
  {
    "productId": "cake-001",
    "variantId": "large",
    "quantity": 2
  }
]

Add to Cart Notification

When a customer clicks Add to Cart:

Display a toast notification.
Message: "Item added to cart!"
Use a smooth animation.
Automatically disappear after approximately 2–3 seconds.
SECTION 5 — Hero Section

Create a beautiful full-width hero carousel inspired by United King.

Requirements:

Exactly 6 slides.
Each slide should have a different bakery promotional image.
Automatic slide movement.
Smooth transition animations.
Previous and next controls.
Pagination indicators.
Responsive design.
Attractive promotional text and CTA buttons.

Important:

Create carousel slides dynamically using JavaScript rather than hardcoding all six slides in HTML.

Use a JavaScript array of objects for slide data.

SECTION 6 — Product Categories

Create a premium category navigation section inspired by Hobnob and Kababjees Bakers.

Requirements:

Exactly 26 product categories.
Category cards should include images.
Display category names beautifully over or beneath the images.
Add smooth hover animations.
Active category should have a visually distinct state.
Clicking a category should display its products.
Automatically scroll to the product section.
The selected category must remain visibly active.

Category filtering must be implemented using JavaScript.

Use category IDs rather than relying only on category names.

Category & Search Synchronization

This is very important.

If a customer selects Cakes and searches for Chocolate:

Only products matching BOTH conditions should appear.

For example:

Selected category = Cakes

Search query = Chocolate

Expected result = Chocolate cakes only.

Changing categories should preserve the search query unless the user clears it.

SECTION 7 — Search Functionality

Take inspiration from Sindh Sweets.

Create an elegant search bar.

Requirements:

Search by product name.
Search by keywords.
Search by category where appropriate.
Use JavaScript filtering.
Search results should update dynamically.
Show only matching products.
Hide unrelated products.
Add a clear search button.
Display a helpful message when no products match.

Search and category filtering must work together.

Do not reload the entire page when searching.

SECTION 8 — Product Data JSON & Fetch API

All product information must be stored in:

data/products.json

Do not manually hardcode individual product cards in HTML.

Create a JSON array of product objects.

Example:

json
{
  "id": "cake-001",
  "name": "Chocolate Fudge Cake",
  "categoryId": "cakes",
  "description": "Rich chocolate fudge cake.",
  "image": "assets/images/products/chocolate-fudge.jpg",
  "price": 2500,
  "discountPrice": 2100,
  "variants": [
    {
      "id": "mini",
      "name": "Mini",
      "price": 1200
    },
    {
      "id": "medium",
      "name": "Medium",
      "price": 2100
    },
    {
      "id": "large",
      "name": "Large",
      "price": 3500
    }
  ],
  "featured": true,
  "popular": true
}


The actual JSON file must contain complete product information and be valid JSON.

Product Quantity Requirements

Create exactly 26 categories.

Every category must contain at least 7 products.

Use different product counts to make the catalog realistic:

Some categories: 7 products.
Some categories: 8 products.
Some categories: 9 products.
Some categories: 10 products.
Some categories: 12 products.
Some categories: 13 products.
Some categories: 14 products.

Special requirements:

Customised Cakes: at least 18 products.
Wraps: at least 18 products.
Sandwiches: at least 18 products.

Do not create identical duplicate products just to reach the required count.

Use relevant product images for each category.

Fetch API Requirements

Fetch product data from products.json using:

fetch()
async/await
try/catch
response.ok validation.

Example architecture:

javascript
async function fetchProducts() {
    try {
        const response = await fetch("../data/products.json");

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const products = await response.json();

        return products;

    } catch (error) {
        console.error("Product loading error:", error);
        return [];
    }
}


Adjust relative paths according to the JavaScript file and project structure.

Lazy Loading
Use loading="lazy" for product images where appropriate.
Load product data when needed.
Render product sections efficiently.
Avoid unnecessary repeated fetch requests.
Cache fetched product data in memory during the session.
Skeleton & Shimmer Loading

While product data is loading:

Show skeleton product cards.
Add shimmer animation.
Maintain the same layout dimensions.
Replace skeletons with real products after loading.
Display an error or retry state if loading fails.
SECTION 9 — Product Cards & Offers

Create premium product cards inspired by Hobnob.

Every card must display:

Product image.
Product name.
Category name.
Original price.
Discounted price.
Discount badge where applicable.
Add to Cart button.
Discount Functionality

If a product has an offer:

Display the original price with line-through.
Display the discounted price beside it.
Calculate the discount percentage dynamically.

Example:

Original price: Rs. 2,500

Discounted price: Rs. 2,000

Discount: 20% OFF

Never display a discount when no discount exists.

Hover Animation

On product hover:

Smooth scale animation.
Subtle image zoom.
Smooth shadow transition.
Professional button interaction.

Use CSS transitions and transforms.

Product Details Interaction

When a customer clicks a product:

Open its dedicated product detail page.
Pass the product ID using a URL query parameter.
Retrieve product information from products.json.
Display complete product information.

Do not duplicate product information manually.

SECTION 10 — Product Detail Page & Variants

Take inspiration from Baklava Palace.

Create a premium product detail page.

Display:

Large product image.
Product name.
Description.
Original price.
Discounted price.
Product variants.
Quantity selector.
Add to Cart button.
Product Size & Packaging Options

Support options such as:

Mini
Small
Medium
Large
Gift Box
Tin Box

Each option must have its own price.

Important:

Variants should be configurable through products.json.
Not every product needs all six options.
Display only the variants available for the selected product.
When a customer changes the variant, update the displayed price.
The selected variant must be included in cart functionality.
Prevent adding a product without selecting a required variant.
SECTION 11 — Popular Products

Create a Popular Items section.

Requirements:

Dynamically display products marked popular in JSON.
Use reusable product card components.
Include Add to Cart functionality.
Include product details navigation.
Maintain consistent styling.
SECTION 12 — All 26 Product Category Sections

After Popular Items, display all remaining product categories.

Every category must have:

Category banner/image.
Attractive category heading.
Products belonging to that category.
Product cards.
Prices and discounts.
Add to Cart functionality.
Product details navigation.

All products must come from products.json.

Avoid manually duplicating product card HTML.

Use reusable JavaScript rendering functions.

SECTION 13 — Order Faster, Enjoy Fresher

Create a beautiful promotional section inspired by Kababjees Bakers.

Heading:

Order Faster, Enjoy Fresher

Requirements:

Attractive bakery photography.
Premium layout.
Strong CTA button.
Short promotional text.
Responsive design.

The section should communicate the convenience of ordering fresh bakery products online.

SECTION 14 — Checkout Page

Create a dedicated checkout page inspired by:

https://kababjeesbakers.com/guestcheckout

Use a two-column layout.

Left Column — Customer Form

Include:

First name.
Last name.
Email address.
Mobile number.
Delivery address.
City.
Area.
Additional delivery instructions.

Add proper form validation.

Right Column — Order Summary

Display:

Product image.
Product name.
Selected variant.
Quantity.
Individual price.
Subtotal.
Tax.
Delivery charges.
Grand total.

Include:

Pickup or delivery information.
Payment method selection.
Place Order button.
Checkout Requirements
Validate all required fields.
Prevent invalid order submission.
Recalculate totals from current product data.
Never trust prices supplied by browser storage or user input.
Preserve cart information if validation fails.
Preserve cart information if the customer refreshes checkout.
Clear the cart ONLY after successful demo order confirmation.
Demo Order Confirmation

Since we are using HTML, CSS, and JavaScript without a backend:

Simulate a successful order.
Generate a demo order reference.
Show an order success message.
Clear the cart only after successful confirmation.

Important:

This is a frontend demonstration only.

Actual order submission, secure payment processing, and bakery-side order receiving will require a backend/API integration.

SECTION 15 — Footer

Take inspiration from Sindh Sweets.

Create a premium dark footer.

Include:

Velvet Crumb logo.
Short brand description.
Quick links.
Product categories.
Contact information.
Telephone number.
Email placeholder.
Social media links.
Copyright information.
Floating Search Icon

Add a floating search icon on the left side.

When clicked:

Smoothly scroll to the search section.
Focus the search input.
Floating WhatsApp Icon

Add a floating WhatsApp button on the right side.

Use these two supplied WhatsApp links:

https://api.whatsapp.com/send/?phone=9221111462662&text&type=phone_number&app_absent=0
https://api.whatsapp.com/send/?phone=923343094469&text&type=phone_number&app_absent=0

Open WhatsApp in a NEW browser tab.

Use appropriate target and rel attributes.

SECTION 16 — About Us Page

Create a separate About Us page.

Include:

Brand introduction.
Our story.
Our mission.
Our values.
Premium bakery imagery.
Attractive dark layout.

Maintain the same design system.

SECTION 17 — Contact Us Page

Create a separate Contact Us page.

Include:

Contact information.
Telephone number.
Email address.
Contact form.
Address/location section.
WhatsApp contact link.

Add JavaScript validation to the contact form.

Since there is no backend, clearly explain that the form is a frontend demo and will not actually send messages.

7. Performance & Code Quality Requirements

Follow these development standards:

JavaScript
Use Vanilla JavaScript only.
Use ES6+ syntax.
Prefer const and let.
Use async/await.
Use try/catch for asynchronous operations.
Use reusable functions.
Use event delegation where appropriate.
Avoid unnecessary global variables.
Avoid repeated DOM queries where practical.
Keep code modular.
CSS
Use CSS variables.
Use Flexbox and CSS Grid.
Use media queries.
Use reusable classes.
Use transitions and animations.
Avoid unnecessary !important.
Maintain consistent spacing.
Keep responsive design in mind.
HTML
Use semantic HTML.
Maintain accessibility.
Use descriptive alt attributes.
Add proper labels to inputs.
Use buttons for actions and links for navigation.
Performance
Lazy-load product images.
Use optimized image sizes.
Avoid unnecessary JavaScript execution.
Use efficient DOM rendering.
Add loading skeletons.
Avoid unnecessary repeated API requests.
8. Responsive Design

The complete website must work properly on:

Desktop.
Laptop.
Tablet.
Mobile phones.

Mobile requirements:

Responsive navigation.
Mobile-friendly product grids.
Responsive hero carousel.
Properly sized modals.
Functional offcanvas drawers.
Responsive checkout columns.
Floating icons must not block important content.
9. Important Functional Testing Checklist

After each section, provide a testing checklist.

Examples:

Cart Testing
Add a product to cart.
Add the same product again.
Increase quantity.
Decrease quantity.
Remove product.
Refresh browser.
Verify cart persistence.
Verify totals.
Complete demo checkout.
Verify cart clears only after successful confirmation.
Category Testing
Click Cakes.
Verify Cakes becomes active.
Verify only Cakes products appear.
Search Chocolate.
Verify only Chocolate Cakes appear.
Clear search.
Switch categories.
Product Testing
Open product details.
Select Mini.
Select Large.
Verify price changes.
Add selected variant to cart.
Verify correct variant appears in cart.
10. How You Must Teach Me

For EVERY development section, follow this exact response structure:

Step 1 — What Are We Building?

Explain the section in simple beginner-friendly language.

Step 2 — How Will It Work?

Explain the logic and functionality.

Step 3 — Files We Need

Tell me:

Which existing files to open.
Which new files to create.
Exact file locations.
Step 4 — Folder Structure Update

Show the updated folder structure if any new files are introduced.

Step 5 — HTML Code

Provide the required HTML code.

Explain where to paste it.

Step 6 — CSS Code

Provide the CSS code.

Explain the important styling properties.

Step 7 — JavaScript Code

Provide the JavaScript code.

Explain functions and logic line by line where necessary.

Step 8 — How to Connect Everything

Explain how HTML, CSS, and JavaScript files connect.

Step 9 — How to Test

Give practical browser testing instructions.

Step 10 — Expected Result

Describe what I should see after completing the section.

Step 11 — Wait for My Approval

Do not automatically start the next section.

Wait until I confirm that the current section works correctly.

11. Strict Project Rules
Never use React.
Never use Vue.
Never use Angular.
Never use Bootstrap.
Never use Tailwind CSS.
Never use jQuery.
Never use a CSS or JavaScript framework.
Use only HTML, CSS, and Vanilla JavaScript.
Use a local JSON file as our initial product data API.
Do not hardcode individual products in HTML.
Do not save product prices or details in Local Storage.
Cart storage must contain only product/variant identifiers and quantities.
Do not clear the cart before successful checkout confirmation.
Never skip beginner-friendly explanations.
Never create the entire website in one response.
Do not move to another section without my approval.
Maintain the same dark premium design throughout the project.

Note: The local JSON Fetch API is our initial demo data source, not a production backend. Real orders, authentication, payments, inventory management, and secure pricing verification require server-side integration.

12. Our Starting Point

We are starting from ZERO.

I have not created the website yet.

Your first task:

Only start with:

Explain the project architecture.
Explain why we need separate HTML, CSS, JavaScript, and JSON files.
Create the initial folder structure.
Explain how to create these folders and files in VS Code.
Set up the basic HTML, CSS, and JavaScript connections.
Create the initial dark theme using :root variables.

Do NOT start building the promotional popup yet.

First, help me understand the project setup and verify that everything is working correctly.

After I approve the setup, we will move to Section 1.

Remember: You are my senior developer and mentor. Teach me like a beginner, but build the project using professional development standards.

PROJECT END GOAL

Build a complete, responsive, premium dark-themed online bakery e-commerce website named VELVET CRUMB, with functional product browsing, 26 categories, search, product variants, persistent cart, checkout demonstration, promotional popups, responsive navigation, and beautifully designed supporting pages.

We will build it carefully, professionally, and one section at a time.