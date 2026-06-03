
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page || "";
  document.querySelectorAll("a[data-nav]").forEach(a => {
    if (a.dataset.nav === page) a.classList.add("active");
  });

  let cart = 0;
  const cartCount = document.querySelector("[data-cart-count]");
  document.querySelectorAll("[data-cart-add]").forEach(button => {
    button.addEventListener("click", () => {
      cart += 1;
      if (cartCount) cartCount.textContent = cart;
      button.textContent = "تمت الإضافة";
      setTimeout(() => button.textContent = "أضف للسلة", 850);
    });
  });

  const filters = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-item]");
  filters.forEach(filter => {
    filter.addEventListener("click", () => {
      filters.forEach(f => f.classList.remove("active"));
      filter.classList.add("active");
      const value = filter.dataset.filter;
      cards.forEach(card => {
        card.style.display = value === "all" || card.dataset.item.includes(value) ? "" : "none";
      });
    });
  });

  const form = document.querySelector("[data-contact]");
  const response = document.querySelector("[data-response]");
  if (form && response) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      response.textContent = "تم تسجيل رسالتك كتجربة داخل الموقع.";
    });
  }
});
