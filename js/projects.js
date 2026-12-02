import { playProjectSlide } from './animations.js';

const projects = [
  {
    id: 'portfolio',
    title: 'MORNINGFLAKE CAFE',
    cardTitle: 'MORNINGFLAKE CAFE',
    category: 'Portfolio / Web',
    image: 'assets/images/web_cafe.png',
    alt: 'Cafe website interface illustration',
    height: 340,
    url: 'https://hikmalfauzan07.github.io/morning-flake/',
    tech: ['HTML', 'CSS', 'JAVASCRIPT'],
    description: 'A cozy bakery and coffee shop website designed to showcase daily pastries, breads, and coffee selections with a warm visual layout.',
    detail: [
      'The page is structured around identity, skills, and work so visitors can scan information quickly.',
      'Two-column composition, typographic scale, and basic behaviors like section links were the main focus of this build.'
    ]
  },
  {
    id: 'manajemen-cafe',
    title: 'WARKOPFAUZAN WEBSITE',
    cardTitle: 'WARKOPFAUZAN WEBSITE',
    category: 'Management / UI',
    image: 'assets/images/web_warkop.png',
    alt: 'Coffee shop landing page interface illustration',
    height: 300,
    url: 'https://hikmalfauzan07.github.io/warkop-fauzan/',
    tech: ['HTML', 'CSS', 'Bootstrap 5', 'JavaScript'],
    description: 'A coffee shop landing page showcasing freshly roasted coffee selections, brand story, and an easy-to-browse menu with direct ordering.',
    detail: [
      'Small business information is displayed through menu lists, order status, and daily activity summaries.',
      'Tables and lists with strong separators help data be read quickly.'
    ]
  },
  {
    id: 'spk-laptop',
    title: 'ANYER TOURISM PORTAL',
    cardTitle: 'ANYER TOURISM PORTAL',
    category: 'Decision Support',
    image: 'assets/images/web_pariwisata.png',
    alt: 'Tourism website interface illustration',
    height: 340,
    tech: ['HTML', 'CSS'],
    description: 'A regional tourism information website for Anyer featuring tour guide details, trip schedules, photo galleries, and online booking navigation.',
    detail: [
      'Criteria are presented as summaries and tables so comparisons can be read without extra steps.',
      'The flow brings preferences, alternatives, and ranked results together in one consistent page.'
    ]
  },
  {
    id: 'manajemen-keuangan',
    title: 'Personal Finance Management App',
    cardTitle: 'Personal Finance Website',
    category: 'Finance / Dashboard',
    image: 'assets/images/project-finance.svg',
    alt: 'Personal finance website interface illustration',
    height: 300,
    tech: ['HTML', 'CSS', 'JavaScript', 'UI Design'],
    description: 'A design for tracking income, expenses, and personal financial summaries.',
    detail: [
      'Key information is placed first, followed by transactions and categories that can be scanned quickly.',
      'Summaries, charts, and transaction lists use one consistent visual language.'
    ]
  },
  {
    id: 'siakad',
    title: 'Academic Information System',
    cardTitle: 'Academic Website',
    category: 'Academic System',
    image: 'assets/images/project-siakad.svg',
    alt: 'Academic website interface illustration',
    height: 300,
    tech: ['HTML', 'CSS', 'Bootstrap 5', 'JavaScript'],
    description: 'A design for managing student, class, and academic schedule data in one flow.',
    detail: [
      'Academic information that is usually scattered is brought together in several consistent views.',
      'Clear tables, labels, and columns balance decoration so the focus stays on data.'
    ]
  }
];

