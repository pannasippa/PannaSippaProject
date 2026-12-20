const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const searchToggle = document.querySelector("#search-toggle");
const searchPanel = document.querySelector("#search-panel");
const searchInput = document.querySelector("#product-search");
const productCards = [...document.querySelectorAll(".product-card")];
const searchEmpty = document.querySelector("#search-empty");
const bagButton = document.querySelector("#bag-button");
const bagCount = document.querySelector("#bag-count");
const cartDialog = document.querySelector("#cart-dialog");
const closeCart = document.querySelector("#close-cart");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartTotalCount = document.querySelector("#cart-total-count");
const cartSubtotal = document.querySelector("#cart-subtotal");
const toast = document.querySelector("#toast");
const currentYear = document.querySelector("#current-year");

const bag = [];
let toastTimeout;

function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function updateBag() {
  const itemCount = bag.reduce((count, item) => count + item.quantity, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.quantity, 0);

  bagCount.textContent = itemCount;
  bagButton.setAttribute(
    "aria-label",
    `Open shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`,
  );
  cartTotalCount.textContent = `(${itemCount})`;
  cartSubtotal.textContent = formatPrice(subtotal);
  cartEmpty.hidden = bag.length > 0;
  cartItems.replaceChildren();

  for (const item of bag) {
    const row = document.createElement("div");
    row.className = "cart-line";

    const name = document.createElement("span");
    name.textContent = `${item.name} × ${item.quantity}`;

    const price = document.createElement("span");
    price.className = "cart-line-price";
    price.textContent = formatPrice(item.price * item.quantity);

    const removeButton = document.createElement("button");
    removeButton.className = "remove-item";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${item.name} from bag`);
    removeButton.addEventListener("click", () => removeFromBag(item.name));

    row.append(name, price, removeButton);
    cartItems.append(row);
  }
}

function showToast(message) {
  window.clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

function addToBag(name, price) {
  const existingItem = bag.find((item) => item.name === name);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    bag.push({ name, price, quantity: 1 });
  }

  updateBag();
  showToast(`${name} added to your bag.`);
}

function removeFromBag(name) {
  const itemIndex = bag.findIndex((item) => item.name === name);
  if (itemIndex === -1) return;

  if (bag[itemIndex].quantity > 1) {
    bag[itemIndex].quantity -= 1;
  } else {
    bag.splice(itemIndex, 1);
  }

  updateBag();
}

function filterProducts(query) {
  const normalizedQuery = query.trim().toLowerCase();
  let visibleCount = 0;

  for (const card of productCards) {
    const matches = card.dataset.name.toLowerCase().includes(normalizedQuery);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  }

  searchEmpty.hidden = visibleCount > 0;
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

searchToggle.addEventListener("click", () => {
  const isOpen = searchToggle.getAttribute("aria-expanded") === "true";
  searchToggle.setAttribute("aria-expanded", String(!isOpen));
  searchPanel.hidden = isOpen;

  if (!isOpen) {
    searchInput.focus();
  } else {
    searchInput.value = "";
    filterProducts("");
  }
});

searchInput.addEventListener("input", () => {
  filterProducts(searchInput.value);
});

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    addToBag(button.dataset.product, Number(button.dataset.price));
  });
});

bagButton.addEventListener("click", () => {
  if (!cartDialog.open) cartDialog.showModal();
});

closeCart.addEventListener("click", () => {
  cartDialog.close();
});

cartDialog.addEventListener("click", (event) => {
  if (event.target === cartDialog) cartDialog.close();
});

currentYear.textContent = new Date().getFullYear();
updateBag();
