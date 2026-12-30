const detail = document.getElementById("detail");
const item = products.find(p => p.id === Number(detail.dataset.id));
const colors = ["Mint", "Olive", "Red", "Charcoal"];
const views = ["Full view", "Upper detail", "Lower detail"];
detail.innerHTML = `
    <section class="detail-grid">
        <div class="gallery">
            <div class="thumbs">
                <button aria-label="Previous view" id="previous">⌃</button>
                ${views.map((v,i) => `<button aria-label="${v}" data-view="${i}"><img src="${item.image}" alt=""></button>`).join("")}
                <button aria-label="Next view" id="next">⌄</button>
            </div>
            <div class="preview"><img src="${item.image}" alt="${item.name}"></div>
        </div>
        <div class="info">
            <h1>${item.name}</h1>
            <p class="stars" aria-label="Sample rating: 5 out of 5">★★★★★</p>
            <strong>$${item.price.toFixed(2)}</strong>
            <p>${item.description}</p>
            <fieldset><legend>Select gift wrap color</legend>
                ${colors.map((name,i) => `<input type="radio" name="wrap" value="${name}" aria-label="${name}" title="${name}" ${i===0?"checked":""}>`).join("")}
            </fieldset>
            <div class="flex flex-wrap gap-4">
                <div class="stepper">
                    <button onclick="changeQuantity(-1)" aria-label="Decrease quantity">−</button>
                    <input id="quantity" type="number" min="1" max="99" value="1" aria-label="Quantity">
                    <button onclick="changeQuantity(1)" aria-label="Increase quantity">+</button>
                </div>
                <button class="green" onclick="addProduct(${item.id})">Add to cart</button>
            </div>
            <div class="tools flex flex-wrap gap-5">
                <a href="mailto:?subject=${encodeURIComponent(item.name)}&body=${encodeURIComponent(location.href)}">Email to a friend</a>
                <button id="wishlist-button" data-id="${item.id}" onclick="favoriteProduct(${item.id})"><i></i> Wishlist</button>
                <button onclick="window.print()">Print</button>
                <button id="share">Share</button>
            </div>
            <p id="product-message" role="status"></p>
        </div>
    </section>
    <section class="tabs">
        <div class="flex flex-wrap gap-5">
            <button>More info</button><button>Data sheet</button><button>Reviews</button>
        </div>
        <p>${item.description} Choose a gift wrap color and quantity before adding it to your basket.</p>
        <p hidden>Item CH-00${item.id} · Christmas collection · Sold individually</p>
        <p hidden>No written reviews yet.</p>
    </section>`;

const thumbs = detail.querySelectorAll("[data-view]");
let selected = 0;
function showView(i) {
    selected = (i + views.length) % views.length;
    detail.querySelector(".preview").dataset.zoom = selected;
    thumbs.forEach((btn,n) => btn.setAttribute("aria-pressed", String(n === selected)));
}
thumbs.forEach((btn,i) => btn.onclick = () => showView(i));
document.getElementById("previous").onclick = () => showView(selected-1);
document.getElementById("next").onclick = () => showView(selected+1);
showView(0);

const tabs = detail.querySelectorAll(".tabs button");
const sections = detail.querySelectorAll(".tabs p");
tabs.forEach((button,i) => button.onclick = () => {
    sections.forEach((section,n) => {
        section.hidden = i !== n;
        tabs[n].setAttribute("aria-pressed", String(i === n));
    });
});
tabs[0].click();
document.getElementById("share").onclick = async () => {
    try {
        if (navigator.share) await navigator.share({title:item.name,url:location.href});
        else {
            await navigator.clipboard.writeText(location.href);
            productMessage.textContent = "Link copied.";
        }
    } catch (error) {
        if (error.name !== "AbortError") productMessage.textContent = location.href;
    }
};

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

    addToCart(id, quantity, detail.querySelector("input[name=wrap]:checked").value);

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