(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('ccd-theme');
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  const button = document.createElement('button');
  button.textContent = 'Light / Dark';
  button.onclick = () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    localStorage.setItem('ccd-theme', root.dataset.theme);
  };
  document.getElementById('tools').append(button);
})();
