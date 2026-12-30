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
    updateWishlistCount();
}

function addToCart(productId, quantity = 1, wrap) {
    const cart = getCart();

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {
        existingProduct.quantity += quantity;
        if (wrap) existingProduct.wrap = wrap;
    } else {
        cart.push({
            id: productId,
            quantity: quantity, wrap
        });
    }

    saveCart(cart);

    showToast("Product added to your cart!");
}

function removeFromCart(productId) {
    const cart = getCart().filter(
        item => item.id !== productId
    );

    saveCart(cart);

    showToast("Product removed from your cart.");
}

function addToWishlist(productId) {
    const wishlist = getWishlist();

    if (!wishlist.includes(productId)) {
        wishlist.push(productId);

        saveWishlist(wishlist);

        showToast("Product added to your wishlist!");
    }
}

function removeFromWishlist(productId) {
    const wishlist = getWishlist().filter(
        id => id !== productId
    );

    saveWishlist(wishlist);

    showToast("Product removed from your wishlist.");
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

function updateWishlistCount() {
    const wishlistCount =
        document.getElementById("wishlist-count");

    if (wishlistCount) {
        wishlistCount.textContent = getWishlist().length;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();
    updateWishlistCount();
});
function wrapLabel(item) {
    return ["Mint", "Olive", "Red", "Charcoal"].includes(item.wrap)
        ? `<small class="block">Gift wrap: ${item.wrap}</small>` : "";
}
