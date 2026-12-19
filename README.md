# Seungwoo Yoon

Personal academic homepage for [puostyoon.github.io](https://puostyoon.github.io/).

This is a static site. Open `index.html` directly, or use `python -m http.server 8000 --bind 127.0.0.1` from the repository root for local development. No build, package manager, or API credentials are needed.

## Publishing

Publish the root of the `main` branch with GitHub Pages. Keep the existing de-occluding metalens project in its own repository. The personal site links to it at its original URL.

## Editing

- Update the introduction, affiliations, social links, CV, awards and press links in `index.html`. The CV button opens the document already linked from the original homepage.
- Add a publication to the array in `publications.js` and put its thumbnail in `assets/<id>.webp`. Use a unique lowercase identifier. Use one or more space-separated topics from `meta`, `imaging` and `software`. The resource names used here are `Paper`, `Project`, `Code`, `Dataset` and `Video`. Each entry includes a citation and an accessible image description.
- Set the featured research order in the `featured` array in `main.js`. The entry with ID `deoccluding` includes the interactive comparison, prototype and press coverage.
- Adjust layout and colors in `style.css`. All fonts and visible images are served locally.

## Media

The portrait and publication thumbnails come from [the author's Google Sites homepage](https://sites.google.com/view/seungwoo-yoon/). The experimental reconstructions and camera photograph come from [De-occluding broadband metalens](https://puostyoon.github.io/de-occluding-broadband-metalens-project-page/). The comparison uses reconstructed images from two different metalenses, with the same crop on each side. Enlarge a comparison for the complete square images.

The decorative banner is an AI-generated illustration of a diffractive lens. It does not depict a fabricated prototype or a measured optical field. Publication images belong to their respective authors and publishers. Inter is bundled under the [SIL Open Font License](assets/Inter-License.txt).
