import { readJSON, readText, writeText } from "../utils/storage.js";
// Checkout reads the same saved cart used by the homepage and cart drawer.
const CART_STORAGE_KEY = "velvetCrumbCart";
const formatPrice = amount => `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;
const safeText = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[char]));

function readCart() {
  const cart = readJSON(CART_STORAGE_KEY, []);
  return Array.isArray(cart) ? cart : [];
}

function renderOrderSummary() {
  const cart = readCart();
  const itemCount = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const subtotal = cart.reduce((sum, item) => sum + Number(item.unitPrice || 0) * Number(item.quantity || 0), 0);
  const tax = itemCount ? Math.round(subtotal * 0.10) : 0;
  const delivery = itemCount ? 100 : 0;
  const total = subtotal + tax + delivery;
  const items = document.getElementById("checkout-items");

  if (items) {
    items.innerHTML = cart.length ? cart.map(item => `
      <article class="checkout-line">
        <img src="${safeText(item.image)}" alt="${safeText(item.name)}">
        <div><div class="checkout-line__name">${safeText(item.name)}</div>
          <div class="checkout-line__meta">${safeText(item.option || "Regular")} · Qty ${Number(item.quantity || 0)}</div></div>
        <strong class="checkout-line__price">${formatPrice(Number(item.unitPrice || 0) * Number(item.quantity || 0))}</strong>
      </article>`).join("") : '<p class="checkout-empty">Your bag is currently empty. Return to the menu to add your favourite treats.</p>';
  }

  document.getElementById("checkout-subtotal").textContent = formatPrice(subtotal);
  document.getElementById("checkout-tax").textContent = formatPrice(tax);
  document.getElementById("checkout-delivery").textContent = formatPrice(delivery);
  document.getElementById("checkout-total").textContent = formatPrice(total);
  document.getElementById("checkout-year").textContent = new Date().getFullYear();
  document.querySelector(".checkout-submit").disabled = itemCount === 0;
  document.querySelector(".checkout-submit").style.opacity = itemCount === 0 ? ".5" : "1";
  return { cart, subtotal, tax, delivery, total, itemCount };
}

// Keep the selected theme consistent with the other pages in this browser session.
const themeButton = document.querySelector("[data-checkout-theme-toggle]");
function applyCheckoutTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (themeButton) {
    const isLight = theme === "light";
    themeButton.querySelector("span").textContent = isLight ? "☾" : "☼";
    themeButton.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    themeButton.title = isLight ? "Switch to dark theme" : "Switch to light theme";
  }
}
const savedTheme = readText("velvetCrumbTheme", null, "session");
applyCheckoutTheme(savedTheme === "light" ? "light" : "dark");
themeButton?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  writeText("velvetCrumbTheme", nextTheme, "session");
  applyCheckoutTheme(nextTheme);
});

const orderTotals = renderOrderSummary();
document.getElementById("checkout-form").addEventListener("submit", event => {
  event.preventDefault();
  const message = document.getElementById("checkout-message");
  if (!orderTotals.itemCount) {
    message.textContent = "Your cart is empty. Please add items before placing an order.";
    return;
  }
  const formData = new FormData(event.currentTarget);
  const customerName = formData.get("fullName");
  // This front-end demo confirms the details locally; it does not submit to a payment server.
  message.textContent = `Thank you, ${customerName}! Your order details are ready. This demo checkout does not submit a live order.`;
});
