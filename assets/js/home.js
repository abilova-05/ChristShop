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

function renderFeaturedProducts() {
    renderCards(document.getElementById("featured-products"));
}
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
// Use local artwork first, then the corresponding demo photo.
document.querySelectorAll("[data-photo]").forEach(img => {
    function fallback() {
        img.onerror = () => {
            img.onerror = null;
            img.src = "assets/images/page-banner.jpg";
        };
        img.src = "https://htmldemo.net/christ/christ/img/" + img.dataset.photo + ".jpg";
    }
    img.onerror = fallback;
    if (img.complete && !img.naturalWidth) fallback();
});

const reviews = document.querySelector(".reviews");
const quotes = reviews.querySelectorAll("figure");
const controls = reviews.querySelectorAll("button");
let currentReview = 0;
let reviewTimer;
function changeReview(index) {
    currentReview = (index + quotes.length) % quotes.length;
    quotes.forEach((quote, i) => {
        quote.hidden = i !== currentReview;
        controls[i].classList.toggle("active", !quote.hidden);
        controls[i].setAttribute("aria-pressed", String(!quote.hidden));
    });
    clearInterval(reviewTimer);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !document.hidden &&
        !reviews.matches(":focus-within, :hover")) {
        reviewTimer = setInterval(() => changeReview(currentReview + 1), 6000);
    }
}
controls.forEach((btn, i) => btn.onclick = () => changeReview(i));
reviews.onmouseenter = reviews.onfocusin = () => clearInterval(reviewTimer);
reviews.onmouseleave = reviews.onfocusout = () => setTimeout(() => changeReview(currentReview), 0);
document.addEventListener("visibilitychange", () => changeReview(currentReview));
let origin;
reviews.ontouchstart = e => origin = e.touches[0].clientX;
reviews.ontouchend = e => {
    const delta = origin - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) changeReview(currentReview + Math.sign(delta));
};
changeReview(0);
