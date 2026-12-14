/* =====================================================
   URBANPASAR — Interactive Marketplace Engine
   ===================================================== */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    CART: 'urbanpasar_cart_v1',
    WISHLIST: 'urbanpasar_wishlist_v1',
    ORDERS: 'urbanpasar_orders_v1',
    VOUCHER: 'urbanpasar_voucher_v1'
  };

  const FREE_SHIP_THRESHOLD = 150000;
  const BASE_SHIPPING_FEE = 18000;

  // ---------- Application State ----------
  const state = {
    heroIndex: 0,
    heroTimer: null,
    filters: {
      search: '',
      category: 'all',
      storeId: '',
      city: '',
      minPrice: null,
      maxPrice: null,
      officialOnly: false,
      freeShipOnly: false,
      flashOnly: false,
      rating48Only: false,
      sort: 'featured'
    },
    cart: loadStorage(STORAGE_KEYS.CART, []),
    wishlist: loadStorage(STORAGE_KEYS.WISHLIST, []),
    orders: loadStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS),
    appliedVoucherCode: loadStorage(STORAGE_KEYS.VOUCHER, ''),
    activeModalProduct: null,
    modalVariant: { size: '', color: '', qty: 1 },
    checkoutState: {
      courier: 'reguler',
      payment: 'qris'
    }
  };

  // ---------- Helpers ----------
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function formatIDR(num) {
    return 'Rp' + Math.round(num).toLocaleString('id-ID');
  }

  function formatSold(count) {
    if (count >= 1000) {
      return (count / 1000).toFixed(1).replace('.', ',') + 'rb+';
    }
    return String(count);
  }

  function calcDiscountPercent(price, originalPrice) {
    if (!originalPrice || originalPrice <= price) return 0;
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message) {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="toast__dot"></span><span>${escapeHTML(message)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  function getCategoryIconSVG(iconName) {
    const icons = {
      grid: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
      shirt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>',
      jacket: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 0-4 4v1L3 9v5l3 1v7h12v-7l3-1V9l-5-2V6a4 4 0 0 0-4-4Z"/><path d="M12 6v16"/></svg>',
      shoe: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 16v2a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-1a3 3 0 0 0-3-3h-2l-3-5-4 1-2-3-3 4v5Z"/></svg>',
      bag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
      pants: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12l1 18h-5l-2-10-2 10H5L6 3Z"/></svg>',
      cap: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15a8 8 0 0 1 16 0"/><path d="M2 15h20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"/></svg>'
    };
    return icons[iconName] || icons.grid;
  }

  function verifiedSVG() {
    return '<span class="verified-check" title="Official Store Terverifikasi"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 15.09 4.26 19 4.62 19.38 8.53 22 11.5 19.38 14.47 19 18.38 15.09 18.74 12 21 8.91 18.74 5 18.38 4.62 14.47 2 11.5 4.62 8.53 5 4.62 8.91 4.26 12 2Zm-1.2 12.9 5-5-1.4-1.4-3.6 3.6-1.6-1.6-1.4 1.4 3 3Z"/></svg></span>';
  }

  // ---------- Hero Carousel ----------
  function renderHero() {
    const slidesEl = document.getElementById('heroSlides');
    const dotsEl = document.getElementById('heroDots');

    slidesEl.innerHTML = HERO_SLIDES.map((slide, idx) => {
      const isFullBg = slide.theme === 'dark';
      const themeClass = isFullBg
        ? 'hero-slide--fullbg'
        : slide.theme === 'forest'
        ? 'hero-slide--forest'
        : 'hero-slide--ember';
      const bgStyle = isFullBg ? `style="background-image:url('${slide.image}')"` : '';

      return `
        <article class="hero-slide ${themeClass} ${idx === state.heroIndex ? 'is-active' : ''}" ${bgStyle} data-slide-index="${idx}">
          <div class="hero-slide__content">
            <span class="hero-slide__badge">${escapeHTML(slide.badge)}</span>
            <h1 class="hero-slide__title">${escapeHTML(slide.title)}</h1>
            <p class="hero-slide__desc">${escapeHTML(slide.desc)}</p>
            <div class="hero-slide__actions">
              <button type="button" class="btn-primary" data-hero-action="primary" data-slide="${idx}">${escapeHTML(slide.ctaText)}</button>
              <button type="button" class="btn-ghost-light" data-hero-action="secondary" data-slide="${idx}">${escapeHTML(slide.secondaryText)}</button>
            </div>
          </div>
          ${
            !isFullBg
              ? `<div class="hero-slide__visual"><img class="hero-slide__product-img" src="${slide.image}" alt="${escapeHTML(slide.title)}" /></div>`
              : ''
          }
        </article>
      `;
    }).join('');

    dotsEl.innerHTML = HERO_SLIDES.map(
      (_, idx) =>
        `<button type="button" class="carousel-dot ${idx === state.heroIndex ? 'is-active' : ''}" data-dot="${idx}" aria-label="Slide ${idx + 1}"></button>`
    ).join('');
  }

  function goHeroSlide(index) {
    state.heroIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    document.querySelectorAll('.hero-slide').forEach((el, i) => {
      el.classList.toggle('is-active', i === state.heroIndex);
    });
    document.querySelectorAll('.carousel-dot').forEach((el, i) => {
      el.classList.toggle('is-active', i === state.heroIndex);
    });
  }

  function startHeroAutoplay() {
    stopHeroAutoplay();
    state.heroTimer = setInterval(() => goHeroSlide(state.heroIndex + 1), 5800);
  }

  function stopHeroAutoplay() {
    if (state.heroTimer) {
      clearInterval(state.heroTimer);
      state.heroTimer = null;
    }
  }

  function handleHeroAction(action) {
    if (!action) return;
    if (action.type === 'flash') {
      document.getElementById('flash-sale').scrollIntoView({ behavior: 'smooth' });
    } else if (action.type === 'catalog') {
      resetAllFilters();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    } else if (action.type === 'category') {
      state.filters.category = action.value;
      state.filters.storeId = '';
      syncFilterUI();
      renderCatalog();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    } else if (action.type === 'voucher') {
      claimVoucher(action.value);
    }
  }

  // ---------- Flash Sale Countdown ----------
  function initFlashCountdown() {
    // 2 hours 45 mins 18 secs countdown
    let remaining = 2 * 3600 + 45 * 60 + 18;
    const hEl = document.getElementById('cdHours');
    const mEl = document.getElementById('cdMinutes');
    const sEl = document.getElementById('cdSeconds');

    function tick() {
      if (remaining <= 0) remaining = 3 * 3600;
      const hrs = Math.floor(remaining / 3600);
      const mins = Math.floor((remaining % 3600) / 60);
      const secs = remaining % 60;
      hEl.textContent = String(hrs).padStart(2, '0');
      mEl.textContent = String(mins).padStart(2, '0');
      sEl.textContent = String(secs).padStart(2, '0');
      remaining -= 1;
    }

    tick();
    setInterval(tick, 1000);
  }

  function renderFlashSale() {
    const grid = document.getElementById('flashSaleGrid');
    const flashItems = PRODUCTS.filter((p) => p.flashSale);

    grid.innerHTML = flashItems
      .map((p) => {
        const disc = calcDiscountPercent(p.price, p.originalPrice);
        return `
          <article class="flash-card" data-open-product="${p.id}">
            <div class="flash-card__media">
              <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy" />
              <span class="discount-tag">-${disc}%</span>
            </div>
            <div class="flash-card__body">
              <h3 class="flash-card__title">${escapeHTML(p.name)}</h3>
              <div class="price-row">
                <span class="price-now price-now--flash">${formatIDR(p.price)}</span>
                <span class="price-old">${formatIDR(p.originalPrice)}</span>
              </div>
              <div class="stock-bar-wrap">
                <div class="stock-bar">
                  <div class="stock-bar__fill" style="width:${p.flashStockPercent}%"></div>
                </div>
                <div class="stock-bar__meta">
                  <span>Segera habis</span>
                  <span>Tersisa ${p.flashStockLeft}</span>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // ---------- Categories & Official Stores ----------
  function renderCategories() {
    const strip = document.getElementById('categoryStrip');
    const dropdown = document.getElementById('catDropdownList');
    const sidebarList = document.getElementById('sidebarCategoryList');

    strip.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === cat.id).length;
      return `
        <button type="button" class="cat-tile ${state.filters.category === cat.id ? 'is-active' : ''}" data-category="${cat.id}">
          <span class="cat-tile__icon">${getCategoryIconSVG(cat.icon)}</span>
          <span class="cat-tile__name">${escapeHTML(cat.name)}</span>
          <span class="cat-tile__count">${count} produk</span>
        </button>
      `;
    }).join('');

    dropdown.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === cat.id).length;
      return `
        <button type="button" class="cat-dropdown__item" data-category-dropdown="${cat.id}">
          <span>${escapeHTML(cat.name)}</span>
          <span class="cat-dropdown__count">${count}</span>
        </button>
      `;
    }).join('');

    sidebarList.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === cat.id).length;
      return `
        <button type="button" class="sidebar-cat-btn ${state.filters.category === cat.id ? 'is-active' : ''}" data-category="${cat.id}">
          <span>${escapeHTML(cat.name)}</span>
          <span>${count}</span>
        </button>
      `;
    }).join('');

    // Render city list
    const cities = [...new Set(PRODUCTS.map((p) => p.city))];
    const cityList = document.getElementById('sidebarCityList');
    cityList.innerHTML =
      `<button type="button" class="sidebar-cat-btn ${state.filters.city === '' ? 'is-active' : ''}" data-city=""><span>Semua Kota</span></button>` +
      cities
        .map(
          (city) => `
        <button type="button" class="sidebar-cat-btn ${state.filters.city === city ? 'is-active' : ''}" data-city="${escapeHTML(city)}">
          <span>${escapeHTML(city)}</span>
        </button>
      `
        )
        .join('');
  }

  function renderOfficialStores() {
    const grid = document.getElementById('officialStoresGrid');
    const clearBtn = document.getElementById('clearStoreFilterBtn');
    clearBtn.hidden = !state.filters.storeId;

    grid.innerHTML = OFFICIAL_STORES.map((store) => {
      const initials = store.name
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0])
        .join('');
      const isActive = state.filters.storeId === store.id;
      return `
        <button type="button" class="store-card ${isActive ? 'is-active' : ''}" data-store="${store.id}">
          <span class="store-card__avatar" style="background:${store.accent}">${escapeHTML(initials)}</span>
          <span class="store-card__info">
            <span class="store-card__name-row">
              <span class="store-card__name">${escapeHTML(store.name)}</span>
              ${verifiedSVG()}
            </span>
            <span class="store-card__tagline">${escapeHTML(store.tagline)}</span>
            <span class="store-card__stats">&#9733; ${store.rating} &bull; ${escapeHTML(store.city)} &bull; ${store.followers} pengikut</span>
          </span>
        </button>
      `;
    }).join('');
  }

  // ---------- Filtering & Catalog Rendering ----------
  function getFilteredProducts() {
    const f = state.filters;
    const q = f.search.trim().toLowerCase();

    let list = PRODUCTS.filter((p) => {
      if (f.category !== 'all' && p.category !== f.category) return false;
      if (f.storeId && p.storeId !== f.storeId) return false;
      if (f.city && p.city !== f.city) return false;
      if (f.officialOnly && !p.official) return false;
      if (f.freeShipOnly && !p.freeShipping) return false;
      if (f.flashOnly && !p.flashSale) return false;
      if (f.rating48Only && p.rating < 4.8) return false;
      if (f.minPrice !== null && p.price < f.minPrice) return false;
      if (f.maxPrice !== null && p.price > f.maxPrice) return false;
      if (q) {
        const hay = `${p.name} ${p.categoryLabel} ${p.storeName} ${p.city} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (f.sort) {
      case 'bestseller':
        list.sort((a, b) => b.soldCount - a.soldCount);
        break;
      case 'discount':
        list.sort(
          (a, b) =>
            calcDiscountPercent(b.price, b.originalPrice) -
            calcDiscountPercent(a.price, a.originalPrice)
        );
        break;
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      default:
        // Featured: flash sale first, then bestseller
        list.sort((a, b) => Number(b.flashSale) - Number(a.flashSale) || b.soldCount - a.soldCount);
    }

    return list;
  }

  function renderActiveFilterTags() {
    const container = document.getElementById('activeFilters');
    const f = state.filters;
    const tags = [];

    if (f.search) tags.push({ key: 'search', label: `Cari: "${f.search}"` });
    if (f.category !== 'all') {
      const cat = CATEGORIES.find((c) => c.id === f.category);
      tags.push({ key: 'category', label: `Kategori: ${cat ? cat.name : f.category}` });
    }
    if (f.storeId) {
      const store = OFFICIAL_STORES.find((s) => s.id === f.storeId);
      tags.push({ key: 'storeId', label: `Toko: ${store ? store.name : f.storeId}` });
    }
    if (f.city) tags.push({ key: 'city', label: `Kota: ${f.city}` });
    if (f.minPrice !== null || f.maxPrice !== null) {
      const minStr = f.minPrice !== null ? formatIDR(f.minPrice) : 'Rp0';
      const maxStr = f.maxPrice !== null ? formatIDR(f.maxPrice) : 'Max';
      tags.push({ key: 'price', label: `Harga: ${minStr} - ${maxStr}` });
    }
    if (f.officialOnly) tags.push({ key: 'officialOnly', label: 'Official Store' });
    if (f.freeShipOnly) tags.push({ key: 'freeShipOnly', label: 'Gratis Ongkir' });
    if (f.flashOnly) tags.push({ key: 'flashOnly', label: 'Flash Sale' });
    if (f.rating48Only) tags.push({ key: 'rating48Only', label: 'Rating 4.8+' });

    if (tags.length === 0) {
      container.hidden = true;
      container.innerHTML = '';
      return;
    }

    container.hidden = false;
    container.innerHTML =
      tags
        .map(
          (t) =>
            `<span class="filter-pill">${escapeHTML(t.label)} <button type="button" data-remove-filter="${t.key}" aria-label="Hapus filter">&times;</button></span>`
        )
        .join('') +
      `<button type="button" class="link-btn" id="inlineResetFiltersBtn">Hapus Semua</button>`;
  }

  function renderCatalog() {
    const grid = document.getElementById('productGrid');
    const empty = document.getElementById('emptyState');
    const heading = document.getElementById('catalogHeading');
    const countEl = document.getElementById('catalogCount');

    const items = getFilteredProducts();

    // Update heading dynamically
    if (state.filters.storeId) {
      const st = OFFICIAL_STORES.find((s) => s.id === state.filters.storeId);
      heading.textContent = st ? `Koleksi ${st.name}` : 'Rekomendasi Untukmu';
    } else if (state.filters.search) {
      heading.textContent = `Hasil pencarian "${state.filters.search}"`;
    } else if (state.filters.category !== 'all') {
      const cat = CATEGORIES.find((c) => c.id === state.filters.category);
      heading.textContent = cat ? cat.name : 'Rekomendasi Untukmu';
    } else if (state.filters.flashOnly) {
      heading.textContent = 'Produk Flash Sale Hari Ini';
    } else {
      heading.textContent = 'Rekomendasi Untukmu';
    }

    countEl.textContent = `Menampilkan ${items.length} dari ${PRODUCTS.length} produk`;

    renderActiveFilterTags();
    renderCategories();
    renderOfficialStores();

    if (items.length === 0) {
      grid.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = items
      .map((p) => {
        const disc = calcDiscountPercent(p.price, p.originalPrice);
        const isWished = state.wishlist.includes(p.id);
        return `
          <article class="product-card">
            <div class="product-card__media" data-open-product="${p.id}">
              <img src="${p.image}" alt="${escapeHTML(p.name)}" />
              ${disc > 0 ? `<span class="discount-tag">-${disc}%</span>` : ''}
              <button type="button" class="wish-btn ${isWished ? 'is-wished' : ''}" data-toggle-wish="${p.id}" aria-label="Simpan ke favorit">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              ${
                p.flashSale
                  ? `<span class="card-flash-pill"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg> Flash Sale</span>`
                  : ''
              }
            </div>
            <div class="product-card__body">
              <div class="product-card__store">
                ${p.official ? '<span class="official-badge">Official</span>' : ''}
                <span>${escapeHTML(p.city)}</span>
              </div>
              <h3 class="product-card__title" data-open-product="${p.id}">${escapeHTML(p.name)}</h3>
              <div class="price-row">
                <span class="price-now">${formatIDR(p.price)}</span>
                ${disc > 0 ? `<span class="price-old">${formatIDR(p.originalPrice)}</span>` : ''}
              </div>
              <div class="product-card__tags">
                ${p.freeShipping ? '<span class="micro-tag micro-tag--ship">Gratis Ongkir</span>' : ''}
                ${disc >= 30 ? `<span class="micro-tag micro-tag--save">Hemat ${formatIDR(p.originalPrice - p.price)}</span>` : ''}
              </div>
              <div class="product-card__meta">
                <span class="rating-sold"><span class="star-gold">&#9733;</span> <strong>${p.rating}</strong> &bull; Terjual ${formatSold(p.soldCount)}</span>
              </div>
              <div class="product-card__actions">
                <button type="button" class="btn-card-cart" data-quick-add="${p.id}">+ Keranjang</button>
                <button type="button" class="btn-card-detail" data-open-product="${p.id}">Detail</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function syncFilterUI() {
    document.getElementById('searchInput').value = state.filters.search;
    document.getElementById('searchClearBtn').hidden = !state.filters.search;
    document.getElementById('minPriceInput').value = state.filters.minPrice ?? '';
    document.getElementById('maxPriceInput').value = state.filters.maxPrice ?? '';
    document.getElementById('filterOfficial').checked = state.filters.officialOnly;
    document.getElementById('filterFreeShip').checked = state.filters.freeShipOnly;
    document.getElementById('filterFlash').checked = state.filters.flashOnly;
    document.getElementById('filterRating48').checked = state.filters.rating48Only;
    document.getElementById('sortSelect').value = state.filters.sort;
  }

  function resetAllFilters() {
    state.filters = {
      search: '',
      category: 'all',
      storeId: '',
      city: '',
      minPrice: null,
      maxPrice: null,
      officialOnly: false,
      freeShipOnly: false,
      flashOnly: false,
      rating48Only: false,
      sort: 'featured'
    };
    document.querySelectorAll('.chip-btn').forEach((b) => b.classList.remove('is-active'));
    syncFilterUI();
    renderCatalog();
  }

  // ---------- Search Autocomplete ----------
  function renderSearchSuggestions(query) {
    const box = document.getElementById('searchSuggestions');
    const q = query.trim().toLowerCase();
    if (!q) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }

    const matches = PRODUCTS.filter((p) =>
      `${p.name} ${p.categoryLabel} ${p.storeName}`.toLowerCase().includes(q)
    ).slice(0, 5);

    if (matches.length === 0) {
      box.hidden = true;
      return;
    }

    box.hidden = false;
    box.innerHTML = matches
      .map(
        (p) => `
      <button type="button" class="suggestion-item" data-suggestion-product="${p.id}">
        <img src="${p.image}" alt="" />
        <span class="suggestion-item__info">
          <span class="suggestion-item__name">${escapeHTML(p.name)}</span>
          <span class="suggestion-item__meta">${escapeHTML(p.storeName)} &bull; ${escapeHTML(p.city)}</span>
        </span>
        <span class="suggestion-item__price">${formatIDR(p.price)}</span>
      </button>
    `
      )
      .join('');
  }

  // ---------- Overlay Manager ----------
  function closeAllOverlays() {
    document.getElementById('overlayBackdrop').hidden = true;
    document.getElementById('productModal').hidden = true;
    document.getElementById('cartDrawer').hidden = true;
    document.getElementById('wishlistDrawer').hidden = true;
    document.getElementById('checkoutModal').hidden = true;
    document.getElementById('ordersModal').hidden = true;
    document.getElementById('voucherModal').hidden = true;
    document.getElementById('filterSidebar').classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function openOverlay(elementId) {
    closeAllOverlays();
    document.getElementById('overlayBackdrop').hidden = false;
    const el = document.getElementById(elementId);
    if (elementId === 'filterSidebar') {
      el.classList.add('is-open');
    } else {
      el.hidden = false;
    }
    document.body.style.overflow = 'hidden';
  }

  // ---------- Product Detail Modal ----------
  function openProductModal(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;

    state.activeModalProduct = p;
    state.modalVariant = {
      size: p.sizes[0] || 'All Size',
      color: p.colors[0] ? p.colors[0].name : 'Default',
      qty: 1
    };

    renderProductModalBody();
    openOverlay('productModal');
  }

  function renderProductModalBody() {
    const p = state.activeModalProduct;
    if (!p) return;
    const disc = calcDiscountPercent(p.price, p.originalPrice);
    const body = document.getElementById('productModalBody');

    body.innerHTML = `
      <div>
        <div class="pm-image-box">
          <img src="${p.image}" alt="${escapeHTML(p.name)}" />
          ${disc > 0 ? `<span class="discount-tag">-${disc}%</span>` : ''}
        </div>
      </div>

      <div>
        <span class="pm-store-chip">
          ${verifiedSVG()} ${escapeHTML(p.storeName)} &bull; ${escapeHTML(p.city)}
        </span>
        <h2 class="pm-title" id="pmTitle">${escapeHTML(p.name)}</h2>
        <div class="pm-stats">
          <span><span class="star-gold">&#9733;</span> <strong>${p.rating}</strong> (${p.reviewCount} ulasan)</span>
          <span>&bull;</span>
          <span>Terjual <strong>${formatSold(p.soldCount)}</strong></span>
          <span>&bull;</span>
          <span>Stok tersedia: <strong>${p.stock}</strong></span>
        </div>

        <div class="pm-price-box">
          <div class="pm-price-main">
            <span class="pm-price-now">${formatIDR(p.price)}</span>
            ${disc > 0 ? `<span class="price-old">${formatIDR(p.originalPrice)}</span>` : ''}
            ${disc > 0 ? `<span class="micro-tag micro-tag--save">Hemat ${disc}%</span>` : ''}
          </div>
        </div>

        <div class="pm-variant-block">
          <span class="pm-label">Pilih Warna: <span>${escapeHTML(state.modalVariant.color)}</span></span>
          <div class="variant-pills">
            ${p.colors
              .map(
                (c) => `
              <button type="button" class="color-swatch-btn ${state.modalVariant.color === c.name ? 'is-selected' : ''}" data-select-color="${escapeHTML(c.name)}">
                <span class="color-dot" style="background:${c.hex}"></span>
                <span>${escapeHTML(c.name)}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="pm-variant-block">
          <span class="pm-label">Pilih Ukuran: <span>${escapeHTML(state.modalVariant.size)}</span></span>
          <div class="variant-pills">
            ${p.sizes
              .map(
                (s) => `
              <button type="button" class="variant-pill ${state.modalVariant.size === s ? 'is-selected' : ''}" data-select-size="${escapeHTML(s)}">${escapeHTML(s)}</button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="pm-qty-row">
          <span class="pm-label" style="margin:0">Jumlah:</span>
          <div class="qty-stepper">
            <button type="button" id="pmQtyMinus" aria-label="Kurangi jumlah">&minus;</button>
            <span id="pmQtyVal">${state.modalVariant.qty}</span>
            <button type="button" id="pmQtyPlus" aria-label="Tambah jumlah">+</button>
          </div>
          <span style="font-size:12.5px;color:var(--ink-muted)">Subtotal: <strong style="color:var(--ink)">${formatIDR(p.price * state.modalVariant.qty)}</strong></span>
        </div>

        <div class="pm-cta-row">
          <button type="button" class="btn-secondary-outline" id="pmAddCartBtn">+ Keranjang</button>
          <button type="button" class="btn-primary" id="pmBuyNowBtn">Beli Langsung</button>
        </div>

        <p class="pm-desc">${escapeHTML(p.description)}</p>
        <ul class="pm-specs">
          ${p.specs.map((s) => `<li>${escapeHTML(s)}</li>`).join('')}
        </ul>

        <div class="pm-reviews">
          <h4>Ulasan Pembeli (${p.reviews.length})</h4>
          ${p.reviews
            .map(
              (r) => `
            <div class="review-card">
              <div class="review-card__top">
                <strong>${escapeHTML(r.user)} &nbsp;<span class="star-gold">${'&#9733;'.repeat(r.rating)}</span></strong>
                <span style="color:var(--ink-muted)">${escapeHTML(r.date)}</span>
              </div>
              <div class="review-card__variant">Varian: ${escapeHTML(r.variant)}</div>
              <p>${escapeHTML(r.comment)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  // ---------- Cart & Voucher Logic ----------
  function addToCart(productId, size, color, qty = 1, silent = false) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;

    const chosenSize = size || p.sizes[0] || 'All Size';
    const chosenColor = color || (p.colors[0] ? p.colors[0].name : 'Default');
    const key = `${productId}__${chosenSize}__${chosenColor}`;

    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, p.stock);
      existing.selected = true;
    } else {
      state.cart.unshift({
        key,
        productId: p.id,
        name: p.name,
        price: p.price,
        image: p.image,
        storeName: p.storeName,
        size: chosenSize,
        color: chosenColor,
        qty,
        selected: true
      });
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateHeaderBadges();
    if (!silent) showToast(`Ditambahkan ke keranjang: ${p.name.slice(0, 34)}...`);
  }

  function calculateCartTotals(courierFeeOverride = null) {
    const selectedItems = state.cart.filter((i) => i.selected);
    const selectedCount = selectedItems.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = selectedItems.reduce((sum, i) => sum + i.price * i.qty, 0);

    let shipping = 0;
    if (selectedCount > 0) {
      if (courierFeeOverride !== null) {
        shipping = courierFeeOverride;
      } else {
        shipping = subtotal >= FREE_SHIP_THRESHOLD ? 0 : BASE_SHIPPING_FEE;
      }
    }

    let discount = 0;
    let voucherError = '';
    let voucherOk = '';

    if (state.appliedVoucherCode && selectedCount > 0) {
      const voucher = VOUCHERS.find((v) => v.code === state.appliedVoucherCode);
      if (!voucher) {
        voucherError = 'Kode voucher tidak valid.';
      } else if (subtotal < voucher.minSpend) {
        voucherError = `Voucher ${voucher.code} butuh min. belanja ${formatIDR(voucher.minSpend)}.`;
      } else {
        if (voucher.type === 'flat') {
          discount = Math.min(voucher.amount, subtotal);
        } else if (voucher.type === 'percent') {
          discount = Math.min(Math.round((subtotal * voucher.percent) / 100), voucher.maxDiscount);
        } else if (voucher.type === 'shipping') {
          discount = Math.min(voucher.amount, shipping);
        }
        voucherOk = `Voucher ${voucher.code} aktif! Hemat ${formatIDR(discount)}.`;
      }
    }

    const total = Math.max(0, subtotal - discount + shipping);
    return { selectedItems, selectedCount, subtotal, shipping, discount, total, voucherError, voucherOk };
  }

  function renderCartDrawer() {
    const body = document.getElementById('cartDrawerBody');
    const foot = document.getElementById('cartDrawerFoot');
    const sub = document.getElementById('cartDrawerSub');
    const freeShipBar = document.getElementById('freeShipBar');

    const totals = calculateCartTotals();
    sub.textContent = `${totals.selectedCount} barang dipilih`;

    if (state.cart.length === 0) {
      freeShipBar.hidden = true;
      foot.hidden = true;
      body.innerHTML = `
        <div class="drawer-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto;color:var(--ink-muted)">
            <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
          </svg>
          <h4>Keranjang masih kosong</h4>
          <p>Yuk pilih kaos boxy, hoodie, atau sneakers favoritmu dulu!</p>
          <button type="button" class="btn-primary" id="cartStartShopBtn">Mulai Belanja</button>
        </div>
      `;
      return;
    }

    freeShipBar.hidden = false;
    if (totals.subtotal >= FREE_SHIP_THRESHOLD) {
      freeShipBar.innerHTML = '&#10003; Selamat! Pesananmu mendapatkan <strong>Gratis Ongkir</strong> ke seluruh Indonesia.';
    } else {
      const remain = FREE_SHIP_THRESHOLD - totals.subtotal;
      freeShipBar.innerHTML = `Tambah belanja <strong>${formatIDR(remain)}</strong> lagi untuk dapat <strong>Gratis Ongkir</strong>!`;
    }

    const allChecked = state.cart.every((i) => i.selected);

    body.innerHTML = `
      <div class="cart-select-all">
        <label class="checkbox-row" style="padding:0">
          <input type="checkbox" id="cartSelectAll" ${allChecked ? 'checked' : ''} />
          <span>Pilih Semua (${state.cart.length})</span>
        </label>
        <button type="button" class="btn-remove-item" id="cartClearBtn">Kosongkan</button>
      </div>
      ${state.cart
        .map(
          (item) => `
        <div class="cart-item">
          <input type="checkbox" class="cart-item__check" data-cart-check="${escapeHTML(item.key)}" ${item.selected ? 'checked' : ''} aria-label="Pilih barang" />
          <img class="cart-item__img" src="${item.image}" alt="${escapeHTML(item.name)}" />
          <div class="cart-item__info">
            <div class="cart-item__title">${escapeHTML(item.name)}</div>
            <div class="cart-item__variant">${escapeHTML(item.size)} &bull; ${escapeHTML(item.color)}</div>
            <div class="cart-item__bottom">
              <span class="cart-item__price">${formatIDR(item.price)}</span>
              <div class="cart-item__controls">
                <div class="qty-stepper">
                  <button type="button" data-cart-minus="${escapeHTML(item.key)}" aria-label="Kurangi">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-plus="${escapeHTML(item.key)}" aria-label="Tambah">+</button>
                </div>
                <button type="button" class="btn-remove-item" data-cart-remove="${escapeHTML(item.key)}" aria-label="Hapus">Hapus</button>
              </div>
            </div>
          </div>
        </div>
      `
        )
        .join('')}
    `;

    foot.hidden = false;
    document.getElementById('voucherInput').value = state.appliedVoucherCode;
    const feedback = document.getElementById('voucherFeedback');
    if (totals.voucherOk) {
      feedback.hidden = false;
      feedback.className = 'voucher-feedback is-ok';
      feedback.textContent = totals.voucherOk;
    } else if (totals.voucherError) {
      feedback.hidden = false;
      feedback.className = 'voucher-feedback is-err';
      feedback.textContent = totals.voucherError;
    } else {
      feedback.hidden = true;
    }

    document.getElementById('summarySelectedCount').textContent = String(totals.selectedCount);
    document.getElementById('summarySubtotal').textContent = formatIDR(totals.subtotal);
    const discRow = document.getElementById('summaryDiscountRow');
    discRow.hidden = totals.discount <= 0;
    document.getElementById('summaryDiscount').textContent = '-' + formatIDR(totals.discount);
    document.getElementById('summaryShipping').textContent =
      totals.selectedCount === 0 ? 'Rp0' : totals.shipping === 0 ? 'GRATIS' : formatIDR(totals.shipping);
    document.getElementById('summaryTotal').textContent = formatIDR(totals.total);

    const checkoutBtn = document.getElementById('proceedCheckoutBtn');
    checkoutBtn.disabled = totals.selectedCount === 0;
    checkoutBtn.style.opacity = totals.selectedCount === 0 ? '0.5' : '1';
  }

  function applyVoucherCode(rawCode) {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      state.appliedVoucherCode = '';
      saveStorage(STORAGE_KEYS.VOUCHER, '');
      renderCartDrawer();
      return;
    }
    const found = VOUCHERS.find((v) => v.code === code);
    if (!found) {
      showToast(`Kode "${code}" tidak ditemukan.`);
      return;
    }
    state.appliedVoucherCode = found.code;
    saveStorage(STORAGE_KEYS.VOUCHER, found.code);
    const totals = calculateCartTotals();
    renderCartDrawer();
    if (totals.voucherError) {
      showToast(totals.voucherError);
    } else {
      showToast(`Voucher ${found.code} diterapkan!`);
    }
  }

  function claimVoucher(code) {
    state.appliedVoucherCode = code;
    saveStorage(STORAGE_KEYS.VOUCHER, code);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    showToast(`Voucher ${code} diklaim & siap dipakai di keranjang!`);
  }

  // ---------- Wishlist ----------
  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast('Dihapus dari daftar favorit.');
    } else {
      state.wishlist.unshift(productId);
      showToast('Disimpan ke daftar favorit!');
    }
    saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
    updateHeaderBadges();
    renderCatalog();
    if (!document.getElementById('wishlistDrawer').hidden) {
      renderWishlistDrawer();
    }
  }

  function renderWishlistDrawer() {
    const body = document.getElementById('wishlistDrawerBody');
    const sub = document.getElementById('wishlistDrawerSub');
    const items = state.wishlist.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    sub.textContent = `${items.length} produk tersimpan`;

    if (items.length === 0) {
      body.innerHTML = `
        <div class="drawer-empty">
          <h4>Belum ada produk favorit</h4>
          <p>Klik ikon hati pada produk untuk menyimpannya di sini.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = items
      .map(
        (p) => `
      <div class="cart-item">
        <img class="cart-item__img" src="${p.image}" alt="${escapeHTML(p.name)}" />
        <div class="cart-item__info">
          <div class="cart-item__title">${escapeHTML(p.name)}</div>
          <div class="cart-item__variant">${escapeHTML(p.storeName)} &bull; ${escapeHTML(p.city)}</div>
          <div class="cart-item__bottom">
            <span class="cart-item__price">${formatIDR(p.price)}</span>
            <div class="cart-item__controls">
              <button type="button" class="btn-card-cart" data-wish-to-cart="${p.id}">+ Keranjang</button>
              <button type="button" class="btn-remove-item" data-toggle-wish="${p.id}">Hapus</button>
            </div>
          </div>
        </div>
      </div>
    `
      )
      .join('');
  }

  // ---------- Checkout Flow ----------
  function getCourierFee(courier, subtotal) {
    if (courier === 'nextday') return 32000;
    if (courier === 'instant') return 45000;
    return subtotal >= FREE_SHIP_THRESHOLD ? 0 : BASE_SHIPPING_FEE;
  }

  function openCheckoutModal() {
    const baseTotals = calculateCartTotals();
    if (baseTotals.selectedCount === 0) {
      showToast('Pilih minimal 1 barang di keranjang terlebih dahulu.');
      return;
    }
    renderCheckoutForm();
    openOverlay('checkoutModal');
  }

  function renderCheckoutForm() {
    const container = document.getElementById('checkoutModalBody');
    const selectedItems = state.cart.filter((i) => i.selected);
    const rawSubtotal = selectedItems.reduce((s, i) => s + i.price * i.qty, 0);
    const courierFee = getCourierFee(state.checkoutState.courier, rawSubtotal);
    const totals = calculateCartTotals(courierFee);

    container.innerHTML = `
      <h3 class="checkout-title" id="checkoutTitle">Checkout Pesanan</h3>
      <p class="checkout-sub">Lengkapi alamat pengiriman dan metode pembayaran (simulasi transaksi).</p>

      <form id="checkoutForm" class="checkout-grid">
        <div>
          <div class="form-section">
            <h4>1. Alamat Pengiriman</h4>
            <div class="form-row-2">
              <div class="form-field">
                <label for="coName">Nama Penerima</label>
                <input type="text" id="coName" required value="Andi Pratama" placeholder="Nama lengkap" />
              </div>
              <div class="form-field">
                <label for="coPhone">No. WhatsApp / HP</label>
                <input type="tel" id="coPhone" required value="0812-3456-7890" placeholder="08xxxxxxxxxx" />
              </div>
            </div>
            <div class="form-field">
              <label for="coCity">Kota / Kecamatan</label>
              <input type="text" id="coCity" required value="Jakarta Selatan, Kebayoran Baru" placeholder="Kota & Kecamatan" />
            </div>
            <div class="form-field">
              <label for="coAddress">Alamat Lengkap</label>
              <textarea id="coAddress" rows="2" required placeholder="Nama jalan, nomor rumah, RT/RW">Jl. Senopati Raya No. 18, RT 04/RW 02</textarea>
            </div>
          </div>

          <div class="form-section">
            <h4>2. Pilih Pengiriman</h4>
            <div class="radio-card-list">
              <label class="radio-card">
                <span class="radio-card__left">
                  <input type="radio" name="courier" value="reguler" ${state.checkoutState.courier === 'reguler' ? 'checked' : ''} />
                  <span><strong>Reguler (JNE / J&amp;T)</strong><span class="radio-card__sub">Estimasi tiba 2-3 hari kerja</span></span>
                </span>
                <strong>${rawSubtotal >= FREE_SHIP_THRESHOLD ? 'GRATIS' : formatIDR(BASE_SHIPPING_FEE)}</strong>
              </label>
              <label class="radio-card">
                <span class="radio-card__left">
                  <input type="radio" name="courier" value="nextday" ${state.checkoutState.courier === 'nextday' ? 'checked' : ''} />
                  <span><strong>Next Day (SiCepat BEST)</strong><span class="radio-card__sub">Estimasi tiba besok</span></span>
                </span>
                <strong>${formatIDR(32000)}</strong>
              </label>
              <label class="radio-card">
                <span class="radio-card__left">
                  <input type="radio" name="courier" value="instant" ${state.checkoutState.courier === 'instant' ? 'checked' : ''} />
                  <span><strong>Instant (GoSend / Grab)</strong><span class="radio-card__sub">Tiba dalam 2-3 jam</span></span>
                </span>
                <strong>${formatIDR(45000)}</strong>
              </label>
            </div>
          </div>

          <div class="form-section">
            <h4>3. Metode Pembayaran</h4>
            <div class="radio-card-list">
              <label class="radio-card">
                <span class="radio-card__left">
                  <input type="radio" name="payment" value="qris" ${state.checkoutState.payment === 'qris' ? 'checked' : ''} />
                  <span><strong>QRIS Instant</strong><span class="radio-card__sub">Scan pakai semua e-wallet &amp; m-banking</span></span>
                </span>
                <span class="official-badge">Cepat</span>
              </label>
              <label class="radio-card">
                <span class="radio-card__left">
                  <input type="radio" name="payment" value="va" ${state.checkoutState.payment === 'va' ? 'checked' : ''} />
                  <span><strong>Virtual Account (BCA / Mandiri)</strong><span class="radio-card__sub">Verifikasi otomatis 24 jam</span></span>
                </span>
              </label>
              <label class="radio-card">
                <span class="radio-card__left">
                  <input type="radio" name="payment" value="ewallet" ${state.checkoutState.payment === 'ewallet' ? 'checked' : ''} />
                  <span><strong>GoPay / OVO / DANA</strong><span class="radio-card__sub">Hubungkan dompet digital</span></span>
                </span>
              </label>
              <label class="radio-card">
                <span class="radio-card__left">
                  <input type="radio" name="payment" value="cod" ${state.checkoutState.payment === 'cod' ? 'checked' : ''} />
                  <span><strong>Bayar di Tempat (COD)</strong><span class="radio-card__sub">Bayar tunai saat kurir tiba</span></span>
                </span>
              </label>
            </div>
          </div>
        </div>

        <div>
          <div class="checkout-summary-card">
            <h4 style="margin:0 0 12px;font-family:var(--font-display)">Ringkasan Belanja (${totals.selectedCount} item)</h4>
            <div class="checkout-mini-items">
              ${selectedItems
                .map(
                  (item) => `
                <div class="checkout-mini-item">
                  <img src="${item.image}" alt="" />
                  <div class="checkout-mini-item__text">
                    <div class="checkout-mini-item__name">${escapeHTML(item.name)}</div>
                    <div style="color:var(--ink-muted)">${escapeHTML(item.size)} &bull; ${item.qty}x ${formatIDR(item.price)}</div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>

            <div class="cart-summary">
              <div class="summary-row"><span>Subtotal Produk</span><strong>${formatIDR(totals.subtotal)}</strong></div>
              ${
                totals.discount > 0
                  ? `<div class="summary-row summary-row--discount"><span>Voucher (${escapeHTML(state.appliedVoucherCode)})</span><strong>-${formatIDR(totals.discount)}</strong></div>`
                  : ''
              }
              <div class="summary-row"><span>Ongkos Kirim</span><strong id="coShipDisplay">${totals.shipping === 0 ? 'GRATIS' : formatIDR(totals.shipping)}</strong></div>
              <div class="summary-row summary-row--total"><span>Total Tagihan</span><strong id="coTotalDisplay">${formatIDR(totals.total)}</strong></div>
            </div>

            <button type="submit" class="btn-primary btn-primary--full">Buat Pesanan Sekarang</button>
          </div>
        </div>
      </form>
    `;

    // Bind live courier update
    container.querySelectorAll('input[name="courier"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        state.checkoutState.courier = e.target.value;
        const fee = getCourierFee(state.checkoutState.courier, rawSubtotal);
        const updated = calculateCartTotals(fee);
        document.getElementById('coShipDisplay').textContent =
          updated.shipping === 0 ? 'GRATIS' : formatIDR(updated.shipping);
        document.getElementById('coTotalDisplay').textContent = formatIDR(updated.total);
      });
    });

    container.querySelectorAll('input[name="payment"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        state.checkoutState.payment = e.target.value;
      });
    });

    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      completeOrder();
    });
  }

  function completeOrder() {
    const name = document.getElementById('coName').value.trim();
    const city = document.getElementById('coCity').value.trim();
    const address = document.getElementById('coAddress').value.trim();
    const selectedItems = state.cart.filter((i) => i.selected);
    const rawSubtotal = selectedItems.reduce((s, i) => s + i.price * i.qty, 0);
    const courierFee = getCourierFee(state.checkoutState.courier, rawSubtotal);
    const totals = calculateCartTotals(courierFee);

    const courierNames = {
      reguler: 'JNE / J&T Reguler',
      nextday: 'SiCepat BEST Next Day',
      instant: 'GoSend Instant'
    };
    const paymentNames = {
      qris: 'QRIS Instant (Lunas)',
      va: 'Virtual Account (Lunas)',
      ewallet: 'E-Wallet (Lunas)',
      cod: 'Bayar di Tempat (COD)'
    };

    const invoice = `INV/2026/UP-${Math.floor(10000 + Math.random() * 90000)}`;
    const now = new Date();
    const dateStr = now.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }) + ', ' + now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

    const newOrder = {
      invoice,
      date: dateStr,
      status: 'Diproses Penjual',
      paymentMethod: paymentNames[state.checkoutState.payment] || 'QRIS',
      courier: courierNames[state.checkoutState.courier] || 'Reguler',
      address: `${name} — ${address}, ${city}`,
      items: selectedItems.map((i) => ({
        name: i.name,
        variant: `${i.size} • ${i.color}`,
        qty: i.qty,
        price: i.price,
        image: i.image
      })),
      total: totals.total
    };

    state.orders.unshift(newOrder);
    saveStorage(STORAGE_KEYS.ORDERS, state.orders);

    // Remove checked-out items from cart
    state.cart = state.cart.filter((i) => !i.selected);
    state.appliedVoucherCode = '';
    saveStorage(STORAGE_KEYS.CART, state.cart);
    saveStorage(STORAGE_KEYS.VOUCHER, '');
    updateHeaderBadges();

    document.getElementById('checkoutModalBody').innerHTML = `
      <div class="order-success">
        <div class="order-success__icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <h3>Pesanan Berhasil Dibuat!</h3>
        <p style="color:var(--ink-secondary);margin:0">Terima kasih, <strong>${escapeHTML(name)}</strong>. Pesananmu sedang disiapkan oleh penjual.</p>
        <div class="order-invoice-pill">${escapeHTML(invoice)}</div>
        <p style="font-size:13px;color:var(--ink-muted);margin:0 0 20px">
          Total Pembayaran: <strong style="color:var(--brand)">${formatIDR(newOrder.total)}</strong> &bull; ${escapeHTML(newOrder.paymentMethod)}
        </p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button type="button" class="btn-primary" id="successViewOrdersBtn">Lihat Riwayat Pesanan</button>
          <button type="button" class="btn-secondary-outline" id="successContinueBtn">Lanjut Belanja</button>
        </div>
      </div>
    `;

    showToast(`Pesanan ${invoice} berhasil dibuat!`);
  }

  // ---------- Order History & Voucher Modals ----------
  function renderOrdersModal() {
    const body = document.getElementById('ordersModalBody');
    if (state.orders.length === 0) {
      body.innerHTML = `<div class="drawer-empty"><h4>Belum ada pesanan</h4><p>Pesanan yang kamu buat akan muncul di sini.</p></div>`;
      return;
    }

    body.innerHTML = state.orders
      .map(
        (order) => `
      <article class="order-card">
        <div class="order-card__head">
          <div>
            <strong style="font-family:var(--font-display)">${escapeHTML(order.invoice)}</strong>
            <div style="font-size:12px;color:var(--ink-muted)">${escapeHTML(order.date)} &bull; ${escapeHTML(order.courier)}</div>
          </div>
          <span class="order-status ${order.status !== 'Selesai' ? 'order-status--process' : ''}">${escapeHTML(order.status)}</span>
        </div>
        <div>
          ${order.items
            .map(
              (item) => `
            <div class="checkout-mini-item">
              <img src="${item.image}" alt="" />
              <div class="checkout-mini-item__text">
                <div class="checkout-mini-item__name">${escapeHTML(item.name)}</div>
                <div style="color:var(--ink-muted)">${escapeHTML(item.variant)} &bull; ${item.qty}x ${formatIDR(item.price)}</div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid #f3f4f6;font-size:13px">
          <span style="color:var(--ink-muted)">${escapeHTML(order.paymentMethod)}</span>
          <span>Total: <strong style="font-family:var(--font-display);font-size:15px;color:var(--brand)">${formatIDR(order.total)}</strong></span>
        </div>
      </article>
    `
      )
      .join('');
  }

  function renderVoucherModal() {
    const list = document.getElementById('voucherModalList');
    list.innerHTML = VOUCHERS.map(
      (v) => `
      <div class="voucher-ticket">
        <div>
          <code class="voucher-code-pill">${escapeHTML(v.code)}</code>
          <h4 style="margin-top:8px">${escapeHTML(v.title)}</h4>
          <p>${escapeHTML(v.desc)}</p>
        </div>
        <button type="button" class="btn-primary" data-claim-modal-voucher="${escapeHTML(v.code)}">Pakai</button>
      </div>
    `
    ).join('');
  }

  // ---------- Header Badges ----------
  function updateHeaderBadges() {
    const cartCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const cartBadge = document.getElementById('cartBadge');
    cartBadge.hidden = cartCount === 0;
    cartBadge.textContent = String(cartCount);

    const wishBadge = document.getElementById('wishlistBadge');
    wishBadge.hidden = state.wishlist.length === 0;
    wishBadge.textContent = String(state.wishlist.length);

    document.getElementById('ordersCountLabel').textContent = `${state.orders.length} riwayat`;
  }

  // ---------- Global Event Wiring ----------
  function bindEvents() {
    // Hero Carousel
    document.getElementById('heroPrev').addEventListener('click', () => {
      goHeroSlide(state.heroIndex - 1);
      startHeroAutoplay();
    });
    document.getElementById('heroNext').addEventListener('click', () => {
      goHeroSlide(state.heroIndex + 1);
      startHeroAutoplay();
    });
    document.getElementById('heroCarousel').addEventListener('mouseenter', stopHeroAutoplay);
    document.getElementById('heroCarousel').addEventListener('mouseleave', startHeroAutoplay);

    document.getElementById('heroDots').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dot]');
      if (!btn) return;
      goHeroSlide(Number(btn.dataset.dot));
      startHeroAutoplay();
    });

    document.getElementById('heroSlides').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hero-action]');
      if (!btn) return;
      const slide = HERO_SLIDES[Number(btn.dataset.slide)];
      const action = btn.dataset.heroAction === 'primary' ? slide.ctaAction : slide.secondaryAction;
      handleHeroAction(action);
    });

    // Category dropdown toggle
    const catBtn = document.getElementById('headerCatBtn');
    const catDrop = document.getElementById('catDropdown');
    catBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !catDrop.hidden;
      catDrop.hidden = open;
      catBtn.setAttribute('aria-expanded', String(!open));
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.header-cat-wrap')) {
        catDrop.hidden = true;
        catBtn.setAttribute('aria-expanded', 'false');
      }
      if (!e.target.closest('.search-wrap')) {
        document.getElementById('searchSuggestions').hidden = true;
      }
    });

    // Search form & live suggestions
    const searchInput = document.getElementById('searchInput');
    const searchClearBtn = document.getElementById('searchClearBtn');

    searchInput.addEventListener('input', (e) => {
      const val = e.target.value;
      searchClearBtn.hidden = !val;
      state.filters.search = val;
      renderSearchSuggestions(val);
      renderCatalog();
    });

    document.getElementById('searchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.filters.search = searchInput.value;
      document.getElementById('searchSuggestions').hidden = true;
      renderCatalog();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });

    searchClearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchClearBtn.hidden = true;
      state.filters.search = '';
      document.getElementById('searchSuggestions').hidden = true;
      renderCatalog();
    });

    // Hot search tags
    document.querySelectorAll('.hot-tag').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = btn.dataset.query;
        searchInput.value = q;
        searchClearBtn.hidden = false;
        state.filters.search = q;
        renderCatalog();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Reset Home logo click
    document.getElementById('resetHomeBtn').addEventListener('click', (e) => {
      e.preventDefault();
      resetAllFilters();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Flash sale "Lihat Semua Promo"
    document.getElementById('filterFlashOnlyBtn').addEventListener('click', () => {
      state.filters.flashOnly = true;
      syncFilterUI();
      renderCatalog();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });

    // Clear store filter
    document.getElementById('clearStoreFilterBtn').addEventListener('click', () => {
      state.filters.storeId = '';
      renderCatalog();
    });

    // Sidebar filter inputs
    document.getElementById('minPriceInput').addEventListener('input', (e) => {
      state.filters.minPrice = e.target.value ? Number(e.target.value) : null;
      renderCatalog();
    });
    document.getElementById('maxPriceInput').addEventListener('input', (e) => {
      state.filters.maxPrice = e.target.value ? Number(e.target.value) : null;
      renderCatalog();
    });

    document.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const already = btn.classList.contains('is-active');
        document.querySelectorAll('.chip-btn').forEach((b) => b.classList.remove('is-active'));
        if (already) {
          state.filters.minPrice = null;
          state.filters.maxPrice = null;
        } else {
          btn.classList.add('is-active');
          state.filters.minPrice = btn.dataset.min ? Number(btn.dataset.min) : null;
          state.filters.maxPrice = btn.dataset.max ? Number(btn.dataset.max) : null;
        }
        syncFilterUI();
        renderCatalog();
      });
    });

    document.getElementById('filterOfficial').addEventListener('change', (e) => {
      state.filters.officialOnly = e.target.checked;
      renderCatalog();
    });
    document.getElementById('filterFreeShip').addEventListener('change', (e) => {
      state.filters.freeShipOnly = e.target.checked;
      renderCatalog();
    });
    document.getElementById('filterFlash').addEventListener('change', (e) => {
      state.filters.flashOnly = e.target.checked;
      renderCatalog();
    });
    document.getElementById('filterRating48').addEventListener('change', (e) => {
      state.filters.rating48Only = e.target.checked;
      renderCatalog();
    });
    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.filters.sort = e.target.value;
      renderCatalog();
    });

    document.getElementById('resetAllFiltersBtn').addEventListener('click', resetAllFilters);
    document.getElementById('emptyResetBtn').addEventListener('click', resetAllFilters);

    // Mobile filter drawer
    document.getElementById('openMobileFilterBtn').addEventListener('click', () => {
      openOverlay('filterSidebar');
    });
    document.getElementById('closeMobileFilterBtn').addEventListener('click', closeAllOverlays);

    // Header Drawers & Modals
    document.getElementById('openCartBtn').addEventListener('click', () => {
      renderCartDrawer();
      openOverlay('cartDrawer');
    });
    document.getElementById('openWishlistBtn').addEventListener('click', () => {
      renderWishlistDrawer();
      openOverlay('wishlistDrawer');
    });
    document.getElementById('openOrdersBtn').addEventListener('click', () => {
      renderOrdersModal();
      openOverlay('ordersModal');
    });
    document.getElementById('openOrdersTopBtn').addEventListener('click', () => {
      renderOrdersModal();
      openOverlay('ordersModal');
    });
    document.getElementById('openVoucherInfoBtn').addEventListener('click', () => {
      renderVoucherModal();
      openOverlay('voucherModal');
    });
    document.getElementById('footerVoucherBtn').addEventListener('click', () => {
      renderVoucherModal();
      openOverlay('voucherModal');
    });

    // Close controls
    document.getElementById('overlayBackdrop').addEventListener('click', closeAllOverlays);
    document.getElementById('closeProductModal').addEventListener('click', closeAllOverlays);
    document.getElementById('closeCartDrawer').addEventListener('click', closeAllOverlays);
    document.getElementById('closeWishlistDrawer').addEventListener('click', closeAllOverlays);
    document.getElementById('closeCheckoutModal').addEventListener('click', closeAllOverlays);
    document.getElementById('closeOrdersModal').addEventListener('click', closeAllOverlays);
    document.getElementById('closeVoucherModal').addEventListener('click', closeAllOverlays);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    // Voucher apply in Cart Drawer
    document.getElementById('applyVoucherBtn').addEventListener('click', () => {
      applyVoucherCode(document.getElementById('voucherInput').value);
    });
    document.getElementById('proceedCheckoutBtn').addEventListener('click', openCheckoutModal);

    // Delegated Click Handler for Dynamic Content
    document.addEventListener('click', (e) => {
      // Claim voucher promo cards
      const claimBtn = e.target.closest('[data-voucher]');
      if (claimBtn) {
        claimVoucher(claimBtn.dataset.voucher);
        return;
      }

      // Apply voucher quick chip in cart
      const vChip = e.target.closest('[data-voucher-apply]');
      if (vChip) {
        applyVoucherCode(vChip.dataset.voucherApply);
        return;
      }

      // Claim voucher inside voucher modal
      const modalVBtn = e.target.closest('[data-claim-modal-voucher]');
      if (modalVBtn) {
        claimVoucher(modalVBtn.dataset.claimModalVoucher);
        renderCartDrawer();
        openOverlay('cartDrawer');
        return;
      }

      // Category selection (strip & sidebar)
      const catEl = e.target.closest('[data-category]');
      if (catEl) {
        state.filters.category = catEl.dataset.category;
        renderCatalog();
        if (catEl.classList.contains('cat-tile')) {
          document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      // Category selection from header dropdown
      const catDropEl = e.target.closest('[data-category-dropdown]');
      if (catDropEl) {
        state.filters.category = catDropEl.dataset.categoryDropdown;
        catDrop.hidden = true;
        catBtn.setAttribute('aria-expanded', 'false');
        renderCatalog();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      // City filter
      const cityEl = e.target.closest('[data-city]');
      if (cityEl) {
        state.filters.city = cityEl.dataset.city;
        renderCatalog();
        return;
      }

      // Store card filter
      const storeEl = e.target.closest('[data-store]');
      if (storeEl) {
        const sid = storeEl.dataset.store;
        state.filters.storeId = state.filters.storeId === sid ? '' : sid;
        renderCatalog();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      // Search suggestion click
      const sugEl = e.target.closest('[data-suggestion-product]');
      if (sugEl) {
        document.getElementById('searchSuggestions').hidden = true;
        openProductModal(sugEl.dataset.suggestionProduct);
        return;
      }

      // Remove active filter pill
      const remFilter = e.target.closest('[data-remove-filter]');
      if (remFilter) {
        const k = remFilter.dataset.removeFilter;
        if (k === 'category') state.filters.category = 'all';
        else if (k === 'price') {
          state.filters.minPrice = null;
          state.filters.maxPrice = null;
          document.querySelectorAll('.chip-btn').forEach((b) => b.classList.remove('is-active'));
        } else if (typeof state.filters[k] === 'boolean') {
          state.filters[k] = false;
        } else {
          state.filters[k] = '';
        }
        syncFilterUI();
        renderCatalog();
        return;
      }

      if (e.target.id === 'inlineResetFiltersBtn') {
        resetAllFilters();
        return;
      }

      // Wishlist toggle
      const wishBtn = e.target.closest('[data-toggle-wish]');
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.toggleWish);
        return;
      }

      // Move wishlist to cart
      const wishCartBtn = e.target.closest('[data-wish-to-cart]');
      if (wishCartBtn) {
        addToCart(wishCartBtn.dataset.wishToCart);
        renderCartDrawer();
        openOverlay('cartDrawer');
        return;
      }

      // Quick add to cart on product card
      const quickAdd = e.target.closest('[data-quick-add]');
      if (quickAdd) {
        e.stopPropagation();
        addToCart(quickAdd.dataset.quickAdd);
        return;
      }

      // Open product detail modal
      const openProd = e.target.closest('[data-open-product]');
      if (openProd) {
        openProductModal(openProd.dataset.openProduct);
        return;
      }

      // Product modal variant selections
      const selColor = e.target.closest('[data-select-color]');
      if (selColor) {
        state.modalVariant.color = selColor.dataset.selectColor;
        renderProductModalBody();
        return;
      }
      const selSize = e.target.closest('[data-select-size]');
      if (selSize) {
        state.modalVariant.size = selSize.dataset.selectSize;
        renderProductModalBody();
        return;
      }
      if (e.target.id === 'pmQtyMinus' && state.modalVariant.qty > 1) {
        state.modalVariant.qty -= 1;
        renderProductModalBody();
        return;
      }
      if (e.target.id === 'pmQtyPlus' && state.activeModalProduct && state.modalVariant.qty < state.activeModalProduct.stock) {
        state.modalVariant.qty += 1;
        renderProductModalBody();
        return;
      }
      if (e.target.id === 'pmAddCartBtn' && state.activeModalProduct) {
        addToCart(
          state.activeModalProduct.id,
          state.modalVariant.size,
          state.modalVariant.color,
          state.modalVariant.qty
        );
        closeAllOverlays();
        return;
      }
      if (e.target.id === 'pmBuyNowBtn' && state.activeModalProduct) {
        // Select only this item for direct checkout
        state.cart.forEach((i) => (i.selected = false));
        addToCart(
          state.activeModalProduct.id,
          state.modalVariant.size,
          state.modalVariant.color,
          state.modalVariant.qty,
          true
        );
        openCheckoutModal();
        return;
      }

      // Cart drawer interactions
      if (e.target.id === 'cartStartShopBtn') {
        closeAllOverlays();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (e.target.id === 'cartClearBtn') {
        state.cart = [];
        saveStorage(STORAGE_KEYS.CART, state.cart);
        updateHeaderBadges();
        renderCartDrawer();
        return;
      }

      const minusKey = e.target.closest('[data-cart-minus]');
      if (minusKey) {
        const item = state.cart.find((i) => i.key === minusKey.dataset.cartMinus);
        if (item) {
          if (item.qty > 1) item.qty -= 1;
          else state.cart = state.cart.filter((i) => i.key !== item.key);
          saveStorage(STORAGE_KEYS.CART, state.cart);
          updateHeaderBadges();
          renderCartDrawer();
        }
        return;
      }

      const plusKey = e.target.closest('[data-cart-plus]');
      if (plusKey) {
        const item = state.cart.find((i) => i.key === plusKey.dataset.cartPlus);
        if (item) {
          item.qty += 1;
          saveStorage(STORAGE_KEYS.CART, state.cart);
          updateHeaderBadges();
          renderCartDrawer();
        }
        return;
      }

      const remKey = e.target.closest('[data-cart-remove]');
      if (remKey) {
        state.cart = state.cart.filter((i) => i.key !== remKey.dataset.cartRemove);
        saveStorage(STORAGE_KEYS.CART, state.cart);
        updateHeaderBadges();
        renderCartDrawer();
        return;
      }

      // Post-checkout actions
      if (e.target.id === 'successViewOrdersBtn') {
        renderOrdersModal();
        openOverlay('ordersModal');
        return;
      }
      if (e.target.id === 'successContinueBtn') {
        closeAllOverlays();
        return;
      }
    });

    // Cart checkboxes
    document.addEventListener('change', (e) => {
      if (e.target.id === 'cartSelectAll') {
        state.cart.forEach((i) => (i.selected = e.target.checked));
        saveStorage(STORAGE_KEYS.CART, state.cart);
        renderCartDrawer();
      } else if (e.target.matches('[data-cart-check]')) {
        const item = state.cart.find((i) => i.key === e.target.dataset.cartCheck);
        if (item) {
          item.selected = e.target.checked;
          saveStorage(STORAGE_KEYS.CART, state.cart);
          renderCartDrawer();
        }
      }
    });
  }

  // ---------- Initialize ----------
  function init() {
    renderHero();
    startHeroAutoplay();
    initFlashCountdown();
    renderFlashSale();
    renderCategories();
    renderOfficialStores();
    renderCatalog();
    updateHeaderBadges();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
