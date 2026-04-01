let minPrice = 0;
let maxPrice = 3000;
let selectedRatings = [];
let sortBy = 'name-asc';

function getSelectedRatings() {
    const checkboxes = document.querySelectorAll('input[name="rating"]:checked');
    return Array.from(checkboxes).map(cb => parseInt(cb.value));
}

function applyFilters() {
    selectedRatings = getSelectedRatings();
    displayProducts();
}

function updateRange() {
    const minSlider = document.getElementById('minRange');
    const maxSlider = document.getElementById('maxRange');
    const fill = document.getElementById('rangeFill');

    let minVal = parseInt(minSlider.value);
    let maxVal = parseInt(maxSlider.value);

    if (minVal > maxVal) {
        minSlider.value = maxVal;
        minVal = maxVal;
    }
    if (maxVal < minVal) {
        maxSlider.value = minVal;
        maxVal = minVal;
    }

    const percentMin = (minVal / 3000) * 100;
    const percentMax = (maxVal / 3000) * 100;

    fill.style.left = percentMin + '%';
    fill.style.width = (percentMax - percentMin) + '%';

    document.getElementById('minPriceLabel').textContent = '$' + minVal;
    document.getElementById('maxPriceLabel').textContent = '$' + maxVal;

    minPrice = minVal;
    maxPrice = maxVal;
    displayProducts();
}

function clearAllFilters() {
    document.querySelectorAll('input[name="rating"]').forEach(cb => cb.checked = false);
    document.getElementById('minRange').value = 0;
    document.getElementById('maxRange').value = 3000;
    document.getElementById('sortSelect').value = 'name-asc';
    selectedRatings = [];
    minPrice = 0;
    maxPrice = 3000;
    sortBy = 'name-asc';
    updateRange();
}

function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHtml = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHtml += '<span class="star star-full">★</span>';
    }
    
    if (hasHalfStar) {
        starsHtml += '<span class="star star-half-container"><span>★</span></span>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += '<span class="star star-empty">★</span>';
    }
    
    return starsHtml;
}

function filterAndSort() {
    let result = PRODUCTS.filter(p => {
        if (selectedRatings.length > 0) {
            const matchesRating = selectedRatings.some(r => p.rating >= r);
            if (!matchesRating) return false;
        }
        if (p.price < minPrice || p.price > maxPrice) return false;
        return true;
    });

    switch (sortBy) {
        case 'name-asc': result.sort((a, b) => a.name.localeCompare(b.name)); break;
        case 'name-desc': result.sort((a, b) => b.name.localeCompare(a.name)); break;
        case 'price-asc': result.sort((a, b) => a.price - b.price); break;
        case 'price-desc': result.sort((a, b) => b.price - a.price); break;
        case 'rating': result.sort((a, b) => b.rating - a.rating); break;
    }
    return result;
}

function displayProducts() {
    const grid = document.getElementById('productsGrid');
    const count = document.getElementById('productsCount');
    const filtered = filterAndSort();

    if (count) count.textContent = filtered.length + ' products';

    if (filtered.length === 0) {
        grid.innerHTML = '<div class="col-span-full text-center py-12 text-gray-500">No products found matching your filters.</div>';
        return;
    }

    grid.innerHTML = filtered.map(p => {
        const starsHtml = renderStars(p.rating);
        // Картинки из интернета для каждого товара
        const productImages = {
            1: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
            2: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=300&h=300&fit=crop",
            3: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
            4: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=300&fit=crop",
            5: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=300&fit=crop",
            6: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=300&fit=crop"
        };
        const imageUrl = productImages[p.id] || "https://placehold.co/300x300?text=📦";
        
        return `
            <div class="product-card bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-all cursor-pointer" onclick="location.href='product.html?id=${p.id}'">
                <div class="product-card__image h-48 bg-gray-100 overflow-hidden">
                    <img src="${imageUrl}" alt="${p.name}" class="w-full h-full object-cover transition-transform duration-300">
                </div>
                <div class="p-4">
                    <h3 class="font-semibold text-gray-900 text-base mb-2 line-clamp-1">${p.name}</h3>
                    <div class="flex items-center justify-between mb-3">
                        <div class="flex items-center gap-1">${starsHtml}<span class="text-xs text-gray-500 ml-1">(${p.rating})</span></div>
                        <div class="text-xs text-gray-400 uppercase">${p.category}</div>
                    </div>
                    <div class="text-xl font-bold text-blue-600">$${p.price.toFixed(2)}</div>
                </div>
            </div>
        `;
    }).join('');
}

document.addEventListener('DOMContentLoaded', function() {
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function(e) {
            sortBy = e.target.value;
            displayProducts();
        });
    }

    const clearBtn = document.getElementById('clearFilters');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearAllFilters);
    }

    const minRange = document.getElementById('minRange');
    const maxRange = document.getElementById('maxRange');
    if (minRange) minRange.addEventListener('input', updateRange);
    if (maxRange) maxRange.addEventListener('input', updateRange);

    document.querySelectorAll('input[name="rating"]').forEach(cb => {
        cb.addEventListener('change', applyFilters);
    });

    updateRange();
    displayProducts();
    if (typeof updateCartBadge === 'function') updateCartBadge();
});