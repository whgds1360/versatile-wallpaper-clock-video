(() => {
  'use strict';
  const app = window.flipClock;

  Object.values(app.digits).forEach(item => {
    const digit = item.element;
    digit.querySelector('.flip-bottom').addEventListener('animationend', event => {
      if (event.animationName !== 'fold-in') return;
      const value = item.value;
      item.upper.textContent = value;
      item.lower.textContent = value;
      item.oldFlap.textContent = value;
      item.newFlap.textContent = value;
      digit.classList.remove('flipping');
    });
  });

  app.setDigit = function setDigit(key, nextValue, animate) {
    const item = app.digits[key];
    if (!item || item.value === nextValue) return;
    const previousValue = item.value;
    item.value = nextValue;
    item.element.classList.remove('flipping');

    if (!animate) {
      item.upper.textContent = nextValue;
      item.lower.textContent = nextValue;
      item.oldFlap.textContent = nextValue;
      item.newFlap.textContent = nextValue;
      return;
    }

    item.upper.textContent = nextValue;
    item.oldFlap.textContent = previousValue;
    item.newFlap.textContent = nextValue;
    item.lower.textContent = previousValue;
    void item.element.offsetWidth;
    item.element.classList.add('flipping');
  };
})();
