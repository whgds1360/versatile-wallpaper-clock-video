(() => {
  'use strict';
  const app = window.flipClock;
  const pad = number => String(number).padStart(2, '0');

  app.updateTime = function updateTime(initial = false) {
    window.clearTimeout(app.clockTimer);
    const now = new Date();
    let hours = now.getHours();
    if (app.settings.hourFormat === '12') hours = (hours % 12) || 12;
    const values = {
      h0: pad(hours)[0], h1: pad(hours)[1],
      m0: pad(now.getMinutes())[0], m1: pad(now.getMinutes())[1],
      s0: pad(now.getSeconds())[0], s1: pad(now.getSeconds())[1]
    };
    Object.entries(values).forEach(([key, value]) => app.setDigit(key, value, !initial));
    app.clock.classList.toggle('without-seconds', !app.settings.showSeconds);
    app.clock.setAttribute('aria-label', `Текущее время ${pad(hours)}:${pad(now.getMinutes())}${app.settings.showSeconds ? `:${pad(now.getSeconds())}` : ''}`);
    app.clockTimer = window.setTimeout(() => app.updateTime(false), Math.max(20, 1000 - (Date.now() % 1000)));
  };

  app.updateTime(true);
})();
