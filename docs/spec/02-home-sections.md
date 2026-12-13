# Home page sections (1440px reference)

| # | section | box | notes |
|---|---|---|---|
| 1 | hero slider | `1192×481` | slide aspect `1171/473`, `object-fit:cover`, dots absolute `bottom:16px`, active dot is a `26×10` pill |
| 2 | marquee | full-bleed `80px` | band `#24D800`, `Criteria CF Extra Bold 56px/56`, `letter-spacing:.015em`, item gap `27.2px`, two tracks, 26s loop |
| 3 | promo pair | `399×538` + `779×538`, gap `14px` | radius `10px`, `overflow:hidden`, image `cover`, hover `scale(1.04)` over `.5s` |
| 4 | category tiles | 8 per row, tile `131.5×165.4` | tile radius `8px`; `::before` gradient overlay `rgba(36,216,0,.92)→.02`, `border-radius:15.4%/13.7%`, `top:11.58px`; name `17px/800 #13802E` uppercase, padding `7.875px 2.625px 14.45px` |
| 5 | best sellers | title row `31px` + rail | heading `24px/700 #333`; rail 4 cards, gap `20px`; arrows `34×44` at the left edge |
| 6 | wide banner | `1192×481` | radius `10px` |
| 7 | new arrivals | same as 5 | |
| 8 | brands | row `1192×64` | 8 items `149×64`, logo `52×52`, grayscale → colour on hover |
| 9 | branch banner | `1192×600` | radius `10px` |
| 10 | branch cards | 4 per row | card padding `16px`, pin `20×20`, title `14px/700 #0B3D1C` |
| 11 | footer | `555px` | sticky reveal, feature strip radius `50px 50px 0 0`, padding `22px` |

## Product card (`283×405.25`)
- media `283×283`, `object-fit:contain`, hover `scale(1.03)`.
- labels: top-right, `12px/600`, `#063F19` on `#24D800`, radius `12px`, padding `5px 10px`, `text-transform:uppercase`, 14.39px check icon.
- wishlist: `50×45` top-left, `opacity:.6` → `1` on hover.
- title: `15px/600 #333`, line-height `21px`, clamped to 2 lines (`max-height:42px`).
- price: `15px #0B7A2F`; old price `13px #767676` line-through.
- add-to-cart: hidden by default, slides up from the bottom of the media on hover — `36px` tall, radius `5px`, bg `#0B3D1C`, `13px/600`, hover `#0B7A2F`.

## Footer
- feature strip: bg `#0B3D1C`, radius `50px 50px 0 0`, border-bottom `1px solid rgba(255,255,255,.12)`, padding `22px 0`;
  title `14px/700 #fff`, sub `12.5px #A9C7AE`, icon `34px` accent.
- main: 4 columns — brand (logo `220px` + blurb), `أقسام هامة`, `روابط مفيدة`, `تواصل معنا`; column heading `14px/700 #fff`, links `13px #A9C7AE` → `#24D800` on hover.
- social: `36×36` circles, border `1px rgba(255,255,255,.18)`.
- bottom bar: border-top `1px rgba(255,255,255,.1)`, copyright `12.5px`, payment icons height `22px` (white via `brightness(0) invert(1)`).
