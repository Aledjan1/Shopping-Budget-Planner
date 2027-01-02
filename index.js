const body = document.querySelector("body");
const lightMode = document.querySelector("#light-mode");
const darkMode = document.querySelector("#dark-mode");
const budgetInput = document.querySelector("#budget-input");
const setBudgetBtn = document.querySelector("#set-budget-btn");
const budgetAmount = document.querySelector("#budget-amount");
const totalCost = document.querySelector("#total-cost");
const remainingBudget = document.querySelector("#remaining-budget");
const budgetProgress = document.querySelector("#budget-progress");
const budgetPercentage = document.querySelector("#budget-percentage");
const budgetStatus = document.querySelector("#budget-status");
const productName = document.querySelector("#product-name");
const productCategory = document.querySelector("#product-category");
const productQuantity = document.querySelector("#product-quantity");
const productPrice = document.querySelector("#product-price");
const errorMessage = document.querySelector("#error-message");
const addBtn = document.querySelector("#add-product-btn");
const productCount = document.querySelector("#product-count");
const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");
const sortSelect = document.querySelector("#sort-select");
const emptyState = document.querySelector("#empty-state");
const productList = document.querySelector("#product-list");
const totalQuantity = document.querySelector("#total-quantity");
const purchasedCount = document.querySelector("#purchased-count");
const removeLastBtn = document.querySelector("#remove-last-btn");
const clearAllBtn = document.querySelector("#clear-all-btn");
const mostExpensive = document.querySelector("#most-expensive");
const cheapestProduct = document.querySelector("#cheapest-product");
const averagePrice = document.querySelector("#average-price");

let budget = 0;

let products = [];

const themeSwitcher = (isLight) => {
  body.classList.toggle("dark", !isLight);
  lightMode.classList.toggle("active", isLight);
  darkMode.classList.toggle("active", !isLight);
};

const formatCurrency = (amount) => {
  return amount.toLocaleString("en-GB", {
    style: "currency",
    currency: "GBP",
  });
};

const calculateProductTotal = (quantity, price) => {
  const result = quantity * price;
  return result;
};

const showError = (element, elementMessage, message) => {
  element.classList.add("input-error");
  elementMessage.textContent = message;
};

const removeError = (element, elementMessage) => {
  element.classList.remove("input-error");
  elementMessage.textContent = "";
};

const validateBudget = () => {
  const budgetValue = Number(budgetInput.value);
  let isValid = true;

  if (
    budgetInput.value === "" ||
    budgetValue <= 0 ||
    !Number.isFinite(budgetValue)
  ) {
    showError(budgetInput, errorMessage, "Please enter a valid budget");
    isValid = false;
  } else {
    removeError(budgetInput, errorMessage);
  }
  return isValid;
};

const validateProduct = () => {
  let isValid = true;
  const product = productName.value.trim();
  const quantity = Number(productQuantity.value);
  const price = Number(productPrice.value);
  removeError(productName, errorMessage);
  removeError(productCategory, errorMessage);
  removeError(productQuantity, errorMessage);
  removeError(productPrice, errorMessage);

  if (product === "") {
    showError(productName, errorMessage, "Please enter product name");
    isValid = false;
  }
  if (productCategory.value === "") {
    showError(productCategory, errorMessage, "Please select a category");
    isValid = false;
  }
  if (quantity <= 0 || !Number.isInteger(quantity)) {
    showError(
      productQuantity,
      errorMessage,
      "Quantity must be a positive whole number",
    );
    isValid = false;
  }
  if (price <= 0 || !Number.isFinite(price)) {
    showError(productPrice, errorMessage, "Please enter unit price");
    isValid = false;
  }
  return isValid;
};

const setBudget = () => {
  if (!validateBudget()) {
    return;
  }
  const inputBudget = Number(budgetInput.value);
  budget = inputBudget;
  budgetAmount.textContent = formatCurrency(budget);
  remaining();
  bgProgress();
};

