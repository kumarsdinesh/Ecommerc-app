/* ==========================================================================
   LUMEN — Product detail page (product.html)
   ========================================================================== */

let currentQty = 1;

function renderProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const product = getProductById(params.get("id"));
  const root = document.querySelector("[data-product-detail]");
  if (!root) return;

  if (!product) {
    root.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <h3>Product not found</h3>
        <p>It may have been removed. Head back to the shop to keep browsing.</p>
        <a href="products.html" class="btn btn-primary" style="margin-top:20px;">Back to Shop</a>
      </div>`;
    return;
  }

  document.title = `${product.name} — LUMEN`;

  const wished = isWishlisted(product.id);
  const discount = product.oldPrice ? Math.round(100 - (product.price / product.oldPrice) * 100) : null;

  root.innerHTML = `
    <div class="pd-gallery">
      <img src="${productImage(product, 800)}" alt="${product.name}">
    </div>
    <div class="pd-info">
      <span class="product-cat">${product.category}</span>
      <h1>${product.name}</h1>
      <div class="pd-rating"><span class="stars">${starString(product.rating)}</span> ${product.rating} · rated by shoppers</div>
      <div class="pd-price-row">
        <span class="pd-price price">${formatPrice(product.price)}</span>
        ${product.oldPrice ? `<span class="pd-old-price price">${formatPrice(product.oldPrice)}</span><span class="pd-save">Save ${discount}%</span>` : ""}
      </div>
      <p class="pd-desc">${product.desc}</p>

      <div class="qty-selector" data-qty-selector>
        <button type="button" data-qty-minus aria-label="Decrease quantity">−</button>
        <span data-qty-display>1</span>
        <button type="button" data-qty-plus aria-label="Increase quantity">+</button>
      </div>

      <div class="pd-actions">
        <button class="btn btn-primary" data-add-to-cart="${product.id}">Add to Cart — ${formatPrice(product.price)}</button>
        <button class="icon-btn wishlist-btn ${wished ? "is-active" : ""}" data-wishlist="${product.id}" aria-label="Toggle wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${wished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>
          </svg>
        </button>
      </div>

      <div class="pd-meta">
        <div><strong>Free shipping</strong> on orders over ₹2,000 — arrives in 3–5 business days.</div>
        <div><strong>Easy returns</strong> within 30 days, no questions asked.</div>
        <div><strong>Warranty</strong> 1-year manufacturer coverage included.</div>
      </div>
    </div>`;

  bindDetailActions(product);
  renderRelated(product);
}

function bindDetailActions(product) {
  currentQty = 1;
  const display = document.querySelector("[data-qty-display]");
  document.querySelector("[data-qty-minus]").addEventListener("click", () => {
    currentQty = Math.max(1, currentQty - 1);
    display.textContent = currentQty;
  });
  document.querySelector("[data-qty-plus]").addEventListener("click", () => {
    currentQty = Math.min(20, currentQty + 1);
    display.textContent = currentQty;
  });
  document.querySelector("[data-add-to-cart]").addEventListener("click", () => {
    addToCart(product.id, currentQty);
    showToast(`Added ${currentQty} × ${product.name} to cart`);
  });
  document.querySelector("[data-wishlist]").addEventListener("click", e => {
    const btn = e.currentTarget;
    const active = toggleWishlist(product.id);
    btn.classList.toggle("is-active", active);
    showToast(active ? "Added to wishlist" : "Removed from wishlist");
  });
}

function renderRelated(product) {
  const wrap = document.querySelector("[data-related-grid]");
  if (!wrap) return;
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  wrap.innerHTML = related.map(renderProductCard).join("");
  wrap.addEventListener("click", e => {
    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      addToCart(Number(addBtn.dataset.addCart), 1);
      showToast("Added to cart");
    }
    const wishBtn = e.target.closest("[data-wishlist]");
    if (wishBtn) {
      const id = Number(wishBtn.dataset.wishlist);
      const active = toggleWishlist(id);
      wishBtn.classList.toggle("is-active", active);
    }
  });
}

document.addEventListener("DOMContentLoaded", renderProductDetail);
