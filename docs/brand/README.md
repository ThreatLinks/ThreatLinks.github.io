# Brand files

| File                                | Use                                                                          |
| ----------------------------------- | ---------------------------------------------------------------------------- |
| `logo.webp`                         | Wide logo on its dark background, used at the top of the repository README   |
| `symbol.webp`                       | Square Anubis symbol on its dark background, the source of the icons below   |
| `../../public/apple-touch-icon.png` | 180 px icon for home screens, from `symbol.webp`                             |
| `../../public/favicon.png`          | 48 px browser tab icon, from `symbol.webp`                                   |
| `../../public/anubis.webp`          | 480 px symbol with a transparent background, the large art on the tools page |
| `../../public/og.png`               | 1200 × 630 share image, the full logo on its own background                  |

Colors sampled from the logo: teal `#499da1`, green `#42735d`, background `#121312`. The site tokens in `src/styles/tokens.css` derive from them.

The high-resolution original lives in `source/logo-original.webp`, which is not versioned. Regenerate the optimized files from it when the brand changes.
