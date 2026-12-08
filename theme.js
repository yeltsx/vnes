// Apply the chosen appearance before loading styles to avoid a light flash.
(() => {
  const key = 'vnes-theme';
  const valid = value => ['light', 'dark', 'system'].includes(value);
  const media = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  let preference = 'system';
  try {
    const stored = localStorage.getItem(key);
    if (valid(stored)) preference = stored;
  } catch { /* Local files and private viewers can block storage. */ }

  const apply = () => {
    const dark = preference === 'dark' || (preference === 'system' && media?.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#151f1a' : '#f7f8f2';
  };
  window.vnesTheme = {
    getPreference: () => preference,
    setPreference(value) {
      if (!valid(value)) return;
      preference = value;
      try { localStorage.setItem(key, value); } catch { /* Still works for this visit. */ }
      apply();
    }
  };
  const followSystem = () => { if (preference === 'system') apply(); };
  if (media?.addEventListener) media.addEventListener('change', followSystem);
  else if (media?.addListener) media.addListener(followSystem);
  apply();
})();
