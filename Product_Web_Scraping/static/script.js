const searchInput = document.getElementById("searchInput");
const platformSelect = document.getElementById("platformSelect");
const sortSelect = document.getElementById("sortSelect");
const searchBtn = document.getElementById("searchBtn");
const productGrid = document.getElementById("productGrid");
const statusBox = document.getElementById("status");
const comparison = document.getElementById("comparison");

function money(value) {
    return "₹" + Number(value).toLocaleString("en-IN");
}

function productCard(p) {
    return `
        <article class="product-card">
            <img src="${p.image}" alt="${p.name}"
                 onerror="this.src='https://via.placeholder.com/300x220?text=Product'">
            <div class="product-body">
                <span class="platform">${p.platform.toUpperCase()}</span>
                <h3>${p.name}</h3>
                <div class="price">${money(p.price)}</div>
                <div class="meta">
                    ⭐ ${p.rating} &nbsp; • &nbsp; ${Number(p.reviews).toLocaleString("en-IN")} reviews
                </div>
                <a class="view-btn" href="${p.link}" target="_blank" rel="noopener">
                    View Product
                </a>
            </div>
        </article>
    `;
}

async function loadProducts() {
    const q = encodeURIComponent(searchInput.value.trim());
    const platform = encodeURIComponent(platformSelect.value);
    const sort = encodeURIComponent(sortSelect.value);

    statusBox.textContent = "Loading products...";

    try {
        const response = await fetch(`/api/products?q=${q}&platform=${platform}&sort=${sort}`);
        const products = await response.json();

        if (!products.length) {
            productGrid.innerHTML = `<div class="empty">No products found. Try Laptop, iPhone or Headphones.</div>`;
            statusBox.textContent = "0 products found";
            comparison.innerHTML = "";
            return;
        }

        productGrid.innerHTML = products.map(productCard).join("");
        statusBox.textContent = `${products.length} product(s) found`;
        buildComparison(products);
    } catch (error) {
        productGrid.innerHTML = `<div class="empty">Unable to connect to Flask server.</div>`;
        statusBox.textContent = "Error loading products";
    }
}

function buildComparison(products) {
    const groups = {};

    products.forEach(p => {
        const key = p.name.toLowerCase();
        if (!groups[key]) groups[key] = [];
        groups[key].push(p);
    });

    const cards = Object.values(groups).filter(group => group.length >= 2);

    comparison.innerHTML = cards.length
        ? cards.map(group => {
            const sorted = [...group].sort((a, b) => Number(a.price) - Number(b.price));
            const lowest = sorted[0];

            return `
                <div class="compare-card">
                    <h3>${lowest.name}</h3>
                    ${group.map(p => `
                        <p>
                            <strong>${p.platform}</strong>:
                            ${money(p.price)}
                            ${p.platform === lowest.platform
                                ? '<span class="winner"> — Lowest price</span>' : ''}
                        </p>
                    `).join("")}
                </div>
            `;
        }).join("")
        : `<div class="compare-card"><p>Search a product available on both platforms to compare prices.</p></div>`;
}

searchBtn.addEventListener("click", loadProducts);
sortSelect.addEventListener("change", loadProducts);
platformSelect.addEventListener("change", loadProducts);

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") loadProducts();
});

loadProducts();
