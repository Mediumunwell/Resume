'use strict';
const button = document.querySelector('#orbit-toggle');
const frame = document.querySelector('.observatory');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const setMotion = running => {
  frame.classList.toggle('is-running', running);
  button.setAttribute('aria-pressed', String(running));
  button.textContent = running ? 'Pause orbit' : 'Animate orbit';
};
button.hidden = reduced.matches;
button.addEventListener('click', () => setMotion(button.getAttribute('aria-pressed') !== 'true' && !reduced.matches));
reduced.addEventListener('change', () => {
  setMotion(false);
  button.hidden = reduced.matches;
});
