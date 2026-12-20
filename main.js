'use strict';
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
const assetURL = name => 'assets/' + name + '.webp';
const el = (tag, cls = '', text = '') => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  node.textContent = text;
  return node;
};
function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  const use = document.createElementNS(ns, 'use');
  use.setAttribute('href', '#' + name);
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  svg.append(use);
  return svg;
}

// Navigation also works for links opened with a section in their URL.
const menu = $('.menu-button');
const links = $$('nav a');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  $('#nav').classList.toggle('open', open);
}
menu.onclick = () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  toggleMenu(open);
  if (open) links[0].focus({preventScroll:true});
};
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.mast')) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#nav').classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
function activeLink() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5;
  const current = atEnd ? links.at(-1) : links.filter(link =>
    $(link.hash).getBoundingClientRect().top <= $('.mast').offsetHeight + 60
  ).at(-1) || links[0];
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', activeLink, {passive:true});
window.addEventListener('resize', activeLink);

// Shared figure viewer.
const dialog = $('#viewer');
const content = $('#viewer-body');
function show(title, ...children) {
  $('#viewer-title').textContent = title;
  content.replaceChildren(...children);
  dialog.showModal();
}
$('.close').onclick = () => dialog.close();
dialog.addEventListener('click', e => {
  const rect = dialog.getBoundingClientRect();
  if (e.target === dialog && (e.clientX < rect.left || e.clientX > rect.right ||
      e.clientY < rect.top || e.clientY > rect.bottom)) dialog.close();
});
dialog.addEventListener('close', () => content.replaceChildren());
$('#tennis').onclick = () => {
  const photo = $('#tennis img').cloneNode();
  photo.loading = 'eager';
  photo.removeAttribute('height');
  show('Yoo Namkyu Cup · Pohang, December 2026', photo);
};
$('.spectrum').onclick = () => {
  const illustration = $('.spectrum img').cloneNode();
  illustration.className = 'optical-art';
  const full = el('a','art-download','Download 4K WebP');
  full.href = illustration.src;
  full.download = 'Metalens-4K.webp';
  show('Metalens and computational imaging', illustration, full);
};
function enlarge(button, work) {
  const img = $('img',button);
  img.src = assetURL(work.id);
  img.alt = work.alt;
  button.setAttribute('aria-label','Enlarge figure for ' + work.title);
  button.onclick = () => {
    const big = img.cloneNode();
    big.loading = 'eager';
    show(work.title, big);
  };
}
function resources(work) {
  const row = el('div','resources');
  for (const [label,url] of Object.entries(work.links)) {
    const link = el('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.append(icon(label === 'Code' ? 'github' : label.toLowerCase()),label);
    row.append(link);
  }
  return row;
}
function authors(names) {
  const line = el('p','author-line');
  names.forEach((name,i) => {
    if (i) line.append(', ');
    line.append(name.startsWith('Seungwoo Yoon') ? el('strong','',name) : name);
  });
  return line;
}
function heading(work) {
  const title = el('h3');
  const link = el('a','',work.title);
  link.href = work.links.Project || work.links.Paper || work.links.Code;
  title.append(link);
  return [el('div','venue',work.venue + ' · ' + work.year),title];
}

// The two overlays are reconstructions made with different optical systems.
function prepareSlider(box) {
  const range = $('input',box);
  const render = () => {
    const value = Number(range.value);
    box.style.setProperty('--split', value + '%');
    const width = box.offsetWidth;
    const leftSpace = width < 300 ? 112 : 128;
    $('.left',box).hidden = width * value / 100 < leftSpace;
    $('.right',box).hidden = width * (100 - value) / 100 < 84;
    range.setAttribute('aria-valuetext',value + '% broadband, ' + (100 - value) + '% proposed metalens');
  };
  range.oninput = render;
  render();
  return render;
}
const comparison = $('.comparison');
const updateSlider = prepareSlider(comparison);
const sceneCaption = $('#scene-caption');
const prototype = $('#prototype');
const comparisonText = 'Drag the slider to compare the same scene captured with a conventional broadband metalens and our camera.';
const sceneNote = el('p','description',comparisonText);
function chooseScene(id) {
  const isPrototype = id === 'camera';
  $$('.scene-buttons button').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.scene === id)));
  sceneCaption.textContent = isPrototype
    ? 'Fabricated metalens camera · 28 × 28 × 30 mm'
    : 'Image comparison through a dirty window';
  comparison.hidden = isPrototype;
  prototype.hidden = !isPrototype;
  sceneNote.textContent = isPrototype
    ? 'The prototype measures 28 × 28 × 30 mm. The metalens aperture is visible on the front of the camera.'
    : comparisonText;
  if (!isPrototype) updateSlider();
}
$$('.scene-buttons button').forEach(b => b.onclick = () => chooseScene(b.dataset.scene));
$('.expand').onclick = () => {
  if (comparison.hidden) {
    const camera = prototype.cloneNode();
    camera.removeAttribute('id');
    camera.removeAttribute('height');
    show(sceneCaption.textContent, camera);
    return;
  }
  const big = comparison.cloneNode(true);
  const slider = $('input',big);
  slider.value = $('input',comparison).value;
  show(sceneCaption.textContent, big);
  prepareSlider(big);
  slider.focus();
};
window.addEventListener('resize', () => {
  if (!comparison.hidden) updateSlider();
  const current = $('.comparison',dialog);
  if (current) prepareSlider(current);
});

// The featured article and the full bibliography share a single set of links.
const featured = publications.find(work => work.id === 'deoccluding');
const press = $('#press');
const byline = authors([...featured.authors.slice(0, 2), 'et al.']);
byline.append(el('span','equal','* Co-first authors'));
const question = el('p','description');
question.append('How can a ', el('strong','','compact camera'), ' see past dirt on a window?');
$('#spotlight').replaceChildren(
  ...heading(featured), byline,
  question,
  el('p','description','We modeled how depth and wavelength affect the focus of a diffractive lens. Using this model, we designed a metalens and a spectral filter that suppress nearby obstructions while keeping the distant scene in focus.'),
  sceneNote,
  resources(featured), press
);

for (const work of publications) {
  const article = el('article','work');
  article.id = 'work-' + work.id;
  article.dataset.topic = work.topic;
  const figure = el('button','thumb zoom');
  const thumbnail = el('img');
  thumbnail.loading = 'lazy';
  figure.append(thumbnail);
  enlarge(figure,work);
  const info = el('div');
  info.append(...heading(work), authors(work.authors), el('p','description',work.summary), resources(work));
  if (work.id === featured.id) {
    const coverage = press.cloneNode(true);
    coverage.id = 'publication-press';
    coverage.open = true;
    info.append(coverage);
  }
  article.append(figure,info);
  $('#works').append(article);
}
$$('.filters button').forEach(button => {
  button.onclick = () => {
    const filter = button.dataset.filter;
    $$('.filters button').forEach(btn => btn.setAttribute('aria-pressed',String(button === btn)));
    $$('.work').forEach(article => {
      article.hidden = filter !== 'all' && !article.dataset.topic.split(' ').includes(filter);
    });
    const count = $$('.work:not([hidden])').length;
    $('#filter-status').textContent = count + (count === 1 ? ' entry' : ' entries');
    activeLink();
  };
});
activeLink();
