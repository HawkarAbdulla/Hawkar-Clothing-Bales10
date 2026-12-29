const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = u => /^(https:\/\/|data:image\/)/i.test(String(u || '')) ? esc(u) : '';
// Must match the verified administrator email in firestore.rules and storage.rules.
const ADMIN_EMAIL = 'hawkarabdulla2000@gmail.com';
const catAlias = { coat: 'jacket', hoodie: 'tops', shirt: 'tops' };
const catKey = c => catAlias[c] || c;
document.addEventListener('error', e => {
    const t = e.target;
    if (t && t.tagName === 'IMG' && !t.dataset.fb) { t.dataset.fb = '1'; handleImgError(t, 'جل و بەرگی هاوکار'); }
}, true);

// ==================== FIREBASE FIRESTORE REAL-TIME SYNC ====================
const firebaseConfig = {
  apiKey: "AIzaSyBf7aZmzhRNaQCn8TtbBG0fC-U3kYq1CK8",
  authDomain: "hawkar-bales.firebaseapp.com",
  projectId: "hawkar-bales",
  storageBucket: "hawkar-bales.firebasestorage.app",
  messagingSenderId: "544398781838",
  appId: "1:544398781838:web:7fc736aa3106b82badc8df",
  measurementId: "G-6YNP5H991R"
};

let db = null;
let auth = null;
let currentAdminUser = null;
let productsState = 'loading';

try {
    if (typeof firebase !== 'undefined') {
        firebase.initializeApp(firebaseConfig);
        db = firebase.firestore();
        auth = firebase.auth();
    }
} catch (e) {
    console.error("Firebase init error:", e);
}

function initFirebaseRealtimeSync() {
    if (!db) { productsState = 'error'; renderProducts(); return; }

    db.collection("products").onSnapshot({ includeMetadataChanges: true }, (snapshot) => {
        const fromServer = !snapshot.metadata.fromCache;
        // An empty cache (offline / still connecting) is not an empty store.
        if (snapshot.empty && !fromServer) return;
        if (fromServer) productsState = 'ready';

        const cloudList = [];
        snapshot.forEach((doc) => {
            const d = doc.data();
            if (d && d.id) {
                if (d.categoryLabel) categoryLabels[d.category] = d.categoryLabel;
                cloudList.push(d);
            }
        });

        // Sort newest / highest ID first
        cloudList.sort((a, b) => Number(b.id) - Number(a.id));

        products.length = 0;
        cloudList.forEach((item) => products.push(item));

        // Keep cart in sync with live products and remove sold items
        let savedIds = [];
        try { savedIds = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || []; } catch (e) {}
        const ids = new Set([...cart.map(c => c.id), ...savedIds]);
        if (productsState === 'ready') {
            cart = [...ids].map(id => products.find(p => Number(p.id) === Number(id))).filter(p => p && p.status !== 'sold');
            saveCartToStorage();
        }

        renderCategoryFilters();
        renderCart();
        if (isAdminUnlocked) {
            updateAdminNextCodePreview();
            renderAdminCustomList();
        }
    }, (error) => {
        console.error("Firestore real-time error:", error);
        productsState = 'error';
        renderProducts();
    });
}

let currentFilter = 'all';
let currentGender = 'all';
let currentSearch = '';
let currentProductSort = 'newest';
const CART_STORAGE_KEY = 'hawkar_bales_cart_v1';
let cart = loadCartFromStorage();
let activeModalProduct = null;
let activeModalImageIdx = 0;

// Load & Save cart in localStorage
function loadCartFromStorage() {
    try {
        const saved = localStorage.getItem(CART_STORAGE_KEY);
        if (!saved) return [];
        const ids = JSON.parse(saved);
        if (!Array.isArray(ids)) return [];
        return ids
            .map(id => products.find(p => p.id === id))
            .filter(Boolean);
    } catch (e) {
        return [];
    }
}

function saveCartToStorage() {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.map(item => item.id)));
    } catch (e) {
        // Ignore storage errors
    }
}

// Direct WhatsApp URL for a single product
function getSingleProductWhatsAppUrl(product) {
    const t = text => window.translateUIString ? window.translateUIString(text, window.currentLanguage || 'ku') : text;
    const lines = [
        t(`سڵاو، دەمەوێت ئەم کاڵایە لە *جل و بەرگی بالەی هاوکار* داوا بکەم:`),
        ``,
        `🏷️ ${t('کۆدی کاڵا:')} ${product.code || product.id}`,
        `🛍️ ${t('ناوی کاڵا:')} ${product.name}`,
        `📏 ${t('قەبارە:')} ${product.size}`,
        `💰 ${t('نرخ:')} ${formatIQD(product.price)}`
    ];
    const text = lines.join('\n');
    return `https://wa.me/${businessPhone}?text=${encodeURIComponent(text)}`;
}

