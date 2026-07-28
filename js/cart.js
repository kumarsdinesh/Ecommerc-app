/* ==========================================================================
   LUMEN — Cart page (cart.html)
   ========================================================================== */

const SHIPPING_FLAT = 199;
const FREE_SHIPPING_THRESHOLD = 2000;
const TAX_RATE = 0.05;

function renderCartRow(item) {
  const p = getProductById(item.id);
  if (!p) return "";
  return `
    <div class="cart-row" data-cart-row="${p.id}">
      <a href="product.html?id=${p.id}"><img src="${productImage(p, 200)}" alt="${p.name}"></a>
      <div class="cart-row-info">
        <span class="product-cat">${p.category}</span>
        <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <span class="price">${formatPrice(p.price)} each</span>
        <button class="remove-btn" data-remove="${p.id}">Remove</button>
      </div>
      <div class="cart-row-qty">
        <div class="qty-selector">
          <button type="button" data-cart-minus="${p.id}" aria-label="Decrease quantity">−</button>
          <span>${item.qty}</span>
          <button type="button" data-cart-plus="${p.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="cart-row-total price">${formatPrice(p.price * item.qty)}</div>
    </div>`;
}

function calcTotals() {
  const subtotal = cartTotal();
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shipping + tax;
  return { subtotal, shipping, tax, total };
}

function renderCartPage() {
  const wrap = document.querySelector("[data-cart-items]");
  const summaryWrap = document.querySelector("[data-cart-summary]");
  const emptyWrap = document.querySelector("[data-cart-empty]");
  const cart = getCart();

  if (!wrap) return;

  if (cart.length === 0) {
    wrap.style.display = "none";
    if (summaryWrap) summaryWrap.style.display = "none";
    if (emptyWrap) emptyWrap.style.display = "block";
    return;
  }
  wrap.style.display = "flex";
  if (summaryWrap) summaryWrap.style.display = "block";
  if (emptyWrap) emptyWrap.style.display = "none";

  wrap.innerHTML = cart.map(renderCartRow).join("");

  const { subtotal, shipping, tax, total } = calcTotals();
  if (summaryWrap) {
    summaryWrap.querySelector("[data-subtotal]").textContent = formatPrice(subtotal);
    summaryWrap.querySelector("[data-shipping]").textContent = shipping === 0 ? "Free" : formatPrice(shipping);
    summaryWrap.querySelector("[data-tax]").textContent = formatPrice(tax);
    summaryWrap.querySelector("[data-total]").textContent = formatPrice(total);
  }
}

function initCartActions() {
  const wrap = document.querySelector("[data-cart-items]");
  if (!wrap) return;

  wrap.addEventListener("click", e => {
    const minus = e.target.closest("[data-cart-minus]");
    const plus = e.target.closest("[data-cart-plus]");
    const remove = e.target.closest("[data-remove]");

    if (minus) {
      const id = Number(minus.dataset.cartMinus);
      const line = getCart().find(i => i.id === id);
      if (line) setCartQty(id, line.qty - 1);
      renderCartPage();
    }
    if (plus) {
      const id = Number(plus.dataset.cartPlus);
      const line = getCart().find(i => i.id === id);
      if (line) setCartQty(id, line.qty + 1);
      renderCartPage();
    }
    if (remove) {
      removeFromCart(Number(remove.dataset.remove));
      showToast("Item removed");
      renderCartPage();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector("[data-cart-items]")) return;
  initCartActions();
  renderCartPage();
});