const stickerShapes = {
  burger: '<svg class="nb-sticker nb-sticker--p-burger" viewBox="0 0 64 64" fill="none"><path d="M8 28c0-12 10-20 24-20s24 8 24 20H8z" fill="var(--nb-light-yellow)" stroke="var(--nb-black)" stroke-width="4"/><path d="M8 29h48v6H8z" fill="var(--nb-lime)" stroke="var(--nb-black)" stroke-width="3"/><path d="M12 37h40v8H12z" fill="var(--nb-pink)" stroke="var(--nb-black)" stroke-width="3"/><path d="M10 47h44c0 7-7 11-22 11s-22-4-22-11z" fill="var(--nb-light-yellow)" stroke="var(--nb-black)" stroke-width="4"/></svg>',
  coffee: '<svg class="nb-sticker nb-sticker--p-coffee" viewBox="0 0 64 64" fill="none"><path d="M12 22h34v18c0 8-7 14-17 14s-17-6-17-14V22z" fill="var(--nb-offwhite)" stroke="var(--nb-black)" stroke-width="4"/><path d="M46 26h4c6 0 6 12-4 12" stroke="var(--nb-black)" stroke-width="4"/><path d="M20 14c0 4 4 4 4 8M30 12c0 5 5 5 5 10M40 14c0 4 4 4 4 8" stroke="var(--nb-pink)" stroke-width="3"/></svg>',
  star: '<svg class="nb-sticker nb-sticker--p-star" viewBox="0 0 64 64" fill="none"><path d="M32 4l7.6 17.4L58 29l-18.4 7.6L32 54l-7.6-17.4L6 29l18.4-7.6L32 4z" fill="var(--nb-purple)" stroke="var(--nb-black)" stroke-width="4"/></svg>',
  bolt: '<svg class="nb-sticker nb-sticker--p-bolt" viewBox="0 0 64 64" fill="none"><path d="M38 4 14 36h14l-4 24 26-34H36l2-22z" fill="var(--nb-lime)" stroke="var(--nb-black)" stroke-width="4" stroke-linejoin="miter"/></svg>',
  pin: '<svg class="nb-sticker nb-sticker--p-pin" viewBox="0 0 64 64" fill="none"><path d="M32 4c11 0 19 8 19 19 0 14-19 37-19 37S13 37 13 23C13 12 21 4 32 4z" fill="var(--nb-pink)" stroke="var(--nb-black)" stroke-width="4"/><circle cx="32" cy="23" r="6" fill="var(--nb-offwhite)" stroke="var(--nb-black)" stroke-width="3"/></svg>',
  sun: '<svg class="nb-sticker nb-sticker--p-sun" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="13" fill="var(--nb-purple)" stroke="var(--nb-black)" stroke-width="4"/><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M52 12l-6 6M18 46l-6 6" stroke="var(--nb-black)" stroke-width="4"/></svg>',
  coin: '<svg class="nb-sticker nb-sticker--p-coin" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="22" fill="var(--nb-light-yellow)" stroke="var(--nb-black)" stroke-width="4"/><path d="M32 17v30M40 24c-2-4-14-4-16 3-2 8 16 3 15 12-1 6-13 6-16 1" stroke="var(--nb-black)" stroke-width="4"/></svg>',
  chart: '<svg class="nb-sticker nb-sticker--p-chart" viewBox="0 0 64 64" fill="none"><path d="M12 52V12M12 52h40" stroke="var(--nb-black)" stroke-width="4"/><rect x="18" y="32" width="8" height="16" fill="var(--nb-lime)" stroke="var(--nb-black)" stroke-width="3"/><rect x="30" y="22" width="8" height="26" fill="var(--nb-lime)" stroke="var(--nb-black)" stroke-width="3"/><rect x="42" y="12" width="8" height="36" fill="var(--nb-lime)" stroke="var(--nb-black)" stroke-width="3"/></svg>',
  cap: '<svg class="nb-sticker nb-sticker--p-cap" viewBox="0 0 64 64" fill="none"><path d="M4 24 32 10l28 14-28 14L4 24z" fill="var(--nb-purple)" stroke="var(--nb-black)" stroke-width="4"/><path d="M18 30v14c0 6 28 6 28 0V30" stroke="var(--nb-black)" stroke-width="4"/><path d="M60 24v18" stroke="var(--nb-black)" stroke-width="4"/></svg>',
  book: '<svg class="nb-sticker nb-sticker--p-book" viewBox="0 0 64 64" fill="none"><path d="M8 12h20c4 0 4 4 4 8v34c0-4 0-8-4-8H8V12z" fill="var(--nb-pink)" stroke="var(--nb-black)" stroke-width="4"/><path d="M56 12H36c-4 0-4 4-4 8v34c0-4 0-8 4-8h20V12z" fill="var(--nb-pink)" stroke="var(--nb-black)" stroke-width="4"/></svg>',
  spark: '<svg class="nb-sticker nb-sticker--p-spark" viewBox="0 0 64 64" fill="none"><path d="M32 4l6 22 22 6-22 6-6 22-6-22-22-6 22-6 6-22z" fill="var(--nb-pink)" stroke="var(--nb-black)" stroke-width="4"/></svg>',
  bean: '<svg class="nb-sticker nb-sticker--p-bean" viewBox="0 0 64 64" fill="none"><g transform="rotate(-32 32 32)"><ellipse cx="32" cy="32" rx="15" ry="24" fill="var(--nb-purple)" stroke="var(--nb-black)" stroke-width="4"/><path d="M25 15c9 8 9 26 0 34" stroke="var(--nb-light-yellow)" stroke-width="4"/></g></svg>',
  camera: '<svg class="nb-sticker nb-sticker--p-camera" viewBox="0 0 64 64" fill="none"><rect x="8" y="18" width="48" height="34" fill="var(--nb-light-yellow)" stroke="var(--nb-black)" stroke-width="4"/><path d="M22 18l4-8h12l4 8" fill="var(--nb-pink)" stroke="var(--nb-black)" stroke-width="4"/><circle cx="32" cy="35" r="10" fill="var(--nb-pink)" stroke="var(--nb-black)" stroke-width="4"/><circle cx="32" cy="35" r="4" fill="var(--nb-offwhite)" stroke="var(--nb-black)" stroke-width="2"/></svg>',
  wallet: '<svg class="nb-sticker nb-sticker--p-wallet" viewBox="0 0 64 64" fill="none"><path d="M8 16h44c4 0 6 2 6 6v26H8V16z" fill="var(--nb-lime)" stroke="var(--nb-black)" stroke-width="4"/><path d="M8 26h50" stroke="var(--nb-black)" stroke-width="4"/><circle cx="46" cy="38" r="4" fill="var(--nb-light-yellow)" stroke="var(--nb-black)" stroke-width="3"/></svg>',
  pencil: '<svg class="nb-sticker nb-sticker--p-pencil" viewBox="0 0 64 64" fill="none"><path d="M12 52 44 20l8 8-32 32H12v-8z" fill="var(--nb-pink)" stroke="var(--nb-black)" stroke-width="4"/><path d="M44 20l8 8M12 52l8-8" stroke="var(--nb-black)" stroke-width="4"/></svg>'
};

