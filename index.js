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
const removeBtn = document.querySelector("#remove-last-btn");
const clearBtn = document.querySelector("#clear-all-btn");
const mostExpensive = document.querySelector("#most-expensive");
const cheapestProduct = document.querySelector("#cheapest-product");
const averagePrice = document.querySelector("#average-price");

let budget = 0;

let products = [];

const themeSwitcher = (isLight) => {
  body.classList.toggle("dark", isLight);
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

lightMode.addEventListener("click", function () {
  themeSwitcher(false);
});

darkMode.addEventListener("click", function () {
  themeSwitcher(true);
});
