const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const motionOff = () => document.documentElement.dataset.motion === 'off';

function initScrollProgress() {
  const bar = document.querySelector('.nb-scroll-progress__bar');
  if (!bar) return;
  let raf = 0;
  const update = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    bar.style.setProperty('--nb-scroll', String(ratio));
  };
  const requestUpdate = () => {
    if (raf) return;
    raf = window.requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
}

function initReveals() {
  const items = [...document.querySelectorAll('.nb-reveal')];
  if (!items.length) return;
  if (reduce() || motionOff() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  items.forEach((el, i) => {
    if (!el.style.getPropertyValue('--nb-reveal-delay')) {
      el.style.setProperty('--nb-reveal-delay', `${Math.min(i * 60, 360)}ms`);
    }
    io.observe(el);
  });
}

function initSkillsTicker() {
  const track = document.querySelector('.skills-strip__track');
  if (!track || track.dataset.nbTicker) return;
  if (reduce() || motionOff() || window.matchMedia('(max-width: 900px)').matches) return;
  const items = [...track.children];
  if (!items.length) return;
  track.dataset.nbTicker = '1';
  const group = document.createElement('div');
  group.className = 'skills-ticker__group';
  items.forEach((item) => group.appendChild(item));
  track.appendChild(group);
  const clone = group.cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  track.appendChild(clone);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        track.querySelectorAll('.skills-ticker__group').forEach((el) => {
          el.classList.toggle('is-nb-paused', !entry.isIntersecting);
        });
      });
    }, { rootMargin: '48px' });
    io.observe(track);
  }
}



export function playProjectSlide(slide) {
  if (!slide) return;
  if (reduce() || motionOff()) {
    slide.classList.remove('is-animating');
    return;
  }
  slide.classList.remove('is-animating');
  void slide.offsetWidth;
  slide.classList.add('is-animating');
}

export function initAnimations() {
  initScrollProgress();
  initReveals();
  initSkillsTicker();
}
