(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const sv=p=>'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+p+'</svg>';
const play=sv('<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/>');
const spk='<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/>';
const on=sv(spk+'<path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>');
const off=sv(spk+'<path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>');

// Videos: autoplay muted, tap to pause, sound button where the video has sound
$$('video[data-player]').forEach(v=>{
  const w=document.createElement('div');w.className='vp';v.parentNode.insertBefore(w,v);w.appendChild(v);v.removeAttribute('controls');
  w.insertAdjacentHTML('beforeend','<button type="button" class="vp-big" aria-label="Play video">'+play+'</button>');
  const big=w.querySelector('.vp-big');
  if(!v.hasAttribute('data-silent')){
    w.insertAdjacentHTML('beforeend','<button type="button" class="vp-snd"></button>');
    const b=w.querySelector('.vp-snd');
    const sync=()=>{b.innerHTML=(v.muted?off:on)+'<span>'+(v.muted?'Tap for sound':'Sound on')+'</span>';b.setAttribute('aria-label',v.muted?'Turn sound on':'Turn sound off')};
    b.addEventListener('click',e=>{e.stopPropagation();v.muted=!v.muted;if(!v.muted){v.volume=.8;v.play().catch(()=>{})}sync()});
    sync();
  }
  const st=()=>w.classList.toggle('paused',v.paused);
  v.addEventListener('play',st);v.addEventListener('pause',st);
  const tg=()=>{v.paused?v.play().catch(()=>{}):v.pause()};
  big.addEventListener('click',tg);v.addEventListener('click',tg);
  st();
});

// Lightbox: opens the full design, fitted to the screen, with next and previous
const lb=document.querySelector('.lightbox');if(!lb)return;
const img=lb.querySelector('img'),n=lb.querySelector('.lb-n');
if(!img.parentElement.classList.contains('lb-fig')){const f=document.createElement('span');f.className='lb-fig';img.before(f);f.append(img);}
const items=$$('[data-lightbox]');let i=0,lastFocus=null;
const show=k=>{
  i=(k+items.length)%items.length;const el=items[i];
  img.src=el.dataset.lightbox;const t=el.querySelector('img');img.alt=t?t.alt:'Full design';
  n.textContent=items.length>1?(i+1)+' of '+items.length:'';
  lb.querySelectorAll('.lb-nav').forEach(b=>b.hidden=items.length<2);
  [items[i+1],items[i-1]].forEach(x=>{if(x){const p=new Image();p.src=x.dataset.lightbox}});
};
const open=k=>{lastFocus=document.activeElement;show(k);lb.classList.add('open');document.documentElement.style.overflow='hidden';lb.querySelector('.lb-x').focus()};
const close=()=>{lb.classList.remove('open');document.documentElement.style.overflow='';img.removeAttribute('src');if(lastFocus)lastFocus.focus()};
items.forEach((el,k)=>el.addEventListener('click',()=>open(k)));
lb.querySelector('.lb-x').addEventListener('click',close);
lb.querySelector('.lb-prev').addEventListener('click',e=>{e.stopPropagation();show(i-1)});
lb.querySelector('.lb-next').addEventListener('click',e=>{e.stopPropagation();show(i+1)});
lb.addEventListener('click',e=>{if(e.target===lb)close()});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
let x0=null;
lb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)show(dx<0?i+1:i-1);x0=null});
})();
