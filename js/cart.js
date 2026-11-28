const CART_KEY = "lamis_cart";

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || '{"items":[]}');
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(item) {
  const cart = getCart();
  const existing = cart.items.find(i => i.product_id === item.product_id);
  if (existing) { existing.quantity += item.quantity || 1; }
  else { cart.items.push({ ...item, quantity: item.quantity || 1 }); }
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart();
  cart.items = cart.items.filter(i => i.product_id !== productId);
  saveCart(cart);
}

function updateQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.items.find(i => i.product_id === productId);
  if (item) item.quantity = Math.max(1, parseInt(quantity) || 1);
  saveCart(cart);
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.items.reduce((s, i) => s + i.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
}

function groupCartByTenant() {
  const cart = getCart();
  const groups = {};
  cart.items.forEach(item => {
    if (!groups[item.tenant_id]) {
      groups[item.tenant_id] = {
        tenant_id: item.tenant_id,
        tenant_name: item.tenant_name,
        delivery_fee: item.delivery_fee || 0,
        items: [], subtotal: 0
      };
    }
    groups[item.tenant_id].items.push(item);
    groups[item.tenant_id].subtotal += item.price * item.quantity;
  });
  return Object.values(groups);
}
