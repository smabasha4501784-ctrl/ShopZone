// ShopZone cart: saved locally in this browser.
const CART_KEY = "shopzone_cart";

function getCart() {
  try {
    const saved = localStorage.getItem(CART_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Could not read saved cart:", error);
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function formatPrice(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === Number(productId));
  if (!product) return;

  const cart = getCart();
  const found = cart.find(item => item.id === product.id);

  if (found) {
    found.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart(cart);
  showToast(product.name + " added to your cart");
}

function changeQuantity(productId, change) {
  const cart = getCart();
  const item = cart.find(p => p.id === Number(productId));
  if (!item) return;

  item.quantity += change;
  const updated = cart.filter(p => p.quantity > 0);
  saveCart(updated);
  renderCart();
}

function removeFromCart(productId) {
  const updated = getCart().filter(p => p.id !== Number(productId));
  saveCart(updated);
  renderCart();
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = count;
  });
}

function showToast(message) {
  let toast = document.getElementById("shopToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "shopToast";
    toast.className = "shop-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderCart() {
  const list = document.getElementById("cartItems");
  if (!list) return;

  const cart = getCart();
  const empty = document.getElementById("emptyCart");
  const content = document.getElementById("cartContent");
  const itemCount = document.getElementById("cartItemCount");

  list.innerHTML = "";
  if (cart.length === 0) {
    empty.hidden = false;
    content.hidden = true;
    updateCartCount();
    return;
  }

  empty.hidden = true;
  content.hidden = false;

  let subtotal = 0;
  let quantityTotal = 0;

  cart.forEach(item => {
    const lineTotal = item.price * item.quantity;
    subtotal += lineTotal;
    quantityTotal += item.quantity;

    const row = document.createElement("article");
    row.className = "cart-item";
    row.innerHTML = `
      <a class="cart-image" href="pages/product-details.html?id=${item.id}">
        <img src="${item.image}" alt="${item.name}">
      </a>
      <div class="cart-product-info">
        <span class="cart-category">${item.category || "ShopZone collection"}</span>
        <a class="cart-product-name" href="pages/product-details.html?id=${item.id}">${item.name}</a>
        <span class="cart-unit-price">${formatPrice(item.price)} each</span>
        <div class="quantity-control" aria-label="Quantity controls">
          <button type="button" data-cart-action="decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-cart-action="increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="cart-item-end">
        <strong>${formatPrice(lineTotal)}</strong>
        <button class="remove-item" type="button" data-cart-action="remove" data-id="${item.id}">Remove</button>
      </div>`;
    list.appendChild(row);
  });

  const delivery = subtotal >= 499 ? 0 : 40;
  const discount = subtotal >= 1000 ? subtotal * 0.05 : 0;
  const total = subtotal + delivery - discount;

  document.getElementById("subtotal").textContent = formatPrice(subtotal);
  document.getElementById("delivery").textContent = delivery === 0 ? "FREE" : formatPrice(delivery);
  document.getElementById("discount").textContent = "− " + formatPrice(discount);
  document.getElementById("finalTotal").textContent = formatPrice(total);
  if (itemCount) itemCount.textContent = `${quantityTotal} ${quantityTotal === 1 ? "item" : "items"}`;
  updateCartCount();
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-to-cart]");
  if (addButton) {
    addToCart(addButton.dataset.addToCart);
    return;
  }

  const cartButton = event.target.closest("[data-cart-action]");
  if (!cartButton) return;

  const id = cartButton.dataset.id;
  const action = cartButton.dataset.cartAction;

  if (action === "increase") changeQuantity(id, 1);
  if (action === "decrease") changeQuantity(id, -1);
  if (action === "remove") removeFromCart(id);
});

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderCart();

  const checkout = document.getElementById("checkoutBtn");
  if (checkout) {
    checkout.addEventListener("click", () => {
      alert("Phase 4 will add the checkout form and order confirmation. No payment is taken in this demo.");
    });
  }
});