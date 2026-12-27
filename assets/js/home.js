function renderFeaturedProducts() {
    const container = document.getElementById("featured-products");

    if (!container) return;

    container.innerHTML = products.map(product => `
        <article class="group text-center">

            <div class="relative overflow-hidden bg-gray-100">

                <a href="product-${product.id}.html">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="w-full aspect-square object-contain
                               transition-transform duration-500
                               group-hover:scale-105"
                    >
                </a>

                <div class="absolute bottom-4 left-0 right-0
                            flex justify-center gap-2
                            lg:opacity-0 lg:group-hover:opacity-100
                            lg:group-focus-within:opacity-100
                            transition-opacity duration-300">

                    <button
                        onclick="handleAddToCart(${product.id})"
                        aria-label="Add to cart"
                        title="Add to cart"
                        class="w-11 h-11 bg-white shadow
                               hover:bg-primary hover:text-white
                               transition-colors">

                        <i class="fa-solid fa-cart-shopping"></i>

                    </button>

                    <button
                        onclick="handleWishlist(${product.id})"
                        aria-label="Toggle wishlist"
                        title="Wishlist"
                        class="w-11 h-11 bg-white shadow
                               hover:bg-primary hover:text-white
                               transition-colors
                               ${getWishlist().includes(product.id)
                                   ? "text-primary"
                                   : ""}">

                        <i class="${getWishlist().includes(product.id)
    ? 'fa-solid fa-heart text-primary'
    : 'fa-regular fa-heart'}">
</i>

                    </button>

                    <a
                        href="product-${product.id}.html"
                        aria-label="View product details"
                        title="View details"
                        class="w-11 h-11 bg-white shadow
                               flex items-center justify-center
                               hover:bg-primary hover:text-white
                               transition-colors">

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

function handleAddToCart(productId) {
    addToCart(productId);
}

function handleWishlist(productId) {
    toggleWishlist(productId);
    renderFeaturedProducts();
}

renderFeaturedProducts();