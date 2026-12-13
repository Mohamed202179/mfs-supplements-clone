# Header

## Row 1 — 81px, `#0B3D1C`, border-bottom 1px `rgba(255,255,255,.12)`
Left → right (RTL): `Shipping / All Over Egypt` chip, `24 Support / 0221246886` chip, search form, logo.
- chips: icon `35×35`, title `14px/600 #fff`, value `14px #24D800` (phone is a `tel:` link).
- search: max-width `594px`, height `46px`, radius `35px`, white bg, `padding: 0 15px 0 76px`; placeholder `#8c8c8c`;
  submit button `38×38` at `top:4px;left:4px`, radius `35px`, bg `#0B7A2F`, hover `#0B3D1C`.
- logo: `240×59`, `object-fit:contain`, `padding:5px 0`.

## Row 2 — 60px, `#0B3D1C`
Left → right: cart (icon circle + `0.00 EGP`), wishlist (count badge), account, `العربية`, then the menu
(`المتجر`, `الفروع`, `اتصل بنا`, `التوصيل والإرجاع`), then the `All Categories` pill on the far right.
- menu link: `14px/600 #fff`, `padding:5px 12px`, `min-height:42px`, radius `10px`;
  hover/active pill is a `::before` at radius `40px`, bg `#0B7A2F`, opacity 0→1 over `.25s`.
- tool icon: `42×42` circle bg `#0B7A2F`; count badge `18×18` white circle, `11px`, `top:-3px;left:-7px`, shadow `0 0 4px rgba(0,0,0,.17)`.
- cart text: `14px/600 #fff`, `margin-right:8px`, LTR direction for the amount.
- `All Categories`: height `42px`, radius `999px`, bg `#24D800`, text `13px/700 #0B3D1C`.

## Fixed side rail — 60px, white, `border-left:1px solid rgba(118,118,118,.12)`
- title pill `43×44` bg `#0B7A2F` radius `999px`, margin `8px`.
- items `45px` tall, icon `20px`, radius `10px`, hover bg `#F3F8F1`; label tooltip appears on hover.
- hidden below 1200px.

## Mobile (≤1024px)
- single `64px` bar: logo, search, cart (badge), hamburger; rows 1–2 hidden, rail hidden.
