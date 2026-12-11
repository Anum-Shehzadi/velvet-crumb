import { readJSON, writeJSON } from "../utils/storage.js";
import { openModal } from "../utils/modal.js";

const STORAGE_KEY = "velvetCrumbOrderPreference";

export function getOrderPreference() {
  return readJSON(STORAGE_KEY, null);
}

export function updateLocationDisplay() {
  const target = document.querySelector("[data-current-location]");
  if (!target) return;
  const preference = getOrderPreference();
  if (!preference) {
    target.textContent = "Choose order type";
    return;
  }
  target.textContent = preference.type === "delivery"
    ? preference.address
    : preference.branch;
}

export function openLocationModal() {
  const root = document.getElementById("modal-root");
  if (!root) return;

  const saved = getOrderPreference();
  root.innerHTML = `
    <div class="overlay" id="location-overlay" role="dialog" aria-modal="true" aria-labelledby="location-title">
      <section class="modal-card location-card">
        <button class="modal-close" type="button" data-close-location aria-label="Close location window">×</button>
        <p class="eyebrow">A LITTLE SWEETNESS, YOUR WAY</p>
        <h2 id="location-title">Choose your location</h2>
        <p class="location-card__intro">Select a pickup bakery or enter your delivery area to get started.</p>
        <div class="choice-grid">
          <button class="choice-card ${saved?.type === "pickup" ? "is-selected" : ""}" type="button" data-order-type="pickup">
            <span class="choice-card__icon">⌂</span><span><strong>Pickup</strong><small>Collect from our bakery</small></span>
          </button>
          <button class="choice-card ${saved?.type === "delivery" ? "is-selected" : ""}" type="button" data-order-type="delivery">
            <span class="choice-card__icon">♧</span><span><strong>Delivery</strong><small>Bring sweetness to me</small></span>
          </button>
        </div>
        <div id="order-details">
          <div class="branch-note">Select Pickup or Delivery to continue.</div>
        </div>
        <p class="form-error" id="location-error" role="alert"></p>
        <button class="button button--gold modal-submit" id="save-order-preference" type="button">Continue <span>→</span></button>
      </section>
    </div>`;

  const overlay = document.getElementById("location-overlay");
  const details = document.getElementById("order-details");
  const error = document.getElementById("location-error");
  let selectedType = saved?.type || "";
  let release = null; // set when the modal opens (see openModal below)

  function renderDetails() {
    document.querySelectorAll("[data-order-type]").forEach(button => {
      button.classList.toggle("is-selected", button.dataset.orderType === selectedType);
    });
    if (selectedType === "delivery") {
      details.innerHTML = `
        <div class="form-field">
          <label for="delivery-address">Delivery address / area</label>
          <input id="delivery-address" type="text" maxlength="120" placeholder="e.g. DHA Phase 6, Karachi" value="${saved?.type === "delivery" ? escapeHTML(saved.address) : ""}">
        </div>`;
    } else if (selectedType === "pickup") {
      details.innerHTML = `
        <div class="form-field">
          <label for="pickup-branch">Select your pickup bakery</label>
          <select id="pickup-branch">
            <option value="Velvet Crumb — Clifton" ${saved?.branch === "Velvet Crumb — Clifton" ? "selected" : ""}>Velvet Crumb — Clifton</option>
            <option value="Velvet Crumb — DHA" ${saved?.branch === "Velvet Crumb — DHA" ? "selected" : ""}>Velvet Crumb — DHA</option>
            <option value="Velvet Crumb — Gulshan" ${saved?.branch === "Velvet Crumb — Gulshan" ? "selected" : ""}>Velvet Crumb — Gulshan</option>
          </select>
        </div>
        <div class="branch-note">Choose the bakery that is most convenient for you. We look forward to welcoming you.</div>`;
    } else {
      details.innerHTML = `<div class="branch-note">Select Pickup or Delivery to continue.</div>`;
    }
    error.textContent = "";
  }

  document.querySelectorAll("[data-order-type]").forEach(button => {
    button.addEventListener("click", () => {
      selectedType = button.dataset.orderType;
      renderDetails();
    });
  });

  document.getElementById("save-order-preference").addEventListener("click", () => {
    let preference;
    if (selectedType === "delivery") {
      const address = document.getElementById("delivery-address")?.value.trim();
      if (!address) {
        error.textContent = "Please enter your delivery address or area.";
        return;
      }
      preference = { type: "delivery", address };
    } else if (selectedType === "pickup") {
      const branch = document.getElementById("pickup-branch")?.value;
      preference = { type: "pickup", branch };
    } else {
      error.textContent = "Please choose Pickup or Delivery.";
      return;
    }
    writeJSON(STORAGE_KEY, preference);
    updateLocationDisplay();
    closeModal();
    showToast("Your order preference has been saved.");
  });

  // One close function for every way of closing: X button, backdrop click, Esc key and Continue.
  function closeModal() {
    if (!release) return; // already closing
    release();
    release = null;
    overlay.classList.remove("is-visible");
    document.body.classList.remove("is-locked");
    window.setTimeout(() => overlay.remove(), 350);
  }

  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeModal();
  });
  overlay.querySelector("[data-close-location]").addEventListener("click", closeModal);
  renderDetails();
  requestAnimationFrame(() => {
    overlay.classList.add("is-visible");
    document.body.classList.add("is-locked");
    release = openModal(overlay, { onRequestClose: closeModal });
  });
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function showToast(message) {
  const region = document.getElementById("toast-region");
  if (!region) return;
  region.innerHTML = `<div class="toast">${message}</div>`;
  const toast = region.firstElementChild;
  requestAnimationFrame(() => toast.classList.add("is-visible"));
  window.setTimeout(() => {
    toast.classList.remove("is-visible");
    window.setTimeout(() => toast.remove(), 350);
  }, 2400);
}
