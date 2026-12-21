/* Project request form on the contact page: four short steps, with questions that follow the services picked */
(() => {
const form = document.getElementById('qform');
if (!form) return;
const esc = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tile = (n, cls = '') => `<img class="${cls}" src="assets/v2/img/t/${n}.webp" alt="" width="60" height="60">`;
const store = { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} }, del: k => { try { sessionStorage.removeItem(k); } catch (e) {} } };

/* ---------- the questions ---------- */
const GROUPS = [
  ['Brand and design', [
    ['Brand identity', 'layer-group-g', 'Logo, colours and fonts that all match'],
    ['Marketing design', 'file-image-b', 'Flyers, posters and promo graphics'],
    ['Social media graphics', 'mobile-screen-button-p', 'Branded posts and stories'],
    ['Motion graphics', 'film-p', 'Short animated posts and promos']]],
  ['Business essentials', [
    ['Business collateral', 'address-card-p', 'Business cards, menus and price lists'],
    ['Packaging and mockups', 'box-b', 'See your product before it’s made']]],
  ['Web and digital', [
    ['Website setup', 'laptop-g', 'One page, a full site or an online store'],
    ['Digital business setup', 'gears-b', 'Booking tools and online forms'],
    ['Business dashboards', 'chart-line-b', 'Sales, bookings and stock in one view']]],
  ['Content and social', [
    ['Content calendar', 'calendar-days-b', 'A monthly plan of what to post'],
    ['Page setup', 'hashtag-p', 'Your pages set up and branded'],
    ['Page management', 'clipboard-check-g', 'Posting and page upkeep every month'],
    ['Campaign planning', 'bullhorn-g', 'Launches, sales and seasonal pushes']]]];
const ICON = Object.fromEntries(GROUPS.flatMap(g => g[1].map(s => [s[0], s[1]])));
const KINDS = [['One-off project', 'pen-nib-g'], ['Monthly design support', 'calendar-days-b'], ['Custom package', 'cube-p'], ['Not sure yet', 'comment-dots-g']];
const PAGES = ['Instagram', 'Facebook', 'TikTok', 'WhatsApp Business'];
const ASK = {
  'Brand identity': [['What should it include?', 'many', ['Logo', 'Colours', 'Fonts', 'Brand guide', 'Not sure']], ['Where are you starting from?', 'one', ['Starting fresh', 'Refreshing my logo', 'Keeping my logo']], ['Exact name for the logo', 'text'], ['Slogan, if you have one', 'text']],
  'Marketing design': [['What is it for?', 'many', ['Sale or promo', 'Event', 'Launch', 'Hiring', 'Something else']], ['How many designs?', 'one', ['1', '2 to 3', '4 or more']], ['Where will people see it?', 'many', ['Instagram and Facebook', 'WhatsApp', 'On paper', 'My website']], ['Is your wording ready?', 'one', ['Yes', 'Partly', 'I need help']]],
  'Social media graphics': [['Which pages?', 'many', PAGES], ['How many posts?', 'one', ['1', '2 to 4', '5-post pack', 'More than 5']], ['What kind?', 'many', ['Posts', 'Stories', 'Carousels', 'Profile picture', 'Banner']]],
  'Motion graphics': [['What is it for?', 'many', ['Promo', 'Launch', 'Logo animation', 'Event', 'Something else']], ['How long?', 'one', ['Under 15 seconds', '15 to 30 seconds', 'Over 30 seconds', 'Not sure']], ['Where will it go?', 'many', ['Reels or TikTok', 'Stories', 'Feed post', 'My website']]],
  'Business collateral': [['What do you need?', 'many', ['Business cards', 'Letterhead', 'Menu', 'Price list', 'Loyalty cards', 'Presentation']], ['How many names or versions?', 'one', ['1', '2 to 4', '5 or more']], ['Is your wording ready?', 'one', ['Yes', 'Partly', 'I need help']]],
  'Packaging and mockups': [['What is the product?', 'text'], ['What should it show?', 'many', ['Box', 'Bag', 'Label', 'Cup', 'Clothing', 'Something else']], ['Is the design ready?', 'one', ['Yes', 'No, I need it designed']]],
  'Website setup': [['What kind of site?', 'one', ['One page', 'Full website', 'Online store', 'Not sure']], ['What should it do?', 'many', ['Take bookings', 'Take orders', 'Show a menu or prices', 'Show my work', 'WhatsApp button', 'Blog']], ['Do you have a web address?', 'one', ['Yes', 'No', 'Not sure']], ['Are your words and photos ready?', 'one', ['Yes', 'Partly', 'Not yet']], ['Current website, if you have one', 'text']],
  'Digital business setup': [['What do you need set up?', 'many', ['Booking system', 'Order form', 'Enquiry form', 'Not sure']], ['Any tool in mind?', 'one', ['Acuity', 'Fresha', 'Square', 'Help me choose']]],
  'Business dashboards': [['What do you want to track?', 'many', ['Sales', 'Bookings', 'Stock', 'Customers', 'Expenses', 'Social stats']], ['How do you track it now?', 'one', ['On paper', 'In a spreadsheet', 'In an app', 'I don’t yet']]],
  'Content calendar': [['Which pages?', 'many', PAGES], ['How many posts a week?', 'one', ['1 to 2', '3 to 4', '5 or more', 'Help me choose']], ['Do you need the designs too?', 'one', ['Yes', 'No, just the plan']]],
  'Page setup': [['Which pages?', 'many', PAGES], ['Do they exist already?', 'one', ['Yes', 'No', 'Some of them']], ['Links to your pages', 'text']],
  'Page management': [['Which pages?', 'many', PAGES], ['How many posts a week?', 'one', ['1 to 2', '3 to 4', '5 or more', 'Help me choose']], ['Links to your pages', 'text']],
  'Campaign planning': [['What is the campaign?', 'one', ['Launch', 'Sale', 'Holiday or season', 'Event', 'Something else']], ['When does it start?', 'date']]
};
const STEPS = [
  ['Services', 'wand-magic-sparkles-g', 'What can I make for you?', 'Pick as many as you like.'],
  ['Project', 'lightbulb-b', 'Tell me about the project', 'The more I know, the closer the first draft.'],
  ['Style', 'palette-p', 'What’s your style?', 'Skip anything you’re not sure about.'],
  ['Details', 'paper-plane-g', 'Last bit, how do I reach you?', 'I’ll reply within 1 to 2 business days.']];
