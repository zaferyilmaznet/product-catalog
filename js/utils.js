// js/utils.js
// Reusable helper functions

// Format numbers into currency string
export function formatPrice(num) {
  if (isNaN(num)) return "$0.00";
  return `$${parseFloat(num).toFixed(2)}`;
}

// Convert uploaded image to base64 string
export function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
