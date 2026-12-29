for (const panel of document.querySelectorAll('.experiment')) {
  const buttons = [...panel.querySelectorAll('button')];
  const nodes = [...panel.querySelectorAll('.demo span')];
  const output = panel.querySelector('output');
  const steps = JSON.parse(panel.dataset.details);
  const picture = panel.querySelector('img');
  const preview = document.createElement('div');
  preview.className = 'preview';
  preview.setAttribute('aria-hidden', 'true');
  panel.querySelector('.demo').replaceWith(preview);
  const label = document.createElement('strong');
  preview.append(label);
  const story = buttons.map(button => button.textContent);
  const isList = story[1].includes('☐');
  const isRequest = story[0] === 'GET /';
  const isScale = story[0] === '640 × 480';
  function select(index) {
    panel.dataset.step = index;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    if (picture) picture.dataset.frame = index;
    preview.dataset.frame = index;
    label.textContent = story[index];
    if (isList && index) label.textContent = index === 1 ? '☐ '+story[1].split(' ')[0] : '☑ '+story[2].split(' ')[0];
    if (isRequest) label.textContent = ['GET /', 'read_root()', 'HTTP 200 · {"message":"Hello"}'][index];
    if (isScale) {
      preview.classList.add('scale');
      label.textContent = story[index];
    }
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
