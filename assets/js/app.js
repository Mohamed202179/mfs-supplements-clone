/* MF Supplements clone — interactions */
(function () {
  'use strict';

  /* ---------- helpers ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- hero slider ---------- */
  const hero = $('.hero');
  if (hero) {
    const track = $('.hero__track', hero);
    const slides = $$('.hero__slide', hero);
    const dots = $$('.hero__dot', hero);
    let i = 0, timer = null;
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      track.style.transform = `translateX(${i * 100}%)`;
      dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
    };
    const play = () => { stop(); timer = setInterval(() => go(i + 1), 5000); };
    const stop = () => timer && clearInterval(timer);
    dots.forEach((d, k) => d.addEventListener('click', () => { go(k); play(); }));
    $('.hero__arrow--prev', hero)?.addEventListener('click', () => { go(i - 1); play(); });
    $('.hero__arrow--next', hero)?.addEventListener('click', () => { go(i + 1); play(); });
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', play);
    // touch drag
    let x0 = null;
    hero.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    hero.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(i + (dx > 0 ? 1 : -1));
      x0 = null; play();
    });
    go(0); play();
  }

  /* ---------- product rail arrows ---------- */
  $$('.rail-wrap').forEach((wrap) => {
    const rail = $('.rail', wrap);
    const prev = $('.rail-nav__prev', wrap);
    const next = $('.rail-nav__next', wrap);
    const step = () => Math.max(rail.clientWidth * 0.75, 200);
    prev?.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
    next?.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
  });

  /* ---------- drawers ---------- */
  const scrim = $('.scrim');
  const openDrawer = (el) => {
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    scrim?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };
  const closeAll = () => {
    $$('.drawer, .search-overlay').forEach((d) => {
      d.classList.remove('is-open');
      d.setAttribute('aria-hidden', 'true');
    });
    scrim?.classList.remove('is-open');
    document.body.style.overflow = '';
  };
  $$('[data-open]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDrawer($('#' + btn.dataset.open));
    });
  });
  $$('[data-close]').forEach((b) => b.addEventListener('click', closeAll));
  scrim?.addEventListener('click', closeAll);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });

  /* ---------- cart state (client-side demo) ---------- */
  const cart = [];
  const fmt = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' EGP';
  const renderCart = () => {
    const count = cart.reduce((a, l) => a + l.qty, 0);
    const total = cart.reduce((a, l) => a + l.qty * l.price, 0);
    $$('.tool__count').forEach((el) => { if (el.dataset.cart !== undefined) el.textContent = count; });
    const badge = $('.js-cart-count');
    if (badge) badge.textContent = count;
    const sub = $('.js-cart-subtotal');
    if (sub) sub.textContent = fmt(total);
    const body = $('.js-cart-body');
    if (body) {
      if (!cart.length) {
        body.innerHTML = '<p class="cart-empty">لا توجد منتجات في سلة التسوق.</p>';
      } else {
        body.innerHTML = cart.map((l) => `
          <div class="cart-line">
            <img src="${l.img}" alt="">
            <div>
              <div class="cart-line__t">${l.name}</div>
              <div class="cart-line__p">${l.qty} × ${fmt(l.price)}</div>
            </div>
          </div>`).join('');
      }
    }
    const totalEl = $('.js-cart-total');
    if (totalEl) totalEl.textContent = fmt(total);
  };
  $$('.js-add').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('[data-name]');
      const name = card?.dataset.name || '';
      const price = parseFloat(card?.dataset.price || '0');
      const img = card?.querySelector('img')?.getAttribute('src') || '';
      const line = cart.find((l) => l.name === name);
      if (line) line.qty += 1; else cart.push({ name, price, img, qty: 1 });
      renderCart();
      openDrawer($('#cart-drawer'));
    });
  });

  /* ---------- wishlist toggle ---------- */
  $$('.card__wish').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.preventDefault();
      b.classList.toggle('is-on');
      const w = $('.js-wish-count');
      if (w) w.textContent = $$('.card__wish.is-on').length;
    });
  });

  /* ---------- sticky header shadow ---------- */
  const header = $('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- header search submits to shop ---------- */
  $$('.js-search-form').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = $('input', f).value.trim();
      window.location.href = 'shop.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    });
  });
})();

/* ---------- qty steppers ---------- */
document.querySelectorAll('.qty').forEach((q) => {
  const input = q.querySelector('input');
  const [minus, plus] = q.querySelectorAll('button');
  const set = (v) => { input.value = Math.max(1, v); };
  minus?.addEventListener('click', () => set(parseInt(input.value || '1', 10) - 1));
  plus?.addEventListener('click', () => set(parseInt(input.value || '1', 10) + 1));
});

/* ---------- tabs ---------- */
document.querySelectorAll('.tabs').forEach((tabs) => {
  const btns = Array.from(tabs.querySelectorAll('.tabs__nav button'));
  const panels = Array.from(tabs.querySelectorAll('.tabs__panel'));
  btns.forEach((b, i) => b.addEventListener('click', () => {
    btns.forEach((x) => x.classList.remove('is-active'));
    panels.forEach((x) => x.classList.remove('is-active'));
    b.classList.add('is-active');
    panels[i]?.classList.add('is-active');
  }));
});

/* ---------- gallery thumbs ---------- */
const galMain = document.getElementById('gal-main');
if (galMain) {
  document.querySelectorAll('.gallery__thumbs button').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.gallery__thumbs button').forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
      const src = b.querySelector('img')?.getAttribute('src');
      if (src) galMain.setAttribute('src', src);
    });
  });
}

/* ---------- accordion ---------- */
document.querySelectorAll('.accordion__btn').forEach((btn) => {
  btn.addEventListener('click', () => btn.closest('.accordion__item')?.classList.toggle('is-open'));
});

/* ---------- product-page add to cart (uses global handler) ---------- */
