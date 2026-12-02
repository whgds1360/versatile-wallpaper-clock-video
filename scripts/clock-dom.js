(() => {
  'use strict';
  const app = window.flipClock;

  app.buildClock = function buildClock() {
    const parts = [
      { key: 'h', className: 'hours' },
      { key: 'm', className: 'minutes' },
      { key: 's', className: 'seconds' }
    ];
    parts.forEach((part, partIndex) => {
      const group = document.createElement('div');
      group.className = `group ${part.className}`;
      group.setAttribute('aria-hidden', 'true');
      for (let index = 0; index < 2; index += 1) {
        const digit = document.createElement('div');
        digit.className = 'digit';
        digit.innerHTML = '<div class="half top"><span class="num">0</span></div>' +
          '<div class="half bottom"><span class="num">0</span></div>' +
          '<div class="half flip-top"><span class="num">0</span></div>' +
          '<div class="half flip-bottom"><span class="num">0</span></div>';
        group.appendChild(digit);
        const key = part.key + index;
        app.digits[key] = {
          element: digit,
          value: '0',
          lower: digit.querySelector('.bottom .num'),
          upper: digit.querySelector('.top .num'),
          oldFlap: digit.querySelector('.flip-top .num'),
          newFlap: digit.querySelector('.flip-bottom .num')
        };
      }
      app.clock.appendChild(group);
      if (partIndex < parts.length - 1) {
        const separator = document.createElement('div');
        separator.className = 'separator';
        separator.dataset.before = parts[partIndex + 1].key === 'm' ? 'minutes' : 'seconds';
        separator.setAttribute('aria-hidden', 'true');
        separator.textContent = ':';
        app.clock.appendChild(separator);
      }
    });
  };

  app.buildClock();
})();
