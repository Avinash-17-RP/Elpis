const initTheme = () => {
  if (typeof window === 'undefined') return 'dark';
  return localStorage.getItem('eid-theme') || 'dark';
};

const toggleThemeClass = (theme) => {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.dataset.theme = theme;
  localStorage.setItem('eid-theme', theme);
};

export { initTheme, toggleThemeClass };
