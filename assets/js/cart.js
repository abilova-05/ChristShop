function renderCart() {
    const container = document.getElementById("cart-items");
    const summary = document.getElementById("cart-summary");

    const cart = getCart().filter(item =>
        products.some(product => product.id === item.id)
    );

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-16">

                <i class="fa-solid fa-cart-shopping
                          text-6xl text-gray-300 mb-6"></i>

                <h2 class="text-3xl font-bold mb-4">
                    Your cart is empty
                </h2>

                <p class="text-gray-500 mb-8">
                    Discover our Christmas products.
                </p>

                <a href="shop.html"
                   class="inline-block bg-primary text-white
                          px-8 py-3 hover:bg-secondary">
                    CONTINUE SHOPPING
                </a>

            </div>
        `;

        summary.classList.add("hidden");
        return;
    }

    let total = 0;

    container.innerHTML = cart.map(item => {

        const product = products.find(
            product => product.id === item.id
        );

        const subtotal = product.price * item.quantity;

        total += subtotal;

        return `
            <article class="grid grid-cols-1 sm:grid-cols-2
                            lg:grid-cols-[100px_1fr_100px_140px_100px_40px]
                            items-center gap-5 border border-gray-200
                            p-5 mb-4 text-center lg:text-left">

                <a href="product-${product.id}.html">

                    <img src="${product.image}"
                         alt="${product.name}"
                         class="w-28 h-28 object-contain mx-auto">

                </a>

                <a href="product-${product.id}.html"
                   class="font-bold text-lg hover:text-primary">

                    ${product.name}
                    ${wrapLabel(item)}

                </a>

                <p>
                    $${product.price.toFixed(2)}
                </p>

                <div class="flex justify-center">

                    <div class="flex items-center border border-gray-300">

                        <button onclick="updateQuantity(${product.id}, -1)"
                                aria-label="Decrease quantity"
                                class="w-10 h-10 hover:bg-gray-100">
                            -
                        </button>

                        <span class="w-10 text-center">
                            ${item.quantity}
                        </span>

                        <button onclick="updateQuantity(${product.id}, 1)"
                                aria-label="Increase quantity"
                                class="w-10 h-10 hover:bg-gray-100">
                            +
                        </button>

                    </div>

                </div>

                <p class="font-bold text-primary">
                    $${subtotal.toFixed(2)}
                </p>

                <button onclick="deleteCartItem(${product.id})"
                        aria-label="Remove product"
                        class="text-gray-500 hover:text-primary">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </article>
        `;

    }).join("");

    document.getElementById("cart-subtotal").textContent =
        `$${total.toFixed(2)}`;

    document.getElementById("cart-total").textContent =
        `$${total.toFixed(2)}`;

    summary.classList.remove("hidden");
}

function updateQuantity(id, amount) {
    const cart = getCart();

    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity = Math.max(1, item.quantity + amount);

        saveCart(cart);

        renderCart();
    }
}

function deleteCartItem(id) {
    removeFromCart(id);

    renderCart();
}

renderCart();