// Safe SVG Data URI fallback if any image fails to load
function handleImgError(imgEl, labelText = 'جل و بەرگی بالەی هاوکار') {
    imgEl.onerror = null;
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">
            <rect width="100%" height="100%" fill="#E8E4DC"/>
            <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#1B4332" font-family="sans-serif" font-size="26" font-weight="bold">${labelText}</text>
            <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#6B6A65" font-family="sans-serif" font-size="18">کوالیتی زۆر باش</text>
        </svg>
    `.trim();
    imgEl.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// Format IQD Price
function formatIQD(amount) {
    const currencyLabel = window.currentLanguage === 'en' ? 'IQD' : 'د.ع';
    return amount.toLocaleString('en-US') + ' ' + currencyLabel;
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

// Filter Products by Category
function filterProducts(category) {
    currentFilter = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const isActive = btn.dataset.filter === category;
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        btn.className = isActive
            ? 'filter-btn px-4 py-2 rounded-full text-sm font-bold transition bg-emeraldAccent text-white shadow-sm'
            : 'filter-btn px-4 py-2 rounded-full text-sm font-semibold transition bg-white text-charcoal border border-sand hover:border-emeraldAccent';
    });
    renderProducts();
}

// Filter Products by Gender (Men / Women / Kids)
function filterGender(gender) {
    currentGender = gender;
    document.querySelectorAll('.gender-btn').forEach(btn => {
        const isActive = btn.dataset.gender === gender;
        btn.className = isActive
            ? 'gender-btn px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold transition bg-emeraldAccent text-white shadow-sm'
            : 'gender-btn px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition bg-white text-charcoal border border-sand hover:border-emeraldAccent';
    });
    renderProducts();
}

// Quick Search by Name or Size
function handleSearch(val) {
    currentSearch = (val || '').trim().toLowerCase();
    const clearBtn = document.getElementById('clear-search-btn');
    if (clearBtn) {
        clearBtn.classList.toggle('hidden', currentSearch.length === 0);
    }
    renderProducts();
}

function clearSearch() {
    const input = document.getElementById('product-search');
    if (input) input.value = '';
    handleSearch('');
}

function handleProductSort(value) {
    currentProductSort = value || 'newest';
    renderProducts();
}

function renderCategoryFilters() {
    const first = document.querySelector('.filter-btn');
    if (!first) return;
    const wrap = first.parentElement;
    const guide = wrap.querySelector('button:not(.filter-btn)');
    const fixedCats = ['shoes', 'jacket', 'tops', 'pants'];
    const availableCats = [...new Set(products.filter(p => p.status !== 'sold').map(p => catKey(p.category)))];
    const cats = [...fixedCats, ...availableCats.filter(c => !fixedCats.includes(c))];
    wrap.querySelectorAll('.filter-btn').forEach(b => b.remove());
    ['all', ...cats].forEach(c => {
        const b = document.createElement('button');
        b.type = 'button'; b.dataset.filter = c;
        b.className = 'filter-btn';
        b.textContent = c === 'all' ? 'هەمووی' : (categoryLabels[c] || c);
        b.addEventListener('click', () => filterProducts(c));
        wrap.insertBefore(b, guide);
    });
    filterProducts(currentFilter === 'all' || cats.includes(currentFilter) ? currentFilter : 'all');
}

// Render Product Cards
function renderProducts() {
    const grid = document.getElementById('product-grid');
    const filtered = products.filter(p => {
        if (p.status === 'sold') return false;
        const matchCategory = currentFilter === 'all' || catKey(p.category) === currentFilter;
        const matchGender = currentGender === 'all' || p.gender === currentGender;
        const matchSearch = !currentSearch ||
            String(p.code || p.id).toLowerCase().includes(currentSearch) ||
            String(p.name || '').toLowerCase().includes(currentSearch) ||
            String(p.size || '').toLowerCase().includes(currentSearch) ||
            (categoryLabels[p.category] || '').toLowerCase().includes(currentSearch) ||
            (genderLabels[p.gender] || '').toLowerCase().includes(currentSearch);
        return matchCategory && matchGender && matchSearch;
    });

    filtered.sort((a, b) => {
        if (currentProductSort === 'price-asc') return Number(a.price || 0) - Number(b.price || 0);
        if (currentProductSort === 'price-desc') return Number(b.price || 0) - Number(a.price || 0);
        const createdA = Number(a.createdAt) || 0;
        const createdB = Number(b.createdAt) || 0;
        // Products with a recorded creation time rank ahead of legacy products;
        // ties/legacy items retain their current order instead of using product codes.
        return createdB - createdA;
    });

    if (products.length === 0 && productsState !== 'ready') {
        const msg = productsState === 'error'
            ? 'کاڵاکان بار نەبوون، تکایە پەڕەکە نوێ بکەرەوە.'
            : 'کاڵاکان بار دەکرێن...';
        grid.innerHTML = `<div class="col-span-full py-12 text-center bg-white rounded-2xl border border-sand text-muted"><p class="font-bold text-charcoal">${msg}</p></div>`;
        return;
    }

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-12 text-center bg-white rounded-2xl border border-sand text-muted">
                <p class="font-bold text-charcoal">هیچ کاڵایەک نەدۆزرایەوە</p>
                <p class="text-xs mt-1">تکایە ناو یان قەبارەیەکی تر بنووسە، یان فلتەرێکی تر هەڵبژێرە.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(product => {
        const inCart = cart.some(item => item.id === product.id);
        const waUrl = getSingleProductWhatsAppUrl(product);
        return `
            <article class="product-card bg-white rounded-2xl border border-sand overflow-hidden shadow-xs hover:shadow-xl transition flex flex-col justify-between">
                <div>
                    <div role="button" tabindex="0" onkeydown="if(event.key===\'Enter\')openProductModal(${product.id})" onclick="openProductModal(${product.id})" class="relative aspect-[4/5] bg-cream overflow-hidden cursor-pointer group">
                        <img 
                            src="${safeUrl(product.images[0])}" loading="lazy" width="400" height="500" 
                            alt="${esc(product.name)}" 
                            class="w-full h-full object-cover"
                        >
                        <span class="absolute top-3 right-3 bg-charcoal/85 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                            تاک دانە
                        </span>
                        <span class="absolute top-3 left-3 bg-white/95 text-charcoal text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                            قەبارە: ${esc(product.size)}
                        </span>
                        <span class="absolute bottom-3 left-3 bg-emeraldAccent/95 text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                            <i class="fa-solid fa-images"></i> ${product.images.length} وێنە
                        </span>
                    </div>

                    <div class="p-4 space-y-2">
                        <div class="flex items-center justify-between text-[11px] font-bold text-muted"><span>${esc(categoryLabels[product.category] || product.category)} • ${genderLabels[product.gender] || 'هەمووی'}</span><span class="code-tag">#${esc(product.code || product.id)}</span></div>
                        <h3 role="button" tabindex="0" onkeydown="if(event.key===\'Enter\')openProductModal(${product.id})" onclick="openProductModal(${product.id})" class="font-bold text-charcoal text-base leading-snug cursor-pointer hover:text-emeraldAccent transition line-clamp-1">
                            ${esc(product.name)}
                        </h3>
                        <div class="flex items-center justify-between pt-1">
                            <span class="font-extrabold text-emeraldAccent text-base">${formatIQD(product.price)}</span>
                            <button onclick="openProductModal(${product.id})" class="text-xs font-semibold text-muted hover:text-charcoal underline underline-offset-4">
                                وردەکاری
                            </button>
                        </div>
                    </div>
                </div>

                <div class="px-4 pb-4 flex items-center gap-2">
                    <button 
                        onclick="addToCart(${product.id})"
                        ${inCart ? 'disabled' : ''}
                        class="flex-1 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                            inCart 
                                ? 'bg-sand text-muted cursor-not-allowed' 
                                : 'bg-emeraldAccent hover:bg-emeraldHover text-white active:scale-95'
                        }"
                    >
                        <i class="fa-solid ${inCart ? 'fa-check' : 'fa-cart-plus'}"></i>
                        ${inCart ? 'لە سەبەتەدایە' : 'زیادکردن بۆ سەبەتە'}
                    </button>
                    <a 
                        href="${waUrl}" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        title="داواکردن لەڕێگەی واتسئەپ"
                        aria-label="داواکردنی ${esc(product.name)} لە واتسئەپ"
                        class="w-10 h-10 shrink-0 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-xs transition active:scale-95"
                    >
                        <i class="fa-brands fa-whatsapp text-lg"></i>
                    </a>
                </div>
            </article>
        `;
    }).join('');
}

// Open Product Detail Modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    activeModalProduct = product;
    activeModalImageIdx = 0;

    document.getElementById('modal-category').textContent = categoryLabels[product.category] || product.category;
    document.getElementById('modal-gender').textContent = genderLabels[product.gender] || 'هەمووی';
    document.getElementById('modal-title').textContent = `${product.name} (#${product.code || product.id})`;
    document.getElementById('modal-price').textContent = formatIQD(product.price);
    document.getElementById('modal-size').textContent = `قەبارە: ${product.size}`;
    document.getElementById('modal-description').textContent = product.description;

    const waBtn = document.getElementById('modal-whatsapp-btn');
    if (waBtn) waBtn.href = getSingleProductWhatsAppUrl(product);

    renderModalGallery();
    updateModalAddButton();

    const modal = document.getElementById('product-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('product-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
    activeModalProduct = null;
}

function renderModalGallery() {
    if (!activeModalProduct) return;
    const mainImg = document.getElementById('modal-main-image');
    const thumbsContainer = document.getElementById('modal-thumbnails');

    mainImg.src = activeModalProduct.images[activeModalImageIdx];
    mainImg.alt = `${activeModalProduct.name} - وێنەی ${activeModalImageIdx + 1}`;

    thumbsContainer.innerHTML = activeModalProduct.images.map((imgUrl, idx) => {
        const isActive = idx === activeModalImageIdx;
        return `
            <button 
                type="button"
                onclick="selectModalImage(${idx})"
                class="relative aspect-square rounded-xl overflow-hidden border-2 transition ${
                    isActive ? 'border-emeraldAccent ring-2 ring-emeraldAccent/25' : 'border-sand opacity-75 hover:opacity-100'
                }"
            >
                <img src="${safeUrl(imgUrl)}" alt="وێنەی بچووک ${idx + 1}" class="w-full h-full object-cover" onerror="handleImgError(this, 'وێنە')">
            </button>
        `;
    }).join('');
}

function selectModalImage(idx) {
    if (!activeModalProduct) return;
    activeModalImageIdx = idx;
    renderModalGallery();
}

function changeModalImage(delta) {
    if (!activeModalProduct) return;
    const total = activeModalProduct.images.length;
    activeModalImageIdx = (activeModalImageIdx + delta + total) % total;
    renderModalGallery();
}

function updateModalAddButton() {
    if (!activeModalProduct) return;
    const btn = document.getElementById('modal-add-btn');
    const inCart = cart.some(item => item.id === activeModalProduct.id);

    if (inCart) {
        btn.disabled = true;
        btn.className = 'flex-1 py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 bg-sand text-muted cursor-not-allowed';
        btn.innerHTML = '<i class="fa-solid fa-check"></i> لە سەبەتەدایە (تاک دانە)';
    } else {
        btn.disabled = false;
        btn.className = 'flex-1 py-3.5 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 bg-emeraldAccent hover:bg-emeraldHover text-white shadow-lg shadow-emeraldAccent/20 active:scale-95';
        btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i> زیادکردن بۆ سەبەتە';
        btn.onclick = () => {
            addToCart(activeModalProduct.id);
            updateModalAddButton();
        };
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (cart.some(item => item.id === productId)) {
        showToast('ئەم کاڵایە تاک دانەیە و پێشتر زیاد کراوە');
        return;
    }

    cart.push(product);
    saveCartToStorage();
    renderProducts();
    renderCart();
    const addedText = window.translateUIString ? window.translateUIString('زیادکرا بۆ سەبەتە', window.currentLanguage || 'ku') : 'زیادکرا بۆ سەبەتە';
    showToast(`"${product.name}" ${addedText}`, true);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    renderProducts();
    renderCart();
    if (activeModalProduct && activeModalProduct.id === productId) {
        updateModalAddButton();
    }
}

function getDeliveryRate() {
    const zone = document.getElementById('delivery-zone')?.value || 'kurdistan';
    return zone === 'kurdistan' ? 4000 : 10000;
}

function getDeliveryCost(subtotal) {
    const isKurdistan = (document.getElementById('delivery-zone')?.value || 'kurdistan') === 'kurdistan';
    if (isKurdistan && subtotal > 59000) return 0;
    return getDeliveryRate();
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('cart-total');
    const subtotalEl = document.getElementById('cart-subtotal');
    const deliveryEl = document.getElementById('cart-delivery');
    const countBadge = document.getElementById('cart-count');
    const drawerCount = document.getElementById('drawer-cart-count');
    const orderBtn = document.getElementById('whatsapp-order-btn');

    countBadge.textContent = cart.length;
    drawerCount.textContent = cart.length;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center py-12 text-muted space-y-3">
                <div class="w-16 h-16 rounded-full bg-cream border border-sand flex items-center justify-center text-2xl text-muted/60">
                    <i class="fa-solid fa-bag-shopping"></i>
                </div>
                <p class="font-bold text-charcoal text-sm">سەبەتەکەت بەتاڵە</p>
                <p class="text-xs max-w-[220px]">کاڵای دڵخوازت هەڵبژێرە و زیادی بکە بۆ سەبەتە.</p>
            </div>
        `;
        totalEl.textContent = formatIQD(0);
        if (subtotalEl) subtotalEl.textContent = formatIQD(0);
        if (deliveryEl) deliveryEl.textContent = formatIQD(0);
        orderBtn.disabled = true;
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="flex items-center gap-3 bg-cream p-3 rounded-2xl border border-sand">
            <img src="${safeUrl(item.images[0])}" alt="${esc(item.name)}" class="w-16 h-20 rounded-xl object-cover bg-sand shrink-0" onerror="handleImgError(this, 'کاڵا')">
            <div class="flex-1 min-w-0">
                <h4 class="font-bold text-charcoal text-sm truncate">${esc(item.name)}</h4>
                <p class="text-[11px] text-muted mt-0.5">کۆد: #${esc(item.code || item.id)} • قەبارە: ${esc(item.size)} • تاک دانە</p>
                <p class="font-extrabold text-emeraldAccent text-sm mt-1">${formatIQD(item.price)}</p>
            </div>
            <button onclick="removeFromCart(${item.id})" class="w-8 h-8 rounded-lg hover:bg-red-50 text-red-500 flex items-center justify-center transition" aria-label="سڕینەوە">
                <i class="fa-solid fa-trash-can text-sm"></i>
            </button>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const delivery = getDeliveryCost(subtotal);
    const total = subtotal + delivery;
    if (subtotalEl) subtotalEl.textContent = formatIQD(subtotal);
    if (deliveryEl) deliveryEl.textContent = formatIQD(delivery);
    totalEl.textContent = formatIQD(total);
    orderBtn.disabled = false;
}

function toggleCart(open) {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');

    if (open) {
        overlay.classList.remove('hidden');
        requestAnimationFrame(() => {
            overlay.classList.remove('opacity-0');
            drawer.classList.add('open');
        });
        document.body.style.overflow = 'hidden';
    } else {
        drawer.classList.remove('open');
        overlay.classList.add('opacity-0');
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 300);
        document.body.style.overflow = '';
    }
}

function sendWhatsAppOrder(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    const name = document.getElementById('cust-name').value.trim();
    const address = document.getElementById('cust-address').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const zoneSelect = document.getElementById('delivery-zone');
    const zoneName = zoneSelect.options[zoneSelect.selectedIndex].text;
    const deliveryRate = getDeliveryRate();
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const delivery = getDeliveryCost(subtotal);
    const freeKurdistanDelivery = zoneSelect.value === 'kurdistan' && subtotal > 59000;
    const total = subtotal + delivery;

    const t = text => window.translateUIString ? window.translateUIString(text, window.currentLanguage || 'ku') : text;
    let lines = [
        t(`سڵاو، داواکارییەکی نوێ لە *جل و بەرگی بالەی هاوکار*:`),
        ``,
        `👤 ${t('ناو:')} ${name}`,
        `📍 ${t('ناونیشان:')} ${address}`,
        `📞 ${t('مۆبایل:')} ${phone}`,
        `🚚 ${t('ناوچەی گەیاندن:')} ${zoneName}`,
        ``,
        `🛍️ ${t('کاڵاکان')} (${t('تاک دانە')}, ${t('ژمارە')}: ${cart.length}):`
    ];

    cart.forEach((item, idx) => {
        lines.push(`${idx + 1}. [#${item.code || item.id}] ${item.name} — ${t('قەبارە:')} ${item.size} — ${formatIQD(item.price)}`);
    });

    lines.push(
        ``,
        `🧾 ${t('کۆی نرخی کاڵاکان:')} ${formatIQD(subtotal)}`,
        `📦 ${t('کرێی گەیاندن بۆ هەموو ئۆردەرەکە:')} ${delivery === 0 ? t('خۆڕایی') : formatIQD(delivery)}`,
        ...(freeKurdistanDelivery ? [t('🎉 گەیاندن بۆ کوردستان خۆڕاییە چونکە کۆی کاڵاکان زیاتر لە 59,000 د.عە.')] : []),
        `💰 ${t('کۆی گشتی لەگەڵ گەیاندن:')} *${formatIQD(total)}*`
    );

    const url = `https://wa.me/${businessPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

// Size Guide Data (Men, Women, Kids - Clothes & Shoes)
const sizeGuideData = {
    men: {
        clothes: [
            { size: 'S', chest: '92 - 96 سم', waist: '76 - 80 سم' },
            { size: 'M', chest: '98 - 102 سم', waist: '82 - 86 سم' },
            { size: 'L', chest: '104 - 108 سم', waist: '88 - 92 سم' },
            { size: 'XL', chest: '110 - 116 سم', waist: '94 - 100 سم' },
            { size: 'XXL', chest: '118 - 124 سم', waist: '102 - 108 سم' },
        ],
        shoes: [
            { eu: '40', us: '7', cm: '25 سم' },
            { eu: '41', us: '8', cm: '26 سم' },
            { eu: '42', us: '8.5', cm: '26.5 سم' },
            { eu: '43', us: '9.5', cm: '27.5 سم' },
            { eu: '44', us: '10.5', cm: '28 سم' },
            { eu: '45', us: '11', cm: '29 سم' },
        ]
    },
    women: {
        clothes: [
            { size: 'XS', chest: '80 - 84 سم', waist: '62 - 66 سم' },
            { size: 'S', chest: '86 - 90 سم', waist: '68 - 72 سم' },
            { size: 'M', chest: '92 - 96 سم', waist: '74 - 78 سم' },
            { size: 'L', chest: '98 - 104 سم', waist: '80 - 86 سم' },
            { size: 'XL', chest: '106 - 112 سم', waist: '88 - 94 سم' },
        ],
        shoes: [
            { eu: '36', us: '5.5', cm: '22.5 سم' },
            { eu: '37', us: '6.5', cm: '23.5 سم' },
            { eu: '38', us: '7.5', cm: '24 سم' },
            { eu: '39', us: '8', cm: '24.5 سم' },
            { eu: '40', us: '9', cm: '25.5 سم' },
            { eu: '41', us: '9.5', cm: '26 سم' },
        ]
    },
    kids: {
        clothes: [
            { size: '2-3 ساڵ', chest: '54 - 56 سم', waist: '50 - 52 سم' },
            { size: '4-5 ساڵ', chest: '58 - 60 سم', waist: '53 - 55 سم' },
            { size: '6-7 ساڵ', chest: '62 - 66 سم', waist: '56 - 59 سم' },
            { size: '8-9 ساڵ', chest: '68 - 72 سم', waist: '60 - 63 سم' },
            { size: '10-12 ساڵ', chest: '74 - 80 سم', waist: '64 - 68 سم' },
        ],
        shoes: [
            { eu: '25', us: '8C', cm: '15.5 سم' },
            { eu: '28', us: '11C', cm: '17.5 سم' },
            { eu: '31', us: '13C', cm: '19.5 سم' },
            { eu: '34', us: '2.5Y', cm: '21.5 سم' },
            { eu: '36', us: '4Y', cm: '23 سم' },
        ]
    }
};

function openSizeGuide() {
    const modal = document.getElementById('size-guide-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    switchSizeTab('men');
}

function closeSizeGuide() {
    const modal = document.getElementById('size-guide-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

function switchSizeTab(group) {
    document.querySelectorAll('.size-tab-btn').forEach(btn => {
        const isActive = btn.dataset.sizeTab === group;
        btn.className = isActive
            ? 'size-tab-btn flex-1 py-2.5 rounded-xl text-sm font-bold transition bg-emeraldAccent text-white'
            : 'size-tab-btn flex-1 py-2.5 rounded-xl text-sm font-semibold transition bg-cream text-charcoal border border-sand hover:border-emeraldAccent';
    });

    const data = sizeGuideData[group];
    const container = document.getElementById('size-guide-content');

    container.innerHTML = `
        <div>
            <h4 class="font-bold text-charcoal mb-3 flex items-center gap-2">
                <i class="fa-solid fa-shirt text-emeraldAccent"></i> قەبارەی جلوبەرگ
            </h4>
            <div class="overflow-x-auto rounded-2xl border border-sand">
                <table class="w-full text-right text-xs sm:text-sm">
                    <thead class="bg-cream text-charcoal font-bold">
                        <tr>
                            <th class="p-3 border-b border-sand">قەبارە</th>
                            <th class="p-3 border-b border-sand">سنگ</th>
                            <th class="p-3 border-b border-sand">کەمەر</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-sand/60">
                        ${data.clothes.map(r => `
                            <tr class="hover:bg-cream/50">
                                <td class="p-3 font-bold text-emeraldAccent">${r.size}</td>
                                <td class="p-3 text-charcoal">${r.chest}</td>
                                <td class="p-3 text-charcoal">${r.waist}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <div>
            <h4 class="font-bold text-charcoal mb-3 flex items-center gap-2">
                <i class="fa-solid fa-shoe-prints text-emeraldAccent"></i> قەبارەی پێڵاو
            </h4>
            <div class="overflow-x-auto rounded-2xl border border-sand">
                <table class="w-full text-right text-xs sm:text-sm">
                    <thead class="bg-cream text-charcoal font-bold">
                        <tr>
                            <th class="p-3 border-b border-sand">EU</th>
                            <th class="p-3 border-b border-sand">US</th>
                            <th class="p-3 border-b border-sand">درێژی پێ (سم)</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-sand/60">
                        ${data.shoes.map(r => `
                            <tr class="hover:bg-cream/50">
                                <td class="p-3 font-bold text-emeraldAccent">${r.eu}</td>
                                <td class="p-3 text-charcoal">${r.us}</td>
                                <td class="p-3 text-charcoal">${r.cm}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

let toastTimeout;
function showToast(message, preserveCatalogText = false) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-message');
    if (preserveCatalogText) msgEl.dataset.i18nPreserve = 'true';
    else delete msgEl.dataset.i18nPreserve;
    msgEl.textContent = message;

    toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
    }, 2600);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProductModal();
        closeSizeGuide();
        closeAdminModal();
        toggleCart(false);
    }
});


