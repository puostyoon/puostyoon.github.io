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

// Shared figure and citation viewer.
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
function cite(work) {
  const pre = el('pre', '', work.bibtex);
  const copy = el('button','copy','Copy BibTeX');
  copy.setAttribute('aria-live','polite');
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(work.bibtex);
      copy.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const s = getSelection();
      s.removeAllRanges();
      s.addRange(range);
      copy.textContent = 'Selected. Press Ctrl+C or ⌘C to copy.';
    }
  };
  show('BibTeX', pre, copy);
}
function resources(work, withCitation) {
  const row = el('div','resources');
  for (const [label,url] of Object.entries(work.links)) {
    const link = el('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.append(icon(label === 'Code' ? 'github' : label.toLowerCase()),label);
    row.append(link);
  }
  if (withCitation && work.bibtex) {
    const citation = el('button');
    citation.append(icon('cite'),'BibTeX');
    citation.onclick = () => cite(work);
    row.append(citation);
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
const scenes = {
  fence: {
    caption:'Reconstructed images of a printed butterfly through a fence.',
    base:'print-butterfly-broadband-reconstructed', ours:'print-butterfly-ours-reconstructed',
    text:'Printed butterfly behind a fence'
  },
  dirt: {
    caption:'Reconstructed images through a nearby dirt obstruction.',
    base:'dirt-broadband', ours:'dirt-ours', text:'Toy viewed through dirt'
  },
  camera:{caption:'Fabricated metalens camera · 28 × 28 × 30 mm'}
};
function chooseScene(id) {
  const scene = scenes[id];
  $$('.scene-buttons button').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.scene === id)));
  sceneCaption.textContent = scene.caption;
  comparison.hidden = id === 'camera';
  prototype.hidden = !comparison.hidden;
  if (comparison.hidden) return;
  for (const side of ['base','ours']) {
    const image = $('.' + side,comparison);
    image.src = assetURL(scene[side]);
    image.alt = scene.text + (side === 'base' ? ', broadband metalens' : ', de-occluding metalens');
  }
  $('input',comparison).value = 46;
  updateSlider();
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

// The order below sets the featured projects. Each id refers to publications.js.
const featured = ['deoccluding','pi','bilayer'].map(id => publications.find(p => p.id === id));
const press = $('#press');
let selected = 0;
function feature(index) {
  selected = (index + featured.length) % featured.length;
  const work = featured[selected];
  const interactive = work.id === 'deoccluding';
  $('#compare').hidden = !interactive;
  const visual = $('.featured-image');
  visual.hidden = interactive;
  if (!interactive) enlarge(visual,work);
  else updateSlider();
  const shortList = work.authors.length <= 5 ? work.authors :
    [...work.authors.slice(0,Math.max(2,work.authors.findIndex(n => n.startsWith('Seungwoo Yoon')) + 1)), 'et al.'];
  const blurb = interactive
    ? 'We used depth–wavelength symmetry to design a metalens and spectral filter that suppress nearby obstructions. A single shot reveals the scene behind a fence or a dirty window.'
    : work.summary;
  const byline = authors(shortList);
  if (interactive) {
    const mark = el('span','equal','* Co-first authors');
    byline.append(mark);
  }
  $('#spotlight').replaceChildren(...heading(work),byline,el('p','description',blurb),resources(work,false));
  if (interactive) $('#spotlight').append(press);
  $$('#paging button').forEach((b,i) => b.setAttribute('aria-pressed',String(i===selected)));
}
featured.forEach((work,i) => {
  const btn = el('button');
  btn.setAttribute('aria-label','Show ' + work.title);
  btn.title = work.title;
  btn.onclick = () => feature(i);
  $('#paging').append(btn);
});
$('#prev').onclick = () => feature(selected - 1);
$('#next-project').onclick = () => feature(selected + 1);
$('.carousel-controls').onkeydown = e => {
  if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  feature(selected + (e.key === 'ArrowLeft' ? -1 : 1));
  $$('#paging button')[selected].focus();
};
feature(0);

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
  info.append(...heading(work), authors(work.authors), el('p','description',work.summary), resources(work,true));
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