const BUDGET = ['Not sure yet', 'Under $250 BBD', '$250–$500 BBD', '$500–$1,000 BBD', '$1,000–$2,000 BBD', '$2,000+ BBD'];
const TIMING = ['As soon as possible', 'In 2 to 3 weeks', 'In a month or more', 'No rush'];
const ABOUT = ['Prices', 'Monthly packages', 'How long it takes', 'Something else'];

/* ---------- what they have filled in so far ---------- */
const blank = () => ({ step: 0, seen: 0, need: [], kind: 'One-off project', budget: 'Not sure yet' });
let S = blank();
try { const old = JSON.parse(store.get('dfy-form')); if (old && Array.isArray(old.need)) S = Object.assign(blank(), old); } catch (e) {}
const save = () => store.set('dfy-form', JSON.stringify(S));
if (location.hash === '#ask') S.mode = 'ask';
const has = (k, v) => (Array.isArray(S[k]) ? S[k].includes(v) : S[k] === v);

/* ---------- pieces ---------- */
const chips = (name, opts, many) => `<div class="qc">${opts.map(o => `<label><input type="${many ? 'checkbox' : 'radio'}" name="${esc(name)}" value="${esc(o)}"${has(name, o) ? ' checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div>`;
const group = (title, inner, note = '') => `<fieldset class="qg"><legend>${title}${note ? `<small>${note}</small>` : ''}</legend>${inner}</fieldset>`;
const field = (name, label, o = {}) => o.type === 'date' ? `<label class="qi${o.wide ? ' wide' : ''}"><span>${label} <small>optional</small></span><input type="hidden" name="${esc(name)}" value="${esc(S[name])}" data-min="${today()}"><button type="button" class="dpb ${S[name] ? '' : 'no'}" data-dp>${dpText(S[name])}</button></label>` : `<label class="qi${o.wide ? ' wide' : ''}"><span>${label}${o.must ? '' : ' <small>optional</small>'}</span>${o.rows ? `<textarea name="${esc(name)}" rows="${o.rows}" placeholder="${esc(o.ph || '')}">${esc(S[name])}</textarea>` : `<input name="${esc(name)}" type="${o.type || 'text'}"${o.keys ? ` inputmode="${o.keys}"` : ''} enterkeyhint="next" value="${esc(S[name])}" placeholder="${esc(o.ph || '')}"${o.auto ? ` autocomplete="${o.auto}"` : ' autocomplete="off"'}>`}<em class="qe" hidden></em></label>`;
function today() { const t = new Date(); return new Date(t - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); }
const nice = d => { const t = new Date(d + 'T12:00'); return isNaN(t) ? '' : t.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }); };

