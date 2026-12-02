export function initNavigation() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const navLinks = Array.from(nav.querySelectorAll('.nav__link[href^="#"]'));
  const links = Array.from(document.querySelectorAll('a[href^="#"]:not(.skip-link)'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  const backToTop = document.querySelector('[data-back-to-top]');
  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let scheduled = false;
  let pendingHref = null;
  let pendingTimer = 0;

  function closeNav() {
    nav.classList.remove('is-open');
    document.body.classList.remove('nav-locked');
    const toggle = nav.querySelector('.nav__toggle');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    }
  }

  function scrollToTarget(target) {
    const offset = nav.offsetHeight;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({ top, behavior: reduce() ? 'auto' : 'smooth' });
  }

  function setActiveLink(activeLink) {
    navLinks.forEach((link) => {
      const active = link === activeLink;
      link.classList.toggle('is-current', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function clearPendingActive() {
    pendingHref = null;
    window.clearTimeout(pendingTimer);
    pendingTimer = 0;
  }

  function holdActive(link) {
    pendingHref = link.getAttribute('href');
    setActiveLink(link);
    window.clearTimeout(pendingTimer);
    pendingTimer = window.setTimeout(() => {
      clearPendingActive();
      updateState();
    }, 2000);
  }

  function updateState() {
    scheduled = false;
    if (backToTop) backToTop.classList.toggle('is-visible', window.scrollY > 400);
    if (pendingHref) {
      const pendingLink = navLinks.find((link) => link.getAttribute('href') === pendingHref);
      if (pendingLink) {
        setActiveLink(pendingLink);
        return;
      }
      clearPendingActive();
    }
    let current = sections[0];
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = section;
    });
    const atPageEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1;
    if (atPageEnd) current = sections[sections.length - 1];
    const activeLink = current ? navLinks.find((link) => link.getAttribute('href') === `#${current.id}`) : null;
    setActiveLink(activeLink);
  }

  function onScroll() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateState);
  }

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      const target = id ? document.querySelector(id) : null;
      if (!target) return;
      e.preventDefault();
      closeNav();
      const navLink = navLinks.find((link) => link.getAttribute('href') === id);
      if (navLink) holdActive(navLink);
      scrollToTarget(target);
    });
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduce() ? 'auto' : 'smooth' });
    });
  }

  window.addEventListener('scrollend', () => {
    if (!pendingHref) return;
    clearPendingActive();
    updateState();
  }, { passive: true });

  ['wheel', 'touchstart', 'keydown'].forEach((type) => {
    window.addEventListener(type, () => {
      if (!pendingHref) return;
      clearPendingActive();
      onScroll();
    }, { passive: true });
  });

  updateState();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}
