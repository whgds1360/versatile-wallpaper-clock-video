(() => {
  'use strict';
  const app = window.flipClock;

  function cssColor(value) {
    const channels = String(value).trim().split(/[ ,]+/).map(Number);
    if (channels.length !== 3 || channels.some(channel => !Number.isFinite(channel))) return '#f7f5ff';
    return `rgb(${channels.map(channel => Math.round(Math.max(0, Math.min(1, channel)) * 255)).join(' ')})`;
  }

  window.wallpaperPropertyListener = {
    applyUserProperties(properties) {
      if (properties.video && properties.video.value !== undefined) {
        app.settings.videoFile = properties.video.value || '';
        app.setVideoSource(app.normalizedFileUrl(app.settings.videoFile));
      }
      if (properties.showseconds) {
        app.settings.showSeconds = Boolean(properties.showseconds.value);
        app.clock.classList.toggle('without-seconds', !app.settings.showSeconds);
      }
      if (properties.hourformat) app.settings.hourFormat = String(properties.hourformat.value);
      if (properties.clockcolor) {
        document.documentElement.style.setProperty('--clock-color', cssColor(properties.clockcolor.value));
      }
      if (properties.clockscale) {
        const scale = Math.max(60, Math.min(130, Number(properties.clockscale.value) || 100)) / 100;
        document.documentElement.style.setProperty('--clock-scale', scale.toFixed(2));
      }
      if (properties.clockx) {
        const x = Math.max(10, Math.min(90, Number(properties.clockx.value) || 50));
        document.documentElement.style.setProperty('--clock-x', `${x}%`);
      }
      if (properties.clocky) {
        const y = Math.max(10, Math.min(90, Number(properties.clocky.value) || 50));
        document.documentElement.style.setProperty('--clock-y', `${y}%`);
      }
      if (properties.clocktransparency) {
        const transparency = Math.max(0, Math.min(100, Number(properties.clocktransparency.value) || 0)) / 100;
        document.documentElement.style.setProperty('--clock-opacity', (1 - transparency).toFixed(2));
      }
      if (properties.showframe) {
        const showFrame = Boolean(properties.showframe.value);
        app.clock.classList.toggle('no-frame', !showFrame);
        app.clockShell.classList.toggle('frame-hidden', !showFrame);
      }
      if (properties.frameopacity) {
        const opacity = Math.max(0, Math.min(100, Number(properties.frameopacity.value) || 0)) / 100;
        document.documentElement.style.setProperty('--frame-opacity', opacity.toFixed(2));
      }
      if (properties.framethickness) {
        const thickness = Math.max(0, Math.min(4, Number(properties.framethickness.value) || 0));
        document.documentElement.style.setProperty('--frame-width', `${thickness}px`);
      }
      if (properties.shade) {
        const shade = Math.max(0, Math.min(70, Number(properties.shade.value) || 0)) / 100;
        document.documentElement.style.setProperty('--shade-opacity', shade.toFixed(2));
      }
      if (properties.audio) {
        app.settings.audio = Boolean(properties.audio.value);
        app.video.muted = !app.settings.audio;
        app.video.volume = app.settings.audio ? 0.65 : 0;
        if (app.settings.audio && app.video.paused && app.video.src) app.video.play().catch(() => {});
      }
      if (properties.showseconds || properties.hourformat) app.updateTime(true);
    }
  };
})();
