/* Designify Christmas homepage: lights, snow and the tree advent calendar */
(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WA='https://wa.me/12462301679?text=';

  /* ---------- String lights ---------- */
  document.querySelectorAll('.xm-lights').forEach(lights=>{
    const cols=['#9D2CFF','#D21CF2','#6B7CFF','#E66BF7'];let h='';
    for(let i=0;i<44;i++){
      h+=`<svg viewBox="0 0 52 44" aria-hidden="true"><path d="M0 4Q26 24 52 4" fill="none" stroke="#C9BFD4" stroke-width="2"/><rect x="23" y="12" width="6" height="5" rx="1.2" fill="#9A8FB0"/><g class="xm-bulb" style="animation-delay:${(-(44-i)*0.12).toFixed(2)}s"><ellipse cx="26" cy="25" rx="5.5" ry="8" fill="${cols[i%4]}"/><ellipse cx="24.3" cy="22" rx="1.5" ry="2.8" fill="#fff" opacity=".6"/></g></svg>`;
    }
    lights.innerHTML=h;
  });

  /* ---------- Snow ---------- */
  const snow=document.querySelector('.xm-snow');
  if(snow&&!reduce){
    const flake='<path d="M11 1h2v6.3l3.2-2.2 1.1 1.7L13 9.7V11h1.3l2.9-4.3 1.7 1.1-2.2 3.2H23v2h-6.3l2.2 3.2-1.7 1.1-2.9-4.3H13v1.3l4.3 2.9-1.1 1.7-3.2-2.2V23h-2v-6.3l-3.2 2.2-1.1-1.7L11 14.3V13H9.7l-2.9 4.3-1.7-1.1L7.3 13H1v-2h6.3L5.1 7.8l1.7-1.1L9.7 11H11V9.7L6.7 6.8l1.1-1.7L11 7.3z"/>';
    let h='';
    for(let i=0;i<18;i++){const s=10+(i*7)%14;h+=`<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true" style="left:${(i*53)%97}%;animation-duration:${9+(i*5)%8}s;animation-delay:${-(i*1.3)}s">${flake}</svg>`}
    snow.innerHTML=h;
  }

  /* ---------- Advent calendar ---------- */
  const tree=document.querySelector('.adv-tree');
  if(!tree)return;
  const P='Discount',F='Freebie',B='Bundle deal';
  const C={[P]:'#9D2CFF',[F]:'#D21CF2',[B]:'#5A62D6'};
  const D=[
    [P,'5% off any design','A little something to start the season. Take 5% off any design order, from logos to flyers.','DAY1'],
    [F,'Free QR code on any flyer','Order any flyer and I’ll add a QR code that takes customers straight to your WhatsApp, menu or website.','QR2'],
    [F,'Free post with any flyer','Order a Christmas flyer and I’ll design a matching Instagram post for free.','ELF3'],
    [P,'10% off business cards','Hand out cards at every Christmas party this season, for 10% less.','CARDS10'],
    [F,'Free story version','Order any social post and get an Instagram story version of it free.','STORY5'],
    [P,'$10 off any logo','New year, new logo. Logos start from $50, and today you get $10 off.','LOGO10'],
    [B,'Buy 3 posts, get the 4th free','Book three social media posts and the fourth one is on me.','POSTS4'],
    [F,'Free holiday hours post','Any order today comes with a free post telling customers your Christmas opening hours.','HOURS8'],
    [P,'15% off menus and price lists','Holiday menu? Pre-order list? Get 15% off menus and price lists.','MENU15'],
    [F,'Free product mockup','Order any packaging design and get a free mockup of it to post before it’s printed.','MOCK10'],
    [B,'$15 off a flyer and post combo','Book a flyer and a matching social post together and save $15.','COMBO15'],
    [P,'12% off on day 12','You made it halfway. Take 12% off any design order.','TWELVE12'],
    [F,'Free WhatsApp status version','Order any flyer and get a WhatsApp status version free, sized to fit perfectly.','STATUS13'],
    [F,'Free colour and font guide','Order a logo and get a simple guide to your brand colours and fonts at no extra cost.','PALETTE14'],
    [P,'10% off website graphics','Banners and hero images for your site, with 10% off. Web graphics start from $160.','WEB10'],
    [F,'Free Boxing Day sale post','Spend $150 or more and I’ll design your Boxing Day sale post for free.','BOXING16'],
    [F,'Free resizing','Order any design and I’ll resize it for Instagram posts, stories and Facebook at no charge.','RESIZE17'],
    [B,'$25 off logo and business cards','Book a logo and business cards together and save $25.','SLEIGH25'],
    [F,'Free gift voucher design','Selling gift vouchers this Christmas? Any order today comes with a free voucher design.','VOUCHER19'],
    [P,'20% off your second design','Order two designs at once and the second one is 20% off.','SECOND20'],
    [F,'Free New Year post','Book anything for January and I’ll throw in a Happy New Year post for free.','NY21'],
    [P,'15% off a holiday post pack','Book five or more holiday posts in one order and take 15% off the lot.','PACK22'],
    [F,'Free priority turnaround','Need it before Christmas? Get your design moved to the front of the line at no extra cost.','RUSH23'],
    [P,'The big one: 24% off','Book your first 2027 design before December 31 and get 24% off. Merry Christmas from Designify!','MERRY24']
  ];
  // Today's date in Barbados: days after today stay locked
  const ymd=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Barbados'}).format(new Date()).split('-').map(Number);
  const today = ymd[0]<2026||(ymd[0]===2026&&ymd[1]<12) ? 0 : (ymd[0]===2026&&ymd[1]===12 ? Math.min(ymd[2],25) : 25);
  const KEY='dfy-advent-2026';
  let opened=[];try{opened=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(opened))}catch(e){}};

  const rows=[[2,140],[3,250],[4,365],[5,470],[5,560],[5,615]];
  const order=[7,19,3,22,12,1,15,9,24,5,17,11,20,2,14,8,23,6,18,13,4,21,10,16];
  const bgs=['#D21CF2','#6B7CFF','#FFFFFF','#E66BF7','#C9D0FF'];
  const dark={'#FFFFFF':1,'#C9D0FF':1};
  let k=0,sel=Math.max(1,Math.min(today||1,24));
  const btns={};
  rows.forEach(([n,y])=>{
    const hw=(y-70)/(640-70)*255*0.78;
    for(let i=0;i<n;i++){
      const day=order[k],x=280-hw+(2*hw)*i/(n-1),bg=bgs[k%5];
      const b=document.createElement('button');b.type='button';b.className='adv-orn';
      b.style.cssText=`left:${Math.round(x)}px;top:${y-34}px;animation-delay:${(-(k*0.37)).toFixed(2)}s`;
      b.innerHTML=`<span class="adv-ball" style="background:${bg};color:${dark[bg]?'#3B1A6B':'#fff'}">${day}</span>`;
      b.addEventListener('click',()=>pick(day,b));
      tree.appendChild(b);btns[day]=b;k++;
    }
  });

  const panel=document.querySelector('.adv-panel'),progress=document.querySelector('.adv-progress');
  const modal=document.querySelector('.adv-modal'),dlg=modal.querySelector('.adv-dialog');
  let lastFocus=null;
  const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const claim=code=>WA+encodeURIComponent(`Hi Ariel! I'd like to claim my Designify advent offer: ${code}`);

  function paint(){
    Object.entries(btns).forEach(([d,b])=>{d=+d;const locked=d>today;
      b.classList.toggle('is-locked',locked);b.classList.toggle('is-open',opened.includes(d));
      b.classList.toggle('is-today',d===today&&!opened.includes(d));b.classList.toggle('is-sel',d===sel);
      b.querySelector('.adv-ball').textContent=locked?'•':d;
      b.setAttribute('aria-label',locked?`Day ${d}, opens December ${d}`:`Open day ${d}`)});
    const n=opened.filter(d=>d<=today).length,left=Math.max(0,24-Math.min(today,24));
    progress.textContent=today?`${n} of ${Math.min(today,24)} ornaments opened so far. ${left} still locked.`:'The calendar opens on December 1. Come back then.';
    if(sel>today||!today){panel.innerHTML=`<p class="adv-meta"><b>Day ${sel}</b><i></i><span style="color:#6F6877">Locked</span></p><h3>No peeking!</h3><p class="adv-body">This one opens on December ${sel}. Santa’s watching, and so am I.</p>`;}
    else{const [kind,t,body,code]=D[sel-1];
      panel.innerHTML=`<p class="adv-meta"><b>Day ${sel}</b><i></i><span style="color:${C[kind]}">${kind}</span></p><h3>${esc(t)}</h3><p class="adv-body">${esc(body)}</p><p class="adv-code">Code: <b>${code}</b></p><a class="btn btn-primary" href="${claim(code)}" target="_blank" rel="noopener">Claim it on WhatsApp <i aria-hidden="true" class="fa-solid fa-arrow-right"></i></a>`;}
    panel.style.animation='none';panel.offsetHeight;panel.style.animation='';
  }

  function pick(day,btn){
    sel=day;lastFocus=btn;
    if(day<=today&&!opened.includes(day)){opened.push(day);save();}
    paint();openModal(day);
  }

  function openModal(day){
    let h='<button type="button" class="adv-close" aria-label="Close">×</button>';
    if(day>today||!today){
      h+=`<div class="adv-burst" style="background:#C9BFD4">${day}</div><p class="adv-kind" style="color:#6F6877">Locked</p><h3>No peeking!</h3><p class="adv-body">This one opens on December ${day}. Santa’s watching, and so am I.</p><div class="adv-dbtns"><button type="button" class="btn btn-line adv-x">Fine, I’ll wait</button></div>`;
    }else{
      const [kind,t,body,code]=D[day-1],col=C[kind];
      let conf='';const cs=['#D21CF2','#6B7CFF','#9D2CFF','#E66BF7'];
      if(!reduce)for(let i=0;i<18;i++)conf+=`<span style="left:${4+((i*37)%92)}%;width:${i%3?8:12}px;height:${i%3?14:8}px;background:${cs[i%4]};animation-delay:${(i*0.05).toFixed(2)}s;--rot:${(i*47)%360}deg"></span>`;
      h+=`<div class="adv-conf" aria-hidden="true">${conf}</div><div class="adv-burst" style="background:${col}">${day}</div><p class="adv-kind" style="color:${col}">${kind}</p><h3 id="adv-title">${esc(t)}</h3><p class="adv-body">${esc(body)}</p>
      <p style="margin:22px 0 0;font-size:13px;font-weight:600;color:#6F6877">Your code</p><p class="adv-coupon">${code}</p>
      <div class="adv-dbtns"><button type="button" class="btn btn-primary adv-copybtn">Copy code</button><a class="btn btn-line" href="${claim(code)}" target="_blank" rel="noopener"><img class="soc-inline" src="/assets/icons/social/whatsapp-purple.webp" alt="" aria-hidden="true">Claim it on WhatsApp</a></div>
      <p class="adv-fine">Send the code with your booking message. Valid on bookings until December 31, one use per customer.</p>`;
    }
    dlg.innerHTML=h;modal.hidden=false;document.body.style.overflow='hidden';
    dlg.setAttribute('aria-label',`Day ${day} surprise`);
    dlg.querySelector('.adv-close').focus();
    dlg.querySelectorAll('.adv-close,.adv-x').forEach(b=>b.addEventListener('click',closeModal));
    const cp=dlg.querySelector('.adv-copybtn');
    if(cp)cp.addEventListener('click',()=>{const code=D[day-1][3];
      const done=()=>{cp.textContent='Copied!'};
      if(navigator.clipboard)navigator.clipboard.writeText(code).then(done,done);else{const ta=document.createElement('textarea');ta.value=code;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove();done()}});
  }
  function closeModal(){modal.hidden=true;document.body.style.overflow='';if(lastFocus)lastFocus.focus()}
  modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeModal()});

  // Scale the tree down to fit small screens
  const wrap=document.querySelector('.adv-treewrap');
  const fit=()=>{const s=Math.min(1,wrap.clientWidth/560);tree.style.transform=s<1?`scale(${s})`:'';wrap.style.height=(740*s)+'px'};
  fit();addEventListener('resize',fit);
  paint();
})();