const VIEW = [
  () => GROUPS.map(g => `<fieldset class="qg"><legend>${g[0]}</legend><div class="qs">${g[1].map(s => `<label><input type="checkbox" name="need" value="${s[0]}"${has('need', s[0]) ? ' checked' : ''}>${tile(s[1])}<span><b>${s[0]}</b><small>${s[2]}</small></span><i></i></label>`).join('')}</div></fieldset>`).join('') +
    group('Is it one project or ongoing?', `<div class="qk">${KINDS.map(k => `<label><input type="radio" name="kind" value="${k[0]}"${has('kind', k[0]) ? ' checked' : ''}>${tile(k[1])}<b>${k[0]}</b></label>`).join('')}</div>`),
  () => `<div class="qf2">${field('details', 'What do you want me to make?', { must: 1, wide: 1, rows: 5, ph: 'Example: I’m opening a bakery in March and need a logo, a menu and posts for launch week.' })}</div>` +
    S.need.map(n => `<section class="qn"><h4>${tile(ICON[n])}${n}</h4>${(ASK[n] || []).map((q, i) => { const key = n + '|' + i; return q[1] === 'text' || q[1] === 'date' ? `<div class="qf2">${field(key, q[0], { wide: 1, type: q[1], must: 1 })}</div>` : group(q[0], chips(key, q[2], q[1] === 'many'), q[1] === 'many' ? 'Pick any' : ''); }).join('')}</section>`).join(''),
  () => `<div class="qf2">${field('about', 'What does your business do?', { wide: 1, rows: 2, ph: 'Example: Home bakery doing custom cakes and dessert boxes' })}${field('customers', 'Who are your customers?', { wide: 1, ph: 'Example: Young families' })}</div>` +
    group('How should it feel?', chips('feel', ['Clean and simple', 'Bold', 'Elegant', 'Playful', 'Modern', 'Luxury', 'Warm', 'Natural'], true), 'Pick any') +
    `<div class="qf2">${field('likes', 'Colours you love')}${field('avoid', 'Colours to avoid')}</div>` +
    group('What do you have already?', chips('have', ['Logo', 'Brand colours', 'Photos', 'Wording', 'Nothing yet'], true), 'Pick any') +
    `<div class="qf2">${field('links', 'Links to your page, or designs you like', { wide: 1, rows: 3, ph: 'Paste links here' })}</div>`,
  () => group('When do you need it?', chips('timing', TIMING)) +
    `<div class="qf2">${field('start', 'Preferred start date', { type: 'date' })}${field('ready', 'Must be ready by', { type: 'date' })}</div>` +
    group('What’s your budget?', chips('budget', BUDGET)) +
    `<div class="qf2">${field('name', 'Your name', { must: 1, auto: 'name' })}${field('business', 'Business or brand name', { auto: 'organization' })}${field('email', 'Email', { must: 1, type: 'email', keys: 'email', auto: 'email' })}${field('phone', 'Phone or WhatsApp', { type: 'tel', keys: 'tel', auto: 'tel' })}</div>` +
    group('Best way to reach you', chips('reach', ['WhatsApp', 'Email', 'Phone call'])) +
    group('How did you find me?', chips('found', ['Instagram', 'Facebook', 'Google', 'A friend', 'Saw my work', 'Somewhere else'])) +
    `<div class="qsum in"></div>`];

