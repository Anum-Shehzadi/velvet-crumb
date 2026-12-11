import { addItemToCart } from "./cart.js";
import { openModal } from "../utils/modal.js";
import { escapeHTML, showToast } from "../utils/helpers.js";

export async function initProductDetails() {
  const root = document.querySelector("[data-product-details]");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const name = root.querySelector("[data-detail-name]");
  const image = root.querySelector("[data-detail-image]");
  const imageWrap = image.closest(".product-detail-image-wrap");
  const finishImage = () => imageWrap?.classList.remove("is-skeleton");

  try {
    const response = await fetch("data/products.json");
    if (!response.ok) throw new Error("Unable to load products");
    const products = await response.json();
    const product = products.find(item => item.id === productId);

    if (!product) {
      name.textContent = "This treat could not be found.";
      root.querySelector("[data-detail-description]").textContent =
        "Please return to our menu and choose another freshly baked favourite.";
      image.hidden = true;
      finishImage();
      return;
    }

    document.title = `${product.name} | Velvet Crumb`;
    root.querySelector("[data-detail-breadcrumb]").textContent = product.name;
    root.querySelector("[data-detail-category]").textContent =
      product.category.replace(/-/g, " ").replace(/\b\w/g, letter => letter.toUpperCase());
    name.textContent = product.name;
    // Image shimmer continues until the picture itself has finished loading.
    image.addEventListener("load", finishImage, { once: true });
    image.addEventListener("error", finishImage, { once: true });
    image.src = product.image;
    image.alt = product.name;
    if (image.complete && image.naturalWidth > 0) finishImage();
    root.querySelector("[data-detail-price]").textContent =
      `Rs. ${Number(product.price).toLocaleString()}`;
    root.querySelector("[data-detail-description]").textContent = product.description;
  } catch (error) {
    name.textContent = "Something went wrong.";
    root.querySelector("[data-detail-description]").textContent =
      "We could not load this product right now. Please return to the menu and try again.";
    image.hidden = true;
    finishImage();
  } finally {
    // Text placeholders disappear as soon as the product data (or an error message) is shown.
    root.classList.remove("is-loading");
  }
}

// Product-detail popup layout adapted from VELVET_CRUMB_LAYOUT_FIXED.
export function openProductDetailPopup(product) {
  if (!product) return;
  const modalRoot = document.getElementById("modal-root");
  if (!modalRoot) return;
  let selectedOption = "Mini";
  let quantity = 1;
  const optionNames = ["Mini", "Small", "Medium", "Large", "Giftbox Medium", "Giftbox Large", "Tinbox", "Eid Sleeve Box"];
  let release = null; // set when the popup opens (see openModal at the bottom)

  // One close function for every way of closing: X button, backdrop click, Esc key and "Add to Cart".
  // It also removes the keyboard listener and returns focus to the card that opened the popup.
  const closeProductModal = () => {
    if (!release) return; // already closed
    release();
    release = null;
    const overlay = modalRoot.querySelector(".product-option-overlay");
    if (!overlay) return;
    overlay.classList.remove("is-visible");
    document.body.classList.remove("is-locked");
    window.setTimeout(() => overlay.remove(), 220);
  };
  const name = escapeHTML(product.name);
  const description = escapeHTML(product.description);
  const image = escapeHTML(product.image);
  modalRoot.innerHTML = `
    <div class="product-option-overlay" role="presentation">
      <section class="product-option-modal" role="dialog" aria-modal="true" aria-labelledby="product-option-title">
        <div class="product-option-visual">
          <img src="${image}" alt="${name}">
          <div class="product-option-visual__caption"><h2 id="product-option-title">${name}</h2><p>${description}</p></div>
        </div>
        <div class="product-option-content">
          <button class="product-option-close" type="button" aria-label="Close product options">×</button>
          <p class="product-option-price">Rs. ${Number(product.price).toLocaleString("en-PK")}</p>
          <p class="product-option-label">CHOOSE AN OPTION</p>
          <div class="product-option-grid">${optionNames.map((name, index) => `<button type="button" class="product-option-choice${index === 0 ? " is-selected" : ""}" data-option="${name}" aria-pressed="${index === 0}"><span class="product-option-radio"></span><span><strong>${name}</strong>${index === 0 ? `<small>Rs. ${Number(product.price).toLocaleString("en-PK")}</small>` : ""}</span></button>`).join("")}</div>
          <label class="product-option-instructions" for="product-special-instructions">Special Instructions</label>
          <textarea id="product-special-instructions" maxlength="500" placeholder="Please enter instructions about this item"></textarea>
          <div class="product-option-counter"><span data-instruction-count>0</span>/500</div>
          <div class="product-option-actions">
            <div class="product-option-quantity"><button type="button" data-quantity-minus aria-label="Decrease quantity">−</button><output data-quantity-value>1</output><button type="button" data-quantity-plus aria-label="Increase quantity">+</button></div>
            <button class="product-option-add" type="button" data-add-selected><span>Rs. ${Number(product.price).toLocaleString("en-PK")}</span><i></i><span>Add to Cart <b>→</b></span></button>
          </div>
          <p class="product-option-price-note">Listed product price applies to the selected option.</p>
        </div>
      </section>
    </div>`;
  const overlay = modalRoot.querySelector('.product-option-overlay');
  const updateQuantity = () => {
    overlay.querySelector('[data-quantity-value]').textContent = quantity;
    overlay.querySelector('[data-add-selected] span').textContent = `Rs. ${(Number(product.price)*quantity).toLocaleString('en-PK')}`;
  };
  overlay.querySelector('.product-option-close').addEventListener('click', closeProductModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeProductModal(); });
  overlay.querySelectorAll('[data-option]').forEach(button => button.addEventListener('click', () => {
    selectedOption = button.dataset.option;
    overlay.querySelectorAll('[data-option]').forEach(option => {
      const selected = option === button;
      option.classList.toggle('is-selected', selected); option.setAttribute('aria-pressed', String(selected));
      option.querySelector('small')?.remove();
    });
    const price = document.createElement('small'); price.textContent = `Rs. ${Number(product.price).toLocaleString('en-PK')}`;
    button.querySelector('strong').after(price);
  }));
  overlay.querySelector('[data-quantity-minus]').addEventListener('click', () => { quantity=Math.max(1,quantity-1); updateQuantity(); });
  overlay.querySelector('[data-quantity-plus]').addEventListener('click', () => { quantity=Math.min(99,quantity+1); updateQuantity(); });
  const instructions=overlay.querySelector('#product-special-instructions');
  instructions.addEventListener('input',()=>overlay.querySelector('[data-instruction-count]').textContent=instructions.value.length);
  overlay.querySelector('[data-add-selected]').addEventListener('click',()=>{
    addItemToCart({productId:product.id,name:product.name,image:product.image,option:selectedOption,quantity,unitPrice:Number(product.price),instructions:instructions.value.trim()});
    closeProductModal();
    showToast(`Added ${quantity} × ${product.name} (${selectedOption}) to your cart.`);
  });
  document.body.classList.add('is-locked');
  requestAnimationFrame(() => {
    overlay.classList.add('is-visible');
    // Esc key, Tab focus trap and "return focus to the card" are all handled by openModal().
    release = openModal(overlay, {
      onRequestClose: closeProductModal,
      initialFocus: overlay.querySelector('.product-option-close')
    });
  });
}
