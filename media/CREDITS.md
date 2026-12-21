# Image credits — service pages

Stock photos used on the service pages (task 041). Both licences allow free commercial use and modification without attribution; credit is given here for the record. Licence status was checked on each photo page on 2026-12-20 (Unsplash: "Free to use under the Unsplash License", not Unsplash+; Pexels: "Free", Pexels License).

Licences: [Unsplash License](https://unsplash.com/license) · [Pexels License](https://www.pexels.com/license/)

All files were cropped, resized and re-encoded as WebP (cwebp `-m 6 -sharp_yuv -metadata none`). Downloaded: 2026-12-20.

| File | Size | Photo page | Author | Licence | Original | Processing |
| --- | --- | --- | --- | --- | --- | --- |
| `service-krajowy-hero.webp` | 1920×1080 | https://unsplash.com/photos/a-white-semi-truck-driving-down-a-rural-road-ZhNYKwjRMh4 | Artem Balashevsky (@abalashevsky) | Unsplash License | 3000×2071 | crop 3000×1688 from y=300, resize, q90 |
| `service-krajowy.webp` | 1000×666 | https://unsplash.com/photos/parked-trucks-kGoPcmpPT7c | Marcin Jozwiak (@marcinjozwiak) | Unsplash License | 5464×3640 | full frame, resize, q82 |
| `service-miedzynarodowy-hero.webp` | 1920×1080 | https://www.pexels.com/photo/vehicle-driving-on-freeway-towards-wind-turbines-210115/ | Pixabay (Pexels account) | Pexels License | 4928×3264 | crop 4928×2772 from y=300, resize, q78 |
| `service-miedzynarodowy.webp` | 1000×667 | https://www.pexels.com/photo/scenic-mountain-highway-with-trucks-in-nature-41637157/ | Yasin Onuş | Pexels License | 5688×3792 | full frame, resize, q82 |
| `service-logistyka-hero.webp` | 1920×1080 | https://unsplash.com/photos/aerial-view-of-vehicles-in-parking-area-oh0DITWoHi4 | Marcin Jozwiak (@marcinjozwiak) | Unsplash License | 5464×3640 | crop 5464×3073 from y=150, resize, q82 |
| `service-logistyka.webp` | 1000×665 | https://unsplash.com/photos/brown-cardboard-boxes-on-white-metal-rack-BNBA1h-NgdY | CHUTTERSNAP (@chuttersnap) | Unsplash License | 6048×4024 | full frame, resize, q82 |
| `service-spedycja-hero.webp` | 1920×1080 | https://unsplash.com/photos/an-aerial-view-of-two-trucks-driving-down-a-highway-lZZ_yiDelrA | Bernd Dittrich (@hdbernd) | Unsplash License | 5464×2176 | crop 3868×2176 from x=575, resize, q75 (task 047, downloaded 2026-12-20) |

`service-spedycja.webp` (1000×667, task 047) is not a stock download: it is a crop of the site's own `spedycja.webp` (1950×1300 from x=200, y=300, so the trailer manufacturer's badge on the right is left out), resized and encoded at q82. The source of `spedycja.webp` is not recorded in the project.

## About us page (task 049)

The two `company-*.webp` files are not stock downloads: they are crops of the site's own images. The source of those images is not recorded in the project.

- `company-hero.webp` (1920×1080) — crop of `about.webp` (4608×3072): 3110×1749 from x=0, y=330, so the lettering on the truck body on the right is left out; resized and encoded at q75.
- `company-partner.webp` (1000×667) — full frame of `klient1.webp` (2592×1728), resized and encoded at q82.

## 052 — Dokumenty (documents page)

`documents-hero.webp` (1920×1080) is not a stock download: it is a crop of the site's own `doc.webp` (7336×1896), 3371×1896 from x=0, y=0 (the hand writing with a pen; the second hand on the right is left out), resized and encoded at q85. The source of `doc.webp` is not recorded in the project.

## Home page (task 050)

The two `home-*.webp` files are not stock downloads: they are crops of the site's own images (the Luklog-branded trucks). The source of those images is not recorded in the project. The four photo cards reuse `service-*.webp` (see the table above) without changes.

- `home-hero.webp` (1920×1080) — crop of `main.webp` (5547×4160): 5547×3120 from x=0, y=520 (the whole width, the truck in the middle); resized and encoded at q80.
- `home-luklog.webp` (1000×667) — full frame of `luklogCar.webp` (2400×1600), resized and encoded at q82.

## 051 — Kontakt (contact page)

No new image files. The hero shows the site's own `contact.webp` (5992×908, unchanged; it was the background of the previous contact page) as an `<img>` with `object-fit: cover`. The source of `contact.webp` is not recorded in the project.

## Removed source files (task 054)

The original files `about.webp`, `doc.webp`, `klient1.webp`, `luklogCar.webp`, `main.webp` and `spedycja.webp`, from which `company-*`, `documents-hero`, `home-*` and `service-spedycja` were cropped, were deleted from the site on 2026-12-20 because no page uses them. They remain available in the git history (commit `dd5e6fb` and earlier).

## 053 — Home page, "Luklog to logistyka" block

`home-logistyka-3.webp` is the photo of the "Luklog to logistyka" block on both home pages (`index.html`, `en/index.html`); it replaced `home-luklog.webp`. Licence checked on the photo page on 2026-12-21: "Free to use under the Unsplash License" (not Unsplash+). Downloaded: 2026-12-21.

| File | Size | Photo page | Author | Licence | Original | Processing |
| --- | --- | --- | --- | --- | --- | --- |
| `home-logistyka-3.webp` | 1000×667 | https://unsplash.com/photos/a-white-mercedes-benz-semi-truck-with-a-trailer-parked-outdoors-Q1KGTcNkpsc | Dextar Studio (@dextarstudio) | Unsplash License | 4240×2832 | mild white balance (6500 → 7200 K), dealer URL on the sun visor removed, crop 4240×2827 from y=0, resize, q85 |

Earlier photos for this block were replaced on 2026-12-20/21 at the user's request and deleted from the site:

- `home-logistyka.webp` — https://unsplash.com/photos/a-person-loading-a-large-truck-h9F2mPCfUKk, Krisana Nakajo, Unsplash License (people in the frame);
- `home-logistyka-2.webp` — https://unsplash.com/photos/red-semi-truck-parked-at-industrial-lot-qNjmQiXsz_g, Troy Mortier, Unsplash License (red truck did not fit the site palette).
