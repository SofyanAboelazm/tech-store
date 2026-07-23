/* -----------------------------------------------------------
   KINETIC TECH - High-End Hardware & Electronics Store
----------------------------------------------------------- */

// 1. Products Database with High-Res Tech Photography
const PRODUCTS = [
    {
        id: "kinetic-01",
        title: "KINETIC ANC Studio Wireless Headphones",
        category: "audio",
        categoryName: "HEADPHONES",
        price: 340,
        oldPrice: 420,
        rating: 4.9,
        reviewsCount: 165,
        badge: "BESTSELLER",
        description: "Over-ear planar magnetic wireless headphones featuring 45dB hybrid Active Noise Cancellation and memory foam ear cushions.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        colors: ["Space Gray", "Silver Aluminum", "Matte Obsidian"]
    },
    {
        id: "kinetic-02",
        title: "KINETIC Ultra Watch Titanium 49mm",
        category: "wearables",
        categoryName: "SMARTWATCHES",
        price: 520,
        oldPrice: 650,
        rating: 5.0,
        reviewsCount: 204,
        badge: "TITANIUM CASE",
        description: "Aerospace-grade titanium smartwatch featuring 2000-nit sapphire AMOLED screen, dual-frequency GPS, and ECG monitors.",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
        colors: ["Titanium Black", "Titanium Silver with Orange Band"]
    },
    {
        id: "kinetic-03",
        title: "KINETIC Spatial Pulse 360 Speaker",
        category: "speakers",
        categoryName: "SPEAKERS",
        price: 240,
        oldPrice: 290,
        rating: 4.8,
        reviewsCount: 87,
        badge: "360 SPATIAL AUDIO",
        description: "Portable 60W waterproof speaker featuring immersive ambient RGB light halos and 24-hour continuous battery life.",
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
        colors: ["Space Gray", "Silver Anodized"]
    },
    {
        id: "kinetic-04",
        title: "KINETIC 3-in-1 MagDock Fast Charger",
        category: "chargers",
        categoryName: "CHARGING DOCKS",
        price: 110,
        oldPrice: 140,
        rating: 4.7,
        reviewsCount: 130,
        badge: "15W FAST CHARGE",
        description: "Magnetic wireless charging station designed to fast-charge your phone, watch, and earbuds simultaneously.",
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80",
        colors: ["Silver Aluminum", "Matte Black"]
    },
    {
        id: "kinetic-05",
        title: "KINETIC Air Pods Crystal TWS Earbuds",
        category: "audio",
        categoryName: "HEADPHONES",
        price: 190,
        oldPrice: 240,
        rating: 4.9,
        reviewsCount: 310,
        badge: "TRANSPARENT CASE",
        description: "Clear-casing TWS earbuds with spatial audio head-tracking, touch controls, and wireless charging case.",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
        colors: ["Crystal White", "Smoke Black"]
    },
    {
        id: "kinetic-06",
        title: "KINETIC Steel Horizon Smartwatch 45mm",
        category: "wearables",
        categoryName: "SMARTWATCHES",
        price: 380,
        oldPrice: 450,
        rating: 4.8,
        reviewsCount: 78,
        badge: "CLASSIC STEEL",
        description: "Stainless steel hybrid smart timepiece featuring always-on retina display, heart rate tracking, and contactless NFC pay.",
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
        colors: ["Stainless Silver", "Space Black"]
    },
    {
        id: "kinetic-07",
        title: "KINETIC Soundbar Cinema Atmos 5.1",
        category: "speakers",
        categoryName: "SPEAKERS",
        price: 680,
        oldPrice: 820,
        rating: 5.0,
        reviewsCount: 45,
        badge: "DOLBY ATMOS",
        description: "Ultra-slim television soundbar featuring 9 high-excursion acoustic drivers and wireless subwoofer.",
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
        colors: ["Anodized Black"]
    },
    {
        id: "kinetic-08",
        title: "KINETIC PowerBank 25,000mAh 100W PD",
        category: "chargers",
        categoryName: "CHARGING DOCKS",
        price: 140,
        oldPrice: 175,
        rating: 4.9,
        reviewsCount: 198,
        badge: "100W LAPTOP CHARGE",
        description: "High-capacity power bank equipped with real-time OLED telemetry display and dual USB-C 100W Power Delivery ports.",
        image: "https://images.unsplash.com/photo-1609592424109-dd9892f1b177?auto=format&fit=crop&w=800&q=80",
        colors: ["Titanium Gray", "Matte Black"]
    }
];

