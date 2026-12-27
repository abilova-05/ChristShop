// ==================== HEADER ====================

const header = document.getElementById("header");

if (header) {
    header.innerHTML = `
        <div class="max-w-6xl mx-auto px-5">

            <div class="grid grid-cols-1 lg:grid-cols-3 items-center
                        gap-6 py-8 border-b border-dashed border-gray-300">

                <!-- Social Media -->
                <div class="flex justify-center lg:justify-start
                            gap-6 text-gray-500">

                    <a href="#" aria-label="Facebook">
                        <i class="fa-brands fa-facebook-f"></i>
                    </a>

                    <a href="#" aria-label="Twitter">
                        <i class="fa-brands fa-twitter"></i>
                    </a>

                    <a href="#" aria-label="LinkedIn">
                        <i class="fa-brands fa-linkedin-in"></i>
                    </a>

                    <a href="#" aria-label="Instagram">
                        <i class="fa-brands fa-instagram"></i>
                    </a>

                    <a href="#" aria-label="Pinterest">
                        <i class="fa-brands fa-pinterest-p"></i>
                    </a>

                </div>

                <!-- Logo -->
                <a href="index.html" class="flex justify-center">
                    <img src="assets/images/logo.png"
                         alt="Christ Logo"
                         class="w-36">
                </a>

                <!-- Account and Shopping -->
                <div class="flex items-center justify-center
                            lg:justify-end gap-7 text-sm text-gray-500">

                    <span>MY ACCOUNT</span>

                    <!-- Wishlist Button -->
                    <button onclick="openShoppingPanel('wishlist')"
                            class="relative hover:text-primary transition"
                            aria-label="Open wishlist">

                        <i class="fa-regular fa-heart text-xl"></i>

                        <span id="wishlist-count"
                              class="shopping-count">
                            0
                        </span>

                    </button>

                    <!-- Cart Button -->
                    <button onclick="openShoppingPanel('cart')"
                            class="relative hover:text-primary transition"
                            aria-label="Open shopping cart">

                        <i class="fa-solid fa-cart-shopping text-xl"></i>

                        <span id="cart-count"
                              class="shopping-count">
                            0
                        </span>

                    </button>

                </div>

            </div>

            <!-- Navigation -->
            <nav class="relative flex items-center justify-between py-6">

                <button id="menu-toggle"
                        class="lg:hidden text-2xl text-gray-500"
                        aria-label="Toggle menu"
                        aria-expanded="false">

                    <i class="fa-solid fa-bars"></i>

                </button>

                <ul id="nav-menu"
                    class="hidden absolute top-full left-0 w-full
                           bg-white z-50 p-5 flex-col gap-5
                           lg:static lg:flex lg:flex-row
                           lg:justify-center lg:p-0
                           font-bold text-sm uppercase">

                    <li>
                        <a href="index.html"
                           class="hover:text-primary transition">
                            Home
                        </a>
                    </li>

                    <li>
                        <a href="shop.html"
                           class="hover:text-primary transition">
                            Shop
                        </a>
                    </li>

                    <li>
                        <a href="contact.html"
                           class="hover:text-primary transition">
                            Contact
                        </a>
                    </li>

                </ul>

                <a href="shop.html"
                   aria-label="Browse products"
                   class="text-gray-500 text-xl hover:text-primary">

                    <i class="fa-solid fa-magnifying-glass"></i>

                </a>

            </nav>

        </div>
    `;

    // Mobile Navigation

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("hidden");
        navMenu.classList.toggle("flex");

        const isOpen = !navMenu.classList.contains("hidden");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });

    // Active Navigation Link

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("#nav-menu a").forEach(link => {

        const href = link.getAttribute("href");

        if (
            href === currentPage ||
            (href === "shop.html" && currentPage.startsWith("product-"))
        ) {
            link.classList.add("text-primary");
        }
    });
}


// ==================== FOOTER ====================

const footer = document.getElementById("footer");

