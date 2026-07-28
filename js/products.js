/* ==========================================================================
   LUMEN — Product listing page (products.html)
   Handles: live search, category filters, price range, rating filter, sort.
   ========================================================================== */

const state = {
  query: "",
  categories: new Set(),
  maxPrice: 150000,
  minRating: 0,
  sort: "featured",
};

function starString(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function renderProductCard(p) {
  const wished = isWishlisted(p.id);
  return `
    <article class="product-card" data-id="${p.id}">
      <div class="thumb">
        <a href="product.html?id=${p.id}">
          <img src="${productImage(p)}" alt="${p.name}" loading="lazy">
        </a>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <button class="wishlist-btn ${wished ? "is-active" : ""}" data-wishlist="${p.id}" aria-label="Toggle wishlist">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="${wished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>
          </svg>
        </button>
      </div>
      <div class="product-info">
        <a href="product.html?id=${p.id}">
          <span class="product-cat">${p.category}</span>
          <h3 class="product-name">${p.name}</h3>
        </a>
        <div class="product-rating"><span class="stars">${starString(p.rating)}</span> ${p.rating}</div>
        <div class="product-price-row">
          <div>
            <span class="product-price price">${formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="product-old-price price">${formatPrice(p.oldPrice)}</span>` : ""}
          </div>
        </div>
        <button class="add-cart-btn" data-add-cart="${p.id}">Add to Cart</button>
      </div>
    </article>`;
}

function getFilteredProducts() {
  let list = PRODUCTS.filter(p => {
    const matchesQuery = p.name.toLowerCase().includes(state.query.toLowerCase()) ||
                          p.category.toLowerCase().includes(state.query.toLowerCase());
    const matchesCategory = state.categories.size === 0 || state.categories.has(p.category);
    const matchesPrice = p.price <= state.maxPrice;
    const matchesRating = p.rating >= state.minRating;
    return matchesQuery && matchesCategory && matchesPrice && matchesRating;
  });

  switch (state.sort) {
    case "price-asc": list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    case "rating": list.sort((a, b) => b.rating - a.rating); break;
    case "name": list.sort((a, b) => a.name.localeCompare(b.name)); break;
    default: break; // "featured" = catalog order
  }
  return list;
}

function renderGrid() {
  const grid = document.querySelector("[data-product-grid]");
  const countEl = document.querySelector("[data-result-count]");
  const list = getFilteredProducts();

  if (countEl) countEl.innerHTML = `<strong>${list.length}</strong> product${list.length === 1 ? "" : "s"} found`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <h3>No products match your filters</h3>
        <p>Try widening your price range or clearing a filter.</p>
      </div>`;
    return;
  }
  grid.innerHTML = list.map(renderProductCard).join("");
}

function renderCategoryFilters() {
  const wrap = document.querySelector("[data-category-filters]");
  if (!wrap) return;
  wrap.innerHTML = CATEGORIES.map(cat => {
    const count = PRODUCTS.filter(p => p.category === cat).length;
    return `
      <label class="filter-option">
        <input type="checkbox" value="${cat}" data-filter="category">
        ${cat} <span class="count">${count}</span>
      </label>`;
  }).join("");
}

function readCategoryFromURL() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("category");
  const q = params.get("q");
  if (cat) state.categories.add(cat);
  if (q) state.query = q;
}

function initFilters() {
  renderCategoryFilters();
  readCategoryFromURL();

  // Reflect any URL-driven state into the controls before first render.
  document.querySelectorAll('[data-filter="category"]').forEach(cb => {
    cb.checked = state.categories.has(cb.value);
  });
  const searchInput = document.querySelector("[data-page-search]");
  if (searchInput) searchInput.value = state.query;

  document.querySelectorAll('[data-filter="category"]').forEach(cb => {
    cb.addEventListener("change", () => {
      cb.checked ? state.categories.add(cb.value) : state.categories.delete(cb.value);
      renderGrid();
    });
  });

  const priceRange = document.querySelector("[data-price-range]");
  const priceValue = document.querySelector("[data-price-value]");
  if (priceRange) {
    state.maxPrice = Number(priceRange.value);
    priceValue.textContent = formatPrice(priceRange.value);
    priceRange.addEventListener("input", () => {
      state.maxPrice = Number(priceRange.value);
      priceValue.textContent = formatPrice(priceRange.value);
      renderGrid();
    });
  }

  document.querySelectorAll('[data-filter="rating"]').forEach(radio => {
    radio.addEventListener("change", () => {
      state.minRating = Number(radio.value);
      renderGrid();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      renderGrid();
    });
  }

  const sortSelect = document.querySelector("[data-sort]");
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      renderGrid();
    });
  }

  const clearBtn = document.querySelector("[data-clear-filters]");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      state.categories.clear();
      state.maxPrice = 150000;
      state.minRating = 0;
      state.query = "";
      document.querySelectorAll('[data-filter="category"]').forEach(cb => cb.checked = false);
      document.querySelectorAll('[data-filter="rating"]').forEach(r => r.checked = r.value === "0");
      if (priceRange) { priceRange.value = 150000; priceValue.textContent = formatPrice(150000); }
      if (searchInput) searchInput.value = "";
      renderGrid();
    });
  }
}

/** Event delegation for add-to-cart and wishlist buttons inside the grid. */
function initGridActions() {
  const grid = document.querySelector("[data-product-grid]");
  if (!grid) return;
  grid.addEventListener("click", e => {
    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      const id = Number(addBtn.dataset.addCart);
      addToCart(id, 1);
      showToast("Added to cart");
      return;
    }
    const wishBtn = e.target.closest("[data-wishlist]");
    if (wishBtn) {
      const id = Number(wishBtn.dataset.wishlist);
      const active = toggleWishlist(id);
      wishBtn.classList.toggle("is-active", active);
      showToast(active ? "Added to wishlist" : "Removed from wishlist");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector("[data-product-grid]")) return;
  initFilters();
  initGridActions();
  renderGrid();
});
