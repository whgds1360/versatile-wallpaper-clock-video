(() => {
  'use strict';

  window.flipClock = {
    settings: {
      showSeconds: true,
      hourFormat: '24',
      clockColor: '1 1 1',
      clockScale: 100,
      clockX: 50,
      clockY: 50,
      clockTransparency: 0,
      showFrame: true,
      frameOpacity: 16,
      frameThickness: 1,
      shade: 32,
      audio: false,
      videoFile: ''
    },
    clock: document.getElementById('clock'),
    clockShell: document.querySelector('.clock-shell'),
    video: document.getElementById('background-video'),
    digits: Object.create(null),
    clockTimer: 0
  };
})();
