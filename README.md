# Seungwoo Yoon

Personal academic homepage for [puostyoon.github.io](https://puostyoon.github.io/).

This is a static site. Open `index.html` directly, or use `python -m http.server 8000 --bind 127.0.0.1` from the repository root for local development. No build, package manager, or API credentials are needed.

## Publishing

Publish the root of the `main` branch with GitHub Pages. Keep the existing de-occluding metalens project in its own repository. The personal site links to it at its original URL.

## Editing

- Update the biography, education, affiliations, social links, CV, awards and press links in `index.html`. The CV button opens the document already linked from the original homepage.
- Add a publication to the array in `publications.js` and put its thumbnail in `assets/<id>.webp`. Use a unique lowercase identifier. Use one or more space-separated topics from `meta`, `imaging` and `software`. The resource names used here are `Paper`, `Project`, `Code`, `Dataset` and `Video`. Each entry includes an accessible image description.
- Selected Research highlights `deoccluding`. The Comparison and Prototype views share a square frame. Edit the press list in `index.html` once. `main.js` shows the same links in Selected Research and Publications.
- Adjust layout and colors in `style.css`. The `--red` variable sets the POSTECH accent on light backgrounds. All fonts and visible images are served locally.

## Media

The header links to POSTECH, the Computer Graphics Lab and the Computational Imaging Group. The [wordmark](https://www.postech.ac.kr/eng/about/logo.do) and [favicon emblem](https://www.postech.ac.kr/eng/about/emblem.do) come from POSTECH. The two group logos, portrait and publication thumbnails come from [the author's Google Sites homepage](https://sites.google.com/view/seungwoo-yoon/). The experimental reconstructions and camera photograph come from [De-occluding broadband metalens](https://puostyoon.github.io/de-occluding-broadband-metalens-project-page/). The slider aligns both 640 × 640 reconstructions by displaying their shared 628 × 628 area. The scale and translation in the stylesheet preserve the original files.

The banner is a 4096 × 3645 Blender Cycles render. It models 2,039 individual meta-atoms in concentric rings, a 54 × 46 sensor, incident and converging wavefronts and a neural network. A blurred AI-assisted lighting pass adds a faint glow outside the patterned aperture and sensor. The structures are enlarged for clarity and the optical field is illustrative. Select the banner to enlarge it or download the full WebP. The Prototype view shows the actual camera. Publication images belong to their respective authors and publishers. Inter is bundled under the [SIL Open Font License](assets/Inter-License.txt).