if (footer) {
    footer.innerHTML = `
        <div class="footer-section text-white py-16">

            <div class="max-w-6xl mx-auto px-5 text-center">

                <a href="index.html">
                    <img src="assets/images/footer-logo.png"
                         alt="Christ Logo"
                         class="w-36 mx-auto mb-6">
                </a>

                <p class="max-w-xl mx-auto text-gray-300 leading-relaxed">
                    Celebrate Christmas with beautiful gifts,
                    decorations and unforgettable moments.
                </p>

                <div class="flex justify-center flex-wrap gap-6 mt-8">

                    <a href="index.html"
                       class="hover:text-primary">Home</a>

                    <a href="shop.html"
                       class="hover:text-primary">Shop</a>

                    <a href="contact.html"
                       class="hover:text-primary">Contact</a>

                    <a href="wishlist.html"
                       class="hover:text-primary">Wishlist</a>

                    <a href="cart.html"
                       class="hover:text-primary">Cart</a>

                </div>

                <div class="flex justify-center gap-6 mt-8">

                    <i class="fa-brands fa-facebook-f"></i>
                    <i class="fa-brands fa-instagram"></i>
                    <i class="fa-brands fa-twitter"></i>
                    <i class="fa-brands fa-pinterest-p"></i>

                </div>

                <p class="border-t border-gray-600 mt-10 pt-6
                          text-sm text-gray-400">

                    &copy; ${new Date().getFullYear()} Christ.
                    All Rights Reserved.

                </p>

            </div>

        </div>
    `;
}


// ==================== SHOPPING PANEL ====================

let activePanel = "cart";

document.body.insertAdjacentHTML("beforeend", `

    <!-- Overlay -->
    <div id="shopping-overlay"
         class="shopping-overlay"
         onclick="closeShoppingPanel()">
    </div>

    <!-- Side Panel -->
    <aside id="shopping-panel"
           class="shopping-panel"
           role="dialog"
           aria-labelledby="panel-title"
           aria-hidden="true"
           inert>

        <!-- Panel Header -->
        <div class="flex items-center justify-between
                    border-b border-gray-200 p-6">

            <h2 id="panel-title"
                class="text-2xl font-bold">
                Shopping Cart
            </h2>

            <button id="panel-close"
                    onclick="closeShoppingPanel()"
                    aria-label="Close panel"
                    class="text-2xl hover:text-primary">

                <i class="fa-solid fa-xmark"></i>

            </button>

        </div>

        <!-- Panel Products -->
        <div id="panel-items"
             class="flex-1 overflow-y-auto p-5">
        </div>

        <!-- Panel Footer -->
        <div id="panel-footer"
             class="border-t border-gray-200 p-6">
        </div>

    </aside>

    <!-- Notification -->
    <div id="shopping-toast"
         role="status"
         class="shopping-toast">
    </div>

`);

let previousFocus = null;
let previousOverflow = "";


// ==================== OPEN PANEL ====================

function openShoppingPanel(type) {

    activePanel = type;

    renderShoppingPanel();

    const panel = document.getElementById("shopping-panel");

    if (!panel.classList.contains("active")) {
        previousFocus = document.activeElement;
        previousOverflow = document.body.style.overflow;
    }

    panel.inert = false;
    panel.setAttribute("aria-hidden", "false");
    panel.classList.add("active");

    document.getElementById("shopping-overlay")
        .classList.add("active");

    document.body.style.overflow = "hidden";

    document.getElementById("panel-close").focus();
}


// ==================== CLOSE PANEL ====================

function closeShoppingPanel() {

    const panel = document.getElementById("shopping-panel");

    if (!panel.classList.contains("active")) return;

    panel.classList.remove("active");

    if (previousFocus) {
        previousFocus.focus();
    }

    panel.inert = true;
    panel.setAttribute("aria-hidden", "true");

    document.getElementById("shopping-overlay")
        .classList.remove("active");

    document.body.style.overflow = previousOverflow;
}


// ==================== RENDER PANEL ====================

