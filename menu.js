document.addEventListener('DOMContentLoaded', () => {
  const categoriesBar = document.getElementById('categoriesBar');
  const menuRoot = document.getElementById('menuRoot');
  const searchInput = document.getElementById('menuSearch');
  const langButtons = Array.from(document.querySelectorAll('.lang-btn'));

  // Элементы корзины
  const cartBarWrap = document.getElementById('cartBarWrap');
  const openCartBtn = document.getElementById('openCartBtn');
  const cartBarCount = document.getElementById('cartBarCount');
  const cartBarTotal = document.getElementById('cartBarTotal');
  const cartModal = document.getElementById('cartModal');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartItemsList = document.getElementById('cartItemsList');
  const modalTotalSum = document.getElementById('modalTotalSum');
  const orderNote = document.getElementById('orderNote');
  const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');

  let currentLang = 'ru';
  let searchQuery = '';
  const cart = new Map(); // dishId -> qty
  let sectionObserver = null;

  // Встроенная SVG-заглушка, если фото блюда ещё не загружено в images/menu/
  const FALLBACK_IMG =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#dce4ef"/>
        <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#5a6882" font-family="sans-serif" font-size="14" font-weight="600">ХАН-ТЕҢИРИ</text>
      </svg>`
    );

  function t(key) {
    return UI_I18N[currentLang]?.[key] || UI_I18N.ru[key] || key;
  }

  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
  }

  /* ========================================================================
     1. РЕНДЕР ПОЛОСЫ КАТЕГОРИЙ И СПИСКА БЛЮД
     ======================================================================== */
  function renderMenu() {
    const q = searchQuery.trim().toLowerCase();

    const filteredCategories = MENU_CATEGORIES.map((cat) => {
      const items = q
        ? cat.items.filter(
            (item) =>
              item.name.toLowerCase().includes(q) ||
              item.desc.toLowerCase().includes(q)
          )
        : cat.items;
      return { ...cat, items };
    }).filter((cat) => cat.items.length > 0);

    // Полоса категорий
    categoriesBar.innerHTML = '';
    filteredCategories.forEach((cat, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-btn' + (idx === 0 ? ' active' : '');
      btn.dataset.target = cat.id;
      btn.textContent = cat.title[currentLang] || cat.title.ru;
      categoriesBar.appendChild(btn);
    });

    // Секции с карточками блюд
    menuRoot.innerHTML = '';
    if (!filteredCategories.length) {
      menuRoot.innerHTML = `<p style="text-align:center;color:#5a6882;padding:32px 0;">${t('emptySearch')}</p>`;
      return;
    }

    filteredCategories.forEach((cat) => {
      const section = document.createElement('section');
      section.id = cat.id;
      section.className = 'menu-section';

      const heading = document.createElement('h2');
      heading.className = 'menu-section-title';
      heading.textContent = cat.title[currentLang] || cat.title.ru;
      section.appendChild(heading);

      const grid = document.createElement('div');
      grid.className = 'dishes-grid';

      cat.items.forEach((item) => {
        const qty = cart.get(item.id) || 0;
        const card = document.createElement('article');
        card.className = 'dish-card';
        card.innerHTML = `
          <img class="dish-img" src="${item.img}" alt="${item.name}" loading="lazy">
          <div class="dish-body">
            <div>
              <h3 class="dish-title">${item.name}</h3>
              <p class="dish-desc">${item.desc}</p>
            </div>
            <div class="dish-bottom">
              <div class="dish-price-box">
                <span class="dish-price">${item.price} ${t('currency')}</span>
                <span class="dish-weight">${item.weight}</span>
              </div>
              <div class="qty-control">
                <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Уменьшить">−</button>
                <span class="qty-val" data-qty-for="${item.id}">${qty}</span>
                <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Добавить">+</button>
              </div>
            </div>
          </div>
        `;
        const imgEl = card.querySelector('.dish-img');
        imgEl.addEventListener('error', () => {
          if (imgEl.src !== FALLBACK_IMG) imgEl.src = FALLBACK_IMG;
        });
        grid.appendChild(card);
      });

      section.appendChild(grid);
      menuRoot.appendChild(section);
    });

    setupScrollSpy();
  }

  /* ========================================================================
     2. ГОРИЗОНТАЛЬНЫЙ СЛАЙД КАТЕГОРИЙ (TOUCH SWIPE + MOUSE DRAG + SCROLL SPY)
     ======================================================================== */
  let isDragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;
  let hasDragged = false;

  categoriesBar.addEventListener('mousedown', (e) => {
    isDragging = true;
    hasDragged = false;
    categoriesBar.classList.add('dragging');
    dragStartX = e.pageX - categoriesBar.offsetLeft;
    dragStartScroll = categoriesBar.scrollLeft;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
    categoriesBar.classList.remove('dragging');
  });

  categoriesBar.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - categoriesBar.offsetLeft;
    const walk = x - dragStartX;
    if (Math.abs(walk) > 5) hasDragged = true;
    categoriesBar.scrollLeft = dragStartScroll - walk;
  });

  // Клик по кнопке категории
  categoriesBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-btn');
    if (!btn) return;
    if (hasDragged) {
      e.preventDefault();
      return;
    }

    const targetSection = document.getElementById(btn.dataset.target);
    if (!targetSection) return;

    setActiveCategoryButton(btn.dataset.target);
    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  function setActiveCategoryButton(targetId) {
    const buttons = Array.from(categoriesBar.querySelectorAll('.cat-btn'));
    buttons.forEach((b) => {
      const isActive = b.dataset.target === targetId;
      b.classList.toggle('active', isActive);
      if (isActive) {
        b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
  }

  function setupScrollSpy() {
    if (sectionObserver) sectionObserver.disconnect();
    const sections = Array.from(menuRoot.querySelectorAll('.menu-section'));
    if (!sections.length || !('IntersectionObserver' in window)) return;

    sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCategoryButton(entry.target.id);
          }
        });
      },
      { rootMargin: '-155px 0px -65% 0px', threshold: 0 }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ========================================================================
     3. КОРЗИНА И ОТПРАВКА ЗАКАЗА В WHATSAPP
     ======================================================================== */
  function findDishById(id) {
    for (const cat of MENU_CATEGORIES) {
      const found = cat.items.find((i) => i.id === id);
      if (found) return found;
    }
    return null;
  }

  function updateQty(id, delta) {
    const next = Math.max(0, (cart.get(id) || 0) + delta);
    if (next === 0) {
      cart.delete(id);
    } else {
      cart.set(id, next);
    }

    document.querySelectorAll(`[data-qty-for="${id}"]`).forEach((el) => {
      el.textContent = String(next);
    });

    syncCartUI();
  }

  function syncCartUI() {
    let totalCount = 0;
    let totalSum = 0;

    cart.forEach((qty, id) => {
      const dish = findDishById(id);
      if (!dish) return;
      totalCount += qty;
      totalSum += dish.price * qty;
    });

    cartBarWrap.hidden = totalCount === 0;
    cartBarCount.textContent = `${t('cartWord')} · ${totalCount}`;
    cartBarTotal.textContent = `${totalSum} ${t('currency')}`;
    modalTotalSum.textContent = `${totalSum} ${t('currency')}`;

    renderCartModalList();
  }

  function renderCartModalList() {
    cartItemsList.innerHTML = '';
    if (!cart.size) {
      cartModal.hidden = true;
      return;
    }

    cart.forEach((qty, id) => {
      const dish = findDishById(id);
      if (!dish) return;

      const row = document.createElement('div');
      row.className = 'cart-row';
      row.innerHTML = `
        <div class="cart-row-info">
          <div class="cart-row-name">${dish.name}</div>
          <div class="cart-row-sub">${dish.price} × ${qty} = ${dish.price * qty} ${t('currency')}</div>
        </div>
        <div class="qty-control">
          <button type="button" class="qty-btn" data-action="dec" data-id="${dish.id}">−</button>
          <span class="qty-val">${qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-id="${dish.id}">+</button>
        </div>
      `;
      cartItemsList.appendChild(row);
    });
  }

  // Делегирование кнопок + / - на всей странице меню и в модальном окне
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('.qty-btn');
    if (!btn) return;
    const id = btn.dataset.id;
    const delta = btn.dataset.action === 'inc' ? 1 : -1;
    updateQty(id, delta);
  });

  openCartBtn.addEventListener('click', () => {
    renderCartModalList();
    cartModal.hidden = false;
  });

  closeCartBtn.addEventListener('click', () => {
    cartModal.hidden = true;
  });

  cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.hidden = true;
  });

  sendWhatsappBtn.addEventListener('click', () => {
    if (!cart.size) return;

    const lines = ['Здравствуйте! Заказ из меню ХАН-ТЕҢИРИ:', ''];
    let total = 0;
    let idx = 1;

    cart.forEach((qty, id) => {
      const dish = findDishById(id);
      if (!dish) return;
      const sum = dish.price * qty;
      total += sum;
      lines.push(`${idx}. ${dish.name} — ${qty} шт. (${sum} сом)`);
      idx++;
    });

    lines.push('', `Итого: ${total} сом`);
    const note = orderNote.value.trim();
    if (note) {
      lines.push(`Комментарий: ${note}`);
    }

    const url = `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodeURIComponent(lines.join('
'))}`;
    window.location.href = url;
  });

  /* ========================================================================
     4. ПОИСК И ПЕРЕКЛЮЧЕНИЕ ЯЗЫКОВ (RU / KG / EN)
     ======================================================================== */
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentLang = btn.dataset.lang;
      langButtons.forEach((b) => b.classList.toggle('active', b === btn));
      applyTranslations();
      renderMenu();
      syncCartUI();
    });
  });

  applyTranslations();
  renderMenu();
});
