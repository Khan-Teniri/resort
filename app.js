document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. УНИВЕРСАЛЬНЫЙ СЛАЙДЕР С ПОДДЕРЖКОЙ СВАЙПОВ И УМНОЙ ПАУЗОЙ ВИДЕО
     ======================================================================== */
  function initSlider({
    rootSelector,
    slideSelector,
    dotsSelector,
    prevSelector = null,
    nextSelector = null,
    counterSelector = null,
    autoplayMs = 0
  }) {
    const root = document.querySelector(rootSelector);
    if (!root) return;

    const slides = Array.from(root.querySelectorAll(slideSelector));
    const dotsContainer = dotsSelector ? document.querySelector(dotsSelector) : null;
    const prevBtn = prevSelector ? document.querySelector(prevSelector) : null;
    const nextBtn = nextSelector ? document.querySelector(nextSelector) : null;
    const counterEl = counterSelector ? document.querySelector(counterSelector) : null;

    if (!slides.length) return;

    let current = 0;
    let timer = null;
    let isInViewport = true;

    // Создаём точки индикатора
    const dots = [];
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.ariaLabel = `Слайд ${idx + 1}`;
        if (idx === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
          goTo(idx);
          restartAutoplay();
        });
        dotsContainer.appendChild(dot);
        dots.push(dot);
      });
    }

    function syncVideoPlayback(activeSlide) {
      slides.forEach((slide) => {
        const video = slide.querySelector('video');
        if (!video) return;

        if (slide === activeSlide && isInViewport) {
          // Подгружаем src только в момент показа слайда
          if (!video.src && video.dataset.src) {
            video.src = video.dataset.src;
          }
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
        } else {
          video.pause();
        }
      });
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, idx) => {
        slide.classList.toggle('active', idx === current);
      });
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === current);
      });
      if (counterEl) {
        counterEl.textContent = `${current + 1} / ${slides.length}`;
      }
      syncVideoPlayback(slides[current]);
    }

    function startAutoplay() {
      if (!autoplayMs || slides.length < 2) return;
      stopAutoplay();
      timer = window.setInterval(() => {
        if (isInViewport && !document.hidden) {
          goTo(current + 1);
        }
      }, autoplayMs);
    }

    function stopAutoplay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goTo(current - 1);
        restartAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goTo(current + 1);
        restartAutoplay();
      });
    }

    // Свайпы на сенсорных экранах
    let touchStartX = 0;
    let touchStartY = 0;

    root.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    root.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        goTo(dx < 0 ? current + 1 : current - 1);
        restartAutoplay();
      }
    }, { passive: true });

    // Останавливаем видео и таймер, когда блок ушёл за пределы экрана (экономия CPU и батареи)
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          isInViewport = entry.isIntersecting;
          syncVideoPlayback(slides[current]);
        });
      }, { threshold: 0.2 });
      observer.observe(root);
    }

    // Пауза при сворачивании вкладки
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        slides.forEach((s) => s.querySelector('video')?.pause());
      } else {
        syncVideoPlayback(slides[current]);
      }
    });

    goTo(0);
    startAutoplay();
  }

  // Инициализация Hero и Барнхаусов
  initSlider({
    rootSelector: '#heroSlider',
    slideSelector: '.hero-slide',
    dotsSelector: '#heroDots',
    autoplayMs: 6500
  });

  initSlider({
    rootSelector: '#barnSlider',
    slideSelector: '.barn-slide',
    dotsSelector: '#barnDots',
    prevSelector: '#barnPrev',
    nextSelector: '#barnNext',
    counterSelector: '#barnCounter',
    autoplayMs: 0
  });

  /* ========================================================================
     2. ОНЛАЙН-КАМЕРЫ ПО КЛИКУ (БЕЗ ВЫЛЕТОВ RAM И ВСПЛЫВАЮЩИХ ОКОН)
     ======================================================================== */
  const camCards = Array.from(document.querySelectorAll('.cam-card'));

  function stopCamera(card) {
    const viewport = card.querySelector('.cam-viewport');
    const stopBtn = card.querySelector('.cam-stop-btn');
    const iframe = viewport.querySelector('iframe');
    if (iframe) {
      iframe.src = 'about:blank';
      iframe.remove();
    }
    const placeholder = viewport.querySelector('.cam-placeholder');
    if (placeholder) placeholder.hidden = false;
    if (stopBtn) stopBtn.hidden = true;
  }

  camCards.forEach((card) => {
    const playBtn = card.querySelector('.cam-play-btn');
    const stopBtn = card.querySelector('.cam-stop-btn');
    const viewport = card.querySelector('.cam-viewport');
    const placeholder = card.querySelector('.cam-placeholder');

    playBtn?.addEventListener('click', () => {
      // На мобильных устройствах держим активным 1 поток за раз, чтобы Safari/Chrome не вылетал по памяти
      if (window.innerWidth <= 768) {
        camCards.forEach((other) => {
          if (other !== card) stopCamera(other);
        });
      }

      const iframe = document.createElement('iframe');
      iframe.src = card.dataset.camUrl;
      iframe.title = card.dataset.camTitle || 'Онлайн-камера';
      iframe.loading = 'lazy';
      // Блокируем allow-popups, чтобы плеер камеры не открывал лишние окна/вкладки
      iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      iframe.setAttribute('allow', 'autoplay; fullscreen');

      if (placeholder) placeholder.hidden = true;
      viewport.appendChild(iframe);
      if (stopBtn) stopBtn.hidden = false;
    });

    stopBtn?.addEventListener('click', () => stopCamera(card));
  });
});