function renderShoppingPanel() {

    const title = document.getElementById("panel-title");
    const container = document.getElementById("panel-items");
    const panelFooter = document.getElementById("panel-footer");

    const isCart = activePanel === "cart";

    title.textContent = isCart
        ? "Shopping Cart"
        : "My Wishlist";

    const items = (
        isCart
            ? getCart()
            : getWishlist().map(id => ({
                id: id,
                quantity: 1
            }))
    ).filter(item =>
        products.some(product => product.id === item.id)
    );

    let total = 0;

    container.innerHTML = items.map(item => {

        const product = products.find(
            p => p.id === item.id
        );

        total += product.price * item.quantity;

        return `

            <article class="flex items-center gap-4
                            border-b border-gray-200 py-5">

                <!-- Product Image -->
                <a href="product-${product.id}.html">

                    <img src="${product.image}"
                         alt="${product.name}"
                         class="w-20 h-20 object-contain">

                </a>

                <!-- Product Information -->
                <div class="flex-1 min-w-0">

                    <a href="product-${product.id}.html"
                       class="font-bold hover:text-primary">

                        ${product.name}

                    </a>

                    <p class="text-primary mt-2">

                        ${isCart ? item.quantity + " × " : ""}
                        $${product.price.toFixed(2)}

                    </p>

                    ${!isCart ? `

                        <button onclick="addPanelProductToCart(${product.id})"
                                class="text-xs font-bold mt-3
                                       hover:text-primary">

                            <i class="fa-solid fa-cart-shopping mr-1"></i>

                            ADD TO CART

                        </button>

                    ` : ""}

                </div>

                <!-- Remove Button -->
                <button onclick="removePanelItem(${product.id})"
                        aria-label="Remove product"
                        class="text-gray-500 hover:text-primary">

                    <i class="fa-solid fa-xmark"></i>

                </button>

            </article>

        `;

    }).join("");

    // Empty Panel

    if (items.length === 0) {

        container.innerHTML = `

            <div class="text-center py-16">

                <i class="fa-solid ${isCart
                    ? "fa-cart-shopping"
                    : "fa-heart"} text-5xl text-gray-300 mb-5">
                </i>

                <p class="text-gray-500">
                    Your ${activePanel} is empty.
                </p>

            </div>

        `;
    }

    // Panel Footer

    panelFooter.innerHTML = `

        ${isCart ? `

            <div class="flex justify-between font-bold
                        text-lg mb-5">

                <span>Total:</span>

                <span class="text-primary">
                    $${total.toFixed(2)}
                </span>

            </div>

        ` : ""}

        <a href="${isCart ? "cart.html" : "wishlist.html"}"
           class="block text-center bg-primary text-white
                  py-4 font-bold hover:bg-secondary transition">

            ${isCart ? "VIEW CART" : "VIEW WISHLIST"}

        </a>

        <button onclick="closeShoppingPanel()"
                class="block w-full text-center
                       border border-gray-300 mt-3 py-3
                       hover:bg-gray-100 transition">

            CONTINUE SHOPPING

        </button>

    `;
}


// ==================== REMOVE PRODUCT ====================

function removePanelItem(id) {

    if (activePanel === "cart") {

        removeFromCart(id);

        if (typeof renderCart === "function") {
            renderCart();
        }

    } else {

        removeFromWishlist(id);

        if (typeof renderWishlist === "function") {
            renderWishlist();
        }

        if (typeof renderFeaturedProducts === "function") {
            renderFeaturedProducts();
        }

        if (typeof renderShopProducts === "function") {
            renderShopProducts();
        }

        if (typeof updateWishlistIcon === "function") {

            const button =
                document.getElementById("wishlist-button");

            if (button) {
                updateWishlistIcon(Number(button.dataset.id));
            }
        }
    }

    renderShoppingPanel();
}


// ==================== WISHLIST TO CART ====================

function addPanelProductToCart(id) {

    addToCart(id);

    if (typeof renderCart === "function") {
        renderCart();
    }

    renderShoppingPanel();
}


// ==================== TOAST NOTIFICATION ====================

let toastTimer;

function showToast(message) {

    const toast = document.getElementById("shopping-toast");

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("active");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("active");

    }, 2500);
}


// ==================== KEYBOARD EVENTS ====================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeShoppingPanel();
    }
});