/* ---------- start a project, or just ask a question ---------- */
const mode = document.querySelector('.qmode'), grid = form.closest('.cgrid');
function modes() {
  if (grid) grid.classList.toggle('ask', S.mode === 'ask');
  if (!mode) return;
  mode.hidden = false;
  mode.innerHTML = [['', 'pen-nib-g', 'Start a project', 'Tell me about the work you need'], ['ask', 'comment-dots-p', 'Ask a question', 'Prices, timing or anything else']].map(([m, i, t, d]) => `<button type="button" data-mode="${m}" aria-pressed="${(S.mode || '') === m}">${tile(i)}<span><b>${t}</b><small>${d}</small></span></button>`).join('');
}
if (mode) mode.addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (!b || (S.mode || '') === b.dataset.mode) return; S.mode = b.dataset.mode; draw(true); });
addEventListener('hashchange', () => { if (location.hash === '#ask' && S.mode !== 'ask') { S.mode = 'ask'; draw(); } });
const head = (h, p, t) => `<div class="qh"><img class="qa" src="assets/v2/img/ariel-head.webp" alt="Ariel from Designify" width="110" height="110"><div class="qb"><h2 tabindex="-1">${h}</h2><p>${p}</p>${tile(t, 'qbt')}</div></div>`;
function drawAsk() {
  form.innerHTML = `<div class="qtop">${head('Got a question?', 'Ask me anything. I’ll reply within 1 to 2 business days.', 'comment-dots-p')}</div>
    <div class="qbody">${group('What’s it about?', chips('askAbout', ABOUT))}<div class="qf2">${field('ask', 'Your question', { must: 1, wide: 1, rows: 5, ph: 'Example: Do you design logos for food trucks?' })}${field('name', 'Your name', { must: 1, auto: 'name' })}${field('email', 'Email', { must: 1, type: 'email', keys: 'email', auto: 'email' })}${field('phone', 'Phone or WhatsApp', { type: 'tel', keys: 'tel', auto: 'tel' })}</div>${group('Best way to reach you', chips('reach', ['WhatsApp', 'Email', 'Phone call']))}</div>
    <div class="qnav"><p class="qer" role="alert" hidden></p><span></span><button type="submit" class="cta">Send my question</button></div>`;
}

