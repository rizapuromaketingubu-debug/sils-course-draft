const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('[data-carousel]').forEach(root => {
  const rail = root.querySelector('.rail'), cards = Array.from(rail.children);
  const back = root.querySelector('[data-back]'), forward = root.querySelector('[data-forward]');
  const dots = cards.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `${i+1}件目のカード`);
    dot.addEventListener('click', () => go(i));
    root.querySelector('.rail-dots').append(dot);
    return dot;
  });
  let index = 0;
  function left(i) { return Math.min(rail.scrollWidth - rail.clientWidth, cards[i].offsetLeft - cards[0].offsetLeft); }
  function go(i) {
    rail.scrollTo({left:left(Math.max(0, Math.min(cards.length-1,i))), behavior:reduceMotion.matches?'instant':'smooth'});
  }
  function sync() {
    const max = rail.scrollWidth - rail.clientWidth;
    const atEnd = Math.abs(max-rail.scrollLeft)<3;
    index = atEnd && max>3 ? cards.length-1 : cards.reduce((best, _, i) => Math.abs(left(i)-rail.scrollLeft) < Math.abs(left(best)-rail.scrollLeft) ? i:best,0);
    back.disabled = rail.scrollLeft<3; forward.disabled = atEnd;
    dots.forEach((d,i)=>i===index?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current'));
  }
  back.addEventListener('click',()=> {
    if(index===cards.length-1 && left(index-1) >= left(index)-3) go(index-2);
    else go(index-1);
  });
  forward.addEventListener('click',()=>go(index+1));
  rail.addEventListener('scroll',sync,{passive:true}); addEventListener('resize',sync,{passive:true});
  sync();
});
const dialog=document.querySelector('dialog');document.querySelectorAll('[data-open]').forEach(btn=>btn.addEventListener('click',()=>dialog.showModal()));
const hero=document.querySelector('.hero'), sticky=document.querySelector('#sticky'), mobile=matchMedia('(max-width:650px)'), zones=[...document.querySelectorAll('[data-cta-zone]')];
function pin(){
  if(!mobile.matches || hero.getBoundingClientRect().bottom>58){sticky.hidden=true;return}
  sticky.hidden=zones.some(el=>{const r=el.querySelector('button[data-open]').getBoundingClientRect();return r.top>=60 && r.bottom<=innerHeight-58});
}
addEventListener('scroll',pin,{passive:true});addEventListener('resize',pin,{passive:true});pin();
