/* Catalogue-driven shop, search and product pages. Works for both variants:
   the data-catalog attribute on the page decides which JSON to load. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var fmt = function (n) { return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' EGP'; };
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var toAr = function (s) { return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; }); };
  var page = document.body;
  var catUrl = page.dataset.catalog || 'assets/data/catalog.json';
  var money = page.dataset.money === 'ar' ? function (n) { return toAr(n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })) + ' ج.م'; } : fmt;

  function card(p, href) {
    var onSale = p.regular && p.on_sale && p.regular > p.price;
    var pct = onSale ? '-' + Math.round((1 - p.price / p.regular) * 100) + '%' : '';
    var img = p.img || '';
    var name = (p.name || '').replace(/"/g, '&quot;');
    return '<article class="card" data-name="' + name + '" data-price="' + p.price + '">' +
      '<div class="card__media">' +
      (pct ? '<div class="card__labels"><span class="label">' + pct + '</span></div>' : '') +
      '<a href="' + href + '"><img src="' + img + '" alt="' + name + '" loading="lazy"></a>' +
      '<button class="card__wish" type="button" aria-label="أضف إلى قائمة الرغبات"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3C19.5 15.4 12 20 12 20z"/></svg></button>' +
      '<button class="card__add js-add" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg> أضف إلى السلة</button></div>' +
      '<div class="card__body"><h3 class="card__title"><a href="' + href + '">' + p.name + '</a></h3>' +
      '<div class="price card__price">' + (onSale ? '<del>' + money(p.regular) + '</del> ' : '') + '<span>' + money(p.price) + '</span></div></div></article>';
  }
  function bind() {
    $$('.card__wish').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); b.classList.toggle('is-on'); });
    });
    $$('.js-add').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        var c = b.closest('[data-name]');
        document.dispatchEvent(new CustomEvent('mf:add', { detail: { name: c.dataset.name, price: parseFloat(c.dataset.price), img: c.querySelector('img').getAttribute('src') } }));
      });
    });
  }

  fetch(catUrl).then(function (r) { return r.json(); }).then(function (data) {
    /* ---- product page ---- */
    var pv = $('[data-product]');
    if (pv) {
      var id = new URL(location.href).searchParams.get('id');
      var p = data.filter(function (x) { return String(x.id) === id || x.slug === id; })[0] || data[0];
      var onSale = p.regular && p.on_sale && p.regular > p.price;
      $('#gal-main').setAttribute('src', p.img);
      $('[data-p-name]').textContent = p.name;
      $('[data-p-price]').innerHTML = '<span class="now">' + money(p.price) + '</span>' + (onSale ? '<span class="old">' + money(p.regular) + '</span>' : '');
      $('[data-p-desc]').innerHTML = p.desc || '';
      var d2 = $('[data-p-desc2]'); if (d2) d2.innerHTML = p.desc || '';
      $('[data-p-cat]').textContent = (p.cats && p.cats[0] ? p.cats[0].name : 'منتجات');
      $('[data-p-brand]').textContent = p.brand || '—';
      $('[data-p-sku]').textContent = 'SKU: ' + (p.id || '').toString().slice(0, 8);
      $('[data-p-add]').setAttribute('data-name', p.name);
      $('[data-p-add]').setAttribute('data-price', p.price);
      $$('.gallery__thumbs button img').forEach(function (im, i) {
        var q = data[(data.indexOf(p) + i) % data.length];
        im.setAttribute('src', q.img);
      });
      var rel = data.filter(function (x) { return x.id !== p.id; }).slice(0, 4);
      var relBox = $('[data-related]');
      if (relBox) relBox.innerHTML = rel.map(function (x) { return card(x, 'product.html?id=' + encodeURIComponent(x.slug || x.id)); }).join('');
      document.title = p.name + ' - ' + (document.body.dataset.brand || 'Store');
      bind();
    }
    /* ---- shop / search ---- */
    var shop = $('[data-shop]');
    if (shop) {
      var st = { cat: 'all', brand: 'all', sale: false, min: null, max: null, q: '', sort: 'default', page: 1, per: 16 };
      var url = new URL(location.href);
      var qp = url.searchParams.get('q') || url.searchParams.get('s');
      if (qp) { st.q = qp; var inp = $('[data-search-input]'); if (inp) inp.value = qp; }
      var cp = url.searchParams.get('cat'); if (cp) st.cat = cp;
      var brands = {}, cats = {};
      data.forEach(function (p) {
        (p.cats || []).forEach(function (c) { if (c.slug && c.slug.indexOf('brand') !== 0) cats[c.name] = (cats[c.name] || 0) + 1; });
        if (p.brand) brands[p.brand] = (brands[p.brand] || 0) + 1;
      });
      var catList = $('[data-cat-list]');
      if (catList) catList.innerHTML = '<li><a href="#" class="is-active" data-filter-cat="all"><span>كل المنتجات</span><span class="count">' + data.length + '</span></a></li>' +
        Object.keys(cats).map(function (n) { return '<li><a href="#" data-filter-cat="' + n + '"><span>' + n + '</span><span class="count">' + cats[n] + '</span></a></li>'; }).join('');
      var brandList = $('[data-brand-list]');
      if (brandList) brandList.innerHTML = '<li><a href="#" class="is-active" data-filter-brand="all"><span>كل الماركات</span></a></li>' +
        Object.keys(brands).map(function (n) { return '<li><a href="#" data-filter-brand="' + n + '"><span>' + n + '</span><span class="count">' + brands[n] + '</span></a></li>'; }).join('');
      function run() {
        var list = data.slice();
        if (st.cat !== 'all') list = list.filter(function (p) { return (p.cats || []).some(function (c) { return c.name === st.cat || c.slug === st.cat; }); });
        if (st.brand !== 'all') list = list.filter(function (p) { return p.brand === st.brand; });
        if (st.sale) list = list.filter(function (p) { return p.on_sale; });
        if (st.min != null) list = list.filter(function (p) { return p.price >= st.min; });
        if (st.max != null) list = list.filter(function (p) { return p.price <= st.max; });
        if (st.q) { var q = st.q.toLowerCase(); list = list.filter(function (p) { return (p.name || '').toLowerCase().indexOf(q) > -1; }); }
        if (st.sort === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
        if (st.sort === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
        if (st.sort === 'name') list.sort(function (a, b) { return (a.name || '').localeCompare(b.name || '', 'ar'); });
        var pages = Math.max(1, Math.ceil(list.length / st.per));
        st.page = Math.min(st.page, pages);
        var slice = list.slice((st.page - 1) * st.per, st.page * st.per);
        $('[data-grid]').innerHTML = slice.length ? slice.map(function (p) { return card(p, 'product.html?id=' + encodeURIComponent(p.slug || p.id)); }).join('') : '<p class="empty-state" style="grid-column:1/-1">مفيش نتائج مطابقة. جرّب فلتر أوسع.</p>';
        var c = $('[data-count]');
        if (c) c.textContent = list.length ? 'عرض ' + ((st.page - 1) * st.per + 1) + '–' + Math.min(st.page * st.per, list.length) + ' من ' + list.length + ' نتيجة' : 'مفيش نتائج';
        var pg = $('[data-pagination]');
        if (pg) pg.innerHTML = pages > 1 ? Array.from({ length: pages }, function (_, i) { return '<a href="#" data-page="' + (i + 1) + '" class="' + (i + 1 === st.page ? 'is-current' : '') + '">' + (i + 1) + '</a>'; }).join('') : '';
        bind();
      }
      shop.addEventListener('click', function (e) {
        var a = e.target.closest('[data-filter-cat]');
        if (a) { e.preventDefault(); st.cat = a.dataset.filterCat; st.page = 1; $$('[data-filter-cat]').forEach(function (x) { x.classList.toggle('is-active', x === a); }); run(); return; }
        var b = e.target.closest('[data-filter-brand]');
        if (b) { e.preventDefault(); st.brand = b.dataset.filterBrand; st.page = 1; $$('[data-filter-brand]').forEach(function (x) { x.classList.toggle('is-active', x === b); }); run(); return; }
        var p = e.target.closest('[data-page]');
        if (p) { e.preventDefault(); st.page = +p.dataset.page; run(); }
      });
      var sale = $('[data-filter-sale]'); if (sale) sale.addEventListener('change', function () { st.sale = sale.checked; st.page = 1; run(); });
      var mn = $('[data-filter-min]'), mx = $('[data-filter-max]');
      function pr() { st.min = mn && mn.value ? +mn.value : null; st.max = mx && mx.value ? +mx.value : null; st.page = 1; run(); }
      if (mn) mn.addEventListener('input', pr);
      if (mx) mx.addEventListener('input', pr);
      var sort = $('[data-sort]'); if (sort) sort.addEventListener('change', function () { st.sort = sort.value; st.page = 1; run(); });
      var qi = $('[data-search-input]'); if (qi) qi.addEventListener('input', function () { st.q = qi.value.trim(); st.page = 1; run(); });
      run();
    }
  }).catch(function () {
    var g = $('[data-grid]');
    if (g) g.innerHTML = '<p class="empty-state" style="grid-column:1/-1">تعذّر تحميل الكتالوج.</p>';
  });

  /* cart events from cards */
  document.addEventListener('mf:add', function (e) {
    var d = e.detail;
    var badge = $('.js-cart-count');
    if (badge) badge.textContent = (+badge.textContent || 0) + 1;
  });
})();