/* ---------- drawing ---------- */
function summary() {
  const pk = store.get('dfy-mix'), row = (l, v) => (v ? `<div><dt>${l}</dt><dd>${esc(v)}</dd></div>` : '');
  const html = `<h3>Your project so far</h3>${S.need.length ? `<ul>${S.need.map(n => `<li>${tile(ICON[n])}${n}</li>`).join('')}</ul>` : '<p>Pick a service and it shows up here.</p>'}<dl>${row('Type', S.need.length && S.kind)}${row('Style', (S.feel || []).join(', '))}${row('Timing', S.timing)}${row('Ready by', S.ready && nice(S.ready))}${row('Budget', S.need.length && S.budget)}${row('Your package', pk)}</dl>`;
  document.querySelectorAll('.qsum').forEach(el => { el.innerHTML = html; });
}
function draw(move) {
  modes();
  if (S.mode === 'ask') drawAsk(); else draw1();
  summary(); save();
  if (move) { form.querySelector('h2').focus({ preventScroll: true }); const y = form.getBoundingClientRect().top; const gap = innerWidth <= 700 ? 84 : 110; if (y < gap - 20 || y > innerHeight * .5) scrollTo({ top: scrollY + y - gap, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
}
function draw1() {
  const n = S.step, s = STEPS[n];
  form.innerHTML = `<div class="qtop"><ol class="qst">${STEPS.map((x, i) => `<li class="${i === n ? 'on' : i < n ? 'past' : ''}"><button type="button" data-go="${i}"${i > S.seen ? ' disabled' : ''}${i === n ? ' aria-current="step"' : ''}>${tile(x[1])}<span>${x[0]}</span></button></li>`).join('')}</ol>
    <div class="qh"><img class="qa" src="assets/v2/img/ariel-head.webp" alt="Ariel from Designify" width="110" height="110"><div class="qb"><h2 tabindex="-1">${s[2]}</h2><p>${s[3]}</p>${tile(s[1], 'qbt')}</div></div></div>
    <div class="qbody">${VIEW[n]()}</div>
    <div class="qnav"><p class="qer" role="alert" hidden></p>${n ? '<button type="button" class="btn line" data-back>Back</button>' : '<span></span>'}<button type="submit" class="cta">${n === 3 ? 'Send my request' : 'Next'}</button></div>`;
}
function fail(name, text) {
  const el = name && form.querySelector(`[name="${name}"]`), box = el && el.closest('.qi');
  if (box) { const e = box.querySelector('.qe'); e.textContent = text; e.hidden = false; box.classList.add('bad'); el.setAttribute('aria-invalid', 'true'); el.focus(); }
  else { const e = form.querySelector('.qer'); e.textContent = text; e.hidden = false; }
  return false;
}
const clear = () => { form.querySelectorAll('.qe,.qer').forEach(e => { e.hidden = true; }); form.querySelectorAll('.bad').forEach(e => e.classList.remove('bad')); };
const reachable = () => {
  if (!(S.name || '').trim()) return fail('name', 'Add your name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((S.email || '').trim())) return fail('email', 'Check your email address.');
  if (['WhatsApp', 'Phone call'].includes(S.reach) && (S.phone || '').replace(/\D/g, '').length < 7) return fail('phone', 'Add your number so I can reach you there.');
  return true;
};
function checkAsk() {
  clear();
  if (!(S.ask || '').trim()) return fail('ask', 'Type your question. One sentence is fine.');
  return reachable();
}
function check(n) {
  clear();
  if (n === 0 && !S.need.length) return fail('', 'Pick at least one service so I know what you need.');
  if (n === 1 && !(S.details || '').trim()) return fail('details', 'Tell me a little about it. One sentence is fine.');
  if (n === 3) return reachable();
  return true;
}

/* ---------- typing and tapping ---------- */
form.addEventListener('input', e => {
  const t = e.target; if (!t.name) return;
  if (t.type === 'checkbox') { const l = Array.isArray(S[t.name]) ? S[t.name].slice() : []; S[t.name] = t.checked ? l.concat(t.value) : l.filter(v => v !== t.value); } else S[t.name] = t.value;
  const box = t.closest('.bad'); if (box) { box.classList.remove('bad'); box.querySelector('.qe').hidden = true; t.removeAttribute('aria-invalid'); }
  if (t.name === 'need') form.querySelector('.qer').hidden = true;
  summary(); save();
});
form.addEventListener('click', e => {
  const go = e.target.closest('[data-go]'), back = e.target.closest('[data-back]');
  if (back) { S.step--; draw(true); }
  if (go) { const n = +go.dataset.go; if (n === S.step) return; if (n > S.step) for (let i = S.step; i < n; i++) if (!check(i)) return; S.step = n; draw(true); }
});
form.addEventListener('submit', e => {
  e.preventDefault();
  if (S.mode === 'ask') { if (checkAsk()) sendAsk(); return; }
  if (!check(S.step)) return;
  if (S.step < 3) { S.step++; S.seen = Math.max(S.seen, S.step); return draw(true); }
  if (!S.need.length) { S.step = 0; draw(true); return check(0); }
  if (!(S.details || '').trim()) { S.step = 1; draw(true); return check(1); }
  send();
});

/* ---------- sending ---------- */
function answers() {
  const t = k => (Array.isArray(S[k]) ? S[k].join(', ') : S[k] || '').trim(), out = [];
  const add = (k, v) => { if (v) out.push([k, v]); };
  add('name', t('name')); add('business', t('business') || 'Not given'); add('email', t('email')); add('phone_whatsapp', t('phone') || 'Not given'); add('best_way_to_reach', t('reach'));
  add('services', t('need')); add('type', t('kind')); add('budget', t('budget')); add('timing', t('timing')); add('start_date', t('start') || 'Not given'); add('ready_by', t('ready')); add('details', t('details'));
  S.need.forEach(n => add(n.toLowerCase().replace(/ /g, '_'), (ASK[n] || []).map((q, i) => { const v = t(n + '|' + i); return v && q[0].replace(/\?$/, '') + ': ' + v; }).filter(Boolean).join(' | ')));
  add('what_the_business_does', t('about')); add('customers', t('customers')); add('style', t('feel')); add('colours_they_love', t('likes')); add('colours_to_avoid', t('avoid')); add('already_has', t('have')); add('links', t('links')); add('found_designify_through', t('found')); add('custom_package', store.get('dfy-mix'));
  return out;
}
function send() {
  const fd = new FormData(), btn = form.querySelector('.qnav .cta'), first = S.name.trim().split(/\s+/)[0];
  fd.append('_subject', 'New project request: ' + (S.business || S.name)); fd.append('_captcha', 'false'); fd.append('_template', 'table');
  answers().forEach(([k, v]) => fd.append(k, v));
  btn.disabled = true; btn.textContent = 'Sending...';
  const jobs = [window.dfySend(fd)], dash = window.DFY_DASH;
  if (dash) jobs.push(fetch(dash + '/api/booking', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(answers())) }).then(r => { if (!r.ok) throw new Error('dashboard'); }));
  Promise.any(jobs).then(() => {
    store.del('dfy-form'); S = blank();
    form.innerHTML = `<div class="qdone"><div class="qh"><img class="qa" src="assets/v2/img/ariel-head.webp" alt="Ariel from Designify" width="110" height="110"><div class="qb"><h2 tabindex="-1">Thank you, ${esc(first)}!</h2><p>Your request is in. I’ll get back to you within 1 to 2 business days.</p>${tile('circle-check-g', 'qbt')}</div></div><div class="acts"><a class="cta" href="portfolio">See my work</a><button type="button" class="btn line" data-again>Send another request</button></div></div>`;
    form.querySelector('[data-again]').addEventListener('click', () => draw(true)); summary();
    form.querySelector('h2').focus({ preventScroll: true }); form.scrollIntoView({ block: 'center' });
  }).catch(() => { btn.disabled = false; btn.textContent = 'Send my request'; fail('', 'That did not send. Your answers are still here, so please try again, or message me on WhatsApp.'); });
}
function sendAsk() {
  const t = k => (S[k] || '').trim(), btn = form.querySelector('.qnav .cta'), first = t('name').split(/\s+/)[0], fd = new FormData();
  const mail = [['name', t('name')], ['email', t('email')], ['phone_whatsapp', t('phone') || 'Not given'], ['best_way_to_reach', t('reach')], ['about', t('askAbout')], ['question', t('ask')]];
  fd.append('_subject', 'New question from ' + t('name')); fd.append('_captcha', 'false'); fd.append('_template', 'table');
  mail.forEach(([k, v]) => { if (v) fd.append(k, v); });
  const dash = { name: t('name'), email: t('email'), phone_whatsapp: t('phone'), best_way_to_reach: t('reach'), services: 'General question', type: 'General question', details: t('ask') };
  if (t('askAbout')) dash.general_question = 'About: ' + t('askAbout');
  btn.disabled = true; btn.textContent = 'Sending...';
  const jobs = [window.dfySend(fd)];
  if (window.DFY_DASH) jobs.push(fetch(window.DFY_DASH + '/api/booking', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dash) }).then(r => { if (!r.ok) throw new Error('dashboard'); }));
  Promise.any(jobs).then(() => {
    S.ask = ''; S.askAbout = ''; save();
    form.innerHTML = `<div class="qdone">${head('Thanks, ' + esc(first) + '!', 'Your question is in. I’ll get back to you within 1 to 2 business days.', 'circle-check-g')}<div class="acts"><a class="cta" href="portfolio">See my work</a><button type="button" class="btn line" data-again>Ask something else</button></div></div>`;
    form.querySelector('[data-again]').addEventListener('click', () => draw(true));
    form.querySelector('h2').focus({ preventScroll: true }); form.scrollIntoView({ block: 'center' });
  }).catch(() => { btn.disabled = false; btn.textContent = 'Send my question'; fail('', 'That did not send. Your message is still here, so please try again, or message me on WhatsApp.'); });
}
/* on phones the floating WhatsApp button steps aside while the form is on screen */
if ('IntersectionObserver' in window) new IntersectionObserver(e => document.body.classList.toggle('q-on', e[0].isIntersecting), { rootMargin: '-45% 0px 0px 0px' }).observe(form);
draw();
})();
