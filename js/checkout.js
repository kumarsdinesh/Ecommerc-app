/* ==========================================================================
   LUMEN — Checkout page (checkout.html)
   ========================================================================== */

function renderOrderSummary() {
  const listWrap = document.querySelector("[data-order-list]");
  if (!listWrap) return;
  const cart = getCart();

  if (cart.length === 0) {
    // Nothing in the cart — send the shopper back rather than let them checkout empty.
    window.location.href = "cart.html";
    return;
  }

  listWrap.innerHTML = cart.map(item => {
    const p = getProductById(item.id);
    if (!p) return "";
    return `
      <div class="order-summary-item">
        <img src="${productImage(p, 120)}" alt="${p.name}">
        <span class="name">${p.name}</span>
        <span class="qty">× ${item.qty}</span>
        <span class="price">${formatPrice(p.price * item.qty)}</span>
      </div>`;
  }).join("");

  const { subtotal, shipping, tax, total } = calcTotals();
  document.querySelector("[data-co-subtotal]").textContent = formatPrice(subtotal);
  document.querySelector("[data-co-shipping]").textContent = shipping === 0 ? "Free" : formatPrice(shipping);
  document.querySelector("[data-co-tax]").textContent = formatPrice(tax);
  document.querySelector("[data-co-total]").textContent = formatPrice(total);
}

/* ---------- Validation ------------------------------------------------------ */

const validators = {
  fullName: v => v.trim().length >= 3 || "Enter your full name",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email address",
  phone: v => /^[0-9]{10}$/.test(v.replace(/\D/g, "")) || "Enter a valid 10-digit phone number",
  address: v => v.trim().length >= 6 || "Enter your street address",
  city: v => v.trim().length >= 2 || "Enter your city",
  state: v => v.trim().length >= 2 || "Enter your state",
  zip: v => /^[0-9]{4,6}$/.test(v.trim()) || "Enter a valid postal code",
  cardNumber: v => /^[0-9\s]{13,19}$/.test(v.trim()) || "Enter a valid card number",
  cardExpiry: v => /^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(v.trim()) || "Use MM/YY format",
  cardCvv: v => /^[0-9]{3,4}$/.test(v.trim()) || "Enter a valid CVV",
};

function validateField(input) {
  const rule = validators[input.name];
  if (!rule) return true;
  const result = rule(input.value);
  const errorEl = input.closest(".form-field")?.querySelector(".field-error");
  if (result === true) {
    input.classList.remove("is-invalid");
    if (errorEl) errorEl.textContent = "";
    return true;
  }
  input.classList.add("is-invalid");
  if (errorEl) errorEl.textContent = result;
  return false;
}

function initCheckoutForm() {
  const form = document.querySelector("[data-checkout-form]");
  if (!form) return;

  const paymentRadios = form.querySelectorAll('input[name="paymentMethod"]');
  const cardFields = form.querySelector("[data-card-fields]");
  function toggleCardFields() {
    const isCard = form.querySelector('input[name="paymentMethod"]:checked')?.value === "card";
    cardFields.style.display = isCard ? "grid" : "none";
    cardFields.querySelectorAll("input").forEach(i => i.required = isCard);
  }
  paymentRadios.forEach(r => r.addEventListener("change", toggleCardFields));
  toggleCardFields();

  form.querySelectorAll("input[name]").forEach(input => {
    input.addEventListener("blur", () => validateField(input));
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const isCard = form.querySelector('input[name="paymentMethod"]:checked')?.value === "card";
    const fieldsToCheck = Array.from(form.querySelectorAll("input[name]")).filter(i => isCard || i.name.indexOf("card") === -1);

    let valid = true;
    fieldsToCheck.forEach(input => {
      if (!validateField(input)) valid = false;
    });

    if (!valid) {
      showToast("Please fix the highlighted fields");
      form.querySelector(".is-invalid")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    placeOrder();
  });
}

function placeOrder() {
  const orderId = "LUM-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  saveCart([]); // clear the cart — order is placed
  document.querySelector("[data-checkout-view]").style.display = "none";
  const successView = document.querySelector("[data-success-view]");
  successView.style.display = "block";
  successView.querySelector("[data-order-id]").textContent = orderId;
}

document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector("[data-checkout-form]")) return;
  renderOrderSummary();
  initCheckoutForm();
});
