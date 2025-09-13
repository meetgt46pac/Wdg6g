document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("orderForm");
  const checkout = document.getElementById("checkout");
  const checkoutItem = document.getElementById("checkout-item");
  const checkoutTotal = document.getElementById("checkout-total");
  const confirmBtn = document.getElementById("confirmOrder");

  const prices = {
    "HO": 15750,
    "G": 28500,
    "N": 9500
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const scale = document.getElementById("scale").value;
    const qty = parseInt(document.getElementById("quantity").value);

    const price = prices[scale];
    const total = price * qty;

    checkoutItem.textContent = `🛒 ${qty} x WDG-6G (${scale} Scale)`;
    checkoutTotal.textContent = `💰 Total: ₹${total.toLocaleString()}`;

    checkout.classList.remove("hidden");
    checkout.scrollIntoView({ behavior: "smooth" });
  });

  confirmBtn.addEventListener("click", () => {
    alert("✅ Thank you! Your WDG-6G scale model order has been placed.");
    checkout.classList.add("hidden");
    form.reset();
  });
});
