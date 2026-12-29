const body = document.querySelector('.article-body');
const index = body.querySelector('.reading-index');
const chapters = [];
let chapter;
for (const node of [...body.children]) {
  if (node.matches('h2')) {
    chapter = document.createElement('section');
    chapter.className = 'chapter';
    node.before(chapter);
    chapters.push(chapter);
  }
  if (chapter) chapter.append(node);
}
const progress = document.createElement('div');
progress.className = 'progress';
progress.setAttribute('aria-hidden','true');
document.body.append(progress);
const links = [...index.querySelectorAll('a')];
let queued = false;
function update() {
  queued = false;
  const range = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + Math.min(1, scrollY / Math.max(1, range)) + ')';
  const active = chapters.filter(item => item.getBoundingClientRect().top < innerHeight * .35).at(-1);
  for (const link of links) {
    if (active && link.hash === '#' + active.querySelector('h2').id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll', () => {
  if (!queued) requestAnimationFrame(update);
  queued = true;
}, {passive:true});
update();

const panel = document.querySelector('.experiment');
const motion = matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)');
panel.addEventListener('pointermove', event => {
  if (!motion.matches) return;
  const box = panel.getBoundingClientRect();
  panel.style.setProperty('--light-x',event.clientX-box.left+'px');
  panel.style.setProperty('--light-y',event.clientY-box.top+'px');
});
const project = panel.dataset.project;
const spanish = document.documentElement.lang === 'es';
const scenes = {
  'patch-gg-pixelfx': frost,
  'robbietilton-editroom': timeline,
  'kaankiziltug-logo-design-skill': logo
};
if (scenes[project]) {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 270;
  canvas.setAttribute('aria-hidden','true');
  panel.querySelector('h2').after(canvas);
  const note = document.createElement('p');
  note.className = 'example-note';
  note.textContent = spanish ? 'Simulación de ReposNews · Elige un paso' : 'ReposNews simulation · Choose a step';
  canvas.after(note);
  const ctx = canvas.getContext('2d');
  const draw = step => {
    ctx.fillStyle = '#091b25';
    ctx.fillRect(0,0,480,270);
    scenes[project](ctx,step);
  };
  panel.querySelectorAll('button').forEach((button,i)=>button.addEventListener('click',()=>draw(i)));
  draw(0);
}
function frost(ctx,step) {
  ctx.fillStyle='#153348';
  for(let i=0;i<32;i++) ctx.fillRect(i*16,160+Math.round(Math.sin(i)*3)*8,16,130);
  ctx.fillStyle='#529aab';
  ctx.fillRect(0,221,480,8);
  if(step>0) {
    for(const [x,y,w,h,c] of [[214,115,52,55,'#8de6ed'],[221,135,40,25,'#142d46'],[228,141,8,8,'white'],[247,141,8,8,'white'],[220,170,40,36,'#ed9168'],[220,206,14,15,'#99aac7'],[246,206,14,15,'#99aac7']]) {
      ctx.fillStyle=c;
      ctx.fillRect(x,y,w,h);
    }
  }
  if(step===2) {
    for(let i=0;i<48;i++){
      const angle=i*Math.PI/24;
      const radius=95+24*Math.sin(i*17);
      ctx.fillStyle=i%2?'#67c6ef':'#dbfff9';
      ctx.fillRect(Math.round(240+Math.cos(angle)*radius),Math.round(165+Math.sin(angle)*radius*.55),9,9);
    }
  }
}
function timeline(ctx,step) {
  const gap = step ? 42 : 10;
  ctx.font='18px system-ui';
  for (const x of [24,216+gap]) {
    ctx.fillStyle=x===24?'#498c9b':'#6f62b6';
    ctx.fillRect(x,70,178,76);
    ctx.fillStyle='#d9fff6';
    for(let i=0;i<35;i++) {
      const h=12+Math.abs(Math.sin(i*4))*44;
      ctx.fillRect(x+5*i,108-h/2,3,h);
    }
  }
  ctx.fillStyle='#fff';
  ctx.fillText(step?'0.5 s':'0 s',195,48);
  if(step===2) {
    ctx.fillStyle='#d3ec85';
    ctx.fillRect(216+gap,165,178,42);
    ctx.fillStyle='#102b24';
    ctx.fillText(spanish?'«Al principio…»':'“At first…”',228+gap,193);
  }
}
function logo(ctx,step) {
  ctx.fillStyle='#f6f5eb';
  ctx.fillRect(20,20,440,230);
  for(const x of [135,345]){
    const size=step===1?16:100;
    ctx.fillStyle='#102b24';
    ctx.fillRect(x-size/2,127-size/2,size,size*.8);
    ctx.fillRect(x+size/2,127-size*.36,size*.32,size*.48);
    ctx.fillStyle='#f6f5eb';
    ctx.fillRect(x+size/2,127-size*.24,size*(x===135?.08:.2),size*.22);
    ctx.fillStyle='#102b24';
    ctx.font='16px system-ui';
    ctx.fillText(step===1?'16 px':x===135?'A':'B',x-15,225);
  }
}
