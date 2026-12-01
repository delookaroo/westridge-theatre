(() => {
  const data = window.THEATRE_DATA;
  if (!data) return;

  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.primary-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !expanded);
    });
  }
  document.querySelectorAll('[data-year-now]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  const path = location.pathname;
  const active = path.endsWith('past-shows.html') || path.endsWith('gallery.html') ? 'past' : path.endsWith('about.html') ? 'about' : 'current';
  document.querySelector(`[data-nav="${active}"]`)?.classList.add('is-active');

  const season = document.getElementById('season-shows');
  if (season) {
    season.innerHTML = data.seasonShows.map((show, i) => {
      const reverse = i % 2 === 1;
      const number = String(i + 1).padStart(2, '0');
      const poster = `<div class="show-poster ${reverse ? 'poster-first' : ''}"><img src="${escapeAttr(show.poster)}" alt="Poster for ${escapeAttr(show.title)}" onerror="this.remove()"><div class="poster-fallback" aria-hidden="true"><span>WESTRIDGE THEATRE</span><strong>${escapeHtml(show.title)}</strong><small>SEASON ${number}</small><i>✦</i></div></div>`;
      const details = `<div class="show-details ${reverse ? 'details-second' : ''}"><p class="show-number">PRODUCTION ${number}</p><h3>${escapeHtml(show.title)}</h3><div class="date-block"><h4>Auditions</h4><p>${escapeHtml(show.auditions)}</p></div><div class="date-block"><h4>Show Dates</h4><p>${escapeHtml(show.dates)}</p></div></div>`;
      return `<article class="show-row ${reverse ? 'show-row-reverse' : ''}">${details}${poster}</article>`;
    }).join('');
  }

  const years = document.getElementById('school-years');
  if (years) {
    years.innerHTML = data.schoolYears.map((year, i) => `<a class="year-card" href="gallery.html?year=${encodeURIComponent(year.slug)}"><span class="year-card-number">${String(i + 1).padStart(2, '0')}</span><span class="year-card-label">${escapeHtml(year.label)}</span><span class="year-card-arrow" aria-hidden="true">↗</span></a>`).join('');
  }

  const gallery = document.getElementById('gallery-shows');
  if (gallery) {
    const slug = new URLSearchParams(location.search).get('year');
    const year = data.schoolYears.find((entry) => entry.slug === slug);
    if (!year) {
      document.getElementById('gallery-not-found').hidden = false;
      gallery.hidden = true;
    } else {
      document.title = `${year.label} | Westridge Theatre`;
      document.getElementById('gallery-title').textContent = year.label;
      gallery.innerHTML = year.shows.map((show, index) => {
        const showNumber = index + 1;
        const folder = `images/past-shows/${year.slug}/show-${showNumber}`;
        const photos = Array.from({ length: 21 }, (_, imageIndex) => {
          const photoNumber = String(imageIndex + 1).padStart(2, '0');
          return `<figure class="photo-slot"><img src="${folder}/${photoNumber}.jpg" alt="${escapeAttr(show)} — photo ${imageIndex + 1}" loading="lazy" onerror="this.remove()"><figcaption><span class="photo-placeholder" aria-hidden="true">✳</span><span>Photo ${photoNumber}</span></figcaption></figure>`;
        }).join('');
        return `<section class="gallery-show"><div class="gallery-show-heading"><span class="show-number">SHOW ${String(showNumber).padStart(2, '0')}</span><h2>${escapeHtml(show)}</h2></div><div class="photo-grid">${photos}</div></section>`;
      }).join('');
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }
  function escapeAttr(value) { return escapeHtml(value); }
})();
