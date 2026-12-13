# Design tokens — sampled from mfsupps.com/ar (1440px, Dec 13 2026)

Every value below was read from the live site's computed styles, not estimated.

## Fonts
| role | family | source file | weights | unicode-range |
|---|---|---|---|---|
| Arabic body/UI | `Alexandria` | `Alexandria-Arabic.woff2` | 100–900 (variable) | U+0600-06FF, U+0750-077F, U+0870-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FEFC |
| Latin + digits | `Manrope` | `manrope-latin-wght.woff2` | 200–800 (variable) | U+0000-00FF … U+FFFD |
| Display (marquee) | `Criteria CF Extra Bold` | `Criteria-CF-Extrabold-latin.woff2` | 800 | — |

Body stack: `Alexandria, Manrope, Arial, Helvetica, sans-serif`.
Because Alexandria only carries the Arabic ranges, Latin text and prices (`1,150.00 EGP`) fall back to Manrope — the clone keeps the same ranges so the mix matches.

## Colours
| token | value | where |
|---|---|---|
| primary | `#0B7A2F` | search button, tool icon circles, price text, links |
| deep | `#0B3D1C` | header rows, footer, add-to-cart button, branch titles |
| accent | `#24D800` | marquee band, product labels, category gradient, "All Categories" pill |
| label ink | `#063F19` | text on the accent label |
| tint | `#F3F8F1` | page hero strip, hover fills |
| ink | `#333333` | headings, card titles |
| text | `#464646` | body copy |
| muted | `#767676` | secondary text, body default |
| border | `#E8E8E8` | inputs, cards, dividers |
| light | `#F4F4F4` | subtle fills |
| footer muted | `#A9C7AE` | footer secondary text |

## Layout
- container `1222px` max, `15px` side padding → content width `1192px` at 1440.
- header row 1 `81px` (80 + 1px `rgba(255,255,255,.12)` border), row 2 `60px`.
- fixed side category rail `60px` wide on the right edge, `z-index:393`.
- radii: `5px` (buttons/inputs), `10px` (cards, banners, nav pills), `12px` (labels), `35px`/`999px` (search, pills).
- shadows: card hover `0 8px 22px rgba(11,61,28,.06)`; header stuck `0 2px 12px rgba(0,0,0,.18)`.

## Motion
- default `transition: .25s`; banners `transform .5s cubic-bezier(.19,1,.22,1)`; drawers `.4s`; hero `.6s`.
- marquee: 26s linear infinite, pauses on hover.
- hero autoplay 5000ms.