const addProduct = () => {
  if (!validateProduct()) {
    return;
  }
  const name = productName.value.trim();
  const category = productCategory.value;
  const quantity = Number(productQuantity.value);
  const price = Number(productPrice.value);
  const productObject = {
    name,
    category,
    quantity,
    price,
    purchased: false,
  };
  products.push(productObject);
  renderProducts();
  cleanAddProduct();
  remaining();
  bgProgress();
  totalQuantityItems();
};

const renderProducts = () => {
  productCount.textContent = `${products.length} products`;
  productList.textContent = "";

  if (products.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  } else {
    emptyState.classList.add("hidden");
  }

  products.forEach((product) => {
    const item = document.createElement("li");
    item.classList.add("product-item");

    const info = document.createElement("div");
    info.classList.add("product-info");

    const name = document.createElement("p");
    name.classList.add("product-name");
    name.textContent = product.name;

    const details = document.createElement("p");
    details.classList.add("product-details");
    details.textContent = `${product.category} · ${product.quantity} × ${formatCurrency(product.price)}`;

    const total = document.createElement("span");
    total.classList.add("product-total");
    total.textContent = formatCurrency(
      calculateProductTotal(product.quantity, product.price),
    );

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("product-checkbox");
    checkbox.checked = product.purchased;
    if (product.purchased) {
        item.classList.add("purchased");
      }

    info.append(name, details);
    item.append(checkbox, info, total);
    productList.append(item);

    checkbox.addEventListener("change", function () {
        product.purchased = checkbox.checked;
      if (product.purchased) {
        item.classList.add("purchased");
      } else {
        item.classList.remove("purchased");
      }
    });
  });
};

const totalQuantityItems = () => {
  let sum = 0;
  products.forEach((product) => {
    sum += product.quantity;
  });
  totalQuantity.textContent = `${sum} items`;
};

const budgetSummary = () => {
  let sum = 0;
  products.forEach((product) => {
    sum += calculateProductTotal(product.quantity, product.price);
  });
  totalCost.textContent = formatCurrency(sum);
  return sum;
};

const remaining = () => {
  const total = budgetSummary();
  const remainingAmount = budget - total;
  remainingBudget.textContent = formatCurrency(remainingAmount);
};

const cleanAddProduct = () => {
  productName.value = "";
  productCategory.value = "";
  productQuantity.value = "1";
  productPrice.value = "";
};

const bgProgress = () => {
  if (budget === 0) {
    budgetPercentage.textContent = "0% of budget used";
    budgetProgress.style.width = "0%";
    budgetStatus.textContent = "Set your budget";
    return;
  }
  const cost = budgetSummary();
  const percentage = (cost * 100) / budget;
  budgetPercentage.textContent = `${percentage.toFixed(2)}% of budget used`;
  budgetProgress.style.width = `${percentage}%`;

  if (cost > budget) {
    budgetProgress.style.width = "100%";
    budgetProgress.style.background = "red";
    budgetStatus.textContent = "Over budget";
  } else {
    budgetProgress.style.background = "var(--primary)";
    budgetStatus.textContent = "Within budget";
  }
};

const removeLast = () => {
  products.pop();
  renderProducts();
  remaining();
  bgProgress();
  totalQuantityItems();
};

const clearAll = () => {
  products = [];
  renderProducts();
  remaining();
  bgProgress();
  totalQuantityItems();
};

lightMode.addEventListener("click", function () {
  themeSwitcher(true);
});

darkMode.addEventListener("click", function () {
  themeSwitcher(false);
});

setBudgetBtn.addEventListener("click", function () {
  setBudget();
});

addBtn.addEventListener("click", function () {
  addProduct();
});

removeLastBtn.addEventListener("click", function () {
  removeLast();
});

clearAllBtn.addEventListener("click", function () {
  clearAll();
});
