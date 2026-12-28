document.querySelectorAll('.nav-toggle').forEach(button => {
  const nav = document.getElementById(button.getAttribute('aria-controls'));
  if (!nav) return;
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    button.textContent = open ? 'Close' : 'Menu';
  });
});
const filters = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.project-card');
filters.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let count = 0;
  cards.forEach(card => {
    const show = filter === 'all' || card.dataset.category.split(' ').includes(filter);
    card.hidden = !show;
    if (show) count++;
  });
  const status = document.getElementById('project-status');
  if (status) status.textContent = count + (count === 1 ? ' project' : ' projects');
}));
if (typeof RESEARCH_MEDIA !== 'undefined') {
  const placeholders = typeof SHOW_MEDIA_PLACEHOLDERS !== 'undefined' && SHOW_MEDIA_PLACEHOLDERS;
  function placeholder(figure, item) {
    const empty = document.createElement('div');
    empty.className = 'media-placeholder';
    const label = document.createElement('span');
    label.className = 'placeholder-type';
    label.textContent = item.type === 'video' ? 'Video to be added' : 'Figure to be added';
    empty.appendChild(label);
    const name = document.createElement('strong');
    name.textContent = item.title;
    empty.appendChild(name);
    if (!placeholders) figure.remove();
    else figure.prepend(empty);
  }
  function expandImage(item) {
    const dialog = document.createElement('dialog');
    dialog.className = 'image-dialog';
    dialog.setAttribute('aria-label', item.title || 'Expanded research figure');
    const close = document.createElement('button');
    close.className = 'button secondary';
    close.textContent = 'Close figure';
    close.addEventListener('click', () => dialog.close());
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt || item.caption;
    dialog.append(close, img);
    dialog.addEventListener('close', () => dialog.remove(), {once: true});
    document.body.appendChild(dialog);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else { dialog.remove(); window.open(item.src, '_blank', 'noopener'); }
  }
  document.querySelectorAll('[data-media]').forEach(panel => {
    const items = RESEARCH_MEDIA[panel.dataset.media] || [];
    items.forEach(item => {
      if (!item.src && !placeholders) return;
      const figure = document.createElement('figure');
      figure.className = 'media-figure' + (item.wide ? ' wide' : '');
      const caption = document.createElement('figcaption');
      const title = document.createElement('strong');
      title.textContent = item.title || '';
      caption.append(title, document.createElement('br'), document.createTextNode(item.caption || ''));
      if (item.doi) {
        const cite = document.createElement('a');
        cite.href = item.doi; cite.textContent = 'Source publication ↗'; cite.className='media-source';
        caption.appendChild(cite);
      }
      if (item.src) {
        const el = document.createElement(item.type === 'video' ? 'video' : 'img');
        el.src = item.src;
        if (item.type === 'video') {
          el.controls = true; el.muted = true; el.autoplay = true; el.loop = true; el.playsInline = true; el.setAttribute('aria-label', item.title || 'Research animation');
          if (item.poster) el.poster = item.poster;
          if (item.captions) {
            const track = document.createElement('track');
            track.kind = 'captions'; track.src = item.captions; track.srclang = 'en'; track.label = 'English';
            el.appendChild(track);
          }
        } else {
          el.alt = item.alt || item.caption;
          el.loading = 'lazy'; el.decoding = 'async';
        }
        el.addEventListener('error', () => {
          el.remove();
          const zoom = caption.querySelector('.media-zoom');
          if(zoom) zoom.remove();
          placeholder(figure,item);
        }, {once:true});
        figure.appendChild(el);
        if (item.type !== 'video') {
          const zoom = document.createElement('button');
          zoom.className = 'media-zoom'; zoom.type='button'; zoom.textContent='View full-size figure';
          zoom.addEventListener('click', () => expandImage(item));
          caption.appendChild(zoom);
        }
      } else placeholder(figure,item);
      figure.appendChild(caption);
      panel.appendChild(figure);
    });
  });
}
