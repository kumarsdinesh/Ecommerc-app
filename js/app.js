/* ==========================================================================
   LUMEN — App shell
   Runs on every page: theme toggle, mobile nav, cart badge, storage helpers.
   ========================================================================== */

const STORAGE_CART = "lumen_cart";
const STORAGE_WISHLIST = "lumen_wishlist";
const STORAGE_THEME = "lumen_theme";

/* ---------- Storage helpers (cart) --------------------------------------- */

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_CART)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const line = cart.find(item => item.id === productId);
  if (line) {
    line.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  saveCart(getCart().filter(item => item.id !== productId));
}

function setCartQty(productId, qty) {
  const cart = getCart();
  const line = cart.find(item => item.id === productId);
  if (!line) return;
  if (qty <= 0) {
    saveCart(cart.filter(item => item.id !== productId));
  } else {
    line.qty = qty;
    saveCart(cart);
  }
}

function cartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function cartTotal() {
  return getCart().reduce((sum, item) => {
    const p = getProductById(item.id);
    return p ? sum + p.price * item.qty : sum;
  }, 0);
}

/* ---------- Storage helpers (wishlist) ------------------------------------ */

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_WISHLIST)) || [];
  } catch {
    return [];
  }
}

function toggleWishlist(productId) {
  let list = getWishlist();
  if (list.includes(productId)) {
    list = list.filter(id => id !== productId);
  } else {
    list.push(productId);
  }
  localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(list));
  updateWishlistBadge();
  return list.includes(productId);
}

function isWishlisted(productId) {
  return getWishlist().includes(productId);
}

/* ---------- Navbar: badges, mobile menu, theme ---------------------------- */

function updateCartBadge() {
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    const n = cartCount();
    el.textContent = n;
    el.classList.toggle("is-visible", n > 0);
  });
}

function updateWishlistBadge() {
  document.querySelectorAll("[data-wishlist-count]").forEach(el => {
    const n = getWishlist().length;
    el.textContent = n;
    el.classList.toggle("is-visible", n > 0);
  });
}

function initMobileMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav-links]");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("is-open");
    toggle.classList.toggle("is-active");
  });
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_THEME) || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_THEME, next);
    });
  });
}

function initNavSearch() {
  const form = document.querySelector("[data-nav-search]");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const q = form.querySelector("input").value.trim();
    window.location.href = `products.html${q ? "?q=" + encodeURIComponent(q) : ""}`;
  });
}

/** Mark the current page's nav link as active based on the file name. */
function markActiveNavLink() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav-links] a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("is-active");
  });
}

/* ---------- Toast: lightweight confirmation feedback ---------------------- */

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.remove("is-visible");
  // Force reflow so the animation restarts on rapid successive calls.
  void toast.offsetWidth;
  toast.classList.add("is-visible");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileMenu();
  initNavSearch();
  markActiveNavLink();
  updateCartBadge();
  updateWishlistBadge();
});
