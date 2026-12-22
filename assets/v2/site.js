(()=>{
const nowhere=document.implementation.createHTMLDocument(''); // parts a page doesn't have are built here, so their pictures never download
const $=id=>document.getElementById(id)||nowhere.createElement('div');
const sessionGet=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},sessionSet=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}};
const num=t=>+String(t).replace(/[^0-9.]/g,'');
let cur='BBD',rates={BBD:1,USD:.5,CAD:.68,GBP:.39,EUR:.46};
try{cur=localStorage.getItem('dfy-cur')||'BBD'}catch(e){}
const sym={BBD:'$',USD:'US$',CAD:'C$',GBP:'£',EUR:'€'};
const fmt=n=>{const v=n*rates[cur];return (cur==='BBD'?'$':sym[cur])+Math.round(v).toLocaleString('en-US')+(cur==='BBD'?' BBD':'')};
function applyCur(){document.querySelectorAll('[data-bbd]').forEach(el=>el.textContent=fmt(+el.dataset.bbd));document.querySelectorAll('.cur button').forEach(b=>b.classList.toggle('on',b.dataset.c===cur))}
document.querySelectorAll('.cur').forEach(box=>{box.innerHTML='<span>Show prices in</span>'+Object.keys(sym).map(c=>`<button type="button" data-c="${c}">${c}</button>`).join('');
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=b.dataset.c;try{localStorage.setItem('dfy-cur',cur)}catch(x){}applyCur()})});
if(document.querySelector('.cur'))fetch('https://api.frankfurter.dev/v2/rates?base=usd&quotes=cad,gbp,eur').then(r=>r.json()).then(d=>{const q=d.rates||(Array.isArray(d)?Object.fromEntries(d.map(x=>[x.quote,x.rate])):{});['CAD','GBP','EUR'].forEach(k=>{const v=q[k]||q[k.toLowerCase()];if(v)rates[k]=v*.5});applyCur()}).catch(()=>{});

