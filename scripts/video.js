(() => {
  'use strict';
  const app = window.flipClock;
  const video = app.video;

  function normalizedFileUrl(value) {
    const path = String(value || '').trim().replace(/\\/g, '/');
    if (!path) return '';
    if (/^(file|https?|blob):/i.test(path)) return path;
    return `file:///${path.replace(/^\/+/, '')}`;
  }

  app.setVideoSource = function setVideoSource(source) {
    video.pause();
    video.classList.remove('is-ready');
    video.removeAttribute('src');
    video.load();
    if (!source) return;
    video.src = source;
    video.muted = !app.settings.audio;
    video.volume = app.settings.audio ? 0.65 : 0;
    const playback = video.play();
    if (playback && typeof playback.catch === 'function') playback.catch(() => {
      video.muted = true;
      video.play().catch(() => {});
    });
  };

  app.normalizedFileUrl = normalizedFileUrl;
  video.addEventListener('loadeddata', () => video.classList.add('is-ready'));
  video.addEventListener('error', () => video.classList.remove('is-ready'));
})();
