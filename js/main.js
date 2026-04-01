// Main JavaScript for TechStore

// Helper function to render stars
function renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="2"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>';
        } else if (i - 0.5 <= rating) {
            stars += '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="2"><path d="M12 18.338a2.1 2.1 0 0 0-.987.244L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679A.53.53 0 0 1 12 2"></path></svg>';
        } else {
            stars += '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" stroke-width="2"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>';
        }
    }
    return stars;
}

// Render products grid
function renderProducts(productsToRender = products) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    if (!productsToRender.length) {
        grid.innerHTML = '<div class="col-span-full text-center py-12"><p class="text-gray-500">No products found.</p></div>';
        return;
    }

    grid.innerHTML = productsToRender.map(product => `
        <div class="product-card group block overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-lg">
            <a href="product.html?id=${product.id}">
                <div class="aspect-square overflow-hidden bg-gray-100">
                    <img src="${product.image}" alt="${product.name}" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105">
                </div>
                <div class="p-4">
                    <h3 class="mb-2 line-clamp-2 font-medium">${product.name}</h3>
                    <div class="mb-3">
                        <div class="flex items-center gap-2">
                            <div class="flex items-center gap-0.5">${renderStars(product.rating)}</div>
                            <span class="text-sm text-gray-600">(${product.reviewCount})</span>
                        </div>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="font-bold text-lg text-blue-600">$${product.price}</span>
                        <span class="text-xs text-gray-500 uppercase">${product.category}</span>
                    </div>
                    ${product.originalPrice ? `<div class="mt-1"><span class="text-xs text-gray-400 line-through">$${product.originalPrice}</span></div>` : ''}
                </div>
            </a>
            <button onclick="addToCart(${product.id})" class="add-to-cart-btn mx-4 mb-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">Add to Cart</button>
        </div>
    `).join('');
}

// Render categories grid
function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    if (!grid) return;

    grid.innerHTML = categories.map(category => `
        <a href="products.html?category=${category.name.toLowerCase()}" class="group relative aspect-video overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-shadow">
            <img src="${category.image}" alt="${category.name}" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105">
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div class="text-white">
                    <h3 class="font-semibold text-xl mb-1">${category.name}</h3>
                    <p class="text-sm text-gray-200">${category.count} products</p>
                </div>
            </div>
        </a>
    `).join('');
}

// Render deals grid
function renderDeals() {
    const grid = document.getElementById('dealsGrid');
    if (!grid) return;

    grid.innerHTML = deals.map(product => `
        <div class="relative product-card">
            <div class="absolute -top-2 -right-2 z-10 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow-lg">Save ${product.discount}%</div>
            <a href="product.html?id=${product.id}" class="group block overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-lg">
                <div class="aspect-square overflow-hidden bg-gray-100">
                    <img src="${product.image}" alt="${product.name}" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105">
                </div>
                <div class="p-4">
                    <h3 class="mb-2 line-clamp-2 font-medium">${product.name}</h3>
                    <div class="mb-3">
                        <div class="flex items-center gap-2">
                            <div class="flex items-center gap-0.5">${renderStars(product.rating)}</div>
                            <span class="text-sm text-gray-600">(${product.reviewCount})</span>
                        </div>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="font-bold text-lg text-blue-600">$${product.price}</span>
                        <span class="text-xs text-gray-500 uppercase">${product.category}</span>
                    </div>
                    <div class="mt-1"><span class="text-xs text-gray-400 line-through">$${product.originalPrice}</span></div>
                </div>
            </a>
            <button onclick="addToCart(${product.id})" class="add-to-cart-btn mx-4 mb-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors w-[calc(100%-2rem)]">Add to Cart</button>
        </div>
    `).join('');
}

