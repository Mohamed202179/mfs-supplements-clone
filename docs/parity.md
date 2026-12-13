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

## Known gaps (named)
1. **Daily Dose policy pages** carry MF's shipping/returns/privacy text. DD's own policy wording was not verified against its store, so it was left as-is rather than invented. MF facts (60 EGP Cairo/Giza, free over 4,000) do not describe DD, so the DD promo copy uses DD's verified figures (100 EGP, free over 3,000) while the policy pages remain MF's.
2. **Daily Dose brand row** is text chips: no brand logo files were available from the DD store.
3. **Daily Dose branch section** carries service facts instead of branches: no verified branch list for DD.
4. **Product descriptions**: DD products have empty descriptions in the store; the page shows none rather than filler.
5. **Campaign art** is composed from product images and brand colours in both variants — the original site's own campaign artwork is not redistributed.
