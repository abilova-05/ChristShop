const quantityInput = document.getElementById("quantity");
const productMessage = document.getElementById("product-message");
const wishlistButton = document.getElementById("wishlist-button");

function getQuantity() {
    let quantity = parseInt(quantityInput.value);

    if (isNaN(quantity) || quantity < 1) {
        quantity = 1;
    }

    if (quantity > 99) {
        quantity = 99;
    }

    return quantity;
}

function changeQuantity(amount) {
    let quantity = getQuantity() + amount;

    if (quantity < 1) {
        quantity = 1;
    }

    if (quantity > 99) {
        quantity = 99;
    }

    quantityInput.value = quantity;
}

function addProduct(id) {
    const quantity = getQuantity();

    quantityInput.value = quantity;

    addToCart(id, quantity);

    productMessage.textContent =
        "Product successfully added to your cart!";
}

function updateWishlistIcon(id) {
    const icon = wishlistButton.querySelector("i");

    if (getWishlist().includes(id)) {
        icon.className = "fa-solid fa-heart text-primary";
        wishlistButton.setAttribute("aria-pressed", "true");
    } else {
        icon.className = "fa-regular fa-heart";
        wishlistButton.setAttribute("aria-pressed", "false");
    }
}

function favoriteProduct(id) {
    toggleWishlist(id);

    updateWishlistIcon(id);

    if (getWishlist().includes(id)) {
        productMessage.textContent =
            "Product added to your wishlist!";
    } else {
        productMessage.textContent =
            "Product removed from your wishlist!";
    }
}

if (wishlistButton) {
    const id = Number(wishlistButton.dataset.id);

    updateWishlistIcon(id);
}