// App State
let cart = JSON.parse(localStorage.getItem('KINETIC_CART')) || [];
let orders = JSON.parse(localStorage.getItem('KINETIC_ORDERS')) || [];
let appliedDiscount = 0;
let currentFilter = 'all';
let currentSort = 'featured';
let searchQuery = '';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const resultsCount = document.getElementById('resultsCount');
const filterPills = document.querySelectorAll('.pill');
const navLinks = document.querySelectorAll('.nav-links .nav-link');
const sortSelect = document.getElementById('sortSelect');
const searchInput = document.getElementById('searchInput');

const cartBadge = document.getElementById('cartBadge');
const cartDrawerCount = document.getElementById('cartDrawerCount');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const subtotalPriceEl = document.getElementById('subtotalPrice');
const totalPriceEl = document.getElementById('totalPrice');
const discountRow = document.getElementById('discountRow');
const discountAmountEl = document.getElementById('discountAmount');

const cartDrawer = document.getElementById('cartDrawer');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const closeCartOverlay = document.getElementById('closeCartOverlay');

const productModal = document.getElementById('productModal');
const modalProductContent = document.getElementById('modalProductContent');
const closeModalBtn = document.getElementById('closeModalBtn');
const closeModalOverlay = document.getElementById('closeModalOverlay');

const checkoutModal = document.getElementById('checkoutModal');
const proceedCheckoutBtn = document.getElementById('proceedCheckoutBtn');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const closeCheckoutOverlay = document.getElementById('closeCheckoutOverlay');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutTotalEl = document.getElementById('checkoutTotal');

const successModal = document.getElementById('successModal');
const finishOrderBtn = document.getElementById('finishOrderBtn');
const successOrderId = document.getElementById('successOrderId');

const ordersModal = document.getElementById('ordersModal');
const openOrdersBtn = document.getElementById('openOrdersBtn');
const closeOrdersBtn = document.getElementById('closeOrdersBtn');
const closeOrdersOverlay = document.getElementById('closeOrdersOverlay');
const ordersListContainer = document.getElementById('ordersListContainer');
const ordersBadge = document.getElementById('ordersBadge');

// App Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    updateOrdersBadge();
    setupEventListeners();
});

