(() => {
  const gallery = document.querySelector('#videos');
  // Rotate the offscreen card to the other end, keeping one video per task.
  const strip = gallery.querySelector('.task-window');
  const track = strip.querySelector('.task-track');
  const controls = gallery.querySelector('.gallery-controls');
  const toggle = gallery.querySelector('#toggle-gallery');
  const viewer = document.querySelector('#task-viewer');
  const player = viewer.querySelector('video');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const previews = new Set();
  let paused = reducedMotion.matches;
  let offset = 0;
  let glide = 0;
  let frame = 0;
  let previousTime = 0;
  let drag = null;
  let dragged = false;

  function spacing() {
    return track.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
  }

  function moveTrack(pixels) {
    const width = spacing();
    if (!Number.isFinite(width) || width <= 0) return;
    offset += pixels;
    while (offset >= width) {
      track.append(track.firstElementChild);
      offset -= width;
    }
    while (offset < 0) {
      track.prepend(track.lastElementChild);
      offset += width;
    }
    track.style.transform = 'translate3d(' + (-offset) + 'px,0,0)';
  }

  function animate(time) {
    frame = 0;
    const dt = Math.min(time - previousTime, 50) / 1000;
    previousTime = time;
    if (glide) {
      const delta = Math.abs(glide) < 0.5 ? glide : glide * (1 - Math.exp(-14 * dt));
      glide -= delta;
      moveTrack(delta);
    } else {
      moveTrack(dt * 31);
    }
    schedule();
  }

  function schedule() {
    if (frame || !previews.size || drag || viewer.open || document.hidden) return;
    if (!glide && (paused || strip.querySelector(':focus-visible'))) return;
    frame = requestAnimationFrame(animate);
  }

  function updateGallery() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = performance.now();
    for (const preview of previews) {
      if (paused || viewer.open || document.hidden) {
        preview.pause();
      } else if (preview.paused) {
        preview.muted = true;
        preview.play().catch(() => {}); // Keep the poster when autoplay is disabled.
      }
    }
    schedule();
  }

  const visibility = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const preview = entry.target;
      if (entry.isIntersecting) {
        if (!preview.src) preview.src = preview.closest('a').href;
        previews.add(preview);
      } else {
        preview.pause();
        previews.delete(preview);
      }
    }
    updateGallery();
  });
  strip.classList.add('enhanced');
  controls.hidden = false;
  for (const preview of track.querySelectorAll('video')) visibility.observe(preview);
  document.addEventListener('visibilitychange', updateGallery);

  function setPaused(value) {
    paused = value;
    toggle.setAttribute('aria-label', paused ? 'Play gallery' : 'Pause gallery');
    toggle.querySelector('use').setAttribute('href', paused ? '#task-icon-play' : '#task-icon-pause');
    updateGallery();
  }
  setPaused(paused);
  toggle.addEventListener('click', () => setPaused(!paused));
  reducedMotion.addEventListener('change', event => setPaused(event.matches));
  for (const button of controls.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => {
      const distance = Number(button.dataset.step) * spacing();
      if (reducedMotion.matches) moveTrack(distance);
      else glide += distance;
      schedule();
    });
  }

  track.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    drag = {id: event.pointerId, x: event.clientX};
    dragged = false;
    glide = 0;
    updateGallery();
  });
  track.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const distance = drag.x - event.clientX;
    if (!dragged && Math.abs(distance) < 6) return;
    if (!dragged) track.setPointerCapture(event.pointerId);
    dragged = true;
    strip.classList.add('dragging');
    moveTrack(distance);
    drag.x = event.clientX;
  });
  function endDrag(event) {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    strip.classList.remove('dragging');
    schedule();
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  track.addEventListener('focusin', event => {
    const card = event.target.closest('.task');
    if (!card?.matches(':focus-visible')) return;
    const rect = card.getBoundingClientRect();
    const bounds = strip.getBoundingClientRect();
    if (rect.left < bounds.left || rect.right > bounds.right) moveTrack(rect.left - bounds.left);
    updateGallery();
  });
  track.addEventListener('focusout', () => requestAnimationFrame(schedule));

  track.addEventListener('click', event => {
    const card = event.target.closest('.task');
    if (!card || !viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (dragged && event.detail) return;
    viewer.querySelector('strong').textContent = card.querySelector('span').textContent;
    player.src = card.href;
    player.poster = card.querySelector('video').poster;
    for (const recording of document.querySelectorAll('.recording-gallery video')) recording.pause();
    viewer.showModal();
    updateGallery();
    player.play().catch(() => {}); // Native controls remain available.
  });
  viewer.querySelector('.dismiss').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.load();
    updateGallery();
  });
})();
