// Compatibilidad con HTML en caché que todavía solicita el carrusel anterior.
(() => {
  const container = document.getElementById('guest-reviews');
  if (!container?.querySelector('#guest-review')) return;
  const links = document.createElement('div');
  links.className = 'guest-reviews__heading';
  for (const [slug, name] of [['la-tasca', 'La Tasca'], ['santori', 'Santori']]) {
    const link = document.createElement('a');
    link.className = 'guest-reviews__source-link';
    link.href = '/' + slug + '/#opiniones';
    link.textContent = name + ' ↗';
    links.append(link, document.createElement('br'));
  }
  container.replaceChildren(links);
})();
