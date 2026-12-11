import { readText, writeText } from "../utils/storage.js";
import { openLocationModal, updateLocationDisplay } from "./location.js";
import { initCartDrawer } from "./cart.js";
import { openModal } from "../utils/modal.js";

export function initHeader() {
  const mount = document.getElementById("site-header");
  if (!mount) return;

  mount.innerHTML = `
    <header class="site-header">
      <div class="header-contact">
        <a class="header-contact__item" href="tel:+9221111462662"><span class="header-contact__icon" aria-hidden="true">☎</span><span>+92 21 111 462 662</span></a>
        <button class="header-location header-contact__item" type="button" data-edit-location><span class="header-contact__icon" aria-hidden="true">⌖</span><span data-current-location>Choose order type</span></button>
      </div>
      <a class="brand" href="index.html" aria-label="Velvet Crumb home">
        <span class="brand__mark">V</span>
        <span class="brand__name">VELVET <b>CRUMB</b><small>THE ART OF INDULGENCE</small></span>
      </a>
      <div class="header-actions">
        <button class="icon-button theme-toggle" type="button" data-theme-toggle aria-label="Switch to light theme" title="Switch to light theme"><span class="theme-toggle__icon" aria-hidden="true">☼</span></button>
        <button class="icon-button sign-in-button" type="button" data-open-login aria-label="Sign in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"></circle><path d="M4.8 20c.6-3.5 3.2-5.5 7.2-5.5s6.6 2 7.2 5.5"></path></svg><span class="header-action-label">Sign In</span></button>
        <button class="icon-button menu-button" type="button" data-open-menu aria-label="Open navigation menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg></button>
        <button class="icon-button cart-button" type="button" data-open-cart aria-label="Open shopping cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.4L22 8H6"></path><circle cx="10" cy="19.2" r="1.2"></circle><circle cx="18" cy="19.2" r="1.2"></circle></svg><span class="cart-count">0</span></button>
      </div>
    </header>
    <div class="drawer-backdrop" id="drawer-backdrop"></div>
    <aside class="drawer" id="menu-drawer" aria-label="Main navigation" aria-hidden="true">
      <div class="drawer__head"><h2>Explore</h2><button class="icon-button" type="button" data-close-drawer aria-label="Close menu">×</button></div>
      <nav class="drawer__links">
        <a href="index.html">Home</a><a href="about.html">About Us</a><a href="contact.html">Contact Us</a>
        <a href="blog.html">Blog</a><a href="feedback.html">Share Your Experience</a><a href="complaint.html">Submit Your Complaint</a><a href="locations.html">Our Locations</a>
        <a href="index.html#categories">All Categories</a>
        <a href="#" data-account-link>My Account</a>
      </nav>
      <div class="drawer__foot">A little luxury in every bite.</div>
    </aside>
    <aside class="drawer" id="cart-drawer" aria-label="Shopping cart" aria-hidden="true">
      <div class="drawer__head"><h2>Your Bag <span class="cart-count">0</span></h2><button class="icon-button" type="button" data-close-drawer aria-label="Close cart">×</button></div>
      <div class="cart-empty"><div class="cart-empty__icon">🛍</div><h3>Your bag is waiting</h3><p>Beautiful things are better shared. Your selected treats will appear here.</p></div>
      <div class="cart-items" aria-live="polite"></div>
      <div class="drawer-summary">
        <div><span>Subtotal</span><strong data-cart-subtotal>Rs. 0</strong></div>
        <div><span>Tax</span><strong data-cart-tax>Rs. 0</strong></div>
        <div><span>Delivery charges</span><strong data-cart-delivery>Rs. 0</strong></div>
        <div><span>Grand total</span><strong data-cart-total>Rs. 0</strong></div>
        <a class="button button--gold" data-checkout-link href="checkout.html">Continue to checkout →</a>
      </div>
    </aside>
    <div id="login-root"></div>`;

  const backdrop = document.getElementById("drawer-backdrop");
  const menu = document.getElementById("menu-drawer");
  const cart = document.getElementById("cart-drawer");

  function closeDrawers() {
    menu.classList.remove("is-open");
    cart.classList.remove("is-open");
    backdrop.classList.remove("is-visible");
    menu.setAttribute("aria-hidden", "true");
    cart.setAttribute("aria-hidden", "true");
  }
  function openDrawer(drawer) {
    closeDrawers();
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    backdrop.classList.add("is-visible");
  }

  mount.querySelector("[data-open-menu]").addEventListener("click", () => openDrawer(menu));
  mount.querySelector("[data-open-cart]").addEventListener("click", () => openDrawer(cart));
  mount.querySelectorAll("[data-close-drawer]").forEach(button => button.addEventListener("click", closeDrawers));
  backdrop.addEventListener("click", closeDrawers);
  mount.querySelector("[data-edit-location]").addEventListener("click", () => {
    closeDrawers();
    openLocationModal();
  });
  updateLocationDisplay();
  initCartDrawer(); // Load saved cart items and update the cart badges.
  initThemeToggle();
  document.querySelector("[data-view-cart]")?.addEventListener("click", () => {
    mount.querySelector("[data-open-cart]")?.click();
  });
  initLoginModal();
}

