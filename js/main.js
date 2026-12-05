// LUCKED — shared interactions
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
      toggle.textContent = opened ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }

  // Collection filters (used on shop.html)
  const filterButtons = document.querySelectorAll(".filter");
  const products = document.querySelectorAll(".shop-grid .product-card");
  const count = document.getElementById("product-count");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      let visible = 0;
      products.forEach(product => {
        const show = filter === "all" || product.dataset.category === filter;
        product.hidden = !show;
        if (show) visible++;
      });
      if (count) count.textContent = `${String(visible).padStart(2, "0")} PIECES`;
    });
  });
});
