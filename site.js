(() => {
  const root = document.documentElement;
  const theme = document.querySelector('.scheme');
  const system = window.matchMedia('(prefers-color-scheme: dark)');

  function displayMode() {
    const mode = root.style.colorScheme || (system.matches ? 'dark' : 'light');
    const dark = mode === 'dark';
    theme.querySelector('.day').hidden = dark;
    theme.querySelector('.night').hidden = !dark;
    theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    theme.hidden = false;
  }

  theme.addEventListener('click', () => {
    const next = theme.querySelector('.day').hidden ? 'light' : 'dark';
    root.style.colorScheme = next;
    try { localStorage.setItem('kyungmin-appearance', next); } catch (e) {}
    displayMode();
  });
  if (system.addEventListener) system.addEventListener('change', displayMode);
  displayMode();

  // Resolve existing bookmarks from the previous one-page layout.
  function resolveSection() {
    const id = location.hash.slice(1);
    if (!id) return;
    if (document.querySelector('.site-home') &&
        ['cv', 'talks', 'publications', 'dissertation'].includes(id)) {
      const cv = document.querySelector('nav a:last-child');
      location.replace(cv.href + (id === 'cv' ? '' : '#' + id));
      return;
    }
    const target = document.getElementById(id);
    if (target && target.tagName === 'DETAILS') {
      const outer = target.parentElement.closest('details');
      if (outer) outer.open = true;
      target.open = true;
      target.scrollIntoView({ block: 'start' });
    }
  }
  window.addEventListener('hashchange', resolveSection);
  resolveSection();
})();
