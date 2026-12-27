function renderWishlist() {
    const container = document.getElementById("wishlist-items");

    const wishlist = getWishlist();

    const favoriteProducts = products.filter(product =>
        wishlist.includes(product.id)
    );

    if (favoriteProducts.length === 0) {

        container.innerHTML = `
            <div class="text-center py-16">

                <i class="fa-regular fa-heart
                          text-6xl text-gray-300 mb-6">
                </i>

                <h2 class="text-3xl font-bold mb-4">
                    Your wishlist is empty
                </h2>

                <p class="text-gray-500">
                    Save your favorite Christmas products here.
                </p>

            </div>
        `;

        return;
    }

    container.innerHTML = favoriteProducts.map(product => `

        <article class="grid grid-cols-1 sm:grid-cols-2
                        lg:grid-cols-[120px_1fr_100px_180px_40px]
                        items-center gap-5 border border-gray-200
                        p-5 mb-4 text-center lg:text-left">

            <!-- Product Image -->

            <a href="product-${product.id}.html">

                <img src="${product.image}"
                     alt="${product.name}"
                     class="w-28 h-28 object-contain mx-auto">

            </a>

            <!-- Product Name -->

            <div>

                <a href="product-${product.id}.html"
                   class="text-lg font-bold hover:text-primary">

                    ${product.name}

                </a>

                <p class="text-green-700 text-sm mt-2">
                    In Stock
                </p>

            </div>

            <!-- Price -->

            <p class="text-primary font-bold">
                $${product.price.toFixed(2)}
            </p>

            <!-- Add to Cart -->

            <button onclick="addWishlistToCart(${product.id})"
                    class="bg-primary text-white px-5 py-3
                           font-bold hover:bg-secondary transition">

                <i class="fa-solid fa-cart-shopping mr-2"></i>
                ADD TO CART

            </button>

            <!-- Remove Product -->

            <button onclick="deleteWishlistItem(${product.id})"
                    aria-label="Remove from wishlist"
                    class="text-gray-500 hover:text-primary">

                <i class="fa-solid fa-trash"></i>

            </button>

        </article>

    `).join("");
}

function deleteWishlistItem(id) {
    removeFromWishlist(id);

    renderWishlist();

    document.getElementById("wishlist-message").textContent =
        "Product removed from your wishlist.";
}

function addWishlistToCart(id) {
    addToCart(id);

    document.getElementById("wishlist-message").textContent =
        "Product successfully added to your cart!";
}

renderWishlist();