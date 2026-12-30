function renderCards(container) {
    const saved = getWishlist();
    container.innerHTML = products.map(p => `
        <article class="gift">
            <div class="relative overflow-hidden">
                <a href="product-${p.id}.html"><img loading="lazy" src="${p.image}" alt="${p.name}"></a>
                <button class="heart" aria-label="Wishlist: ${p.name}" aria-pressed="${saved.includes(p.id)}"
                    onclick="toggleWishlist(${p.id}); this.setAttribute('aria-pressed', getWishlist().includes(${p.id})); this.firstElementChild.textContent = getWishlist().includes(${p.id}) ? '♥' : '♡'">
                    <span aria-hidden="true">${saved.includes(p.id) ? "♥" : "♡"}</span>
                </button>
                ${[1,4].includes(p.id) ? '<span class="new-tag">New</span>' : ""}
            </div>
            <h3><a href="product-${p.id}.html">${p.name}</a></h3>
            <a href="shop.html">Catalog</a>
            <div class="price-row"><strong>$${p.price.toFixed(2)}</strong>
                <button onclick="addToCart(${p.id})">Add to cart</button>
            </div>
        </article>`).join("");
}
