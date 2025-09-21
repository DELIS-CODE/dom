document.addEventListener("DOMContentLoaded", () => {
  // Select all elements we'll work with
  const cart = document.querySelector(".cart");
  const totalPriceEl = document.getElementById("total-price");

  // Utility: Calculate and update the total price
  function updateTotalPrice() {
    let total = 0;
    const cartItems = document.querySelectorAll(".cart-item");

    cartItems.forEach(item => {
      const price = parseFloat(item.querySelector(".item-price").dataset.price);
      const quantity = parseInt(item.querySelector(".quantity").textContent);
      total += price * quantity;
    });

    // Format total price to 2 decimals with $ sign
    totalPriceEl.textContent = `$${total.toFixed(2)}`;
  }

  // Handle quantity changes (+ and -)
  cart.addEventListener("click", (e) => {
    const target = e.target;

    // + button clicked
    if (target.classList.contains("quantity-plus")) {
      const quantityEl = target.previousElementSibling;
      let quantity = parseInt(quantityEl.textContent);
      quantity++;
      quantityEl.textContent = quantity;
      updateTotalPrice();
    }

    // - button clicked
    if (target.classList.contains("quantity-minus")) {
      const quantityEl = target.nextElementSibling;
      let quantity = parseInt(quantityEl.textContent);
      if (quantity > 1) { // Don't allow less than 1
        quantity--;
        quantityEl.textContent = quantity;
        updateTotalPrice();
      }
    }

    // Delete button clicked
    if (target.classList.contains("delete-btn")) {
      const item = target.closest(".cart-item");
      if (item) {
        item.remove();
        updateTotalPrice();
      }
    }

    // Like button clicked (toggle heart color)
    if (target.classList.contains("like-btn")) {
      target.classList.toggle("liked"); // toggle class for styling
      // Optional: change inner text or icon if you want
      // target.textContent = target.classList.contains("liked") ? "❤️" : "♡";
    }
  });

  // Initialize total price on page load
  updateTotalPrice();
});
