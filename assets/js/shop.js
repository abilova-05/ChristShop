function renderShopProducts() {
    const container = document.getElementById("shop-products");

    document.getElementById("product-count").textContent =
        `Showing all ${products.length} products`;

    container.innerHTML = products.map(product => `
        <article class="product-card group text-center">

            <div class="product-media relative overflow-hidden bg-gray-100">

                <a href="product-${product.id}.html">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="w-full aspect-square object-contain
                               transition-transform duration-500
                               group-hover:scale-105">
                </a>

                <div class="absolute bottom-4 left-0 right-0
                            flex justify-center gap-2
                            lg:opacity-0 lg:group-hover:opacity-100
                            lg:group-focus-within:opacity-100
                            transition-opacity duration-300">

                    <button
                        onclick="addToCart(${product.id})"
                        aria-label="Add to cart"
                        title="Add to cart"
                        class="product-action">

                        <i class="fa-solid fa-cart-shopping"></i>

                    </button>

                    <button
                        onclick="handleShopWishlist(${product.id})"
                        aria-label="Toggle wishlist"
                        title="Wishlist"
                        aria-pressed="${getWishlist().includes(product.id)}"
                        class="product-action ${getWishlist().includes(product.id) ? "favorite-active" : ""}">

                        <i class="${getWishlist().includes(product.id)
    ? 'fa-solid fa-heart'
    : 'fa-regular fa-heart'}">
</i>

                    </button>

                    <a
                        href="product-${product.id}.html"
                        aria-label="View product"
                        class="product-action">

                        <i class="fa-solid fa-eye"></i>

                    </a>

                </div>

            </div>

            <div class="py-5">

                <a href="product-${product.id}.html"
                   class="text-lg font-bold hover:text-primary">
                    ${product.name}
                </a>

                <p class="text-primary font-bold mt-2">
                    $${product.price.toFixed(2)}
                </p>

            </div>

        </article>
    `).join("");
}

function handleShopWishlist(productId) {
    toggleWishlist(productId);
    renderShopProducts();
}

renderShopProducts();