/* Designify date picker: opens from any button marked data-dp and fills the hidden box before it */
(function () {
  var MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var box, btn, inp, year, month, cur, months;
  var two = function (n) { return (n < 10 ? '0' : '') + n; };
  var iso = function (d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); };
  var day = function (s) { var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return p ? new Date(+p[1], p[2] - 1, +p[3], 12) : null; };
  var arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  window.dpText = function (s) { var d = day(s); return d ? DN[(d.getDay() + 6) % 7].slice(0, 3) + ' ' + d.getDate() + ' ' + MN[d.getMonth()].slice(0, 3) + ' ' + d.getFullYear() : 'Choose a date'; };

  function draw(focus) {
    var sel = inp.value, min = inp.getAttribute('data-min') || '', now = iso(new Date()), g = '', i, d, s;
    if (months) for (i = 0; i < 12; i++) g += '<button type="button" data-m="' + i + '" class="' + (sel.slice(0, 7) === year + '-' + two(i + 1) ? 'on' : '') + '"' + (year + '-' + two(i + 1) < min.slice(0, 7) ? ' disabled' : '') + '>' + MN[i].slice(0, 3) + '</button>';
    else {
      d = new Date(year, month, 1, 12); d.setDate(1 - (d.getDay() + 6) % 7);
      var rows = Math.ceil(((new Date(year, month, 1).getDay() + 6) % 7 + new Date(year, month + 1, 0).getDate()) / 7) * 7;
      for (i = 0; i < rows; i++) { s = iso(d); g += '<button type="button" data-d="' + s + '" tabindex="' + (s === cur ? 0 : -1) + '" aria-label="' + DN[(d.getDay() + 6) % 7] + ' ' + d.getDate() + ' ' + MN[d.getMonth()] + ' ' + d.getFullYear() + '"' + (s === sel ? ' aria-pressed="true"' : '') + ' class="' + (d.getMonth() !== month ? 'out ' : '') + (s === now ? 'now ' : '') + (s === sel ? 'on' : '') + '"' + (s < min ? ' disabled' : '') + '>' + d.getDate() + '</button>'; d.setDate(d.getDate() + 1); }
    }
    box.querySelector('.dp-t').innerHTML = (months ? '' : MN[month] + ' ') + '<i>' + year + '</i>' + arrow;
    box.querySelector('.dp-t').setAttribute('aria-expanded', !!months);
    box.querySelector('.dp-w').hidden = months;
    var grid = box.querySelector('.dp-g'); grid.className = 'dp-g' + (months ? ' mo' : ''); grid.innerHTML = g;
    box.querySelector('[data-go="-1"]').disabled = months ? year + '' <= min.slice(0, 4) : year + '-' + two(month + 1) <= min.slice(0, 7);
    box.querySelector('[data-clear]').hidden = !sel || inp.hasAttribute('data-keepdate');
    box.querySelector('[data-today]').hidden = now < min;
    if (focus) { var f = grid.querySelector(months ? '[data-m="' + month + '"]' : '[data-d="' + cur + '"]'); f && f.focus({ preventScroll: true }); }
    place();
  }
  function place() {
    if (!box) return; var c = box.querySelector('.dp-c');
    if (innerWidth <= 700) { c.style.cssText = ''; return; }
    var r = btn.closest('label').getBoundingClientRect(), w = c.offsetWidth, h = c.offsetHeight;
    c.style.left = Math.max(12, Math.min(r.left, innerWidth - w - 12)) + 'px';
    c.style.top = (r.bottom + 8 + h < innerHeight - 8 ? r.bottom + 8 : r.top - 8 - h > 8 ? r.top - 8 - h : Math.max(12, innerHeight - h - 12)) + 'px';
  }
  function shift(n) { var d = new Date(year, month + (months ? n * 12 : n), 1, 12), last; year = d.getFullYear(); month = d.getMonth(); last = new Date(year, month + 1, 0).getDate(); cur = iso(new Date(year, month, Math.min(+cur.slice(8), last), 12)); }
  function set(v) { inp.value = v; btn.textContent = window.dpText(v); btn.classList.toggle('no', !v); var i = inp; close(); ['input', 'change'].forEach(function (t) { i.dispatchEvent(new Event(t, { bubbles: true })); }); }
  function close() { if (!box) return; var b = box, k = btn; box = null; b.classList.remove('in'); setTimeout(function () { b.remove(); }, 200); removeEventListener('scroll', place, true); removeEventListener('resize', place); k && k.isConnected && k.focus({ preventScroll: true }); }
  function open(b) {
    if (box) close();
    btn = b; inp = b.previousElementSibling; months = false;
    var d = day(inp.value) || new Date(), min = inp.getAttribute('data-min'); if (min && iso(d) < min) d = day(min);
    cur = iso(d); year = d.getFullYear(); month = d.getMonth();
    box = document.createElement('div'); box.className = 'dp';
    box.innerHTML = '<div class="dp-bg"></div><div class="dp-c" role="dialog" aria-modal="true" aria-label="Choose a date"><div class="dp-h"><img src="' + (window.DP_ICON || 'assets/v2/img/t/calendar-days-b.webp') + '" alt=""><button type="button" class="dp-t" aria-label="Choose the month"></button><button type="button" class="dp-n" data-go="-1" aria-label="Back">' + arrow + '</button><button type="button" class="dp-n" data-go="1" aria-label="Next">' + arrow + '</button></div><div class="dp-b"><div class="dp-w" aria-hidden="true">' + DN.map(function (n) { return '<span>' + n.slice(0, 2) + '</span>'; }).join('') + '</div><div class="dp-g"></div><div class="dp-f"><button type="button" data-clear>Clear</button><button type="button" data-today>Today</button></div></div></div>';
    document.body.appendChild(box); draw(true); void box.offsetWidth; box.classList.add('in');
    addEventListener('scroll', place, true); addEventListener('resize', place);
    box.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var t = e.target.closest('button');
      if (!t) { if (e.target.className === 'dp-bg') close(); return; }
      if (t.dataset.d) set(t.dataset.d);
      else if (t.dataset.m) { shift(0); month = +t.dataset.m; cur = iso(new Date(year, month, 1, 12)); var mn = inp.getAttribute('data-min'); if (mn && cur < mn) cur = mn; months = false; draw(true); }
      else if (t.dataset.go) { shift(+t.dataset.go); draw(); }
      else if (t.className === 'dp-t') { months = !months; draw(); }
      else if ('clear' in t.dataset) set(''); else if ('today' in t.dataset) set(iso(new Date()));
    });
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-dp]'); if (b) { e.preventDefault(); open(b); } });
  document.addEventListener('keydown', function (e) {
    if (!box) return; var k = e.key;
    if (k === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); return close(); }
    if (k === 'Tab') { var l = [].filter.call(box.querySelectorAll('button:not(:disabled)'), function (b) { return b.tabIndex >= 0 && b.offsetParent; }), i = l.indexOf(document.activeElement); e.preventDefault(); l[(i + (e.shiftKey ? l.length - 1 : 1)) % l.length].focus(); return; }
    var by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[k], at = document.activeElement;
    if (!at || !box.contains(at) || !(at.dataset.d || at.dataset.m)) return;
    if (k === 'PageUp' || k === 'PageDown') { e.preventDefault(); shift(k === 'PageUp' ? -1 : 1); } else if (!by) return; else { e.preventDefault(); if (at.dataset.m) { var n = +at.dataset.m + (Math.abs(by) === 7 ? by / 7 * 3 : by), f = box.querySelector('[data-m="' + n + '"]:not(:disabled)'); return f && f.focus(); } var d = day(cur); d.setDate(d.getDate() + by); cur = iso(d); }
    var m = inp.getAttribute('data-min'); if (m && cur < m) cur = m; d = day(cur); year = d.getFullYear(); month = d.getMonth(); draw(true);
  }, true);
})();