const SQ=["<svg class=\"sq\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><circle cx=\"72\" cy=\"46\" r=\"34\" fill=\"url(#gSq)\" opacity=\".35\"/><circle cx=\"48\" cy=\"70\" r=\"30\" fill=\"none\" stroke=\"url(#gSq)\" stroke-width=\"3\"/></svg>", "<svg class=\"sq\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"url(#gSq)\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M118 8 A110 110 0 0 0 8 118\" opacity=\".35\"/><path d=\"M118 34 A84 84 0 0 0 34 118\" opacity=\".55\"/><path d=\"M118 60 A58 58 0 0 0 60 118\" opacity=\".8\"/></g></svg>", "<svg class=\"sq\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><g fill=\"url(#gSq)\"><circle cx=\"18\" cy=\"18\" r=\"4\" opacity=\"0.25\"/><circle cx=\"18\" cy=\"46\" r=\"4\" opacity=\"0.34\"/><circle cx=\"18\" cy=\"74\" r=\"4\" opacity=\"0.43\"/><circle cx=\"18\" cy=\"102\" r=\"4\" opacity=\"0.52\"/><circle cx=\"46\" cy=\"18\" r=\"4\" opacity=\"0.34\"/><circle cx=\"46\" cy=\"46\" r=\"4\" opacity=\"0.43\"/><circle cx=\"46\" cy=\"74\" r=\"4\" opacity=\"0.52\"/><circle cx=\"46\" cy=\"102\" r=\"4\" opacity=\"0.61\"/><circle cx=\"74\" cy=\"18\" r=\"4\" opacity=\"0.43\"/><circle cx=\"74\" cy=\"46\" r=\"4\" opacity=\"0.52\"/><circle cx=\"74\" cy=\"74\" r=\"4\" opacity=\"0.61\"/><circle cx=\"74\" cy=\"102\" r=\"4\" opacity=\"0.70\"/><circle cx=\"102\" cy=\"18\" r=\"4\" opacity=\"0.52\"/><circle cx=\"102\" cy=\"46\" r=\"4\" opacity=\"0.61\"/><circle cx=\"102\" cy=\"74\" r=\"4\" opacity=\"0.70\"/><circle cx=\"102\" cy=\"102\" r=\"4\" opacity=\"0.79\"/></g></svg>", "<svg class=\"sq\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><rect x=\"30\" y=\"18\" width=\"62\" height=\"62\" rx=\"16\" fill=\"none\" stroke=\"url(#gSq)\" stroke-width=\"3\" transform=\"rotate(18 61 49)\"/><circle cx=\"40\" cy=\"88\" r=\"16\" fill=\"url(#gSq)\" opacity=\".4\"/></svg>"];
window.SQ=SQ;
const groups=[
 ['palette','b','Brand & Design','Logos, brand identity, flyers and social graphics that make you easy to recognise.','k1'],
 ['address-card','g','Business Essentials','Business cards, menus, price lists, decks and mockups that look as good as the rest.','k2'],
 ['desktop','p','Web & Digital','Websites, Wix and Shopify builds, booking setup, motion graphics and dashboards.','k3'],
 ['calendar-days','b','Content & Social','Content calendars, page setup, page management and campaign planning.','k4']];
$('homeCards').innerHTML=groups.map((g,i)=>`<a class="card ${g[4]}" href="services">${SQ[i%4]}<img class="tile" src="assets/v2/img/t/${g[0]}-${g[1]}.webp" alt=""><h3>${g[2].replace(' & ',' &amp;<br>')}</h3><p>${g[3]}</p><span class="more">Explore →</span></a>`).join('');


const T=(n,c)=>`<img class="tile" src="assets/v2/img/t/${n}-${c}.webp" alt="">`;
const C=['g','b','p'];
const star='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#9D2CFF" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>';
const PG={g:'linear-gradient(110deg,#9D2CFF 0%,#D21CF2 52%,#6B7CFF 100%)',b:'linear-gradient(135deg,#4F9BFF 0%,#2E6BFF 100%)',p:'linear-gradient(135deg,#E64BFA 0%,#C112E6 100%)'};
const PC={g:'#9D2CFF',b:'#2E6BFF',p:'#C916EE'};
const pk=[['bolt','g','#9C3BEC','Flexible Start','Spark Essentials','For startups and small businesses that want reliable support without a big commitment.',['4 Design Requests per Month','2 Revision Rounds per Request','1 Active Request at a Time','Standard Brand Kit','3–5 Business Day Turnaround','Standard Request Queue'],'$180',0],
 ['chart-line','b','#667BE2','Growing Brand','Elevate Plus','For growing businesses that need fresh designs every month.',['8 Design Requests per Month','3 Revision Rounds per Request','2 Active Requests at a Time','Enhanced Brand Kit','2–3 Business Day Turnaround','Priority Request Queue'],'$350',0],
 ['crown','p','#B118D7','Premium Support','Signature Elite','For established brands that need more requests and the fastest turnaround.',['15 Design Requests per Month','3 Revision Rounds per Request','4 Active Requests at a Time','Full Brand Support','1–2 Business Day Turnaround','VIP Priority Queue'],'$600',1]];
const gt=g=>`background:${g};-webkit-background-clip:text;background-clip:text;color:transparent`;
document.querySelectorAll('.pkgs').forEach(el=>el.innerHTML=pk.map(p=>{const G=PG[p[1]];return `<div class="pkg rv${p[8]?' best':''}" style="--pc:${PC[p[1]]};--pg:${G}">${p[8]?'<span class="tab">Most support</span>':''}${T(p[0],p[1])}<p class="tier"><span style="${gt(G)}">${p[3]}</span></p><h3>${p[4]}</h3><p class="d">${p[5]}</p><ul>${p[6].map(f=>`<li><i style="background:${G}"></i>${f}</li>`).join('')}</ul><span class="from">Starting at</span><span class="price"><span style="${gt(G)}" data-bbd="${num(p[7])}">${p[7]} BBD</span></span><a class="btn" href="contact" style="background:${G}">Get Started</a></div>`}).join(''));
const rv=[['Outram Concrete & Asphalt Solutions','Concrete and equipment rentals','Working with Designify on the Outram Concrete & Asphalt Solutions website was great. They gave a heavy-duty construction business a clean, modern look that still feels genuinely local to Barbados. They laid everything out clearly so customers can easily see our rental and buying options and hit us up straight on WhatsApp to book. Really happy with how it turned out and would definitely recommend them.'],['Dé Patisserie 246','Online local bakery','Honestly, your work has elevated my business’s online presence to a high standard. Before, my logo and posters looked the same. With your creativity and eye for detail, you created a brand for me that is set apart from my competition.'],
 ['Unique Waffle Bites','Waffle and dessert brand','I absolutely loved the branding Designify created for my business! Everything came together beautifully, and I especially loved the loyalty cards. The waffle tacos idea you gave me for Truck Up 2026 was genius.'],
 ['Supremo Glass','Home and commercial services','Exceptional service from start to finish! From the logo and business cards to the social media revamp, everything was done with a professional touch and great attention to detail.'],
 ['Rashon Crichlow','Insurance advisor','The service was professional and speedy, and they took the time to truly understand my needs before getting started. Communication was excellent, and I was very pleased with the final result.'],
 ['Crave & Co.','Food business','I absolutely loved the work Designify did for Crave & Co. Unfortunately, we eventually had to close the business, but I’ll always appreciate the impact the designs had while we were operating.']];
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
document.querySelectorAll('[data-revs]').forEach(el=>{const n=+el.dataset.revs;el.innerHTML=rv.slice(0,n).map((r,i)=>`<figure class="rev v${i%4+1}${r[2].length<170?' short':''}">${(window.SQ||[])[i%4]||''}<svg class="qm" viewBox="0 0 64 48" aria-hidden="true"><path fill="url(#gSq)" d="M0 48V28C0 12 8 3 24 0l3 7C18 10 14 15 13 22h11v26H0Zm37 0V28c0-16 8-25 24-28l3 7c-9 3-13 8-14 15h11v26H37Z"/></svg><div class="stars" aria-label="5 stars">${star.repeat(5)}</div><blockquote>${esc(r[2])}</blockquote><figcaption class="who"><span class="ini">${r[0][0]}</span><div><b>${esc(r[0])}</b><small>${r[1]}</small></div></figcaption></figure>`).join('')});
const st=[['paper-plane','Send your enquiry','Tell me what you need, your goals, timeline and budget.'],['file-signature','Scope and quote','I confirm the deliverables, timing, revisions and price.'],['handshake','Contract and deposit','You sign the agreement and pay the deposit to book your spot.'],['pen-nib','Design and revisions','I design, share drafts and make your included revisions.'],['rocket','Final delivery','Once the balance is paid, you get your final files.']];
document.querySelectorAll('.steps').forEach(el=>el.innerHTML=st.map((x,i)=>`<div class="step">${T(x[0],C[i%3])}<small>Step ${i+1}</small><b>${x[1]}</b><p>${x[2]}</p></div>`).join(''));
const sg=[['palette','p','Brand & Design','Branding and everyday graphics that make your business easy to recognise and remember.',[['pen-nib','Logo creation and refresh','Original logo concepts, refined into polished final files.'],['layer-group','Brand identity','Your logo, colours, fonts and simple guidelines, so everything matches.'],['file-image','Flyer and promotional design','Flyers, launch graphics and event ads that get your offer noticed.'],['mobile-screen-button','Social media graphics','On-brand posts and templates that keep your page looking consistent.']]],
 ['address-card','b','Business Essentials','Cards, menus and documents that make the practical side of your business look as good as the rest.',[['address-card','Business cards and stationery','Business cards, letterheads and branded documents.'],['list','Menus and price lists','Menus and price lists that are easy to read and easy to choose from.'],['chart-pie','Presentations and publications','Pitch decks, company profiles and reports that are clear and engaging.'],['box','Mockup design','Realistic mockups that show how your idea will look before it’s made.']]],
 ['desktop','p','Web & Digital','Websites, digital graphics and booking tools that help your business look good and run better online.',[['images','Digital and website graphics','Banners, hero images and digital graphics for your site and campaigns.'],['laptop','Website creation and setup','From a one-page site to a full custom website, plus Wix and Shopify builds.'],['gears','Digital business setup','Acuity, Fresha, Square and form setup that makes booking with you easy.'],['film','Motion and animated graphics','Animated posts and promos that add movement to your content.'],['chart-line','Business dashboards','Sales, bookings, stock or social stats in one simple view.']]],
 ['calendar-days','b','Content & Social','Planning and page support to keep your socials active, organised and on-brand.',[['calendar-days','Content calendar planning','A monthly plan of what to post and when, so you never have to guess.'],['hashtag','Social media page setup','Your pages set up with branded visuals, links and the right details.'],['clipboard-check','Page management and support','Posting, profile updates and page upkeep (messages and comments not included).'],['bullhorn','Campaign planning','Planning for launches, promotions and seasonal campaigns.'],['images','Social media graphic packs','Bundles of matching posts for when you need several at once.']]]];
const bgs=['var(--c1)','var(--c2)','var(--c3)','var(--lav)'];
$('svcGroups').innerHTML=sg.map((g,gi)=>`<div class="grp" id="${['brand-design','business-essentials','web-digital','content-social'][gi]}"><div class="lead">${T(g[0],g[1])}<h2>${g[2].replace('&','&amp;')}</h2><p>${g[3]}</p><a class="btn line" href="pricing">See prices</a></div><div class="g2">${g[4].map((x,i)=>`<div class="it v${(i+gi)%4+1}">${T(x[0],['b','g','p','b'][(i+gi)%4])}<div><b>${x[1]}</b><span>${x[2]}</span></div></div>`).join('')}</div></div>`).join('');
const pr=[['Branding','pen-nib','Logo Creation','A custom logo designed around your business, refined with you and delivered as PNG, PDF and SVG files.','$50'],['Branding','layer-group','Brand Identity Kit','Your full logo system, colour palette and fonts, plus a short brand guide so everything stays consistent.','$350'],
 ['Marketing & Social','file-image','Flyer Design','An eye-catching flyer for print or online that makes your offer clear and keeps it on-brand.','$75'],['Marketing & Social','mobile-screen-button','Social Media Post','One branded social media post or promo graphic that gets your message across at a glance.','$65'],
 ['Marketing & Social','images','Social Media Graphic Pack','A set of 5 matching branded social posts, for less than buying them one at a time.','$300','5-post pack from'],['Marketing & Social','film','Motion Graphic','A simple animated post or promo graphic that adds movement and catches the eye in a busy feed.','$100'],
 ['Business Essentials','address-card','Business Card Design','A front and back business card design that matches your brand, with print-ready files included.','$80'],['Business Essentials','list','Menu / Price List','A clear menu or price list that’s easy to read and makes it simple for customers to choose.','$150'],
 ['Business Essentials','chart-pie','Presentation Design','A branded presentation of up to 10 slides, laid out so your information is clear and engaging.','$350'],['Business Essentials','box','Mockup Design','A realistic mockup of your product, packaging, apparel or idea, so you can show it off professionally.','$75'],
 ['Web & Digital','images','Website / Digital Graphics','Banners, hero images and web ads for your existing website or your next online campaign.','$160'],['Web & Digital','desktop','Standard Website Design','A mobile-ready one-page site or 4 sections: Home, About, Contact and one of your choice.','$450'],
 ['Web & Digital','laptop','Wix Website Design & Setup','A Wix website that works on every screen, with your content, contact forms and launch setup done.','$700'],['Web & Digital','store','Shopify Store Design & Setup','A branded Shopify store with your products, collections and menus set up and ready to sell.','$500'],
 ['Web & Digital','gem','Premium Website Design','Up to 8 custom pages with booking forms, a gallery or blog, SEO basics and 30 days of support.','$1,200'],['Web & Digital','calendar-days','Booking Platform Setup','Acuity, Fresha, Square or a similar booking system set up with your services, hours and details.','$200'],
 ['Web & Digital','chart-line','Business Dashboard Setup','One clear dashboard for your sales, bookings or social stats, with simple charts and a walkthrough.','$400'],
 ['Content & Support','calendar-days','Content Calendar Planning','A full month of post ideas, themes and dates planned for you, so you always know what to share.','$100'],['Content & Support','hashtag','Social Media Page Setup','Your business page set up with branded visuals, links and the details customers look for first.','$100'],
 ['Content & Support','clipboard-check','Page Management & Support','Monthly posting, profile updates and page upkeep. Replying to messages and comments isn’t included.','$250'],['Content & Support','bullhorn','Campaign Planning','A clear content plan for a launch, promotion or seasonal campaign, with the designs you’ll need.','$125']];
const cats=['All',...new Set(pr.map(p=>p[0]))];
const pgrid=$('pgrid'),pch=$('pchips');
function drawP(c){pgrid.innerHTML=pr.filter(p=>c==='All'||p[0]===c).map((p,i)=>`<div class="wc">${T(p[1],C[i%3])}<span class="cat">${p[0].replace('&','&amp;')}</span><h3>${p[2].replace('&','&amp;')}</h3><p>${p[3]}</p><div class="pr"><small>${p[5]||'Starting at'}</small><b data-bbd="${num(p[4])}">${p[4]} BBD</b></div></div>`).join('');
 pch.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b.dataset.c===c));applyCur();}
