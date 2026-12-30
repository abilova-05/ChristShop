function renderShopProducts() {
    document.getElementById("product-count").textContent = "Showing all " + products.length + " products";
    renderCards(document.getElementById("shop-products"));
}
renderShopProducts();
