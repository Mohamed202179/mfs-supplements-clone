import re,os
MEGA='<div class="mega" id="mega-menu" role="menu" aria-label="كل الأقسام"><div class="container"><div class="mega__inner">{items}</div></div></div>'
CATS=[('كرياتين','nav-creatine.webp'),('بروتين','nav-protein.webp'),('زيادة الوزن','nav-mass.webp'),('كربوهيدرات','nav-carbs.webp'),('مكملات طاقة','nav-preworkout.webp'),('إدارة الوزن','nav-fatburner.webp'),('أحماض أمينية','nav-amino.webp'),('دعم النشاط','nav-test.webp')]
def items(base):
    return ''.join(f'<a class="mega__item" role="menuitem" href="shop.html"><img src="{base}assets/img/{i}" alt="">{n}</a>' for n,i in CATS)
WA='<a class="wa-float" href="https://wa.me/{num}" target="_blank" rel="noopener" aria-label="واتساب"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5 14c-.2.6-1.2 1.1-1.7 1.1-.4 0-1 0-1.7-.3a12 12 0 0 1-5.6-4.9c-.4-.7-.6-1.3-.6-1.8 0-.5.4-1.4 1-1.7.2-.1.4-.1.6-.1h.4c.2 0 .4 0 .6.5l.7 1.6c0 .2 0 .3-.1.5l-.4.5c-.1.2-.2.3 0 .6.5.8 1.6 2 2.6 2.4.2.1.4.1.5 0l.7-.8c.1-.2.3-.2.5-.1l1.6.8c.2.1.3.2.3.3 0 .2 0 .8-.2 1.3z"/></svg></a>'
SHOP='''<div class="shop-toolbar"><span class="result-count" data-count>جاري التحميل…</span>
<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><label for="sort" style="font-size:13px;color:var(--muted)">ترتيب حسب</label>
<select id="sort" data-sort><option value="default">الافتراضي</option><option value="price-asc">السعر: من الأقل للأعلى</option><option value="price-desc">السعر: من الأعلى للأقل</option><option value="name">الاسم</option></select></div></div>
<div class="grid-products" data-grid></div><div class="pagination" data-pagination></div>'''
SIDE='''<aside><div class="side-card"><h3>الأقسام</h3><ul class="side-menu" data-cat-list></ul></div>
<div class="side-card"><h3>السعر</h3><div class="price-filter"><input type="number" placeholder="من" data-filter-min aria-label="من"><span>—</span><input type="number" placeholder="إلى" data-filter-max aria-label="إلى"></div>
<label style="display:flex;align-items:center;gap:8px;font-size:13px;margin-top:12px;color:var(--ink)"><input type="checkbox" data-filter-sale> العروض فقط</label></div>
<div class="side-card"><h3>الماركة</h3><ul class="side-menu" data-brand-list></ul></div>
<div class="side-card"><h3>بحث داخل المتجر</h3><input type="search" data-search-input placeholder="اسم المنتج…" style="width:100%;height:40px;border:1px solid var(--border);border-radius:6px;padding:0 10px;font-size:13px"></div></aside>'''
PROD='''<div class="product" data-product><div class="gallery"><div class="gallery__main"><img id="gal-main" src="" alt=""></div>
<div class="gallery__thumbs"><button class="is-active" type="button"><img src="" alt=""></button><button type="button"><img src="" alt=""></button><button type="button"><img src="" alt=""></button><button type="button"><img src="" alt=""></button><button type="button"><img src="" alt=""></button></div></div>
<div class="summary"><h1 data-p-name>…</h1>
<div class="summary__meta"><span class="stars">★★★★★</span><span>(0 تقييم)</span><span>·</span><span>متوفر في المخزون</span><span>·</span><span data-p-sku>SKU</span></div>
<div class="summary__price" data-p-price></div><div class="summary__short" data-p-desc></div>
<div class="buy-row"><div class="qty"><button type="button" aria-label="أقل">−</button><input type="text" value="1" aria-label="الكمية"><button type="button" aria-label="أكثر">+</button></div>
<button class="btn btn--primary js-add" type="button" data-p-add data-name="" data-price="0">أضف إلى السلة</button></div>
<div class="summary__meta-list"><div><b>القسم:</b> <span data-p-cat></span></div><div><b>الماركة:</b> <span data-p-brand></span></div><div><b>الشحن:</b> يُحسب عند الدفع</div><div><b>الاسترجاع:</b> 14 يوم للمنتجات المؤهلة</div></div></div></div>
<div class="tabs"><div class="tabs__nav"><button class="is-active" type="button">الوصف</button><button type="button">معلومات إضافية</button><button type="button">التقييمات (0)</button></div>
<div class="tabs__panel is-active" data-p-desc2></div><div class="tabs__panel"><p>الشحن لكل المحافظات · الاسترجاع خلال 14 يوم للمنتجات المؤهلة وبختم سليم.</p></div><div class="tabs__panel"><p>لا توجد تقييمات بعد.</p></div></div>
<div class="section" style="padding-top:34px"><div class="section-head"><h2>منتجات مشابهة</h2><a class="section-link" href="shop.html">تسوق كل المنتجات</a></div><div class="grid-products" data-related></div></div>'''

def tr(path,base,variant):
    s=open(path,encoding='utf-8').read()
    if 'extras.css' not in s: s=s.replace('</head>',f'<link rel="stylesheet" href="{base}assets/css/extras.css">\n</head>')
    if 'catalog.js' not in s: s=s.replace('</body>',f'<script src="{base}assets/js/extras.js" defer></script>\n<script src="{base}assets/js/catalog.js" defer></script>\n</body>')
    if 'id="mega-menu"' not in s: s=s.replace('</header>',MEGA.format(items=items(base))+'\n</header>')
    s=s.replace('<a class="btn-cats" href="shop.html">','<button class="btn-cats" type="button" data-mega-trigger aria-expanded="false">')
    s=s.replace('<span>All Categories</span>\n        </a>','<span>All Categories</span>\n        </button>')
    if 'wa-float' not in s:
        num='201000000000' if variant=='dd' else '201108119776'
        s=s.replace('</body>',WA.format(num=num)+'\n</body>')
    if path.endswith('/shop.html'):
        s=re.sub(r'<div class="shop-toolbar">.*?<div class="pagination">.*?</div>','<div>'+SHOP+'</div>',s,flags=re.S)
        s=re.sub(r'<aside>.*?</aside>',SIDE,s,flags=re.S)
        s=s.replace('<div class="container"><div class="layout">','<div class="container"><div class="layout" data-shop>')
    if path.endswith('/search.html'):
        s=re.sub(r'<div class="container"><div class="layout" style="grid-template-columns:1fr">.*?</main>','<div class="container"><div class="layout" style="grid-template-columns:1fr" data-shop><p style="font-size:13.5px;color:var(--muted);margin:0 0 18px">نتائج البحث — <b data-count></b></p><div class="grid-products" data-grid></div><div class="pagination" data-pagination></div></div></div></main>',s,flags=re.S)
    if path.endswith('/product.html'):
        s=re.sub(r'<div class="container">\s*<div class="product">.*?</main>','<div class="container">'+PROD+'</div></main>',s,flags=re.S)
    return s
for f in sorted(os.listdir('.')):
    if f.endswith('.html'):
        c=tr(f,'','mf'); open(f,'w',encoding='utf-8').write(c)
for f in sorted(os.listdir('daily-dose')):
    if f.endswith('.html'):
        p='daily-dose/'+f; c=tr(p,'../','dd'); open(p,'w',encoding='utf-8').write(c)
print('wired')
