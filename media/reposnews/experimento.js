for (const panel of document.querySelectorAll('.experiment')) {
  const buttons = [...panel.querySelectorAll('button')];
  const nodes = [...panel.querySelectorAll('.demo span')];
  const output = panel.querySelector('output');
  const steps = JSON.parse(panel.dataset.details);
  function select(index) {
    panel.dataset.step = index;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    nodes.forEach((node, i) => node.classList.toggle('current', i === index));
    output.textContent = steps[index];
  }
  buttons.forEach((button,i) => button.addEventListener('click', () => select(i)));
  select(0);
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer:fine)');
  panel.addEventListener('pointermove', event => {
    if (!motion.matches) return;
    const box = panel.getBoundingClientRect();
    panel.style.setProperty('--x', ((event.clientX-box.left)/box.width-.5)*12+'px');
    panel.style.setProperty('--y', ((event.clientY-box.top)/box.height-.5)*8+'px');
  });
  panel.addEventListener('pointerleave', () => {
    panel.style.removeProperty('--x');
    panel.style.removeProperty('--y');
  });
}
