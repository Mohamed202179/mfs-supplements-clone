# Parity checklist — MF Supplements clone (/) vs Daily Dose variant (/daily-dose/)

Both variants ship the same page set, the same components and the same JavaScript.
The variant only swaps a token layer (`daily-dose/assets/css/theme-dd.css`), the logo,
the catalogue JSON and the composed campaign art.

Legend: **pass** = present and working on both · **gap** = differs, reason given.

## Sections (home)
| Section | MF | Daily Dose | Note |
|---|---|---|---|
| Header row 1 (chips, search, logo) | pass | pass | DD uses its own logo and IBM Plex |
| Header row 2 (cart, wishlist, account, lang, menu, All Categories) | pass | pass | |
| Mega menu panel | pass | pass | opens on hover and click; 8 categories + 2 banner blocks |
| Fixed side category rail | pass | pass | |
| Hero slider (3 slides, dots, arrows, autoplay 5s, 600ms ease) | pass | pass | DD slides are composed from DD product shots, not MF art |
| Marquee band | pass | pass | 45s linear loop, measured from the source |
| Promo pair | pass | pass | DD uses composed promo cards with verified store facts |
| 8 category tiles with gradient overlay | pass | pass | |
| Best sellers rail (arrows, 4-up) | pass | pass | |
| Wide banner | pass | pass | DD banner is composed |
| New arrivals rail | pass | pass | |
| Brand row | pass | gap | DD row is text chips from its own catalogue; MF uses brand logos (no DD brand logo files available) |
| Branch banner + 4 cards | gap | pass | MF has 8 real branches; DD has no verified branch list, so the same section carries DD service facts (shipping / returns / authenticity / WhatsApp) |
| Footer (feature strip, 4 columns, socials, payments, copyright) | pass | pass | |
| Floating WhatsApp button | pass | pass | different numbers per store |
| Mobile header (hamburger, cart pill, search, logo) | pass | pass | |

## Pages
| Page | MF | Daily Dose | Note |
|---|---|---|---|
| Home | pass | pass | |
| Shop (filters, sort, search, pagination) | pass | pass | catalogue-driven, 125 MF products / 101 DD products |
| Search | pass | pass | reads ?q= |
| Product (gallery, price, tabs, related) | pass | pass | reads ?id= |
| Cart / Checkout / Account / Wishlist | pass | pass | static demo states, no backend in either |
| 404 | pass | pass | |
| About / FAQ / Shipping / Privacy / Terms / Contact | pass | gap | DD pages still carry MF's policy copy; DD's own policy text was not verified, so it was not invented |
| Branches | gap | gap | MF keeps its 8 branches; DD has no branch page content verified |

## Interactions and states
| Item | MF | Daily Dose | Note |
|---|---|---|---|
| Cart drawer, menu drawer, search overlay, Escape/scrim close | pass | pass | |
| Wishlist heart toggle | pass | pass | |
| Add-to-cart counter + drawer line | pass | pass | client-side only in both |
| Tabs, quantity stepper, gallery thumbs, accordions | pass | pass | |
| Hover / focus-visible / active states | pass | pass | one shared states layer in `assets/css/extras.css` |
| Breakpoints 1440 / 1280 / 1024 / 768 / 390 | pass | pass | 1280/1024/768 rules in `extras.css` |
| Slider timing | pass | pass | 5s autoplay, 600ms transform |
| Marquee timing | pass | pass | 45s linear, pauses on hover |

## MF residue sweep (DD variant)

Grepped the built `daily-dose/` tree and the live pages for every MF-specific string. Exact hits found and fixed:

| String | Where it was | Now |
|---|---|---|
| `GREEN FRIDAY` | 16 marquee items in `daily-dose/index.html` (two tracks) | DD facts: "شحن مجاني فوق ٣٬٠٠٠ ج.م" / "منتجات أصلية ١٠٠٪" / "استرجاع خلال ١٤ يوم" |
| `جرين فرايداي` | hero `aria-label` + first category tile (`badge-gf.webp`) | "مميزات ديلي دوز" / "كل المنتجات" with a real DD product thumb |
| `© 2026 إم إف سابلمنتس` | footer on all 16 pages | `© 2026 ديلي دوز` |
| `0221246886` (MF landline) | header chip + footer on all 16 pages | `+20 109 066 3336` (DD WhatsApp line) |
| `201000000000` (placeholder) | `wa.me` float on all 16 pages | `wa.me/201090663336` |
| `01108119776`, `@mf_supplements`, `mfsupps.com`, obfuscated MF email | contact / terms / privacy / delivery-return | removed or replaced with DD's own channels |
| `الدفع عند الاستلام`, ValU / أمان / تقسيط / كاش claims | faqs, terms, delivery-return, privacy, about | removed; DD's store says payment methods are still being decided ("لسه بتتحدد وهنعلنها قريب") |
| `24/7` / `على مدار الساعة` support | footer + sidebars on all 16 pages | "يوميًا من ٩ص لـ ٣ص" (DD's own support hours) |
| `MuscleTech`, `Redcon1`, `Optimum` brand claims | about, terms, wishlist samples | removed or replaced with brands actually in the DD catalogue |
| 8 MF branch addresses | `branches.html` cards | page now states DD sells online and delivers to all governorates, with DD's delivery windows |
| MF policy text | faqs / delivery-return / terms / privacy / about | rewritten from DD's own store pages (`/ar/about/`, `/ar/faqs`, `/ar/returns/`, `/ar/shipping/`, `/ar/terms/`) |
| MF campaign art (`slide-*`, `promo-*`, `banner-*`, `badge-gf`) | image references in DD pages | zero references; DD pages use DD product photos and composed DD art only |

Source for every DD figure used above: `https://daily-dose-store.vercel.app/ar/` (shipping 100 EGP, free over 3,000; 1-3 days Cairo/Giza, 3-5 governorates; 14-day sealed returns; WhatsApp +20 1090663336, daily 9am-3am).

## Known gaps (named)
1. **Daily Dose privacy page** is a short placeholder that points to WhatsApp: DD's store returns 404 for a privacy page, so no wording could be grounded.
2. **Daily Dose brand row** is text chips: no brand logo files were available from the DD store.
3. **Product descriptions**: DD products have empty descriptions in the store; the page shows none rather than filler.
4. **Campaign art** is composed from product images and brand colours in both variants — the original site's own campaign artwork is not redistributed.
5. **Checkout payment step** shows "الدفع عند الاستلام (قريبًا)" because DD has not launched payment methods yet.
