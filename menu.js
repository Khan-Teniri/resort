document.addEventListener('DOMContentLoaded', () => {
  const catContainer = document.getElementById('catContainer');
  const menuGrid = document.getElementById('menuGrid');
  const searchInput = document.getElementById('searchInput');
  const langButtons = document.querySelectorAll('.lang-btn');

  let currentLang = localStorage.getItem('khanteniri_lang') || 'ru';
  if (!UI_I18N[currentLang]) currentLang = 'ru';
  let currentCat = 'all';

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

  function renderCategories() {
    if (!catContainer) return;
    const cats = t('cats');
    catContainer.innerHTML = Object.keys(cats)
      .map((key) => {
        const activeClass = key === currentCat ? ' active' : '';
        return `<button type="button" class="cat-btn${activeClass}" data-cat="${escapeHtml(key)}">${escapeHtml(cats[key])}</button>`;
      })
      .join('');
  }

  function renderMenu() {
    if (!menuGrid) return;
    const searchVal = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const currency = t('currency');

    const filtered = MENU_ITEMS.filter((item) => {
      const matchCat = currentCat === 'all' || item.cat === currentCat;
      if (!matchCat) return false;
      if (!searchVal) return true;

      const localized = item[currentLang] || item.ru;
      const allTexts = [
        localized.name,
        localized.desc,
        item.ru && item.ru.name,
        item.kg && item.kg.name,
        item.en && item.en.name
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return allTexts.includes(searchVal);
    });

    if (filtered.length === 0) {
      menuGrid.innerHTML = `<p class="empty-state">${escapeHtml(t('emptySearch'))}</p>`;
      return;
    }

    menuGrid.innerHTML = filtered
      .map((item) => {
        const localized = item[currentLang] || item.ru;
        const name = escapeHtml(localized.name);
        const desc = escapeHtml(localized.desc);
        const img = escapeHtml(item.img || 'image/logo.png');

        return `
          <article class="menu-card">
            <img src="${img}" class="card-img" alt="${name}" loading="lazy" onerror="this.src='image/logo.png'">
            <div class="card-body">
              <div>
                <div class="card-header">
                  <div class="card-title">${name}</div>
                  <div class="price-badge">${item.price} ${escapeHtml(currency)}</div>
                </div>
                <div class="desc">${desc}</div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function setLanguage(lang) {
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
  }

  // Переключение языка (РУС / КЫРГ / ENG)
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang);
    });
  });

  // Поиск по блюдам
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      renderMenu();
    });
  }

  // Клик и горизонтальный скролл категорий
  if (catContainer) {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let moved = false;

    catContainer.addEventListener('mousedown', (e) => {
      isDown = true;
      moved = false;
      startX = e.pageX - catContainer.offsetLeft;
      scrollLeft = catContainer.scrollLeft;
      catContainer.classList.add('dragging');
    });

    window.addEventListener('mouseup', () => {
      isDown = false;
      catContainer.classList.remove('dragging');
    });

    catContainer.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - catContainer.offsetLeft;
      const walk = x - startX;
      if (Math.abs(walk) > 4) moved = true;
      catContainer.scrollLeft = scrollLeft - walk;
    });

    catContainer.addEventListener('click', (e) => {
      if (moved) return;
      const btn = e.target.closest('.cat-btn');
      if (!btn) return;
      currentCat = btn.dataset.cat;
      renderCategories();
      renderMenu();
    });
  }

  // Первый запуск
  setLanguage(currentLang);
});