// ==================== ADMIN PERSISTENT PRODUCTS (AUTH + STORAGE + STOCK) ====================
const ADMIN_PRODUCTS_KEY = 'hawkar_bales_admin_products_v1';
let isAdminUnlocked = false;

function initFirebaseAuthListener() {
    if (!auth) return;
    auth.onAuthStateChanged((user) => {
        const isMatchingAdmin = Boolean(
            user && user.email && user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()
        );
        const isAuthorizedAdmin = Boolean(isMatchingAdmin && user.emailVerified);
        currentAdminUser = isAuthorizedAdmin ? user : null;
        isAdminUnlocked = isAuthorizedAdmin;
        refreshAdminPanels();
        if (user && !isMatchingAdmin) {
            auth.signOut().catch((err) => console.error("Unauthorized sign-out error:", err));
        }
    });
}

function loadCustomProducts() {
    try {
        const raw = localStorage.getItem(ADMIN_PRODUCTS_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function saveCustomProducts(list) {
    try {
        const localSafeList = list.map(product => ({
            ...product,
            images: Array.isArray(product.images)
                ? product.images.filter(src => !/^data:image\//i.test(String(src)))
                : product.images
        }));
        localStorage.setItem(ADMIN_PRODUCTS_KEY, JSON.stringify(localSafeList));
    } catch (e) {}
}

// Merge custom products into global products array at startup (deduplicated by id)
const DELETED_PRODUCTS_KEY = 'hawkar_bales_deleted_ids_v1';

function loadDeletedProductIds() {
    try {
        const raw = localStorage.getItem(DELETED_PRODUCTS_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed.map(Number) : [];
    } catch (e) {
        return [];
    }
}

function saveDeletedProductIds(ids) {
    try {
        localStorage.setItem(DELETED_PRODUCTS_KEY, JSON.stringify(Array.from(new Set(ids.map(Number)))));
    } catch (e) {}
}

(function initMergedProducts() {
    const deletedSet = new Set(loadDeletedProductIds());
    if (deletedSet.size > 0) {
        for (let i = products.length - 1; i >= 0; i--) {
            if (deletedSet.has(Number(products[i].id))) {
                products.splice(i, 1);
            }
        }
    }
    const custom = loadCustomProducts();
    const existingIds = new Set(products.map(p => Number(p.id)));
    custom.forEach(item => {
        const idNum = Number(item.id);
        if (!existingIds.has(idNum) && !deletedSet.has(idNum)) {
            products.unshift(item);
            existingIds.add(idNum);
        }
    });
})();

function openAdminModal() {
    const modal = document.getElementById('admin-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    refreshAdminPanels();
}

function closeAdminModal() {
    const modal = document.getElementById('admin-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

async function unlockAdmin(e) {
    e.preventDefault();
    const email = (document.getElementById('admin-email-input')?.value || '').trim();
    const pass = document.getElementById('admin-pass-input').value;
    const errEl = document.getElementById('admin-login-error');
    if (!auth) {
        errEl.textContent = 'Firebase Auth چالاک نییە.';
        errEl.classList.remove('hidden');
        return;
    }
    try {
        const credential = await auth.signInWithEmailAndPassword(email, pass);
        if (!credential.user.email || credential.user.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
            await auth.signOut();
            throw new Error('unauthorized-admin-email');
        }
        if (!credential.user.emailVerified) {
            await credential.user.sendEmailVerification();
            await auth.signOut();
            errEl.textContent = 'نامەی پشتڕاستکردنەوە بۆ ئیمەیڵەکەت نێردرا؛ تکایە لینکەکە بکەرەوە و پاشان دووبارە بچۆ ژوورەوە.';
            errEl.classList.remove('hidden');
            return;
        }
        errEl.classList.add('hidden');
        document.getElementById('admin-pass-input').value = '';
        isAdminUnlocked = true;
        refreshAdminPanels();
        showToast('بە سەرکەوتوویی چوویتە ژوورەوە');
    } catch (err) {
        console.error("Auth login error:", err);
        errEl.textContent = 'ئیمەیڵ یان پاسۆرد هەڵەیە، یان هەژمارەکە ڕێگەپێدراو نییە.';
        errEl.classList.remove('hidden');
    }
}

function lockAdmin() {
    if (auth && currentAdminUser) {
        auth.signOut().catch((err) => console.error("Sign out error:", err));
    }
    isAdminUnlocked = false;
    refreshAdminPanels();
}

function refreshAdminPanels() {
    const loginPanel = document.getElementById('admin-login-panel');
    const dashPanel = document.getElementById('admin-dashboard-panel');
    if (!loginPanel || !dashPanel) return;

    if (isAdminUnlocked) {
        loginPanel.classList.add('hidden');
        dashPanel.classList.remove('hidden');
        updateAdminNextCodePreview();
        renderAdminCustomList();
    } else {
        loginPanel.classList.remove('hidden');
        dashPanel.classList.add('hidden');
    }
}

function updateAdminNextCodePreview() {
    const gender = document.getElementById('admin-gender')?.value || 'men';
    const nextCode = typeof generateNextProductCode === 'function' ? generateNextProductCode(gender) : '1000000';
    const preview = document.getElementById('admin-code-preview');
    if (preview) preview.value = `#${nextCode}`;
}

let adminUploadedImages = [];
const MAX_PRODUCT_IMAGE_DATA_CHARS = 500 * 1024;
const MAX_PRODUCT_IMAGE_COUNT = 8;

function getAdminImageUrlList() {
    return (document.getElementById('admin-images')?.value || '')
        .split(',').map(s => s.trim()).filter(s => /^https:\/\//i.test(s));
}

function getAdminImagePayloadChars(urlImages = getAdminImageUrlList()) {
    return adminUploadedImages.reduce((sum, src) => sum + src.length, 0)
        + urlImages.reduce((sum, src) => sum + src.length, 0);
}

function compressImageFile(file, maxWidth = 900, quality = 0.78) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, maxWidth / (img.width || maxWidth));
                const canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.round(img.width * scale));
                canvas.height = Math.max(1, Math.round(img.height * scale));
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.onerror = () => resolve(ev.target.result);
            img.src = ev.target.result;
        };
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
    });
}

async function handleAdminFilesSelected(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    showToast('خەریکی ئامادەکردنی وێنەکانە...');
    let rejected = 0;
    for (const file of files) {
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            rejected++;
            continue;
        }
        if (adminUploadedImages.length + getAdminImageUrlList().length >= MAX_PRODUCT_IMAGE_COUNT) {
            rejected += files.length - files.indexOf(file);
            break;
        }
        let dataUrl = await compressImageFile(file, 900, 0.72);
        let remaining = MAX_PRODUCT_IMAGE_DATA_CHARS - getAdminImagePayloadChars();
        if (dataUrl && dataUrl.length > remaining) {
            dataUrl = await compressImageFile(file, 720, 0.56);
            remaining = MAX_PRODUCT_IMAGE_DATA_CHARS - getAdminImagePayloadChars();
        }
        if (dataUrl && dataUrl.length > remaining) {
            dataUrl = await compressImageFile(file, 600, 0.44);
            remaining = MAX_PRODUCT_IMAGE_DATA_CHARS - getAdminImagePayloadChars();
        }
        if (dataUrl && dataUrl.length <= remaining) adminUploadedImages.push(dataUrl);
        else rejected++;
    }
    e.target.value = '';
    renderAdminImagePreviews();
    const totalKb = Math.ceil(getAdminImagePayloadChars() / 1024);
    showToast(rejected
        ? `${adminUploadedImages.length} وێنە هەڵبژێردرا؛ ${rejected} وێنە بەهۆی جۆر یان سنووری 500KB وەرنەگیرا`
        : `${adminUploadedImages.length} وێنە هەڵبژێردرا (${totalKb}KB)`);
}

function removeAdminUploadedImage(idx) {
    adminUploadedImages.splice(idx, 1);
    renderAdminImagePreviews();
}

function clearAdminSelectedImages() {
    adminUploadedImages = [];
    const inp = document.getElementById('admin-images');
    if (inp) inp.value = '';
    const fileInp = document.getElementById('admin-gallery-input');
    if (fileInp) fileInp.value = '';
    renderAdminImagePreviews();
}

function renderAdminImagePreviews() {
    const container = document.getElementById('admin-image-previews');
    if (!container) return;
    if (!adminUploadedImages.length) {
        container.innerHTML = '';
        return;
    }
    container.innerHTML = adminUploadedImages.map((src, idx) => `
        <div class="relative aspect-square rounded-xl overflow-hidden border border-sand bg-white group">
            <img src="${src}" alt="وێنەی ${idx + 1}" class="w-full h-full object-cover">
            <button type="button" onclick="removeAdminUploadedImage(${idx})" class="absolute top-1 left-1 w-6 h-6 rounded-full bg-red-600 text-white text-[11px] flex items-center justify-center shadow" aria-label="سڕینەوەی وێنە">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>
    `).join('');
}

async function handleAdminAddProduct(e) {
    e.preventDefault();
    // Codes are derived from the live list; adding before it loads could overwrite a product.
    if (productsState !== 'ready') {
        showToast('چاوەڕێ بکە تا کاڵاکان بار دەبن');
        return;
    }
    const gender = document.getElementById('admin-gender').value;
    const name = document.getElementById('admin-name').value.trim();
    let category = document.getElementById('admin-category').value;
    if (category === 'custom') {
        const customCatName = (document.getElementById('admin-custom-category')?.value || '').trim();
        const key = customCatName ? 'custom_' + customCatName.toLowerCase().replace(/[^\w\u0600-\u06FF]+/g, '_') : 'other';
        if (customCatName) {
            categoryLabels[key] = customCatName;
        }
        category = key;
    }
    const price = Number(document.getElementById('admin-price').value);
    const size = document.getElementById('admin-size').value.trim();
    const imagesRaw = document.getElementById('admin-images').value.trim();
    const description = document.getElementById('admin-description').value.trim();

    const urlImages = imagesRaw
        .split(',')
        .map(s => s.trim())
        .filter(s => /^https:\/\//i.test(s));

    const images = [...adminUploadedImages, ...urlImages];
    if (images.length > MAX_PRODUCT_IMAGE_COUNT) {
        showToast('زۆرترین ژمارەی وێنە بۆ هەر کاڵایەک 8 وێنەیە');
        return;
    }
    if (images.length === 0) {
        showToast('تکایە وێنە لە فایل هەڵبژێرە یان بەستەری HTTPS بنووسە');
        return;
    }
    if (getAdminImagePayloadChars(urlImages) > MAX_PRODUCT_IMAGE_DATA_CHARS) {
        showToast('کۆی قەبارەی وێنەکان بۆ هەر کاڵایەک نابێت لە 500KB زیاتر بێت');
        return;
    }

    const code = typeof generateNextProductCode === 'function' ? generateNextProductCode(gender) : String(Date.now());

    const newProduct = {
        id: Number(code),
        code: String(code),
        name,
        category,
        categoryLabel: categoryLabels[category] || '',
        gender,
        price,
        size,
        description,
        images,
        createdAt: Date.now(),
        status: 'available',
        _adminCustom: true
    };

    const customList = loadCustomProducts();
    customList.unshift(newProduct);
    saveCustomProducts(customList);

    if (db) {
        db.collection("products").doc(String(newProduct.id)).set(newProduct)
            .then(() => showToast(`کاڵای "${name}" لە هەموو ئامێرەکان بڵاوکرایەوە`))
            .catch((err) => {
                console.error("Firestore add error:", err);
                showToast('هەڵە لە پاشەکەوتکردن لە Firebase، دڵنیابە لە Rules');
            });
    }

    products.unshift(newProduct);
    document.getElementById('admin-add-form').reset();
    adminUploadedImages = [];
    renderAdminImagePreviews();
    toggleAdminCustomCategory();
    updateAdminNextCodePreview();
    renderAdminCustomList();
    renderProducts();
    showToast(`کاڵای "${name}" بە کۆدی #${code} زیادکرا`);
}

function toggleAdminCustomCategory() {
    const sel = document.getElementById('admin-category');
    const inp = document.getElementById('admin-custom-category');
    if (!sel || !inp) return;
    if (sel.value === 'custom') {
        inp.classList.remove('hidden');
        inp.required = true;
    } else {
        inp.classList.add('hidden');
        inp.required = false;
        inp.value = '';
    }
}

function deleteAnyProductAdmin(id) {
    const idNum = Number(id);
    const customList = loadCustomProducts().filter(p => Number(p.id) !== idNum);
    saveCustomProducts(customList);

    const deletedIds = loadDeletedProductIds();
    deletedIds.push(idNum);
    saveDeletedProductIds(deletedIds);

    if (db) {
        db.collection("products").doc(String(idNum)).delete()
            .catch((err) => console.error("Firestore delete error:", err));
    }

    for (let i = products.length - 1; i >= 0; i--) {
        if (Number(products[i].id) === idNum) {
            products.splice(i, 1);
        }
    }
    cart = cart.filter(item => Number(item.id) !== idNum);
    saveCartToStorage();
    renderAdminCustomList();
    renderProducts();
    renderCart();
    showToast('کاڵاکە سڕایەوە');
}

function renderAdminCustomList() {
    const container = document.getElementById('admin-custom-products-list');
    if (!container) return;
    if (products.length === 0) {
        container.innerHTML = `<p class="text-xs text-muted">هیچ کاڵایەک لە لیستدا نییە.</p>`;
        return;
    }
    container.innerHTML = products.map(p => {
        const isSold = p.status === 'sold';
        return `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-cream p-3 rounded-xl border border-sand text-xs">
            <div class="min-w-0 break-words">
                <span class="font-mono font-bold text-emeraldAccent">#${esc(p.code || p.id)}</span>
                <span class="font-bold text-charcoal mx-1">${esc(p.name)}</span>
                <span class="text-muted">(${esc(categoryLabels[p.category] || p.category)} • ${esc(p.size)} • ${formatIQD(p.price)})</span>
                ${isSold ? '<span class="mr-2 inline-block px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">فرۆشراوە</span>' : '<span class="mr-2 inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">بەردەستە</span>'}
            </div>
            <div class="flex items-center gap-2 shrink-0">
                <button type="button" onclick="downloadProductImageForTelegram(${p.id})" ${Array.isArray(p.images) && p.images.length ? '' : 'disabled'} class="px-3 py-1.5 rounded-lg bg-sky-50 text-sky-700 font-bold hover:bg-sky-100 disabled:opacity-40 disabled:cursor-not-allowed transition" title="وێنە دابگرە بۆ هاوپێچکردن لە Telegram">
                    <i class="fa-solid fa-download ml-1"></i>داگرتنی وێنە
                </button>
                <button type="button" onclick="toggleSoldStatusAdmin(${p.id})" class="px-3 py-1.5 rounded-lg ${isSold ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-amber-50 text-amber-700 hover:bg-amber-100'} font-bold transition">
                    ${isSold ? 'بیکە بە بەردەست' : 'فرۆشراوە'}
                </button>
                <button type="button" onclick="deleteAnyProductAdmin(${p.id})" class="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 font-bold hover:bg-red-100 transition">
                    سڕینەوە
                </button>
            </div>
        </div>
    `}).join('');
}

async function downloadProductImageForTelegram(id) {
    const product = products.find(p => Number(p.id) === Number(id));
    const imageSrc = Array.isArray(product?.images)
        ? product.images.find(src => typeof src === 'string' && (/^data:image\//i.test(src) || /^https:\/\//i.test(src)))
        : '';
    if (!imageSrc) {
        showToast('بۆ ئەم کاڵایە وێنەیەک نییە بۆ داگرتن');
        return;
    }

    const filename = `hawkar-product-${String(product.code || product.id).replace(/[^a-zA-Z0-9_-]/g, '')}.jpg`;
    try {
        const response = await fetch(imageSrc);
        if (!response.ok) throw new Error('image-download-failed');
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = objectUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
        showToast('وێنەکە داگیرا؛ ئێستا لە Telegram هاوپێچی بکە');
    } catch (error) {
        console.warn('Image download failed, opening image instead:', error);
        const link = document.createElement('a');
        link.href = imageSrc;
        link.target = '_blank';
        link.rel = 'noopener';
        link.click();
        showToast('وێنەکە کراوەتەوە؛ لەسەر وێنەکە پەنجە ڕابگرە و پاشەکەوتی بکە');
    }
}

function exportAdminDataJSON() {
    const customList = loadCustomProducts();
    const text = JSON.stringify(customList, null, 2);
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('JSONـی کاڵاکان کۆپی کرا'));
    } else {
        showToast('کۆپیکردن ئامادەیە');
    }
}

window.refreshLocalizedUI = function () {
    renderCategoryFilters();
    renderCart();
    if (activeModalProduct) {
        const price = document.getElementById('modal-price');
        const size = document.getElementById('modal-size');
        if (price) price.textContent = formatIQD(activeModalProduct.price);
        if (size) size.textContent = window.translateUIString ? window.translateUIString(`قەبارە: ${activeModalProduct.size}`, window.currentLanguage || 'ku') : `قەبارە: ${activeModalProduct.size}`;
    }
    if (isAdminUnlocked) renderAdminCustomList();
};

renderCategoryFilters();
renderCart();

initFirebaseAuthListener();
initFirebaseRealtimeSync();

function toggleSoldStatusAdmin(id) {
    const idNum = Number(id);
    const prod = products.find(p => Number(p.id) === idNum);
    if (!prod) return;
    const nextStatus = prod.status === 'sold' ? 'available' : 'sold';
    prod.status = nextStatus;

    const customList = loadCustomProducts().map(p => Number(p.id) === idNum ? { ...p, status: nextStatus } : p);
    saveCustomProducts(customList);

    if (db) {
        db.collection("products").doc(String(idNum)).set({ status: nextStatus }, { merge: true })
            .catch((err) => console.error("Firestore status update error:", err));
    }

    if (nextStatus === 'sold') {
        cart = cart.filter(item => Number(item.id) !== idNum);
        saveCartToStorage();
        openTelegramSoldShare(prod);
    }

    renderAdminCustomList();
    renderProducts();
    renderCart();
    showToast(nextStatus === 'sold' ? 'کاڵاکە فرۆشراو نیشان درا؛ لە Telegram channel هەڵبژێرە و Send دابگرە' : 'کاڵاکە گەڕێندرایەوە بۆ بەردەست');
}

function openTelegramSoldShare(prod) {
    const imageUrl = Array.isArray(prod.images)
        ? prod.images.find(src => typeof src === 'string' && /^https:\/\//i.test(src))
        : '';
    const code = String(prod.code || prod.id || '');
    const caption = [
        'کاڵا فرۆشرا',
        prod.name ? `کاڵا: ${prod.name}` : '',
        `کۆد: ${code}`,
        `نرخ: ${formatIQD(Number(prod.price) || 0)}`,
        !imageUrl ? 'بەستەری وێنە بۆ ئەم کاڵایە بەردەست نییە.' : ''
    ].filter(Boolean).join('\n');

    const shareUrl = new URL('https://t.me/share/url');
    shareUrl.searchParams.set('url', imageUrl || window.location.origin);
    shareUrl.searchParams.set('text', caption);
    window.open(shareUrl.toString(), '_blank', 'noopener,noreferrer');
}


// Admin button is hidden from visitors; open it with  #admin
(function () {
    const btn = document.getElementById('admin-btn');
    const check = () => { if (location.hash === '#admin' && btn) { btn.style.display = ''; openAdminModal(); } };
    window.addEventListener('hashchange', check); check();
})();