// Render Grid
function renderProducts() {
    let filtered = PRODUCTS.filter(item => {
        const matchesCat = currentFilter === 'all' || item.category === currentFilter;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              item.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
    });

    if (currentSort === 'price-low') filtered.sort((a, b) => a.price - b.price);
    else if (currentSort === 'price-high') filtered.sort((a, b) => b.price - a.price);
    else if (currentSort === 'rating') filtered.sort((a, b) => b.rating - a.rating);

    resultsCount.textContent = `Showing ${filtered.length} Hardware Innovations`;

    if (filtered.length === 0) {
        productsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);"><h3>No hardware items match your search.</h3></div>`;
        return;
    }

    productsGrid.innerHTML = filtered.map(item => `
        <div class="product-card">
            ${item.badge ? `<span class="card-badge">${item.badge}</span>` : ''}
            <div class="product-img-wrapper">
                <img src="${item.image}" alt="${item.title}">
                <button class="quick-view-btn" onclick="openProductModal('${item.id}')">HARDWARE SPECS</button>
            </div>
            <div class="product-info">
                <span class="product-category">${item.categoryName}</span>
                <h3 class="product-title">${item.title}</h3>
                <div class="product-bottom">
                    <div>
                        <span class="price-current">$${item.price}</span>
                        ${item.oldPrice ? `<span class="price-old">$${item.oldPrice}</span>` : ''}
                    </div>
                    <button class="add-cart-btn" onclick="addToCart('${item.id}')" title="Add to Bag">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterByCategory(cat) {
    currentFilter = cat;
    filterPills.forEach(p => {
        if (p.dataset.filter === cat) p.classList.add('active');
        else p.classList.remove('active');
    });
    renderProducts();
}

// Cart Logic
function addToCart(productId, selectedColor = null) {
    const item = PRODUCTS.find(p => p.id === productId);
    if (!item) return;

    const color = selectedColor || item.colors[0];
    const existingIndex = cart.findIndex(i => i.id === productId && i.color === color);

    if (existingIndex > -1) {
        cart[existingIndex].qty += 1;
    } else {
        cart.push({
            id: item.id,
            title: item.title,
            price: item.price,
            color: color,
            image: item.image,
            qty: 1
        });
    }

    saveCart();
    updateCartUI();
    openCartDrawer();
}

function updateCartQty(idx, delta) {
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('KINETIC_CART', JSON.stringify(cart));
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    cartBadge.textContent = totalItems;
    cartDrawerCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin:auto;">Your hardware bag is empty.</p>`;
        subtotalPriceEl.textContent = '$0.00';
        totalPriceEl.textContent = '$0.00';
        proceedCheckoutBtn.disabled = true;
        proceedCheckoutBtn.style.opacity = '0.5';
        return;
    }

    proceedCheckoutBtn.disabled = false;
    proceedCheckoutBtn.style.opacity = '1';

    cartItemsContainer.innerHTML = cart.map((item, idx) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div style="font-size:0.8rem; color:var(--cyan-primary);">${item.color}</div>
                <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateCartQty(${idx}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateCartQty(${idx}, 1)">+</button>
                </div>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    const discountVal = subtotal * appliedDiscount;
    const finalTotal = subtotal - discountVal;

    subtotalPriceEl.textContent = `$${subtotal.toFixed(2)}`;
    if (appliedDiscount > 0) {
        discountRow.style.display = 'flex';
        discountAmountEl.textContent = `-$${discountVal.toFixed(2)}`;
    } else {
        discountRow.style.display = 'none';
    }
    totalPriceEl.textContent = `$${finalTotal.toFixed(2)}`;
    checkoutTotalEl.textContent = `$${finalTotal.toFixed(2)}`;
}

// Modal Logic
function openProductModal(productId) {
    const item = PRODUCTS.find(p => p.id === productId);
    if (!item) return;

    modalProductContent.innerHTML = `
        <div class="modal-img-wrapper">
            <img src="${item.image}" alt="${item.title}">
        </div>
        <div>
            <span class="product-category">${item.categoryName}</span>
            <h2 class="cyan-heading">${item.title}</h2>
            <div style="font-size:1.5rem; font-family:var(--font-heading); color:#fff; margin-bottom:15px;">
                $${item.price} ${item.oldPrice ? `<span class="price-old">$${item.oldPrice}</span>` : ''}
            </div>
            <p style="color:var(--text-muted); font-size:0.95rem; margin-bottom:20px;">${item.description}</p>

            <div style="margin:25px 0;">
                <label style="display:block; font-family:var(--font-heading); font-size:1.05rem; color:var(--cyan-primary); margin-bottom:10px;">SELECT HARDWARE FINISH:</label>
                <div style="display:flex; gap:8px; flex-wrap:wrap;" id="modalColorOptions">
                    ${item.colors.map((c, idx) => `
                        <button class="pill ${idx === 0 ? 'active' : ''}" onclick="selectModalColor(this, '${c}')">${c}</button>
                    `).join('')}
                </div>
            </div>

            <button class="btn btn-cyan btn-block" onclick="addToCart('${item.id}', window.currentSelectedColor || '${item.colors[0]}'); closeProductModal();">
                ADD HARDWARE TO BAG ⚡
            </button>
        </div>
    `;
    window.currentSelectedColor = item.colors[0];
    productModal.classList.add('active');
}

function selectModalColor(btn, color) {
    document.querySelectorAll('#modalColorOptions .pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    window.currentSelectedColor = color;
}

function closeProductModal() { productModal.classList.remove('active'); }
function openCartDrawer() { cartDrawer.classList.add('active'); }
function closeCartDrawer() { cartDrawer.classList.remove('active'); }

// Checkout
function handleCheckoutSubmit(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const finalTotal = subtotal - (subtotal * appliedDiscount);
    const orderId = '#KINETIC-' + Math.floor(10000 + Math.random() * 90000);

    const newOrder = {
        id: orderId,
        date: new Date().toLocaleDateString(),
        customerName: document.getElementById('custName').value,
        email: document.getElementById('custEmail').value,
        items: [...cart],
        total: finalTotal,
        status: 'Preparing Insured Express Shipment'
    };

    orders.unshift(newOrder);
    localStorage.setItem('KINETIC_ORDERS', JSON.stringify(orders));
    updateOrdersBadge();

    cart = [];
    appliedDiscount = 0;
    saveCart();
    updateCartUI();

    checkoutModal.classList.remove('active');
    successOrderId.textContent = orderId;
    successModal.classList.add('active');
}

function updateOrdersBadge() { ordersBadge.textContent = orders.length; }

function renderOrdersList() {
    if (orders.length === 0) {
        ordersListContainer.innerHTML = `<p style="color:var(--text-muted); text-align:center;">No past hardware orders found.</p>`;
        return;
    }

    ordersListContainer.innerHTML = orders.map(order => `
        <div style="background:var(--bg-main); border:1px solid var(--border-cyan); padding:16px; margin-bottom:12px;">
            <div style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-cyan); padding-bottom:8px; margin-bottom:10px; font-size:0.85rem;">
                <span>Ref: <strong>${order.id}</strong></span>
                <span>Date: ${order.date}</span>
                <span style="color:var(--cyan-primary); font-weight:700;">${order.status}</span>
            </div>
            <div style="font-size:0.9rem; margin-bottom:8px;">
                <strong>Items:</strong> ${order.items.map(i => `${i.title} (${i.color})`).join(', ')}
            </div>
            <div style="font-size:1.1rem; font-family:var(--font-heading); color:#fff;">
                Total: $${order.total.toFixed(2)}
            </div>
        </div>
    `).join('');
}

// Event Listeners
function setupEventListeners() {
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentFilter = pill.dataset.filter;
            renderProducts();
        });
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            filterByCategory(link.dataset.cat);
        });
    });

    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    openCartBtn.addEventListener('click', openCartDrawer);
    closeCartBtn.addEventListener('click', closeCartDrawer);
    closeCartOverlay.addEventListener('click', closeCartDrawer);

    document.getElementById('applyCouponBtn').addEventListener('click', () => {
        const val = document.getElementById('couponInput').value.trim();
        if (val.toUpperCase() === 'KINETIC10') {
            appliedDiscount = 0.10;
            alert('Hardware promo code applied! 10% discount activated ⚡');
        } else {
            alert('Invalid code. Try: KINETIC10');
        }
        updateCartUI();
    });

    proceedCheckoutBtn.addEventListener('click', () => {
        closeCartDrawer();
        checkoutModal.classList.add('active');
    });
    closeCheckoutBtn.addEventListener('click', () => checkoutModal.classList.remove('active'));
    closeCheckoutOverlay.addEventListener('click', () => checkoutModal.classList.remove('active'));
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);

    closeModalBtn.addEventListener('click', closeProductModal);
    closeModalOverlay.addEventListener('click', closeProductModal);

    openOrdersBtn.addEventListener('click', () => {
        renderOrdersList();
        ordersModal.classList.add('active');
    });
    closeOrdersBtn.addEventListener('click', () => ordersModal.classList.remove('active'));
    closeOrdersOverlay.addEventListener('click', () => ordersModal.classList.remove('active'));
    finishOrderBtn.addEventListener('click', () => successModal.classList.remove('active'));

    document.getElementById('footerCartLink')?.addEventListener('click', (e) => { e.preventDefault(); openCartDrawer(); });
}
