// js/state.js
// Data and logic layer.
// Handles product data, CRUD operations, and persistence (localStorage).

let products = [];
let editId = null; // keeps track of product being edited

// Load from localStorage on start
export function loadProducts() {
  const saved = localStorage.getItem("products");
  products = saved ? JSON.parse(saved) : [];
  return products;
}

// Save to localStorage
function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

// Getter
export function getProducts() {
  return products;
}

// Add or Update
export function saveProduct(data) {
  if (editId) {
    // Update existing product
    products = products.map((p) =>
      p.id === editId ? { ...data, id: editId } : p
    );
    editId = null;
  } else {
    // Add new product
    const newProduct = { ...data, id: Date.now() };
    products.push(newProduct);
  }

  saveProducts();
  return products;
}

// Delete product
export function deleteProduct(id) {
  products = products.filter((p) => p.id !== id);
  saveProducts();
  return products;
}

// Start editing
export function startEdit(id) {
  editId = id;
  return products.find((p) => p.id === id);
}

// Cancel editing (optional utility)
export function cancelEdit() {
  editId = null;
}
