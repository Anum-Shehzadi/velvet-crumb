import { readJSON, writeJSON } from "../utils/storage.js";
// Cart helpers shared by the product popup and the header cart drawer.
const CART_STORAGE_KEY = "velvetCrumbCart";

// Read saved cart data safely. If storage is empty or invalid, start with an empty cart.
export function getCart() {
  const savedCart = readJSON(CART_STORAGE_KEY, []);
  return Array.isArray(savedCart) ? savedCart : [];
}

// Save the latest cart so it is still available after a page refresh.
function saveCart(cart) {
  writeJSON(CART_STORAGE_KEY, cart);
}

// Format prices consistently throughout the cart.
function formatPrice(amount) {
  return `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;
}

// Escape text before inserting product information into the drawer HTML.
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

// Keep the header badge and cart drawer in sync with saved cart data.
export function renderCartDrawer() {
  const cart = getCart();
  const drawer = document.getElementById("cart-drawer");
  const itemCount = cart.reduce((total, item) => total + Number(item.quantity || 0), 0);

  // There can be more than one cart badge (header and drawer heading).
  document.querySelectorAll(".cart-count").forEach(badge => {
    badge.textContent = itemCount;
    badge.hidden = itemCount === 0;
  });

  if (!drawer) return;

  const emptyMessage = drawer.querySelector(".cart-empty");
  const itemsContainer = drawer.querySelector(".cart-items");
  const subtotalElement = drawer.querySelector("[data-cart-subtotal]");
  const totalElement = drawer.querySelector("[data-cart-total]");
  const taxElement = drawer.querySelector("[data-cart-tax]");
  const deliveryElement = drawer.querySelector("[data-cart-delivery]");
  const checkoutLink = drawer.querySelector("[data-checkout-link]");

  const subtotal = cart.reduce(
    (total, item) => total + Number(item.unitPrice) * Number(item.quantity), 0
  );

  if (cart.length === 0) {
    if (emptyMessage) emptyMessage.hidden = false;
    if (itemsContainer) itemsContainer.innerHTML = "";
    if (checkoutLink) checkoutLink.setAttribute("aria-disabled", "true");
  } else {
    if (emptyMessage) emptyMessage.hidden = true;
    if (checkoutLink) checkoutLink.removeAttribute("aria-disabled");

    if (itemsContainer) {
      itemsContainer.innerHTML = cart.map((item, index) => `
        <article class="cart-item">
          <img class="cart-item__image" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}">
          <div class="cart-item__info">
            <h3>${escapeHTML(item.name)}</h3>
            <p>${escapeHTML(item.option || "Regular")}</p>
            ${item.instructions ? `<small>${escapeHTML(item.instructions)}</small>` : ""}
            <strong>${formatPrice(Number(item.unitPrice) * Number(item.quantity))}</strong>
            <div class="cart-item__controls">
              <button type="button" data-cart-minus="${index}" aria-label="Decrease ${escapeHTML(item.name)} quantity">−</button>
              <span>${Number(item.quantity)}</span>
              <button type="button" data-cart-plus="${index}" aria-label="Increase ${escapeHTML(item.name)} quantity">+</button>
              <button type="button" class="cart-item__remove" data-cart-remove="${index}">Remove</button>
            </div>
          </div>
        </article>
      `).join("");
    }
  }

  // Charges are applied only after the first item is added.
  const hasItems = itemCount > 0;
  const tax = hasItems ? Math.round(subtotal * 0.10) : 0;
  const delivery = hasItems ? 100 : 0;
  const grandTotal = subtotal + tax + delivery;

  // Keep the compact bottom cart bar synchronized with the drawer.
  const quickCart = document.querySelector("[data-quick-cart]");
  if (quickCart) {
    quickCart.hidden = !hasItems;
    const countLabel = quickCart.querySelector("[data-quick-cart-count]");
    const totalLabel = quickCart.querySelector("[data-quick-cart-total]");
    if (countLabel) countLabel.textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
    if (totalLabel) totalLabel.textContent = formatPrice(grandTotal);
  }

  if (subtotalElement) subtotalElement.textContent = formatPrice(subtotal);
  if (taxElement) taxElement.textContent = formatPrice(tax);
  if (deliveryElement) deliveryElement.textContent = formatPrice(delivery);
  if (totalElement) totalElement.textContent = formatPrice(grandTotal);
}

// Add a product to the cart. Matching product/options/instructions are grouped together.
export function addItemToCart(newItem) {
  const cart = getCart();
  const matchingItem = cart.find(item =>
    item.productId === newItem.productId &&
    item.option === newItem.option &&
    item.instructions === newItem.instructions
  );

  if (matchingItem) {
    matchingItem.quantity = Math.min(99, Number(matchingItem.quantity) + Number(newItem.quantity));
  } else {
    cart.push(newItem);
  }

  saveCart(cart);
  renderCartDrawer();
}

// Set up cart quantity and remove buttons using one event listener.
export function initCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  if (!drawer) return;

  drawer.addEventListener("click", event => {
    const minusButton = event.target.closest("[data-cart-minus]");
    const plusButton = event.target.closest("[data-cart-plus]");
    const removeButton = event.target.closest("[data-cart-remove]");
    if (!minusButton && !plusButton && !removeButton) return;

    const index = Number(
      minusButton?.dataset.cartMinus ??
      plusButton?.dataset.cartPlus ??
      removeButton?.dataset.cartRemove
    );
    const cart = getCart();
    if (!cart[index]) return;

    if (removeButton) {
      cart.splice(index, 1);
    } else if (minusButton) {
      cart[index].quantity = Math.max(1, Number(cart[index].quantity) - 1);
    } else if (plusButton) {
      cart[index].quantity = Math.min(99, Number(cart[index].quantity) + 1);
    }

    saveCart(cart);
    renderCartDrawer();
  });

  // Draw the cart immediately when the page loads.
  renderCartDrawer();
}
