(() => {
  const galleries = document.querySelectorAll('.recording-gallery');

  for (const gallery of galleries) {
    const video = gallery.querySelector('video');
    const play = gallery.querySelector('.play');
    const jump = gallery.querySelector('.jump');
    const note = gallery.querySelector('[aria-live]');
    let active = gallery.querySelector('.clip[aria-current="true"]');

    play.hidden = false;
    if (jump) jump.hidden = false;

    function playRecording() {
      video.play().catch(() => {
        play.hidden = !video.paused;
      });
    }

    video.addEventListener('play', () => {
      play.hidden = true;
      for (const other of galleries) {
        if (other !== gallery) other.querySelector('video').pause();
      }
    });
    video.addEventListener('ended', () => { play.hidden = false; });
    play.addEventListener('click', playRecording);
    jump?.addEventListener('click', () => {
      video.currentTime = Number(active.dataset.step);
      playRecording();
    });

    for (const clip of gallery.querySelectorAll('.clip')) {
      clip.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();

        if (clip !== active) {
          active.removeAttribute('aria-current');
          active = clip;
          clip.setAttribute('aria-current', 'true');
          video.poster = clip.querySelector('img').src;
          video.src = clip.href;
          const title = clip.querySelector('span').firstChild.textContent;
          const detail = clip.querySelector('small').textContent.split(' · ')[0];
          video.setAttribute('aria-label', `${title} — ${detail}`);
          if (note) note.textContent = clip.dataset.caption;
          if (jump) jump.textContent = `0:${String(Math.floor(Number(clip.dataset.step))).padStart(2, '0')}`;
        }
        playRecording();
      });
    }
  }
})();
