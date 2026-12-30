(() => {
 const $ = (s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
 const head=$('.site-header'), bar=$('.reading-progress div'), body=$('.article-main');
 const sections=$$('.toc-desktop a').map(a=>[a.hash,document.getElementById(decodeURIComponent(a.hash.slice(1)))]).sort((a,b)=>a[1].compareDocumentPosition(b[1]) & 4 ? -1 : 1);
 let raf=0;function frame(){raf=0;head?.toggleAttribute('data-scrolled',scrollY>8);if(bar&&body){const r=body.getBoundingClientRect(),h=head.offsetHeight;bar.style.transform=`scaleX(${Math.max(0,Math.min(1,(h-r.top)/Math.max(1,r.height-innerHeight+h)))})`;let active='';for(const [id,el] of sections)if(el&&el.getBoundingClientRect().top<=innerHeight*.3)active=id;for(const a of $$('.toc a')){if(active===a.hash)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}}}
 function schedule(){if(!raf)raf=requestAnimationFrame(frame)}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);frame();
 const menu=$('#site-menu');
 if(menu && !menu.showPopover) {
   const button=$('.menu-button');
   button.setAttribute('aria-expanded','false');
   button.addEventListener('click',()=>button.setAttribute('aria-expanded',String(menu.classList.toggle('open'))));
   menu.addEventListener('click',()=>menu.classList.remove('open'));
 }matchMedia('(min-width:761px)').addEventListener('change',()=>menu?.hidePopover?.());menu?.addEventListener('click',e=>{if(e.target.closest('a'))menu.hidePopover?.()});
 for(const a of $$('.lang a'))a.addEventListener('click',()=>{document.cookie=`reposnews_lang=${a.lang}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`});
 for(const a of $$('.toc-mobile a'))a.addEventListener('click',()=>a.closest('details').open=false);
 let statusTimeout;const status=message=>{const el=$('.copy-status');if(el){el.textContent=message;clearTimeout(statusTimeout);statusTimeout=setTimeout(()=>el.textContent='',3000)}};
 document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy],[data-share]');if(!b)return;try{if(b.hasAttribute('data-copy')){await navigator.clipboard.writeText(b.parentElement.querySelector('code')?.textContent??'');b.textContent='✓ Copiado / Copied';status(b.textContent)}else{const url=$('link[rel=canonical]')?.href??location.href;if(navigator.share)await navigator.share({title:document.title,url});else{await navigator.clipboard.writeText(url);status('✓ Enlace copiado / Link copied')}}}catch(err){if(err.name!=='AbortError')status('Selecciona el texto para copiarlo / Select the text to copy')}});
 for(const x of $$('.experiment')){const buttons=$$('.steps button',x),details=JSON.parse(x.dataset.details);const labels=buttons.map(b=>b.textContent);buttons.forEach((b,i)=>b.addEventListener('click',()=>{x.dataset.step=i;buttons.forEach((v,j)=>v.setAttribute('aria-pressed',String(i===j)));for(const v of $$('[data-frame]',x))v.dataset.frame=i;let label=labels[i];if(labels[1]?.includes('☐')&&i)label=(i===1?'☐ ':'☑ ')+label.split(' ')[0];if(labels[0]==='GET /')label=['GET /','read_root()','HTTP 200 · {"message":"Hello"}'][i]??label;const preview=$('.preview strong',x);if(preview)preview.textContent=label;$('output',x).textContent=details[i]??label}));x.addEventListener('pointermove',e=>{if(reduced()||!matchMedia('(pointer: fine)').matches)return;const r=x.getBoundingClientRect();x.style.setProperty('--x',`${((e.clientX-r.left)/r.width-.5)*12}px`);x.style.setProperty('--y',`${((e.clientY-r.top)/r.height-.5)*8}px`)});x.addEventListener('pointerleave',()=>{x.style.removeProperty('--x');x.style.removeProperty('--y')});}
 const panel = $('.experiment');
const project = panel?.dataset.project;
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
  panel.querySelector('.track').before(canvas);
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

 let observer;function reveal(items){if(reduced()||!('IntersectionObserver' in window))return;observer?.disconnect();let started=false;observer=new IntersectionObserver(entries=>{let i=0;for(const e of entries){if(!e.isIntersecting)continue;observer.unobserve(e.target);if(started && !reduced())e.target.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:420,delay:Math.min(i++,4)*60,easing:'cubic-bezier(.2,.7,.2,1)'})}started=true});items.forEach(el=>observer.observe(el))}
 const pager=$('.pager');if(pager){const track=$('.pager-track',pager),prev=$('.prev',pager),next=$('.next',pager),tabs=$('.pager-tabs'),all=$$('.card',track),form=$('.search'),input=$('input',form),params=new URLSearchParams(location.search);let category=params.get('category')??'',sort=params.get('orden')==='antiguos'?'antiguos':'recientes',q=params.get('q')??'',current=0;input.value=q;
 const go=(i,instant=false)=>{i=Math.max(0,Math.min(track.children.length-1,i));track.scrollTo({left:i*track.clientWidth,behavior:instant||reduced()?'instant':'smooth'});};
 const sync=()=>{current=Math.round(track.scrollLeft/Math.max(1,track.clientWidth));const page=track.children[current];if(page)track.style.height=page.scrollHeight+'px';prev.hidden=current<=0;next.hidden=current>=track.children.length-1;$$('a',tabs).forEach((a,i)=>i===current?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));};
 function render(reset=true){const items=all.filter(c=>(!category||c.dataset.category===category)&&normalize(c.dataset.search).includes(normalize(q.trim())));if(sort==='antiguos')items.reverse();track.replaceChildren();tabs.replaceChildren();for(let i=0;i<items.length;i+=10){const section=document.createElement('section'),grid=document.createElement('div'),page=i/10+1;section.className='pager-page';section.id='pagina-'+page;section.setAttribute('aria-label',`${pager.dataset.page} ${page}`);grid.className='grid';grid.append(...items.slice(i,i+10));section.append(grid);track.append(section);const link=document.createElement('a');link.href='#pagina-'+page;link.textContent=page;link.addEventListener('click',e=>{e.preventDefault();go(page-1);$('#latest').scrollIntoView({behavior:reduced()?'instant':'smooth'})});tabs.append(link)}if(!items.length){const p=document.createElement('p');p.className='empty';p.textContent=pager.dataset.noResults;track.append(p)}const count=document.createElement('span');count.className='pager-count';count.textContent=`${items.length} ${items.length===1?(spanish?'guía':'guide'):pager.dataset.count}`;tabs.append(count);for(const a of $$('.filters a')){const yes=a.dataset.category===category;a.classList.toggle('active',yes);yes?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')};for(const a of $$('.sortbar a')){const yes=a.dataset.sort===sort;a.classList.toggle('active',yes);yes?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')};if(reset)go(0,true);sync();reveal(items);}
 function update(){const p=new URLSearchParams();if(category)p.set('category',category);if(sort!=='recientes')p.set('orden',sort);if(q)p.set('q',q);history.replaceState(null,'',location.pathname+(p.size?'?'+p:'')+location.hash);render()}
 form.addEventListener('submit',e=>{e.preventDefault();q=input.value.trim();update()});$$('.filters a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();category=a.dataset.category;update()}));$$('.sortbar a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();sort=a.dataset.sort;update()}));prev.addEventListener('click',()=>go(current-1));next.addEventListener('click',()=>go(current+1));track.addEventListener('scroll',sync,{passive:true});track.addEventListener('keydown',e=>{if(e.target===track&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(current+(e.key==='ArrowRight'?1:-1))}});addEventListener('resize',sync);render(false);const match=/^#pagina-(\d+)$/.exec(location.hash);if(match)go(Number(match[1])-1,true);sync();setTimeout(sync,300);
 }else{const cat=$('.catalog');if(cat){const input=$('#query'),items=$$('.directory-card'),buttons=$$('.choices button'),out=$('output',cat),p=new URLSearchParams(location.search);let c=p.get('categoria')??'';if(!buttons.some(b=>b.dataset.category===c))c='';input.value=p.get('q')??'';function filter(update=false){const q=input.value.trim(),terms=normalize(q).split(/\s+/);let count=0;for(const el of items){const show=(!c||JSON.parse(el.dataset.groups).includes(c))&&terms.every(t=>normalize(el.textContent).includes(t));el.hidden=!show;count+=Number(show)}buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===c)));out.textContent=count?`${count} ${count===1?cat.dataset.singular:cat.dataset.plural}`:cat.dataset.noResults;out.classList.toggle('empty',!count);if(update){const params=new URLSearchParams();if(c)params.set('categoria',c);if(q)params.set('q',q);history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));}}input.addEventListener('input',()=>filter(true));buttons.forEach(b=>b.addEventListener('click',()=>{c=b.dataset.category;if(!c)input.value='';filter(true)}));filter();}reveal($$('.directory-card,.related .card,.article-body h2,.article-cover'))}
})();