pch.innerHTML=cats.map(c=>`<button type="button" class="chip" data-c="${c}">${c.replace('&','&amp;')} <span style="opacity:.7">${c==='All'?pr.length:pr.filter(p=>p[0]===c).length}</span></button>`).join('');
pch.addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)drawP(b.dataset.c)});drawP('All');
const SL={"outram-web":"https://outramsolutions.com","patisserie-web":"https://de-patisserie-246.vercel.app/","doughzy":"projects/doughzy","saltway-web":"projects/saltway"};const sites=[['outram-web','Outram Concrete','Live site · outramsolutions.com','A booking site where customers check delivery prices for their parish and book a mixer any time, plus a private dashboard for the owner.'],
 ['patisserie-web','De Patisserie','Live site · de-patisserie-246.vercel.app','A menu and ordering site with Saturday Treats, the full cake menu, a gallery and custom orders, in the same pink bakery world as the brand.'],
 ['doughzy','Doughzy','Concept site','A made-up dessert shop showing a full brand rollout online: flavour pages, a bundle deal, a gift box and a stamp-card rewards programme.'],
 ['saltway-web','Saltway','Concept site','A made-up car rental company in Barbados with BBD pricing, working car filters, a log in, airport meet-and-greet and WhatsApp booking.']];
$('sites').innerHTML=sites.map(x=>`<a class="wc site" href="${SL[x[0]]}"${SL[x[0]].startsWith('http')?' target="_blank" rel="noopener"':''} style="padding:0;overflow:hidden"><span class="wmi"><img src="assets/v2/img/w/${x[0]}.webp?v=6" alt="${x[1]} website" loading="lazy" style="display:block;width:100%;aspect-ratio:16/10;object-fit:cover"></span><div style="padding:22px"><span class="cat">${x[2]}</span><h3>${x[1]}</h3><p>${x[3]}</p><span class="go">${SL[x[0]].startsWith('http')?'Visit site':'View project'}</span></div></a>`).join('');
const work=[['patisserie','De Patisserie','Food & Hospitality','Logo, flyers and website'],['epic','Epic Eats','Food & Hospitality','4 designs and website'],['crumbles','Crumbles & Cookies','Food & Hospitality','12 designs and motion'],['waffle','Unique Waffle Bites','Food & Hospitality','4 designs'],['crave','Crave & Co','Food & Hospitality','8 designs'],['cravebox','Crave Box','Food & Hospitality','2 designs'],['shenika',"Shenika's Sweet Treats",'Food & Hospitality','1 design'],['crunchoes','Crunchoes','Food & Hospitality','Logo and 11 ads'],
 ['outram','Outram Concrete','Services & Automotive','32 designs and website'],['supremo','Supremo Glass','Services & Automotive','Logo, cards and socials'],['saltway','Saltway','Services & Automotive','Logo suite and website'],['apex','Apex Car Rentals','Services & Automotive','2 designs'],
 ['luxe','LUXE BY HER','Beauty & Lifestyle','Brand identity'],['tre','TRE Hair','Beauty & Lifestyle','6 designs'],['bri','Sugared by Bri','Beauty & Lifestyle','1 design'],['nova','Nova Lounge','Beauty & Lifestyle','1 design'],['bodi','bodi.','Beauty & Lifestyle','Logo and 18 ads'],
 ['pier','Pier Pressure','Events & Entertainment','Event flyer']];
