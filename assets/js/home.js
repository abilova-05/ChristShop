// ==================== HERO SLIDER ====================

const heroSlider = document.querySelector(".hero-slider");

if (heroSlider) {
    const slides = [...heroSlider.querySelectorAll(".hero-slide")];
    const dots = [...heroSlider.querySelectorAll(".slider-dot")];
    const pauseButton = heroSlider.querySelector(".slider-pause");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let currentSlide = 0;
    let sliderInterval;
    let paused = false;
    let hovering = false;
    let touching = false;
    let startX = 0;
    let activePointerId = null;

    function showSlide(index) {
        if (!slides.length) return;
        currentSlide = (index + slides.length) % slides.length;

        // Move focus out of a slide before it becomes inert.
        if (slides.some((slide, i) => i !== currentSlide && slide.contains(document.activeElement))) {
            dots[currentSlide]?.focus();
        }

        slides.forEach((slide, i) => {
            const active = i === currentSlide;
            slide.classList.toggle("active", active);
            slide.inert = !active;
            slide.setAttribute("aria-hidden", String(!active));
        });

        dots.forEach((dot, i) => {
            const active = i === currentSlide;
            dot.classList.toggle("active", active);
            dot.setAttribute("aria-pressed", String(active));
        });
    }

    function stopSlider() {
        clearInterval(sliderInterval);
    }

    function startSlider() {
        stopSlider();
        if (slides.length > 1 && !paused && !hovering && !touching &&
            !reducedMotion.matches && !document.hidden &&
            !heroSlider.contains(document.activeElement)) {
            sliderInterval = setInterval(() => showSlide(currentSlide + 1), 7000);
        }
    }

    function selectSlide(index) {
        showSlide(index);
        startSlider();
    }

    function updatePauseButton() {
        if (!pauseButton) return;
        pauseButton.hidden = reducedMotion.matches || slides.length < 2;
        pauseButton.textContent = paused ? "▶" : "❚❚";
        const label = paused ? "Play slideshow" : "Pause slideshow";
        pauseButton.setAttribute("aria-label", label);
        pauseButton.title = label;
    }

    dots.forEach(dot => {
        dot.addEventListener("click", () => selectSlide(Number(dot.dataset.slide)));
    });

    pauseButton?.addEventListener("click", () => {
        paused = !paused;
        updatePauseButton();
        startSlider();
    });

    heroSlider.addEventListener("pointerenter", event => {
        if (event.pointerType === "mouse") {
            hovering = true;
            stopSlider();
        }
    });

    heroSlider.addEventListener("pointerleave", event => {
        if (event.pointerType === "mouse") {
            hovering = false;
            startSlider();
        }
    });

    heroSlider.addEventListener("pointerdown", event => {
        if (event.target.closest("button, a") || !event.isPrimary || event.button !== 0) return;
        startX = event.clientX;
        activePointerId = event.pointerId;
        touching = true;
        heroSlider.setPointerCapture(event.pointerId);
        stopSlider();
    });

    function endDrag(event, shouldNavigate) {
        if (!touching || event.pointerId !== activePointerId) return;
        const distance = event.clientX - startX;
        touching = false;
        activePointerId = null;
        if (heroSlider.hasPointerCapture(event.pointerId)) heroSlider.releasePointerCapture(event.pointerId);
        if (shouldNavigate && Math.abs(distance) > 60) {
            selectSlide(currentSlide + (distance < 0 ? 1 : -1));
        } else {
            startSlider();
        }
    }

    heroSlider.addEventListener("pointerup", event => endDrag(event, true));
    heroSlider.addEventListener("pointercancel", event => endDrag(event, false));
    heroSlider.addEventListener("lostpointercapture", event => endDrag(event, false));
    heroSlider.addEventListener("dragstart", event => event.preventDefault());

    heroSlider.addEventListener("keydown", event => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            selectSlide(currentSlide + (event.key === "ArrowRight" ? 1 : -1));
        }
    });

    heroSlider.addEventListener("focusin", stopSlider);
    heroSlider.addEventListener("focusout", () => setTimeout(startSlider, 0));
    document.addEventListener("visibilitychange", startSlider);
    reducedMotion.addEventListener("change", () => {
        updatePauseButton();
        startSlider();
    });

    showSlide(0);
    updatePauseButton();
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

                <div class="product-media relative overflow-hidden bg-gray-100">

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