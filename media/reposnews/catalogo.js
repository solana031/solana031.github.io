const catalog = document.querySelector('.catalog');
const search = catalog.querySelector('input');
const buttons = [...catalog.querySelectorAll('button')];
const cards = [...document.querySelectorAll('.directory-card')];
const output = catalog.querySelector('output');
const normalize = text => text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const index = cards.map(card => normalize(card.textContent));
let category = '';
function filter() {
  const terms = normalize(search.value).trim().split(/\s+/);
  let count = 0;
  cards.forEach((card,i) => {
    card.hidden = Boolean(category && !card.dataset.groups.split(' ').includes(category))
      || !terms.every(term => index[i].includes(term));
    if (!card.hidden) count++;
  });
  buttons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.category===category)));
  output.textContent = count ? count+' '+(count===1 ? output.dataset.unit.slice(0,-1) : output.dataset.unit) : output.dataset.empty;
}
function restore() {
  const params = new URLSearchParams(location.search);
  category = buttons.find(button => button.dataset.category===params.get('categoria'))?.dataset.category || '';
  search.value = params.get('q') || '';
  filter();
}
function update() {
  const url = new URL(location.href);
  for (const [key,value] of [['categoria',category],['q',search.value.trim()]]) {
    if (value) url.searchParams.set(key,value);
    else url.searchParams.delete(key);
  }
  history.replaceState(null,'',url);
  filter();
}
buttons.forEach(button => button.addEventListener('click',()=>{
  category=button.dataset.category;
  if (!category) search.value='';
  update();
}));
search.addEventListener('input',update);
window.addEventListener('popstate',restore);
catalog.hidden=false;
restore();