const wcats=['All',...new Set(work.map(w=>w[2]))],wg=$('wgrid'),wch=$('wchips');
const PJ={"patisserie": "de-patisserie", "epic": "epic-eats", "crumbles": "crumbles-cookies", "waffle": "unique-waffle-bites", "crave": "crave-and-co", "cravebox": "crave-box", "outram": "outram-concrete", "supremo": "supremo-glass", "saltway": "saltway", "apex": "apex-car-rentals", "luxe": "luxe-by-her", "tre": "tre-hair", "bri": "sugared-by-bri", "nova": "nova-lounge", "bodi": "bodi", "pier": "pier-pressure", "shenika": "shenika-s-sweet-treats", "crunchoes": "crunchoes"};function drawW(c){wg.innerHTML=work.filter(w=>c==='All'||w[2]===c).map(w=>`<a class="shot" href="projects/${PJ[w[0]]}" aria-label="View the ${w[1]} project"><img src="assets/v2/img/w/${w[0]}.webp" alt="${w[1]} design" loading="lazy"><figcaption><b>${w[1]}</b><small>${w[3]}</small></figcaption><span class="go">View project</span></a>`).join('');wch.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b.dataset.c===c));}
wch.innerHTML=wcats.map(c=>`<button type="button" class="chip" data-c="${c}">${c.replace('&','&amp;')}</button>`).join('');
wch.addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)drawW(b.dataset.c)});drawW('All');
/* build your own package: 12 slots that fill up as services are added */
// group, icon, name, what it is, monthly price, unit ('' means one fixed monthly service), where it sits on the booking form
const BP=[['Brand and business',[['layer-group-g','Brand Identity Support','Keeping everything you put out on-brand.',200,'','Brand identity'],
  ['address-card-b','Business Collateral','Cards, menus, price lists and loyalty cards.',45,'item','Business collateral'],
  ['box-p','Mockup Design','Realistic mockups of products and packaging.',50,'mockup','Packaging and mockups']]],
 ['Marketing and social',[['mobile-screen-button-p','Social Media Posts','Branded posts for launches, offers and every day.',35,'post','Social media graphics'],
  ['file-image-b','Flyer & Marketing Design','Flyers, offers, launch and event graphics.',55,'design','Marketing design'],
  ['film-g','Motion Graphics','Simple animated posts and promos.',75,'animation','Motion graphics']]],
 ['Content and campaigns',[['calendar-days-b','Content Calendar Planning','A monthly plan of what to post and when.',100,'','Content calendar'],
  ['clipboard-check-g','Page Management & Support','Posting and page upkeep. Messages and comments are not included.',250,'','Page management'],
  ['bullhorn-p','Campaign Planning','Plans for launches, promos and seasonal pushes.',125,'','Campaign planning']]],
 ['Website and digital',[['images-b','Website / Digital Graphics','Banners, ads and visual updates for your website.',65,'graphic','Marketing design'],
  ['gears-g','Digital Business Support','Help with forms, booking tools and online setup.',150,'','Digital business setup']]]];
