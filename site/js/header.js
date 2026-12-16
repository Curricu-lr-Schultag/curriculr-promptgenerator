// Follow the system until a choice is made for this page.
(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const toggle = document.getElementById('btn-theme');
  const [moon, sun] = toggle.querySelectorAll('svg');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
  function sync() {
    const dark = isDark();
    const target = dark ? 'Hell' : 'Dunkel';
    moon.style.display = dark ? 'none' : '';
    sun.style.display = dark ? '' : 'none';
    document.getElementById('theme-label').textContent = target;
    toggle.title = target + 'modus einschalten';
    toggle.setAttribute('aria-label', toggle.title);
    toggle.hidden = false;
  }
  toggle.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    sync();
  });
  system.addEventListener('change', sync);
  sync();
  if (/^https?:$/.test(location.protocol)) document.getElementById('back-link').hidden = false;
})();
