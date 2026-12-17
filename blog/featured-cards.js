/**
 * Modular Featured Blog Cards Configuration
 *
 * Кожна тема має власний геометричний патерн + радіальний підсвіт + grain у CSS.
 * За потреби додати окрему PNG/WebP-ілюстрацію — вкажіть шлях у `illustrationSrc`,
 * наприклад: illustrationSrc: '/assets/blog/psychology-3d.webp'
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
      badgeUk: '★ Обрана стаття',
      badgeEn: '★ Featured',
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
      badgeUk: '×2',
      badgeEn: '×2',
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
      badgeUk: '₴/день',
      badgeEn: '₴/day',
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
        '<path d="M4 20V14M10 20V8M16 20V11M20 20H4" />' +
        '<polyline points="4 11 10 5 16 8 20 4" />' +
        '</svg>'
      );
    }
    return (
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4.93 17a9 9 0 1 1 14.14 0" />' +
      '<path d="M12 13l3.5-3.5" />' +
      '<circle cx="12" cy="13" r="1.5" fill="currentColor" stroke="none" />' +
      '</svg>'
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

      const badgeEl = cardEl.querySelector('[data-featured-badge]');
      if (badgeEl && card.badgeUk) {
        badgeEl.setAttribute('data-text-uk', card.badgeUk);
        badgeEl.setAttribute('data-text-en', card.badgeEn || card.badgeUk);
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
        slotEl.innerHTML = '';
        if (typeof card.illustrationSrc === 'string' && card.illustrationSrc.trim()) {
          const img = document.createElement('img');
          img.src = card.illustrationSrc.trim();
          img.alt = '';
          img.className = 'blog-cover-glass-img';
          img.loading = 'eager';
          img.decoding = 'async';
          slotEl.appendChild(img);
        }
      }
    });
  }

  window.KOSHTU_FEATURED_BLOG_CARDS = FEATURED_BLOG_CARDS;
  window.hydrateKoshtuFeaturedCards = hydrateFeaturedCards;
  hydrateFeaturedCards();
})();
