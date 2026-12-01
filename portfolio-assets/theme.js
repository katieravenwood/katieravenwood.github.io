(() => {
  const root = document.documentElement;
  const valid = new Set(['system', 'light', 'dark']);
  const read = () => {
    try {
      const value = localStorage.getItem('kr-color-mode');
      return valid.has(value) ? value : 'system';
    } catch { return 'system'; }
  };
  const apply = (mode) => {
    if (mode === 'system') delete root.dataset.theme;
    else root.dataset.theme = mode;
  };
  apply(read());
  window.addEventListener('DOMContentLoaded', () => {
    const choice = document.querySelector('#color-mode');
    if (!choice) return;
    choice.value = read();
    choice.closest('.appearance').hidden = false;
    choice.addEventListener('change', () => {
      const mode = valid.has(choice.value) ? choice.value : 'system';
      try { localStorage.setItem('kr-color-mode', mode); } catch {}
      apply(mode);
    });
    window.addEventListener('storage', ({key}) => {
      if (key === 'kr-color-mode' || key === null) apply(choice.value = read());
    });
  });
})();