if($('build').isConnected){
 const all=BP.flatMap(g=>g[1]),wrap=$('build'),amp=t=>t.replace(/&/g,'&amp;'),pic=n=>`assets/v2/img/t/${n}.webp`;
 let q=all.map(()=>0),order=[];
 try{const old=JSON.parse(sessionGet('dfy-build'));if(Array.isArray(old)){order=old.filter(i=>all[i]);order.forEach(i=>q[i]++)}}catch(e){}
 $('pbList').innerHTML=BP.map(g=>`<section class="pb-g"><h3>${g[0]}</h3>${g[1].map(s=>{const i=all.indexOf(s);return `<div class="pb-s" data-i="${i}"><img src="${pic(s[0])}" alt="" width="60" height="65" loading="lazy"><div class="pb-n"><b>${amp(s[1])}</b><p>${s[2]}</p></div><p class="pb-p"><b data-bbd="${s[3]}"></b><small>${s[4]?'per '+s[4]:'a month'}</small></p><div class="pb-c"></div></div>`}).join('')}</section>`).join('');
 $('pbTray').innerHTML=Array.from({length:12},(_,n)=>`<li${n===4?' class="five"':''}></li>`).join('');
 $('pbDots').innerHTML='<i></i>'.repeat(12);
 let list=false,card=false;const bar=()=>document.body.classList.toggle('pb-on',list&&!card&&order.length>0);
 const draw=()=>{const n=order.length,sub=order.reduce((t,i)=>t+all[i][3],0),save=n>=5?sub*.1:0;
  wrap.querySelectorAll('.pb-s').forEach(el=>{const i=+el.dataset.i,s=all[i],c=el.querySelector('.pb-c');el.classList.toggle('on',q[i]>0);
   const want=!q[i]?'add':s[4]?'many':'one';if(c.dataset.k!==want){const had=c.contains(document.activeElement);c.dataset.k=want;
    c.innerHTML=want==='add'?`<button type="button" class="pb-add" data-d="1" aria-label="Add ${amp(s[1])}">Add</button>`:want==='one'?`<button type="button" class="pb-add in" data-d="-1" aria-label="${amp(s[1])} added. Tap to take it out">Added</button>`:`<div class="pb-q"><button type="button" data-d="-1" aria-label="One less">−</button><output></output><button type="button" data-d="1" aria-label="One more">+</button></div>`;
    if(had)c.querySelector('button:last-of-type').focus()}
   const o=c.querySelector('output');if(o)o.textContent=q[i]});
  $('pbTray').querySelectorAll('li').forEach((li,k)=>{const i=order[k],key=i===undefined?'':String(i);if(li.dataset.k===key&&li.dataset.k!==undefined)return;li.dataset.k=key;li.classList.toggle('full',key!=='');li.innerHTML=key===''?(k===4?'<span>10% off</span>':''):`<button type="button" data-out="${k}" aria-label="Take out one ${amp(all[i][1])}" title="${amp(all[i][1])}"><img src="${pic(all[i][0])}" alt=""></button>`});
  $('pbDots').querySelectorAll('i').forEach((d,k)=>{const i=order[k];d.innerHTML=i===undefined?'':`<img src="${pic(all[i][0])}" alt="">`});
  $('pbCount').textContent=n>12?`12 + ${n-12} extra`:`${n} of 12`;
  $('pbMsg').innerHTML='<span>'+(!n?'Add a service and it drops in here.':n>12?'That’s over 12 items. I’ll quote the extra separately so turnaround stays quick.':n<5?`Add ${5-n} more and <b>10% comes off</b>.`:`<b>10% off is on.</b> You save <b data-bbd="${save}"></b> a month.`)+'</span>';
  wrap.classList.toggle('deal',n>=5);wrap.classList.toggle('some',n>0);
  wrap.querySelectorAll('[data-tot]').forEach(t=>{t.dataset.bbd=sub-save});applyCur();
  const names=all.map((s,i)=>q[i]?s[1]+(s[4]?' x '+q[i]:''):'').filter(Boolean);
  sessionSet('dfy-mix',n?names.join(', ')+' | '+fmt(sub-save)+' / month':'');sessionSet('dfy-build',JSON.stringify(order));bar()};
 const take=i=>{const k=order.lastIndexOf(i);if(k>=0){order.splice(k,1);q[i]--}};
 wrap.addEventListener('click',e=>{const b=e.target.closest('button'),a=e.target.closest('[data-send]');
  if(b&&b.dataset.out){take(order[+b.dataset.out]);draw();return}
  if(b&&b.dataset.d){const i=+b.closest('.pb-s').dataset.i;if(+b.dataset.d>0){if(order.length<24){order.push(i);q[i]++}}else take(i);draw();return}
  if(a&&order.length){let f={};try{f=JSON.parse(sessionGet('dfy-form'))||{}}catch(x){}
   f.need=[...new Set(all.filter((s,i)=>q[i]).map(s=>s[5]))];f.kind='Custom package';f.mode='';f.step=f.step||0;f.seen=f.seen||0;sessionSet('dfy-form',JSON.stringify(f))}});
 if('IntersectionObserver'in window){
  new IntersectionObserver(e=>{list=e[0].isIntersecting;bar()},{rootMargin:'-35% 0px -20% 0px'}).observe($('pbList'));
  new IntersectionObserver(e=>{card=e[0].isIntersecting;bar()},{rootMargin:'0px 0px -120px 0px'}).observe($('pbCard'))}
 draw();
}
window.dfySend=fd=>fetch('https://formsubmit.co/ajax/designifybim@gmail.com',{method:'POST',headers:{'Accept':'application/json'},body:fd}).then(r=>r.json()).then(d=>{if(String(d.success)==='false')throw new Error(d.message||'not sent')});