// Dark is the default for each new browser session. A chosen theme follows page navigation in the current session.
function initThemeToggle() {
  const button = document.querySelector("[data-theme-toggle]");
  if (!button) return;

  const savedTheme = readText("velvetCrumbTheme", null, "session");
  const applyTheme = theme => {
    document.documentElement.dataset.theme = theme;
    const isLight = theme === "light";
    button.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    button.title = isLight ? "Switch to dark theme" : "Switch to light theme";
    button.querySelector(".theme-toggle__icon").textContent = isLight ? "☾" : "☼";
  };

  applyTheme(savedTheme === "light" ? "light" : "dark");
  button.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    writeText("velvetCrumbTheme", nextTheme, "session");
    applyTheme(nextTheme);
  });
}

function initLoginModal() {
  const root = document.getElementById("login-root");
  root.innerHTML = `
    <div class="overlay" id="login-overlay" role="dialog" aria-modal="true" aria-labelledby="login-title">
      <section class="modal-card login-card">
        <button class="modal-close" type="button" data-close-login aria-label="Close sign in">×</button>
        <p class="eyebrow">WELCOME BACK</p><h2 id="login-title">Sign in</h2>
        <p>Enter your email address or mobile number. This is a demonstration sign-in; no real account will be created.</p>
        <form id="login-form">
          <div class="form-field"><label for="login-identity">Email or mobile number</label><input id="login-identity" type="text" autocomplete="username" placeholder="you@example.com or 03xx..." required></div>
          <p class="form-error" id="login-error" role="alert"></p>
          <button class="button button--gold modal-submit" type="submit">Continue <span>→</span></button>
        </form>
        <div id="otp-step" hidden>
          <div class="form-field"><label for="demo-otp">Demo verification code</label><input id="demo-otp" inputmode="numeric" maxlength="6" placeholder="Enter 123456"></div>
          <p class="form-error" id="otp-error" role="alert"></p>
          <button class="button button--gold modal-submit" type="button" id="verify-demo-otp">Verify demo code</button>
        </div>
      </section>
    </div>`;

  const overlay = document.getElementById("login-overlay");
  const form = document.getElementById("login-form");
  const identity = document.getElementById("login-identity");
  const error = document.getElementById("login-error");
  const otpStep = document.getElementById("otp-step");

  let release = null; // set while the modal is open (see openModal)

  // One close function for every way of closing: X button, backdrop click, Esc key and the demo success timer.
  function close() {
    if (!release) return; // already closed
    release();
    release = null;
    overlay.classList.remove("is-visible");
    document.body.classList.remove("is-locked");
  }
  function open() {
    if (release) return; // already open
    overlay.classList.add("is-visible");
    document.body.classList.add("is-locked");
    release = openModal(overlay, { onRequestClose: close, initialFocus: identity });
  }
  overlay.querySelector("[data-close-login]").addEventListener("click", close);
  overlay.addEventListener("click", event => { if (event.target === overlay) close(); });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const value = identity.value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    const validPhone = /^\+?[0-9\s()-]{10,16}$/.test(value);
    if (!validEmail && !validPhone) {
      error.textContent = "Enter a valid email address or mobile number.";
      return;
    }
    error.textContent = "";
    otpStep.hidden = false;
    document.getElementById("demo-otp").focus();
  });
  document.getElementById("verify-demo-otp").addEventListener("click", () => {
    const code = document.getElementById("demo-otp").value.trim();
    const otpError = document.getElementById("otp-error");
    if (code !== "123456") {
      otpError.textContent = "For this demo, use 123456 as the verification code.";
      return;
    }
    otpError.textContent = "Demo sign-in successful. No real account was created.";
    window.setTimeout(close, 1400);
  });
  document.querySelectorAll("[data-open-login]").forEach(button => button.addEventListener("click", open));
  document.querySelectorAll("[data-account-link]").forEach(link => link.addEventListener("click", event => {
    event.preventDefault(); // the link is href="#": stop the page from jumping to the top
    open();
  }));
}
