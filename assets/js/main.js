/* Progressive enhancement: content and links remain usable without JavaScript. */
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');
  const themeButton = document.getElementById('themeBtn');
  const storageKey = 'portfolio-theme';
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(storageKey) || localStorage.getItem('theme'); } catch {}
  const preferredTheme = window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  function setTheme(theme) {
    const light = theme === 'light';
    root.dataset.theme = light ? 'light' : 'dark';
    themeButton?.setAttribute('aria-pressed', String(light));
    themeButton?.setAttribute('aria-label', light ? 'Use dark theme' : 'Use light theme');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f6f8fc' : '#090e1b');
  }
  setTheme(['light', 'dark'].includes(savedTheme) ? savedTheme : preferredTheme);
  if (themeButton) {
    themeButton.hidden = false;
    themeButton.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      setTheme(next);
      try { localStorage.setItem(storageKey, next); } catch {}
    });
  }
  const menuButton = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  const mobileViewport = window.matchMedia?.('(max-width: 900px)');
  function closeMenu(restoreFocus = false) {
    nav?.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    if (restoreFocus && mobileViewport?.matches) menuButton?.focus();
  }
  if (menuButton && nav) {
    menuButton.hidden = false;
    menuButton.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (!link) return;
      const target = document.querySelector(link.getAttribute('href'));
      closeMenu();
      if (target && mobileViewport?.matches) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) closeMenu(true);
    });
    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    mobileViewport?.addEventListener?.('change', () => closeMenu());
  }
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  const dialog = document.getElementById('credentialDialog');
  const image = document.getElementById('dialogImage');
  const title = document.getElementById('dialogTitle');
  const original = document.getElementById('originalLink');
  const status = document.getElementById('dialogStatus');
  const close = document.getElementById('closeDialog');
  let returnFocus = null;
  if (!dialog || typeof dialog.showModal !== 'function') return;
  document.querySelectorAll('a[data-preview]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const previewURL = new URL(link.dataset.preview, window.location.href);
      const originalURL = new URL(link.href);
      if (previewURL.origin !== window.location.origin || originalURL.origin !== window.location.origin) return;
      event.preventDefault();
      returnFocus = link;
      title.textContent = link.dataset.title;
      original.href = originalURL.href;
      image.alt = link.dataset.title + ' certificate awarded to Kaleab Abdurahman';
      image.hidden = false;
      status.hidden = true;
      image.onerror = () => { image.hidden = true; status.hidden = false; };
      image.onload = () => { image.hidden = false; status.hidden = true; };
      image.src = previewURL.href;
      dialog.showModal();
      document.body.classList.add('modal-open');
      close.focus();
    });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    image.removeAttribute('src');
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  });
})();
