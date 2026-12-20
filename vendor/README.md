# vendor/ — self-hosted libraries and fonts

Downloaded on 2026-12-20 from the official sources and left unmodified (except `fonts/raleway.css`, whose font URLs point to the local copies). The version is part of each folder name. Pages in the site root link to `vendor/…`, pages in `en/` to `../vendor/…`.

| Folder | Version | Source | Licence |
| --- | --- | --- | --- |
| `fonts/` | Raleway v37 (Google Fonts), weights 400/500/600/700, subsets latin and latin-ext | `fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&display=swap` | SIL OFL 1.1 — `fonts/OFL.txt` |
| `bootstrap-5.0.0-beta2/` | Bootstrap 5.0.0-beta2 (CSS only) | `cdn.jsdelivr.net/npm/bootstrap@5.0.0-beta2/dist/css/` | MIT — `LICENSE` |
| `bootstrap-icons-1.13.2/` | Bootstrap Icons 1.13.2 (CSS + `fonts/`) | `cdn.jsdelivr.net/npm/bootstrap-icons@1.13.2/font/` | MIT — `LICENSE` |
| `jquery-3.3.1/` | jQuery 3.3.1 | `code.jquery.com/jquery-3.3.1.js` | MIT — `LICENSE.txt` |
| `cookieconsent-3.1.0/` | Cookie Consent 3.1.0 (Osano/Silktide) | `cdnjs.cloudflare.com/ajax/libs/cookieconsent2/3.1.0/` | MIT — `LICENSE` |
| `mdb-ui-kit-3.3.0/` | MDB UI Kit (MDB5) FREE 3.3.0 (JS only) | `cdnjs.cloudflare.com/ajax/libs/mdb-ui-kit/3.3.0/` | MIT — `LICENSE.txt` |

SHA-256 checksums:

```
9eaec9d24b1ee74ba959d3625d10ecb8677f0247da1f3d215fc1e0094b020126  bootstrap-5.0.0-beta2/bootstrap.min.css
60da58893ec6f16edabdac4f79a10dd73151010407782e90236286db0ee71992  bootstrap-icons-1.13.2/bootstrap-icons.css
2b7689746f87e0beeae25338bc021dd2515c2f6f003f3d3d064d878d380b2150  bootstrap-icons-1.13.2/fonts/bootstrap-icons.woff2
24929e8a44da027588f833d4e82240ee734bd65bf962b08b0545af58a9ce80fa  bootstrap-icons-1.13.2/fonts/bootstrap-icons.woff
cb41292903f6bd996333bdfe6fbc58e1dbdb6109074505ee3ea46373bb23be70  cookieconsent-3.1.0/cookieconsent.min.js
79b378e8f3c1fece39a1472a2e7d920ab80eb5881525a1622d9dbaa954aa23c3  cookieconsent-3.1.0/cookieconsent.min.css
10f1a0ef3f3497901c1c3e9987d0cb97d092a6ce1ff45669a1aed503cf67e6ef  fonts/raleway-v37-latin.woff2
5730d3e0b43947bf35e7816fdbc1564a3017ba4f9f3e185e91f4095ed6af8838  fonts/raleway-v37-latin-ext.woff2
d8aa24ecc6cecb1a60515bc093f1c9da38a0392612d9ab8ae0f7f36e6eee1fad  jquery-3.3.1/jquery-3.3.1.js
7591721c56f67691f9635b748ce15cf8d4b6bce926c42b96c19613bc7822401d  mdb-ui-kit-3.3.0/mdb.min.js
```

`bootstrap.min.css` and `jquery-3.3.1.js` are linked with an `integrity` (SRI) attribute: if either file is replaced, update the hash on every page.
