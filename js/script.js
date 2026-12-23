const buttons = document.querySelectorAll('.btn');

function addRipple(button, event) {
  const face = button.querySelector('.face');
  const box = face.getBoundingClientRect();
  const size = box.width * 2.2;
  // Keyboard clicks have no pointer position, so start from the center
  const x = event.detail ? event.clientX - box.left : box.width / 2;
  const y = event.detail ? event.clientY - box.top : box.height / 2;
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
  ripple.addEventListener('animationend', () => ripple.remove());
  face.appendChild(ripple);
}

buttons.forEach(button => {
  button.addEventListener('click', event => {
    addRipple(button, event);
    const turnOn = !button.classList.contains('is-active');
    // Only one button is active at a time
    buttons.forEach(other => {
      const on = other === button && turnOn;
      other.classList.toggle('is-active', on);
      other.setAttribute('aria-pressed', String(on));
    });
  });
});