const projectStickers = {
  portfolio: ['burger', 'star', 'spark'],
  'manajemen-cafe': ['coffee', 'bolt', 'bean'],
  'spk-laptop': ['pin', 'sun', 'camera'],
  'manajemen-keuangan': ['coin', 'chart', 'wallet'],
  siakad: ['cap', 'book', 'pencil']
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function arrow() {
  return '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
}

function renderCard(project, tone, index, total) {
  const modalId = `project-modal-${project.id}`;
  const stickers = projectStickers[project.id] || ['star', 'bolt', 'spark'];
  const tech = project.tech.map((item) => `<span class="tag-pill">${escapeHtml(item)}</span>`).join('');
  const action = project.url
    ? `<a class="card__link btn btn--secondary nb-project__btn" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer">View Details${arrow()}</a>`
    : `<button class="card__link btn btn--secondary nb-project__btn" type="button" data-project-open="${modalId}" aria-haspopup="dialog">View Details${arrow()}</button>`;
  return `
    <article class="project-slide" role="group" aria-roledescription="slide" aria-label="Project ${index + 1} of ${total}" data-project="${escapeHtml(project.id)}">
      <div class="card nb-project nb-card nb-card--${escapeHtml(tone)} project-slide__card">
        <div class="nb-project__media">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.alt)}" loading="lazy" decoding="async" />
        </div>
        <div class="project-slide__body">
          <h3>${escapeHtml(project.cardTitle)}</h3>
          <p class="nb-project__desc">${escapeHtml(project.description)}</p>
          <div class="nb-project__tech">${tech}</div>
          <div class="project-rating" role="img" aria-label="Rated 5 out of 5 stars">
            <span class="star" aria-hidden="true">★</span>
            <span class="star" aria-hidden="true">★</span>
            <span class="star" aria-hidden="true">★</span>
            <span class="star" aria-hidden="true">★</span>
            <span class="star" aria-hidden="true">★</span>
          </div>
          ${action}
          <div class="project-stickers project-stickers--body project-stickers--${escapeHtml(project.id)}" aria-hidden="true">${stickerShapes[stickers[0]]}${stickerShapes[stickers[1]]}${stickerShapes[stickers[2]]}</div>
        </div>
      </div>
    </article>
  `;
}

function renderModal(project) {
  const modalId = `project-modal-${project.id}`;
  const titleId = `${modalId}-title`;
  const paragraphs = project.detail.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('');
  const tech = project.tech.map((item) => `<span class="tag-pill">${escapeHtml(item)}</span>`).join('');
  const link = project.url
    ? `<div class="btn-row"><a class="btn btn--primary" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer">Open Project${arrow()}</a></div>`
    : '';
  return `
    <section class="ui-window ui-window-modal nb-card" id="${modalId}" data-project="${escapeHtml(project.id)}" role="dialog" aria-modal="true" aria-labelledby="${titleId}" aria-hidden="true" tabindex="-1">
      <header class="ui-window-bar" data-drag-handle>
        <span class="ui-window-kicker">${escapeHtml(project.category)}</span>
        <button class="ui-window-close" type="button" data-window-close aria-label="Close project details">
          <i data-lucide="x" class="icon"></i>
        </button>
      </header>
      <div class="ui-window-body">
        <div class="modal-media">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.alt)}" loading="lazy" decoding="async" />
        </div>
        <div class="modal-content">
          <h2 id="${titleId}">${escapeHtml(project.title)}</h2>
          ${paragraphs}
          ${link}
          <div class="btn-row">${tech}</div>
        </div>
      </div>
    </section>
  `;
}

export function initProjects() {
  const track = document.getElementById('projects-grid');
  const modalRoot = document.getElementById('project-modals');
  const dotsRoot = document.getElementById('project-dots');
  const prevBtn = document.getElementById('project-prev');
  const nextBtn = document.getElementById('project-next');
  if (!modalRoot) return;
  const tones = ['lime', 'pink', 'light-yellow', 'purple', 'lime'];
  if (track) track.innerHTML = projects.map((project, i) => renderCard(project, tones[i % tones.length], i, projects.length)).join('');
  modalRoot.innerHTML = projects.map(renderModal).join('');

  if (!track || !dotsRoot || !prevBtn || !nextBtn) return;
  let index = 0;
  const total = projects.length;
  dotsRoot.innerHTML = projects.map((p, i) => `<button class="project-dot${i === 0 ? ' is-active' : ''}" type="button" aria-label="Go to ${escapeHtml(p.cardTitle)}" aria-current="${i === 0 ? 'true' : 'false'}"></button>`).join('');
  const dots = Array.from(dotsRoot.querySelectorAll('.project-dot'));
  const slides = Array.from(track.querySelectorAll('.project-slide'));

  function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
    slides.forEach((slide, i) => slide.classList.toggle('is-current', i === index));
    playProjectSlide(slides[index]);
  }
  function go(next) { index = (next + total) % total; update(); }
  prevBtn.addEventListener('click', () => go(index - 1));
  nextBtn.addEventListener('click', () => go(index + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => { index = i; update(); }));
  update();
}
