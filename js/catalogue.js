function productCardHTML(product) {
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);
  return `
    <article class="product-card">
      <a class="product-image" href="product-details.html?id=${product.id}">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </a>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <a class="product-name" href="product-details.html?id=${product.id}">${product.name}</a>
        <div class="rating-line"><span>★ ${product.rating.toFixed(1)}</span><small>Customer rating</small></div>
        <div class="product-price"><strong>${formatPrice(product.price)}</strong><del>${formatPrice(product.oldPrice)}</del><b>${discount}% off</b></div>
        <button class="add-button" type="button" data-add-to-cart="${product.id}">Add to cart <span>+</span></button>
      </div>
    </article>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("catalogueContainer");
  if (!grid) return;

  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortProducts");
  const minInput = document.getElementById("minPrice");
  const maxInput = document.getElementById("maxPrice");
  const resultCount = document.getElementById("resultCount");
  const resultLabel = document.getElementById("resultLabel");
  const noProducts = document.getElementById("noProducts");

  const params = new URLSearchParams(window.location.search);
  const validCategories = ["Electronics", "Fashion", "Home", "Accessories"];
  const requestedCategory = params.get("category");
  if (validCategories.includes(requestedCategory)) {
    const radio = document.querySelector(`input[name="category"][value="${requestedCategory}"]`);
    if (radio) radio.checked = true;
  }
  if (searchInput) searchInput.value = params.get("search") || "";

  function selected(name) {
    const checked = document.querySelector(`input[name="${name}"]:checked`);
    return checked ? checked.value : (name === "category" ? "All" : "0");
  }

  function render() {
    const category = selected("category");
    const rating = Number(selected("rating"));
    const query = searchInput.value.trim().toLowerCase();
    const min = minInput.value === "" ? 0 : Number(minInput.value);
    const max = maxInput.value === "" ? Infinity : Number(maxInput.value);

    let results = products.filter(product => {
      const matchesQuery = `${product.name} ${product.category}`.toLowerCase().includes(query);
      return matchesQuery &&
        (category === "All" || product.category === category) &&
        product.price >= min && product.price <= max &&
        product.rating >= rating;
    });

    switch (sortSelect.value) {
      case "low-high": results.sort((a,b) => a.price - b.price); break;
      case "high-low": results.sort((a,b) => b.price - a.price); break;
      case "rating": results.sort((a,b) => b.rating - a.rating); break;
      case "name": results.sort((a,b) => a.name.localeCompare(b.name)); break;
    }

    grid.innerHTML = results.map(productCardHTML).join("");
    resultCount.textContent = results.length;
    resultLabel.textContent = results.length === products.length ? "Showing all products" : `Showing ${results.length} matching products`;
    noProducts.hidden = results.length !== 0;
    grid.hidden = results.length === 0;
  }

  searchInput.addEventListener("input", render);
  sortSelect.addEventListener("change", render);
  document.querySelectorAll('input[name="category"], input[name="rating"]').forEach(input => input.addEventListener("change", render));
  document.getElementById("applyPrice").addEventListener("click", () => {
    const min = minInput.value === "" ? 0 : Number(minInput.value);
    const max = maxInput.value === "" ? Infinity : Number(maxInput.value);
    if (min < 0 || max < 0 || min > max) {
      alert("Please enter a valid price range.");
      return;
    }
    render();
  });

  function reset() {
    document.querySelector('input[name="category"][value="All"]').checked = true;
    document.querySelector('input[name="rating"][value="0"]').checked = true;
    minInput.value = "";
    maxInput.value = "";
    searchInput.value = "";
    sortSelect.value = "featured";
    render();
  }

  document.getElementById("resetFilters").addEventListener("click", reset);
  document.getElementById("emptyReset").addEventListener("click", reset);
  render();
});