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
                            lg:justify-end gap-5 text-sm text-gray-500">

                    <span>MY ACCOUNT</span>

                    <a href="wishlist.html"
                       class="hover:text-primary">
                        WISHLIST
                    </a>

                    <a href="cart.html"
                       class="relative hover:text-primary"
                       aria-label="Shopping cart">

                        <i class="fa-solid fa-cart-shopping text-lg"></i>

                        <span id="cart-count"
                              class="absolute -top-3 -right-3 text-xs">
                            0
                        </span>

                    </a>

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
                        <a href="index.html">Home</a>
                    </li>

                    <li>
                        <a href="shop.html">Shop</a>
                    </li>

                    <li>
                        <a href="contact.html">Contact</a>
                    </li>

                </ul>

                <a href="shop.html"
                   aria-label="Browse products"
                   class="text-gray-500 text-xl">

                    <i class="fa-solid fa-magnifying-glass"></i>

                </a>

            </nav>

        </div>
    `;

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("hidden");
        navMenu.classList.toggle("flex");

        menuToggle.setAttribute(
            "aria-expanded",
            !navMenu.classList.contains("hidden")
        );
    });

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("#nav-menu a").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("text-primary");
        }
    });
}


// Footer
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

                    <a href="index.html">Home</a>
                    <a href="shop.html">Shop</a>
                    <a href="contact.html">Contact</a>
                    <a href="wishlist.html">Wishlist</a>
                    <a href="cart.html">Cart</a>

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