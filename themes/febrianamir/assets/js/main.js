// Theme: the inline script in <head> sets data-theme before paint; this wires the toggle.
function initThemeToggle() {
  const root = document.documentElement;
  const btn = document.querySelector('[data-theme-toggle]');
  if (!btn) return;

  const label = () => {
    const night = root.dataset.theme === 'dark';
    btn.setAttribute('aria-label', night ? btn.dataset.labelDay : btn.dataset.labelNight);
  };
  label();

  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* private mode */ }
    label();
  });
}

// Route map: hovering or focusing a line key or a station isolates that line.
function initRouteMap() {
  document.querySelectorAll('[data-routemap]').forEach((map) => {
    const set = (line) => {
      if (line) map.dataset.active = line;
      else delete map.dataset.active;
    };

    map.querySelectorAll('.rm-group').forEach((group) => {
      const line = group.dataset.line;
      group.addEventListener('pointerenter', () => set(line));
      group.addEventListener('pointerleave', () => set(null));
      group.addEventListener('focusin', () => set(line));
      group.addEventListener('focusout', () => set(null));
    });

    map.querySelectorAll('[data-key]').forEach((key) => {
      const line = key.dataset.key;
      key.addEventListener('pointerenter', () => set(line));
      key.addEventListener('pointerleave', () => set(null));
      key.addEventListener('focus', () => set(line));
      key.addEventListener('blur', () => set(null));
    });
  });
}

// Copy buttons: copy the value and confirm in place.
function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    if (!navigator.clipboard) {
      btn.hidden = true;
      return;
    }
    const idle = btn.textContent;
    let timer;
    btn.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = btn.dataset.copied || 'Copied';
        btn.dataset.state = 'done';
      } catch (e) {
        btn.textContent = btn.dataset.failed || 'Copy failed';
      }
      timer = setTimeout(() => {
        btn.textContent = idle;
        delete btn.dataset.state;
      }, 1800);
    });
  });
}

// Image zoom for article images.
function initImageZoom() {
  const images = document.querySelectorAll('.prose img');
  if (!images.length) return;

  const modal = document.createElement('div');
  modal.className = 'img-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Enlarged image');
  modal.innerHTML = `
    <button class="img-modal-close" type="button" aria-label="Close">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
    </button>
    <img src="" alt="">
  `;
  document.body.appendChild(modal);

  const modalImg = modal.querySelector('img');
  const closeBtn = modal.querySelector('.img-modal-close');
  let opener = null;

  const open = (img, trigger) => {
    opener = trigger;
    modalImg.src = img.currentSrc || img.src;
    modalImg.alt = img.alt || '';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const close = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    if (opener) opener.focus();
  };

  images.forEach((img) => {
    const wrapper = document.createElement('span');
    wrapper.className = 'content-img-wrapper';

    const zoom = document.createElement('button');
    zoom.type = 'button';
    zoom.className = 'content-img-zoom';
    zoom.setAttribute('aria-label', `Enlarge image${img.alt ? `: ${img.alt}` : ''}`);
    zoom.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7"/><path d="m16 16 5 5M8 11h6M11 8v6"/>
      </svg>`;

    img.parentNode.insertBefore(wrapper, img);
    wrapper.appendChild(img);
    wrapper.appendChild(zoom);

    wrapper.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      open(img, zoom);
    });
  });

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) close();
  });
}

// Sticky header: publish its real height so anchor jumps and the sticky
// skills board clear it at every width.
function initHeaderHeight() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const set = () => {
    document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
  };
  set();
  if ('ResizeObserver' in window) new ResizeObserver(set).observe(header);
  else window.addEventListener('resize', set);
}

// Language dropdown (<details>): close on outside click and on Escape.
function initLangSwitch() {
  document.querySelectorAll('[data-lang-switch]').forEach((menu) => {
    const summary = menu.querySelector('summary');
    document.addEventListener('click', (e) => {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        summary.focus();
      }
    });
    menu.addEventListener('toggle', () => {
      summary.setAttribute('aria-expanded', String(menu.open));
    });
    summary.setAttribute('aria-expanded', 'false');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderHeight();
  initLangSwitch();
  initThemeToggle();
  initRouteMap();
  initCopyButtons();
  initImageZoom();
});
