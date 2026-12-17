/**
 * Modular Featured Blog Cards Configuration & Glass Illustration Renderer
 *
 * Щоб замінити тимчасову 3D glassmorphism-ілюстрацію на власний PNG/WebP:
 * просто вкажіть шлях у полі `illustrationSrc`, наприклад:
 *   illustrationSrc: '/assets/blog/psychology-3d.webp'
 */
(function () {
  'use strict';

  const FEATURED_BLOG_CARDS = [
    {
      id: 'psychology',
      layout: 'main',
      href: '/blog/chomu-z-kartky-groshi-znykayut-shvydshe',
      theme: 'lavender',
      category: 'psychology',
      categoryI18n: 'blog_cat_psychology',
      hookUk: 'Ефект Spendception у цифрах',
      hookEn: 'The Spendception effect',
      titleUk: 'Чому з картки гроші зникають швидше, ніж готівкою',
      titleEn: 'Why money disappears faster from a card than from cash',
      excerptUk:
        'Як безконтактна оплата прибирає природне гальмо мозку, чому середній чек зростає і як денний ліміт це виправляє.',
      excerptEn:
        "How contactless payments remove our brain's natural spending brake, why average tickets grow, and how a daily allowance fixes it.",
      metaUk: '1 груд 2026 · 5 хв читання',
      metaEn: 'Dec 1, 2026 · 5 min read',
      illustrationKey: 'psychology',
      illustrationSrc: null,
    },
    {
      id: 'investing',
      layout: 'side',
      href: '/blog/kudy-investuvaty-pershi-100',
      theme: 'lime',
      category: 'investing',
      categoryI18n: 'blog_cat_investing',
      hookUk: 'Перші $100, Rule 72 та DCA',
      hookEn: 'First $100, Rule 72 & DCA',
      titleUk: 'Куди інвестувати перші $100: правило 72, магія DCA та оцінка активів',
      titleEn: 'Where to Invest Your First $100: Rule of 72, DCA & Asset Screening',
      excerptUk:
        'Дробні акції, чому регулярність перемагає спроби вгадати ринок і як читати P/E, P/B та комісії ETF.',
      excerptEn:
        'Fractional shares, why steady investing beats market timing, and screening P/E, P/B, and ETF fees.',
      metaUk: '1 груд 2026 · 5 хв читання',
      metaEn: 'Dec 1, 2026 · 5 min read',
      illustrationKey: 'investing',
      illustrationSrc: null,
    },
    {
      id: 'budgeting',
      layout: 'side',
      href: '/blog/pravylo-shchodennoho-limitu',
      theme: 'mint',
      category: 'budgeting',
      categoryI18n: 'blog_cat_budgeting',
      hookUk: 'Ваш безпечний ліміт на день',
      hookEn: 'Your safe daily allowance',
      titleUk: 'Щоденний ліміт замість жорстких рамок: 3 сценарії для залишку',
      titleEn: 'Daily Limit Instead of Rigid Rules: 3 Ways to Handle Unspent Cash',
      excerptUk:
        'Проста формула денного бюджету та 3 моделі розподілу заощадженого: Снігова куля, Плавний розподіл і Скарбничка.',
      excerptEn:
        'Simple daily budget formula plus Snowball, Even Spread, and Piggy Bank leftover modes.',
      metaUk: '28 лис 2026 · 5 хв читання',
      metaEn: 'Nov 28, 2026 · 5 min read',
      illustrationKey: 'budgeting',
      illustrationSrc: null,
    },
  ];

  function renderCategoryIcon(key) {
    if (key === 'psychology') {
      return (
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="2" y="5" width="20" height="14" rx="3" />' +
        '<line x1="2" y1="10" x2="22" y2="10" />' +
        '<line x1="6" y1="15" x2="10" y2="15" />' +
        '</svg>'
      );
    }
    if (key === 'investing') {
      return (
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />' +
        '<polyline points="16 7 22 7 22 13" />' +
        '</svg>'
      );
    }
    return (
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9" />' +
      '<path d="M12 7v5l3 2" />' +
      '</svg>'
    );
  }

  function renderGlassFallback(key) {
    if (key === 'psychology') {
      return (
        '<div class="glass-scene glass-scene-psychology" aria-hidden="true">' +
          '<span class="glass-orb glass-orb-lg"></span>' +
          '<span class="glass-orb glass-orb-sm"></span>' +
          '<div class="glass-bank-card">' +
            '<div class="glass-bank-card-top">' +
              '<span class="glass-chip"></span>' +
              '<span class="glass-wave"></span>' +
            '</div>' +
            '<div class="glass-bank-card-lines">' +
              '<span class="glass-line is-wide"></span>' +
              '<span class="glass-line is-short"></span>' +
            '</div>' +
          '</div>' +
          '<div class="glass-check-badge">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3B1D70" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>' +
          '</div>' +
          '<span class="glass-coin glass-coin-front">₴</span>' +
        '</div>'
      );
    }
    if (key === 'investing') {
      return (
        '<div class="glass-scene glass-scene-investing" aria-hidden="true">' +
          '<div class="glass-bars">' +
            '<span class="glass-bar bar-1"></span>' +
            '<span class="glass-bar bar-2"></span>' +
            '<span class="glass-bar bar-3"></span>' +
          '</div>' +
          '<div class="glass-coin-pill">$100</div>' +
        '</div>'
      );
    }
    return (
      '<div class="glass-scene glass-scene-budgeting" aria-hidden="true">' +
        '<svg class="glass-ribbon-svg" viewBox="0 0 180 110" fill="none">' +
          '<defs>' +
            '<linearGradient id="mintRibbonFill" x1="0" y1="0" x2="180" y2="110" gradientUnits="userSpaceOnUse">' +
              '<stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72" />' +
              '<stop offset="100%" stop-color="#5CE6B5" stop-opacity="0.28" />' +
            '</linearGradient>' +
          '</defs>' +
          '<path d="M12 86C44 82 62 34 94 46C124 57 136 22 168 20" stroke="rgba(255,255,255,0.85)" stroke-width="14" stroke-linecap="round" />' +
          '<path d="M12 86C44 82 62 34 94 46C124 57 136 22 168 20" stroke="#0D4A35" stroke-opacity="0.32" stroke-width="2.5" stroke-linecap="round" />' +
          '<circle cx="48" cy="64" r="5" fill="#FFFFFF" stroke="#0D4A35" stroke-width="2" />' +
          '<circle cx="94" cy="46" r="6" fill="#5CE6B5" stroke="#0D4A35" stroke-width="2" />' +
          '<circle cx="152" cy="24" r="6.5" fill="#FFFFFF" stroke="#0D4A35" stroke-width="2" />' +
        '</svg>' +
        '<div class="glass-capsule-badge">' +
          '<span class="glass-capsule-dot"></span>' +
          '<span class="glass-capsule-bar"></span>' +
        '</div>' +
      '</div>'
    );
  }

  function hydrateFeaturedCards() {
    const gridEl = document.querySelector('[data-blog-featured-grid]');
    if (!gridEl) return;

    FEATURED_BLOG_CARDS.forEach((card) => {
      const cardEl = gridEl.querySelector('[data-featured-id="' + card.id + '"]');
      if (!cardEl) return;

      cardEl.setAttribute('href', card.href);

      const iconEl = cardEl.querySelector('[data-featured-icon]');
      if (iconEl) {
        iconEl.innerHTML = renderCategoryIcon(card.illustrationKey);
      }

      const hookEl = cardEl.querySelector('[data-featured-hook]');
      if (hookEl) {
        hookEl.setAttribute('data-text-uk', card.hookUk);
        hookEl.setAttribute('data-text-en', card.hookEn);
      }

      const titleEl = cardEl.querySelector('[data-featured-title]');
      if (titleEl) {
        titleEl.setAttribute('data-text-uk', card.titleUk);
        titleEl.setAttribute('data-text-en', card.titleEn);
      }

      const excerptEl = cardEl.querySelector('[data-featured-excerpt]');
      if (excerptEl) {
        excerptEl.setAttribute('data-text-uk', card.excerptUk);
        excerptEl.setAttribute('data-text-en', card.excerptEn);
      }

      const metaEl = cardEl.querySelector('[data-featured-meta]');
      if (metaEl) {
        metaEl.setAttribute('data-text-uk', card.metaUk);
        metaEl.setAttribute('data-text-en', card.metaEn);
      }

      const slotEl = cardEl.querySelector('[data-featured-slot]');
      if (slotEl) {
        if (typeof card.illustrationSrc === 'string' && card.illustrationSrc.trim()) {
          slotEl.innerHTML = '';
          const img = document.createElement('img');
          img.src = card.illustrationSrc.trim();
          img.alt = '';
          img.className = 'blog-cover-glass-img';
          img.loading = 'eager';
          img.decoding = 'async';
          slotEl.appendChild(img);
        } else {
          slotEl.innerHTML = renderGlassFallback(card.illustrationKey);
        }
      }
    });
  }

  window.KOSHTU_FEATURED_BLOG_CARDS = FEATURED_BLOG_CARDS;
  window.hydrateKoshtuFeaturedCards = hydrateFeaturedCards;
  hydrateFeaturedCards();
})();
