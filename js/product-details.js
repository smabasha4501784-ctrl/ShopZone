document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("productDetails");
  const id = Number(new URLSearchParams(window.location.search).get("id"));
  const product = products.find(item => item.id === id);

  if (!product) {
    container.innerHTML = `<div class="not-found"><h2>Product not found</h2><p>This product may no longer be available.</p><a class="btn btn-primary" href="products.html">Back to products</a></div>`;
    return;
  }

  const discount = Math.round((1 - product.price / product.oldPrice) * 100);
  container.innerHTML = `
    <div class="details-image-wrap"><span class="details-tag">${product.tag || "SHOPZONE PICK"}</span><img src="${product.image}" alt="${product.name}"></div>
    <div class="details-copy">
      <span class="eyebrow">${product.category.toUpperCase()} / SHOPZONE COLLECTION</span>
      <h1>${product.name}</h1>
      <div class="details-rating">★ ${product.rating.toFixed(1)} <span>Customer rating</span></div>
      <div class="details-price"><strong>${formatPrice(product.price)}</strong><del>${formatPrice(product.oldPrice)}</del><b>${discount}% off</b></div>
      <p class="details-description">${product.description}</p>
      <ul class="details-points"><li>✓ Carefully selected ShopZone product</li><li>✓ Easy-to-use shopping experience</li><li>✓ Add to cart and review your order anytime</li></ul>
      <button class="details-add-button" type="button" data-add-to-cart="${product.id}">Add to cart <span>→</span></button>
      <a class="details-cart-link" href="../cart.html">View shopping cart →</a>
      <p class="demo-disclaimer">Product information, prices and ratings are sample data for this frontend demo.</p>
    </div>`;
});