// Render single product detail
function renderProductDetail() {
    const container = document.getElementById('productContainer');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (!product) {
        container.innerHTML = '<div class="text-center py-12"><h1 class="text-2xl font-bold mb-4">Product Not Found</h1><a href="products.html" class="text-blue-600 hover:underline">Back to Shop</a></div>';
        return;
    }

    container.innerHTML = `
        <div class="mb-6">
            <a href="products.html" class="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600">← Back to Products</a>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <div class="aspect-square overflow-hidden rounded-lg bg-gray-100">
                <img src="${product.image}" alt="${product.name}" class="h-full w-full object-cover">
            </div>
            <div class="space-y-6">
                <div>
                    <h1 class="text-3xl font-bold mb-2">${product.name}</h1>
                    <div class="flex items-center gap-2 mb-4">
                        <div class="flex items-center gap-0.5">${renderStars(product.rating)}</div>
                        <span class="text-sm text-gray-600">(${product.reviewCount} reviews)</span>
                    </div>
                    <div class="flex items-baseline gap-2">
                        <span class="font-bold text-3xl text-blue-600">$${product.price}</span>
                        ${product.originalPrice ? `<span class="text-sm text-gray-400 line-through">$${product.originalPrice}</span>` : ''}
                        <span class="text-sm text-gray-600">Free shipping</span>
                    </div>
                </div>
                
                <div class="rounded-lg bg-blue-50 p-4">
                    <h3 class="font-semibold text-sm mb-2">Key Highlights</h3>
                    <ul class="space-y-1 text-sm">
                        ${Object.entries(product.specifications).map(([key, value]) => `
                            <li class="flex items-center gap-2">
                                <div class="h-1.5 w-1.5 rounded-full bg-blue-600"></div>
                                <span><span class="font-medium">${key}:</span> ${value}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
                
                <div>
                    <h2 class="text-xl font-semibold mb-2">Description</h2>
                    <p class="text-gray-700 leading-relaxed">${product.description}</p>
                </div>
                
                <div>
                    <label class="mb-2 block text-sm font-semibold">Quantity</label>
                    <div class="flex items-center gap-3">
                        <button onclick="updateQuantity(-1)" class="quantity-btn flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">-</button>
                        <span id="quantityDisplay" class="w-12 text-center font-semibold">1</span>
                        <button onclick="updateQuantity(1)" class="quantity-btn flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">+</button>
                    </div>
                </div>
                
                <button onclick="addToCartWithQuantity(${product.id})" class="add-to-cart-detail flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="8" cy="21" r="1"></circle>
                        <circle cx="19" cy="21" r="1"></circle>
                        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
                    </svg>
                    Add to Cart
                </button>
            </div>
        </div>
        
        <div>
            <h2 class="text-2xl font-bold mb-6">Related Products</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                ${products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3).map(related => `
                    <div class="product-card group block overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-lg">
                        <a href="product.html?id=${related.id}">
                            <div class="aspect-square overflow-hidden bg-gray-100">
                                <img src="${related.image}" alt="${related.name}" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105">
                            </div>
                            <div class="p-4">
                                <h3 class="mb-2 line-clamp-2 font-medium">${related.name}</h3>
                                <div class="flex items-center justify-between">
                                    <span class="font-bold text-lg text-blue-600">$${related.price}</span>
                                    <span class="text-xs text-gray-500 uppercase">${related.category}</span>
                                </div>
                            </div>
                        </a>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Quantity management
let currentQuantity = 1;

function updateQuantity(delta) {
    currentQuantity = Math.max(1, currentQuantity + delta);
    const display = document.getElementById('quantityDisplay');
    if (display) display.textContent = currentQuantity;
}

// Cart functions
function getCart() {
    const cart = localStorage.getItem('techstore_cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('techstore_cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartBadges = document.querySelectorAll('.cart-count');
    cartBadges.forEach(badge => {
        if (totalItems > 0) {
            badge.textContent = totalItems;
            badge.classList.remove('hidden');
            badge.classList.add('flex');
        } else {
            badge.classList.add('hidden');
            badge.classList.remove('flex');
        }
    });
}

function addToCart(productId) {
    addToCartWithQuantity(productId, 1);
}

function addToCartWithQuantity(productId, quantity = currentQuantity) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    saveCart(cart);
    
    // Show notification
    showNotification(`${product.name} added to cart!`);
    
    // Reset quantity if on product page
    currentQuantity = 1;
    const display = document.getElementById('quantityDisplay');
    if (display) display.textContent = '1';
}

function showNotification(message) {
    let notification = document.querySelector('.cart-notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.className = 'cart-notification fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 transition-opacity duration-300';
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.style.opacity = '1';
    
    setTimeout(() => {
        notification.style.opacity = '0';
    }, 2000);
}

// Sort products
function sortProducts(sortType) {
    let sorted = [...products];
    switch(sortType) {
        case 'price-asc':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        default:
            sorted = [...products];
    }
    renderProducts(sorted);
}

// Initialize page based on current URL
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    const path = window.location.pathname;
    
    if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
        renderCategories();
    } else if (path.includes('products.html')) {
        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => sortProducts(e.target.value));
        }
        renderProducts();
    } else if (path.includes('deals.html')) {
        renderDeals();
    } else if (path.includes('product.html')) {
        renderProductDetail();
    }
});