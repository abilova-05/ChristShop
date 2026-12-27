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

function favoriteProduct(id) {
    toggleWishlist(id);

    if (getWishlist().includes(id)) {
        wishlistButton.classList.add("text-primary");

        productMessage.textContent =
            "Product added to your wishlist!";
    } else {
        wishlistButton.classList.remove("text-primary");

        productMessage.textContent =
            "Product removed from your wishlist!";
    }
}

if (wishlistButton) {
    const id = Number(wishlistButton.dataset.id);

    if (getWishlist().includes(id)) {
        wishlistButton.classList.add("text-primary");
    }
}