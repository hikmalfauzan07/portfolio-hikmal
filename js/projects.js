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
          ${action}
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

  function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }
  function go(next) { index = (next + total) % total; update(); }
  prevBtn.addEventListener('click', () => go(index - 1));
  nextBtn.addEventListener('click', () => go(index + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => { index = i; update(); }));
  update();
}
