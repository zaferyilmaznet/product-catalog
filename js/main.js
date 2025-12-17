// js/main.js
// Initialization & event wiring
// “Controller” — connecting form events, state, and UI.

import { loadProducts, saveProduct, getProducts } from "./state.js";
import { renderProducts } from "./ui.js";
import { toBase64 } from "./utils.js";

// DOM references
const form = document.querySelector("#productForm");
const nameInput = document.querySelector("#productName");
const descInput = document.querySelector("#productDescription");
const priceInput = document.querySelector("#productPrice");
const categorySelect = document.querySelector("#productCategory");
const imageInput = document.querySelector("#productImage");
const imagePreview = document.querySelector("#imagePreview");

let imageData = "";

// Populate form when editing
export function populateForm(product) {
  nameInput.value = product.name;
  descInput.value = product.description || "";
  priceInput.value = product.price;
  categorySelect.value = product.category;
  imageData = product.image || "";
  imagePreview.style.backgroundImage = `url(${imageData})`;
  imagePreview.textContent = "";
  form.querySelector("button").textContent = "Update Product";
}

// Handle image preview
imageInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    imageData = await toBase64(file);
    imagePreview.style.backgroundImage = `url(${imageData})`;
    imagePreview.textContent = "";
  } catch (err) {
    console.error("Error reading image:", err);
  }
});

// Handle form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Basic validation
  if (!nameInput.value.trim()) {
    alert("Product name is required!");
    nameInput.focus();
    return;
  }

  if (!priceInput.value || parseFloat(priceInput.value) <= 0) {
    alert("Please enter a valid price.");
    priceInput.focus();
    return;
  }

  const newProduct = {
    name: nameInput.value.trim(),
    description: descInput.value.trim(),
    price: parseFloat(priceInput.value),
    category: categorySelect.value,
    image: imageData,
  };

  saveProduct(newProduct);

  form.reset();
  imagePreview.textContent = "No image selected";
  imagePreview.style.backgroundImage = "";
  imageData = "";
  form.querySelector("button").textContent = "Save Product";

  renderProducts();
});

// Initial load
function init() {
  loadProducts();
  renderProducts();
}

init();

// Theme toggle logic
const themeToggle = document.querySelector("#themeToggle");

function loadTheme() {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const useDark = saved ? saved === "dark" : prefersDark;
  document.body.classList.toggle("dark", useDark);
  themeToggle.textContent = useDark ? "☀️" : "🌙";
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", toggleTheme);
loadTheme();
