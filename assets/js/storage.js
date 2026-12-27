function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function getWishlist() {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function saveWishlist(wishlist) {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

function addToCart(productId, quantity = 1) {
    const cart = getCart();

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            quantity: quantity
        });
    }

    saveCart(cart);
}

function removeFromCart(productId) {
    const cart = getCart().filter(
        item => item.id !== productId
    );

    saveCart(cart);
}

function addToWishlist(productId) {
    const wishlist = getWishlist();

    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        saveWishlist(wishlist);
    }
}

function removeFromWishlist(productId) {
    const wishlist = getWishlist().filter(
        id => id !== productId
    );

    saveWishlist(wishlist);
}

function toggleWishlist(productId) {
    if (getWishlist().includes(productId)) {
        removeFromWishlist(productId);
    } else {
        addToWishlist(productId);
    }
}

function updateCartCount() {
    const cartCount = document.getElementById("cart-count");

    const total = getCart().reduce(
        (sum, item) => sum + item.quantity, 0
    );

    if (cartCount) {
        cartCount.textContent = total;
    }
}

document.addEventListener("DOMContentLoaded", updateCartCount);