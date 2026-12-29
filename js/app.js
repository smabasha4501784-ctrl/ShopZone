function createProductCard(product) {
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);
  return `
    <article class="product-card">
      <a class="product-image" href="pages/product-details.html?id=${product.id}">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </a>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <a class="product-name" href="pages/product-details.html?id=${product.id}">${product.name}</a>
        <div class="rating-line"><span>★ ${product.rating.toFixed(1)}</span><small>Customer rating</small></div>
        <div class="product-price"><strong>${formatPrice(product.price)}</strong><del>${formatPrice(product.oldPrice)}</del><b>${discount}% off</b></div>
        <button class="add-button" type="button" data-add-to-cart="${product.id}">Add to cart <span>+</span></button>
      </div>
    </article>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const homeGrid = document.getElementById("homeProducts");
  if (homeGrid) homeGrid.innerHTML = products.slice(0, 8).map(createProductCard).join("");

  const searchForm = document.getElementById("headerSearch");
  if (searchForm) {
    searchForm.addEventListener("submit", event => {
      event.preventDefault();
      const input = document.getElementById("homeSearch");
      const query = input ? input.value.trim() : "";
      window.location.href = "pages/products.html" + (query ? "?search=" + encodeURIComponent(query) : "");
    });
  }
});