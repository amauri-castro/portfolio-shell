// Executado antes da primeira pintura, inclusive no HTML pré-renderizado.
try {
  const theme = localStorage.getItem('theme');
  if (theme === 'light' || theme === 'dark') {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.media = meta.dataset.mode === theme ? 'all' : 'not all';
    }
    document.querySelector('meta[name="color-scheme"]').content = theme;
  }
} catch {
  // Sem acesso ao armazenamento, o CSS segue a preferência do sistema.
}
