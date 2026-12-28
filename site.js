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

(() => {
  function track(path, title) {
    // GoatCounter
    window.goatcounter?.count?.({
      path,
      title,
      event: true,
      no_session: true
    });

    // Umami
    const match = path.match(/^paper-(open|link)-(.+)$/);
    if (!match) {
      window.umami?.track?.(title);
      return;
    }

    const [, action, paper] = match;
    const labels = [
      ['Observation of a topological', 'QRM defect state'],
      ['A rigorous hybridization', 'Hybrid VQE'],
      ['Multimode phonon-number', 'Phonon measurement'],
      ['Phase-space topology', 'Phase-space topology'],
      ['Radio-frequency pseudonull', 'RF pseudonull'],
      ['Efficient quantum frequency', 'QFC'],
      ['A silicon-based', 'Ion trap shielding'],
      ['Interpreting variational', 'QML active paths'],
      ['Optimal qubit mapping', 'MPS encoding'],
      ['Hybrid Quantum Systems', 'PhD dissertation']
    ];

    const label = labels.find(([key]) => paper.startsWith(key))?.[1]
      ?? paper.slice(0, 38);

    const verb = action === 'open' ? 'Open' : 'Link';

    window.umami?.track?.(verb + ' · ' + label, {
      paper,
      action
    });
  }

  // Publications
  document.querySelectorAll(
    '.cites details, #publications .record'
  ).forEach(paper => {
    const link = paper.querySelector('a.url');
    const name = paper.querySelector('.result strong') ||
                 paper.querySelector('.papername, .name');

    if (!name) return;
    const title = name.textContent.trim();

    // Open publication details
    paper.querySelector('summary').addEventListener('click', () => {
      if (!paper.open) {
        track('paper-open-' + title, 'Open · ' + title);
      }
    });

    // Click DOI or arXiv link
    link?.addEventListener('click', () => {
      track('paper-link-' + title, 'Link · ' + title);
    });
  });

  // Google Scholar
  document.querySelector('.contact a[href^="https://scholar.google."]')
    ?.addEventListener('click', () =>
      track('google-scholar', 'Google Scholar')
    );

  // Email
  document.querySelector('.contact a[href^="mailto:"]')
    ?.addEventListener('click', () =>
      track('email-click', 'Email')
    );
})();