applyCur();
// nav state + menu
const here=location.pathname.replace(/\/$/,'').split('/').pop()||'home';
const topLinks=[...document.querySelectorAll('#nav > a, #nav .ddt')];
const goes=a=>(a.getAttribute('href')||'#none').replace(/^\//,'')||'home';
topLinks.forEach(a=>{const on=goes(a)===here;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page')});
document.querySelectorAll('#nav .dd.web').forEach(d=>d.querySelectorAll('.ddi').forEach(a=>{if(goes(a)===here){a.setAttribute('aria-current','page');d.querySelector('.ddt').classList.add('on')}}));
const glide=document.querySelector('#nav .glide');
const moveGlide=el=>{if(!glide||innerWidth<1100)return;if(!el){glide.classList.remove('show');return}const n=$('nav').getBoundingClientRect(),r=el.getBoundingClientRect();glide.style.width=r.width+'px';glide.style.transform=`translateX(${r.left-n.left}px)`;glide.classList.add('show')};
const atPage=()=>moveGlide([...document.querySelectorAll('#nav > .on, #nav .ddt.on')].find(e=>e.offsetWidth));
requestAnimationFrame(atPage);setTimeout(atPage,900);if(document.fonts)document.fonts.ready.then(atPage);addEventListener('resize',atPage);
topLinks.forEach(a=>a.addEventListener('mouseenter',()=>moveGlide(a)));
$('nav').addEventListener('mouseleave',atPage);
document.querySelectorAll('#nav .dd').forEach(dd=>{const t=dd.querySelector('.ddt');let tm,since=0;
 const open=()=>{clearTimeout(tm);if(dd.classList.contains('open'))return;document.querySelectorAll('#nav .dd.open').forEach(o=>{if(o!==dd)o.classList.remove('open')});since=Date.now();dd.classList.add('open');t.setAttribute('aria-expanded','true')};
 const shut=()=>{clearTimeout(tm);dd.classList.remove('open');t.setAttribute('aria-expanded','false')};
 const close=()=>{clearTimeout(tm);tm=setTimeout(shut,140)};
 dd.addEventListener('mouseenter',()=>{if(innerWidth>=1100)open()});dd.addEventListener('mouseleave',()=>{if(innerWidth>=1100)close()});
 dd.addEventListener('focusin',()=>{if(innerWidth>=1100)open()});dd.addEventListener('focusout',e=>{if(!dd.contains(e.relatedTarget))close()});
 if(t.tagName==='BUTTON')t.addEventListener('click',()=>{if(!dd.classList.contains('open'))open();else if(Date.now()-since>400)shut()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()})});
const nav=$('nav'),menu=$('menu');const setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.classList.toggle('menu-open',o)};
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>=1100)setMenu(false)});
// reveal on scroll
const els=document.querySelectorAll('.card,.wc,.it,.step,.rev,.shot,.fact,.pol,.sv,.grp .lead,.phead,.quote,.pkg,.intro>div,.ad');
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -30px 0px'});
 els.forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=((i%4)*70)+'ms';io.observe(el)});
}
// cookie choice for analytics
let ck=null;try{ck=localStorage.getItem('dfy-cookie-choice')}catch(e){}
const cb=$('cookie');if(!ck)cb.classList.add('show');
cb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;try{localStorage.setItem('dfy-cookie-choice',v)}catch(x){}
 if(window.gtag)gtag('consent','update',{analytics_storage:v==='accepted'?'granted':'denied'});cb.classList.remove('show')});

