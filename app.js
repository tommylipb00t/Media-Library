async function loadLibrary() {
  const response = await fetch('movies.json');
  const items = await response.json();

  const grid = document.getElementById('movies-grid');
  const searchInput = document.getElementById('search');

  const modal = document.getElementById('modal');
  const closeModal = document.getElementById('closeModal');
  const modalPoster = document.getElementById('modal-poster');
  const modalTitle = document.getElementById('modal-title');
  const modalMeta = document.getElementById('modal-meta');
  const modalDescription = document.getElementById('modal-description');
  const modalCast = document.getElementById('modal-cast');
  const modalEpisodes = document.getElementById('modal-episodes');

  function getPosterSrc(item) {
    return item.poster ? item.poster : 'https://via.placeholder.com/600x900?text=No+Poster';
  }

  function render(list) {
    grid.innerHTML = '';

    list.forEach(item => {
      const card = document.createElement('button');
      card.className = 'text-left bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition transform';
      card.type = 'button';

      card.innerHTML = `
        <img src="${getPosterSrc(item)}" alt="${item.title}" class="w-full aspect-[2/3] object-cover">
        <div class="p-3">
          <div class="font-semibold text-sm line-clamp-2">${item.title}</div>
          <div class="text-xs text-gray-400 mt-1">
            ${item.type === 'tv' ? 'TV Show' : 'Movie'}
            ${item.rating ? ` • ⭐ ${item.rating}` : ''}
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        modalPoster.src = getPosterSrc(item);
        modalPoster.alt = item.title;
        modalTitle.textContent = item.title;
        modalMeta.textContent = [
          item.type === 'tv' ? 'TV Show' : 'Movie',
          item.year ? `Year: ${item.year}` : null,
          item.rating ? `Rating: ${item.rating}` : null
        ].filter(Boolean).join(' • ');

        modalDescription.textContent = item.description || 'No description available.';
        modalCast.textContent = item.cast && item.cast.length ? `Cast: ${item.cast.join(', ')}` : '';

        if (item.type === 'tv' && Array.isArray(item.episodes) && item.episodes.length) {
          modalEpisodes.innerHTML = '<strong>Episodes:</strong><br>' +
            item.episodes
              .map(e => `S${String(e.season).padStart(2, '0')}E${String(e.episode).padStart(2, '0')} — ${e.title}`)
              .join('<br>');
        } else {
          modalEpisodes.innerHTML = '';
        }

        modal.classList.remove('hidden');
      });

      grid.appendChild(card);
    });
  }

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase().trim();
    if (!q) {
      render(items);
      return;
    }
    render(items.filter(item => item.title.toLowerCase().includes(q)));
  });

  closeModal.addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });

  render(items);
}

loadLibrary();
