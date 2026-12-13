
const CART_KEY = "bevande";
const SHIPPING_COST = 4.90;

const form = document.getElementById("checkout-form");
const itemsContainer = document.getElementById("order-items");
const subtotalElement = document.getElementById("subtotal");
const shippingElement = document.getElementById("shipping");
const totalElement = document.getElementById("total");
const emptyCartMessage = document.getElementById("empty-cart");
const confirmationSection = document.getElementById("confirmation");
const orderNumberElement = document.getElementById("order-number");
const submitButton = form.querySelector('button[type="submit"]');

function readCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(savedCart) ? savedCart : [];
  } catch {
    return [];
  }
}

function getProductName(product) {
  return product.bevanda;
}

function getQuantity(product) {
  return Math.max(1, Number(product.quantita ?? product.quantity ?? 1));
}

function formatPrice(value) {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR"
  }).format(value);
}

function calculateSubtotal(cart) {
    let prezzo=0;
    const bevande_nel_carrello = JSON.parse(localStorage.getItem('bevande'));
    bevande_nel_carrello.forEach(bevanda=>{
      prezzo+= bevanda.prezzo * bevanda.quantita;
    })
    return prezzo;
}

function renderOrderSummary() {
  const cart = readCart();
  itemsContainer.replaceChildren();

  cart.forEach(product => {
    const row = document.createElement("div");
    row.className = "order-item";

    const details = document.createElement("div");
    const name = document.createElement("span");
    name.className = "order-item-name";
    name.textContent = getProductName(product);

    const quantity = document.createElement("span");
    quantity.className = "order-item-detail";
    quantity.textContent = `Quantità: ${getQuantity(product)}`;

    details.append(name, quantity);

    const price = document.createElement("strong");
    const unitPrice = Number(product.prezzo ?? product.price ?? 0);
    price.textContent = formatPrice(unitPrice * getQuantity(product));

    row.append(details, price);
    itemsContainer.append(row);
  });

  const subtotal = calculateSubtotal(cart);
  const shipping = 4.90;
  if(subtotal >= 50) {
    shipping = 0;
  }

  subtotalElement.textContent = formatPrice(subtotal);
  shippingElement.textContent = shipping === 0 ? formatPrice(0) : formatPrice(shipping);
  totalElement.textContent = formatPrice(subtotal + shipping);

  emptyCartMessage.hidden = cart.length > 0;
  submitButton.disabled = cart.length === 0;
}

function setError(field, message) {
  const errorElement = document.getElementById(`${field}-error`);
  if (errorElement) errorElement.textContent = message;
}

function clearErrors() {
  ["email", "address", "cap", "city", "payment"].forEach(field => setError(field, ""));
}

function validateForm() {
  clearErrors();
  let valid = true;

  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();
  const cap = document.getElementById("cap").value.trim();
  const city = document.getElementById("city").value.trim();
  const payment = form.querySelector('input[name="payment"]:checked');

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError("email", "Inserisci un indirizzo email valido.");
    valid = false;
  }

  if (address.length < 5) {
    setError("address", "Inserisci un indirizzo completo.");
    valid = false;
  }

  if (!/^\d{5}$/.test(cap)) {
    setError("cap", "Il CAP deve contenere 5 cifre.");
    valid = false;
  }

  if (city.length < 2) {
    setError("city", "Inserisci una città valida.");
    valid = false;
  }

  if (!payment) {
    setError("payment", "Seleziona un metodo di pagamento.");
    valid = false;
  }

  return valid;
}

form.addEventListener("submit", event => {
  event.preventDefault();

  if (!validateForm()) return;

  const cart = readCart();
  if (cart.length === 0) {
    renderOrderSummary();
    return;
  }

  // Simulazione: nessun dato di pagamento viene richiesto o inviato.
  const orderNumber = `CAF-${Date.now().toString().slice(-8)}`;
  orderNumberElement.textContent = `Numero ordine: ${orderNumber}`;

  localStorage.removeItem(CART_KEY);

  form.hidden = true;
  confirmationSection.hidden = false;
  emptyCartMessage.hidden = true;
  itemsContainer.replaceChildren();

  subtotalElement.textContent = formatPrice(0);
  shippingElement.textContent = formatPrice(0);
  totalElement.textContent = formatPrice(0);
});

renderOrderSummary();
