document.addEventListener('DOMContentLoaded', () => {
  const categoriesBar = document.getElementById('categoriesBar');
  const menuRoot = document.getElementById('menuRoot');
  const menuSearch = document.getElementById('menuSearch');
  const langButtons = document.querySelectorAll('.lang-btn');

  const cartBarWrap = document.getElementById('cartBarWrap');
  const openCartBtn = document.getElementById('openCartBtn');
  const cartBarCount = document.getElementById('cartBarCount');
  const cartBarTotal = document.getElementById('cartBarTotal');

  const cartModal = document.getElementById('cartModal');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartItemsList = document.getElementById('cartItemsList');
  const modalTotalSum = document.getElementById('modalTotalSum');
  const orderNoteInput = document.getElementById('orderNote');
  const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');

  let currentLang = localStorage.getItem('khanteniri_lang') || 'ru';
  if (!UI_I18N[currentLang]) currentLang = 'ru';

  let activeCatId = MENU_CATEGORIES.length ? MENU_CATEGORIES[0].id : '';
  let searchQuery = '';
  const cart = new Map(); // id -> qty

  // Универсальный хелпер для получения перевода (поддерживает и {ru, kg, en}, и обычные строки)
  function loc(val, lang = currentLang) {
    if (val && typeof val === 'object') {
      return val[lang] || val.ru || Object.values(val)[0] || '';
    }
    return val != null ? String(val) : '';
  }

  function t(key) {
    return (UI_I18N[currentLang] && UI_I18N[currentLang][key]) || UI_I18N.ru[key] || '';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function findItemById(id) {
    for (const cat of MENU_CATEGORIES) {
      const found = cat.items.find((item) => item.id === id);
      if (found) return found;
    }
    return null;
  }

  // Применение языка ко всем статическим элементам и перерисовка меню/корзины
  function applyLanguage(lang) {
    if (!UI_I18N[lang]) return;
    currentLang = lang;
    localStorage.setItem('khanteniri_lang', lang);
    document.documentElement.lang = lang;

    langButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    renderCategories();
    renderMenu();
    updateCartUI();
  }

  // Рендер горизонтальной полосы категорий
  function renderCategories() {
    if (!categoriesBar) return;
    categoriesBar.innerHTML = MENU_CATEGORIES.map((cat) => {
      const isActive = cat.id === activeCatId ? ' active' : '';
      return `<button type="button" class="cat-btn${isActive}" data-cat="${escapeHtml(cat.id)}">${escapeHtml(loc(cat.title))}</button>`;
    }).join('');
  }

  // Рендер секций и карточек блюд
  function renderMenu() {
    if (!menuRoot) return;
    const q = searchQuery.trim().toLowerCase();
    const currency = t('currency');
    let html = '';

    MENU_CATEGORIES.forEach((cat) => {
      const filteredItems = cat.items.filter((item) => {
        if (!q) return true;
        // Ищем по всем языкам, чтобы поиск работал независимо от выбранной раскладки
        const hay = [
          loc(item.name, 'ru'),
          loc(item.name, 'kg'),
          loc(item.name, 'en'),
          loc(item.desc, 'ru'),
          loc(item.desc, 'kg'),
          loc(item.desc, 'en')
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      });

      if (!filteredItems.length) return;

      const cardsHtml = filteredItems.map((item) => {
        const qty = cart.get(item.id) || 0;
        const name = escapeHtml(loc(item.name));
        const desc = escapeHtml(loc(item.desc));
        const weight = escapeHtml(loc(item.weight));
        const img = escapeHtml(item.img || 'image/logo.png');

        return `
          <article class="dish-card" data-id="${escapeHtml(item.id)}">
            <img class="dish-img" src="${img}" alt="${name}" loading="lazy" onerror="this.src='image/logo.png'">
            <div class="dish-body">
              <div>
                <h3 class="dish-title">${name}</h3>
                <p class="dish-desc">${desc}</p>
              </div>
              <div class="dish-bottom">
                <div class="dish-price-box">
                  <span class="dish-price">${item.price} ${escapeHtml(currency)}</span>
                  <span class="dish-weight">${weight}</span>
                </div>
                <div class="qty-control">
                  <button type="button" class="qty-btn" data-action="dec" data-id="${escapeHtml(item.id)}" aria-label="Уменьшить">−</button>
                  <span class="qty-val">${qty}</span>
                  <button type="button" class="qty-btn" data-action="inc" data-id="${escapeHtml(item.id)}" aria-label="Добавить">+</button>
                </div>
              </div>
            </div>
          </article>
        `;
      }).join('');

      html += `
        <section class="menu-section" id="${escapeHtml(cat.id)}">
          <h2 class="menu-section-title">${escapeHtml(loc(cat.title))}</h2>
          <div class="dishes-grid">${cardsHtml}</div>
        </section>
      `;
    });

    if (!html) {
      html = `<p style="text-align:center;color:var(--text-muted);padding:32px 0;">${escapeHtml(t('emptySearch'))}</p>`;
    }

    menuRoot.innerHTML = html;
  }

  function changeQty(id, delta) {
    const prev = cart.get(id) || 0;
    const next = Math.max(0, prev + delta);
    if (next === 0) {
      cart.delete(id);
    } else {
      cart.set(id, next);
    }
    renderMenu();
    updateCartUI();
  }

  function updateCartUI() {
    let totalCount = 0;
    let totalSum = 0;
    const currency = t('currency');

    cart.forEach((qty, id) => {
      const item = findItemById(id);
      if (!item) return;
      totalCount += qty;
      totalSum += item.price * qty;
    });

    if (cartBarWrap) {
      cartBarWrap.hidden = totalCount === 0;
    }
    if (cartBarCount) {
      cartBarCount.textContent = `${t('cartWord')} · ${totalCount}`;
    }
    if (cartBarTotal) {
      cartBarTotal.textContent = `${totalSum} ${currency}`;
    }
    if (modalTotalSum) {
      modalTotalSum.textContent = `${totalSum} ${currency}`;
    }

    if (cartItemsList) {
      if (totalCount === 0) {
        cartItemsList.innerHTML = `<p style="text-align:center;color:var(--text-muted);margin:16px 0;">${escapeHtml(t('emptyCart'))}</p>`;
      } else {
        let rowsHtml = '';
        cart.forEach((qty, id) => {
          const item = findItemById(id);
          if (!item) return;
          const rowSum = item.price * qty;
          rowsHtml += `
            <div class="cart-row">
              <div class="cart-row-info">
                <div class="cart-row-name">${escapeHtml(loc(item.name))}</div>
                <div class="cart-row-sub">${item.price} ${escapeHtml(currency)} × ${qty} = ${rowSum} ${escapeHtml(currency)}</div>
              </div>
              <div class="qty-control">
                <button type="button" class="qty-btn" data-action="dec" data-id="${escapeHtml(item.id)}">−</button>
                <span class="qty-val">${qty}</span>
                <button type="button" class="qty-btn" data-action="inc" data-id="${escapeHtml(item.id)}">+</button>
              </div>
            </div>
          `;
        });
        cartItemsList.innerHTML = rowsHtml;
      }
    }
  }

  // Переключение языков
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  // Поиск по меню
  if (menuSearch) {
    menuSearch.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      renderMenu();
    });
  }

  // Клик по категории
  if (categoriesBar) {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let moved = false;

    categoriesBar.addEventListener('mousedown', (e) => {
      isDown = true;
      moved = false;
      startX = e.pageX - categoriesBar.offsetLeft;
      scrollLeft = categoriesBar.scrollLeft;
      categoriesBar.classList.add('dragging');
    });

    window.addEventListener('mouseup', () => {
      isDown = false;
      categoriesBar.classList.remove('dragging');
    });

    categoriesBar.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - categoriesBar.offsetLeft;
      const walk = x - startX;
      if (Math.abs(walk) > 4) moved = true;
      categoriesBar.scrollLeft = scrollLeft - walk;
    });

    categoriesBar.addEventListener('click', (e) => {
      if (moved) return;
      const btn = e.target.closest('.cat-btn');
      if (!btn) return;
      const catId = btn.dataset.cat;
      activeCatId = catId;
      renderCategories();
      const targetSec = document.getElementById(catId);
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Подсветка активной категории при прокрутке
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.menu-section');
    let current = activeCatId;
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 180) {
        current = sec.id;
      }
    });
    if (current && current !== activeCatId) {
      activeCatId = current;
      document.querySelectorAll('.cat-btn').forEach((btn) => {
        const active = btn.dataset.cat === activeCatId;
        btn.classList.toggle('active', active);
        if (active && categoriesBar) {
          btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      });
    }
  }, { passive: true });

  // Кнопки + / - в списке блюд и в модалке корзины
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.qty-btn');
    if (!btn) return;
    const id = btn.dataset.id;
    const delta = btn.dataset.action === 'inc' ? 1 : -1;
    changeQty(id, delta);
  });

  // Модалка корзины
  if (openCartBtn && cartModal) {
    openCartBtn.addEventListener('click', () => {
      updateCartUI();
      cartModal.hidden = false;
    });
  }

  if (closeCartBtn && cartModal) {
    closeCartBtn.addEventListener('click', () => {
      cartModal.hidden = true;
    });
  }

  if (cartModal) {
    cartModal.addEventListener('click', (e) => {
      if (e.target === cartModal) cartModal.hidden = true;
    });
  }

  // Отправка заказа в WhatsApp
  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener('click', () => {
      if (cart.size === 0) return;
      const lines = ['Здравствуйте! Заказ из меню ХАН-ТЕҢИРИ:'];
      let total = 0;
      let idx = 1;

      cart.forEach((qty, id) => {
        const item = findItemById(id);
        if (!item) return;
        const ruName = loc(item.name, 'ru');
        const localName = loc(item.name, currentLang);
        const label = localName !== ruName ? `${localName} (${ruName})` : ruName;
        const sub = item.price * qty;
        total += sub;
        lines.push(`${idx}. ${label} × ${qty} = ${sub} сом`);
        idx += 1;
      });

      lines.push(`
Итого: ${total} сом`);
      const note = orderNoteInput ? orderNoteInput.value.trim() : '';
      if (note) {
        lines.push(`Комментарий: ${note}`);
      }

      const url = `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodeURIComponent(lines.join('
'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // Первый запуск
  applyLanguage(currentLang);
});