// visit counts for the private dashboard: page and where they came from only, no cookies and nothing about the person
window.DFY_DASH=window.DFY_DASH||'https://dashboard.designifybim.workers.dev';
let noCount=false;try{noCount=localStorage.getItem('dfy-cookie-choice')==='declined'}catch(e){}
if(!noCount&&!navigator.webdriver){const tell=o=>fetch(window.DFY_DASH+'/api/visit',{method:'POST',keepalive:true,body:JSON.stringify(o)}).catch(()=>{});
 let first=true;try{first=new URL(document.referrer).hostname!==location.hostname}catch(e){}
 tell({p:location.pathname,r:document.referrer,first});
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('a[href*="wa.me"]'))tell({e:'whatsapp'})})}

// pause hero animations when scrolled away
const hero=document.querySelector('.hero');
if(hero&&'IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(e=>hero.classList.toggle('off',!e.isIntersecting))).observe(hero)}
})();
// Discourage casual saving of images: no right-click menu or dragging on images
document.addEventListener('contextmenu',e=>{if(e.target instanceof Element&&e.target.closest('img,.shot,.ab-img,.vp,.lb-fig,.wmi'))e.preventDefault()});
document.addEventListener('dragstart',e=>{if(e.target instanceof Element&&e.target.closest('img'))e.preventDefault()});
