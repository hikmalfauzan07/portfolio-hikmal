export function initWindows() {
  const overlay = document.querySelector('[data-window-overlay]');
  const modals = Array.from(document.querySelectorAll('.ui-window-modal'));
  const inlineWindows = Array.from(document.querySelectorAll('[data-window]'));
  let activeModal = null;
  let lastFocus = null;
  let zCounter = 2;

  function focusable(modal) {
    return Array.from(modal.querySelectorAll('a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'))
      .filter((el) => el.getClientRects().length > 0);
  }

  function openModal(modal) {
    if (!modal) return;
    if (activeModal && activeModal !== modal) closeModal(activeModal, false);
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    modal.style.zIndex = String(++zCounter);
    if (overlay) overlay.hidden = false;
    activeModal = modal;
    const target = modal.querySelector('[data-window-close]') || focusable(modal)[0] || modal;
    target.focus?.();
  }

  function closeModal(modal, restoreFocus = true) {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    modal.style.transform = '';
    modal.style.left = '';
    modal.style.top = '';
    if (overlay) overlay.hidden = true;
    if (activeModal === modal) activeModal = null;
    if (restoreFocus && lastFocus) {
      lastFocus.focus?.();
      lastFocus = null;
    }
  }

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-project-open]');
    if (openBtn) {
      const id = openBtn.getAttribute('data-project-open');
      const modal = id ? document.getElementById(id) : null;
      if (modal) openModal(modal);
      return;
    }

    const closeBtn = e.target.closest('[data-window-close]');
    if (closeBtn) {
      const modal = closeBtn.closest('.ui-window-modal');
      if (modal) {
        closeModal(modal);
        return;
      }
      const inline = closeBtn.closest('[data-window]');
      if (inline) {
        inline.classList.add('is-closed');
        const slot = inline.closest('.window-slot');
        const restore = slot ? slot.querySelector('[data-window-restore]') : null;
        if (restore) restore.hidden = false;
      }
      return;
    }

    const restoreBtn = e.target.closest('[data-window-restore]');
    if (restoreBtn) {
      const id = restoreBtn.getAttribute('data-window-restore');
      const win = id ? document.getElementById(id) : null;
      if (win) {
        win.classList.remove('is-closed');
        restoreBtn.hidden = true;
      }
    }
  });

  if (overlay) {
    overlay.addEventListener('click', () => {
      if (activeModal) closeModal(activeModal);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!activeModal) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal(activeModal);
      return;
    }
    if (e.key !== 'Tab') return;
    const items = focusable(activeModal);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  const canDrag = () => window.matchMedia('(min-width: 768px)').matches && !window.matchMedia('(pointer: coarse)').matches;

  modals.forEach((modal) => {
    const handle = modal.querySelector('[data-drag-handle]');
    if (!handle) return;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    const onMove = (e) => {
      if (!dragging) return;
      modal.style.left = `${origLeft + e.clientX - startX}px`;
      modal.style.top = `${origTop + e.clientY - startY}px`;
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      modal.classList.remove('is-dragging');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    handle.addEventListener('pointerdown', (e) => {
      if (!canDrag() || e.button !== 0) return;
      if (e.target.closest('[data-window-close]')) return;
      const rect = modal.getBoundingClientRect();
      modal.style.transform = 'none';
      modal.style.left = `${rect.left}px`;
      modal.style.top = `${rect.top}px`;
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      dragging = true;
      modal.classList.add('is-dragging');
      modal.style.zIndex = String(++zCounter);
      handle.setPointerCapture?.(e.pointerId);
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });
  });

  inlineWindows.forEach((win) => {
    if (win.dataset.open === 'true') win.classList.remove('is-closed');
  });
}
