// js/ui.js
// This module controls DOM rendering and visual interactions — the “View”.

import { getProducts, startEdit, deleteProduct } from "./state.js";
import { populateForm } from "./main.js";
import { formatPrice } from "./utils.js";

const productList = document.querySelector("#productList");

export function renderProducts() {
  const products = getProducts();
  productList.innerHTML = "";

  if (!products.length) {
    productList.innerHTML = `<p>No products yet. Add your first one!</p>`;
    return;
  }

  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";

    const imageSrc = p.image || "https://via.placeholder.com/150";

    card.innerHTML = `
    <img src="${imageSrc}" alt="${p.name}" />
    <h3>${p.name}</h3>
    <p>${p.description || ""}</p>
    <p><strong>${formatPrice(p.price)}</strong></p>
    <p class="category">${p.category}</p>
    <div class="actions">
        <button class="edit-btn" data-id="${p.id}">✏️</button>
        <button class="delete-btn" data-id="${p.id}">🗑️</button>
    </div>
    `;

    productList.appendChild(card);
  });

  // Attach listeners
  productList.querySelectorAll(".edit-btn").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      const id = Number(e.target.dataset.id);
      const product = startEdit(id);
      populateForm(product);
    })
  );

  productList.querySelectorAll(".delete-btn").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      const id = Number(e.target.dataset.id);
      if (confirm("Delete this product?")) {
        deleteProduct(id);
        renderProducts();
      }
    })
  );
}
