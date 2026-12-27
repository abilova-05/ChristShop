// ==================== HERO SLIDER ====================

const heroSlider = document.querySelector(".hero-slider");
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".slider-dot");

let currentSlide = 0;
let sliderInterval;

let startX = 0;
let isDragging = false;
let activePointerId = null;


// Show Slide

function showSlide(index) {

    if (slides.length === 0) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {

        const isActive = i === currentSlide;

        slide.classList.toggle("active", isActive);
        slide.inert = !isActive;

        slide.setAttribute("aria-hidden", !isActive);

    });

    dots.forEach((dot, i) => {

        const isActive = i === currentSlide;

        dot.classList.toggle("active", isActive);

        dot.setAttribute("aria-pressed", isActive);

    });
}


// Next Slide

function nextSlide() {
    showSlide(currentSlide + 1);
}


// Previous Slide

function previousSlide() {
    showSlide(currentSlide - 1);
}


// Automatic Slider

function startSlider() {

    clearInterval(sliderInterval);

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion && slides.length > 1) {

        sliderInterval = setInterval(nextSlide, 7000);

    }
}


// Stop Slider

function stopSlider() {
    clearInterval(sliderInterval);
}


// ==================== SLIDER EVENTS ====================

if (heroSlider && slides.length > 0) {

    // Slider Dots

    dots.forEach(dot => {

        dot.addEventListener("click", () => {

            showSlide(Number(dot.dataset.slide));

            startSlider();

        });

    });


    // Mouse and Touch Drag

    heroSlider.addEventListener("pointerdown", event => {

        if (event.target.closest("button, a")) return;

        if (!event.isPrimary || event.button !== 0) return;

        startX = event.clientX;

        isDragging = true;

        activePointerId = event.pointerId;

        heroSlider.setPointerCapture(event.pointerId);

        stopSlider();

    });


    heroSlider.addEventListener("pointerup", event => {

        if (!isDragging) return;

        if (event.pointerId !== activePointerId) return;

        const distance = event.clientX - startX;

        if (distance < -60) {

            nextSlide();

        } else if (distance > 60) {

            previousSlide();

        }

        isDragging = false;

        activePointerId = null;

        if (heroSlider.hasPointerCapture(event.pointerId)) {

            heroSlider.releasePointerCapture(event.pointerId);

        }

        startSlider();

    });


    heroSlider.addEventListener("pointercancel", () => {

        isDragging = false;

        activePointerId = null;

        startSlider();

    });


    heroSlider.addEventListener("lostpointercapture", () => {

        if (!isDragging) return;

        isDragging = false;

        activePointerId = null;

        startSlider();

    });


    // Prevent Default Image Dragging

    heroSlider.addEventListener("dragstart", event => {

        event.preventDefault();

    });


    // Keyboard Navigation

    heroSlider.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") {

            event.preventDefault();

            nextSlide();

            startSlider();

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            previousSlide();

            startSlider();

        }

    });


    // Initialize Slider

    showSlide(0);

    startSlider();

}


// ==================== FEATURED PRODUCTS ====================

function renderFeaturedProducts() {

    const container = document.getElementById("featured-products");

    if (!container) return;

    const wishlist = getWishlist();

    container.innerHTML = products.map(product => {

        const isFavorite = wishlist.includes(product.id);

        return `

            <article class="product-card group text-center">

                <div class="relative overflow-hidden bg-gray-100">

                    <!-- Product Image -->

                    <a href="product-${product.id}.html">

                        <img src="${product.image}"
                             alt="${product.name}"
                             loading="lazy"
                             class="w-full aspect-square object-contain
                                    transition-transform duration-500
                                    group-hover:scale-105">

                    </a>


                    <!-- Product Actions -->

                    <div class="absolute bottom-4 left-0 right-0
                                flex justify-center gap-2
                                lg:opacity-0 lg:group-hover:opacity-100
                                lg:group-focus-within:opacity-100
                                transition-opacity duration-300">


                        <!-- Add to Cart -->

                        <button onclick="handleAddToCart(${product.id})"
                                aria-label="Add to cart"
                                title="Add to cart"
                                class="product-action">

                            <i class="fa-solid fa-cart-shopping"></i>

                        </button>


                        <!-- Wishlist -->

                        <button onclick="handleWishlist(${product.id})"
                                aria-label="${isFavorite
                                    ? "Remove from wishlist"
                                    : "Add to wishlist"}"
                                aria-pressed="${isFavorite}"
                                title="${isFavorite
                                    ? "Remove from wishlist"
                                    : "Add to wishlist"}"
                                class="product-action
                                       ${isFavorite ? "favorite-active" : ""}">

                            <i class="${isFavorite
                                ? "fa-solid fa-heart"
                                : "fa-regular fa-heart"}">
                            </i>

                        </button>


                        <!-- Product Details -->

                        <a href="product-${product.id}.html"
                           aria-label="View product details"
                           title="View details"
                           class="product-action">

                            <i class="fa-solid fa-eye"></i>

                        </a>

                    </div>

                </div>


                <!-- Product Information -->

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

        `;

    }).join("");

}


// ==================== ADD TO CART ====================

function handleAddToCart(productId) {

    addToCart(productId);

}


// ==================== TOGGLE WISHLIST ====================

function handleWishlist(productId) {

    toggleWishlist(productId);

    renderFeaturedProducts();

}


// Initialize Products

renderFeaturedProducts();


// ==================== NEWSLETTER ====================

const newsletterForm = document.getElementById("newsletter-form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const emailInput =
            document.getElementById("newsletter-email");

        const message =
            document.getElementById("newsletter-message");

        const email = emailInput.value.trim().toLowerCase();

        if (!email) return;

        const subscribers = JSON.parse(
            localStorage.getItem("newsletterSubscribers")
        ) || [];


        // Check Existing Email

        if (subscribers.includes(email)) {

            message.textContent =
                "This email is already registered in this browser.";

            message.style.color = "#d71920";

            return;

        }


        // Save Email

        subscribers.push(email);

        localStorage.setItem(
            "newsletterSubscribers",
            JSON.stringify(subscribers)
        );


        // Success Message

        message.textContent =
            "Thank you! Your email has been saved in this browser.";

        message.style.color = "green";

        newsletterForm.reset();

    });

}