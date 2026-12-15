/* HMO yield map: touch and mobile layer. Sits on top of hmo-map.js and only talks to it
   through the form fields, the eh:calc / eh:town events and window.EH. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var EH = window.EH; if (!EH) return;
  var root = document.querySelector('.hmo-wrap'); if (!root) return;
  var phone = window.matchMedia('(max-width: 700px)');
  function fire(el) { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* 1. How it's worked out: the method folds into the calculator on phones */
  var csub = root.querySelector('.eh-csub');
  if (csub) {
    var how = document.createElement('details'); how.className = 'eh-how';
    how.innerHTML = '<summary>How it is worked out</summary><p>Gross rent, less running costs, divided by the local yield, gives an indicative value. It is the same income method a commercial valuer uses for larger HMOs.</p>';
    csub.insertAdjacentElement('afterend', how);
  }

  /* 2a. Town search instead of a 93-line dropdown */
  var sel = $('ehTown');
  var tw = document.createElement('div'); tw.className = 'eh-ta';
  tw.innerHTML = '<input id="ehTownQ" type="text" autocomplete="off" spellcheck="false" placeholder="Type your town" aria-label="Town or city" role="combobox" aria-expanded="false" aria-controls="ehTownL" /><ul id="ehTownL" role="listbox"></ul>';
  sel.insertAdjacentElement('afterend', tw); sel.classList.add('eh-native');
  var lab = root.querySelector('label[for="ehTown"]'); if (lab) lab.setAttribute('for', 'ehTownQ');
  var q = $('ehTownQ'), list = $('ehTownL'), opts = [], hi = -1;
  function label(t) { var r = EH.byTown[t]; return r ? r.town : t; }
  q.value = label(sel.value);
  function draw() {
    var s = q.value.trim().toLowerCase();
    var m = EH.rows.filter(function (r) { return !s || r.town.toLowerCase().indexOf(s) > -1 || r.region.toLowerCase().indexOf(s) > -1; })
      .sort(function (a, b) { var ai = a.town.toLowerCase().indexOf(s), bi = b.town.toLowerCase().indexOf(s); return (ai === 0 ? 0 : 1) - (bi === 0 ? 0 : 1) || a.town.localeCompare(b.town); })
      .slice(0, 8);
    opts = m; hi = m.length ? 0 : -1;
    list.innerHTML = m.length ? m.map(function (r, i) { return '<li role="option" data-t="' + esc(r.town) + '"' + (i === hi ? ' class="on"' : '') + '><b>' + esc(r.town) + '</b><span>' + esc(r.region) + '</span><em>' + EH.pct(r.lo) + ' to ' + EH.pct(r.hi) + '</em></li>'; }).join('') : '<li class="none">No town found. Try a nearby city.</li>';
    tw.classList.add('open'); q.setAttribute('aria-expanded', 'true');
  }
  function choose(t) { sel.value = t; fire(sel); q.value = label(t); close(); q.blur(); }
  function close() { tw.classList.remove('open'); q.setAttribute('aria-expanded', 'false'); }
  q.addEventListener('focus', function () { q.select(); draw(); });
  q.addEventListener('input', draw);
  q.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!opts.length) return; hi = (hi + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length; Array.prototype.forEach.call(list.children, function (li, i) { li.classList.toggle('on', i === hi); }); }
    if (e.key === 'Enter' && opts[hi]) { e.preventDefault(); choose(opts[hi].town); }
    if (e.key === 'Escape') { q.value = label(sel.value); close(); }
  });
  list.addEventListener('mousedown', function (e) { var li = e.target.closest('li[data-t]'); if (li) { e.preventDefault(); choose(li.getAttribute('data-t')); } });
  q.addEventListener('blur', function () { setTimeout(function () { if (!tw.contains(document.activeElement)) { q.value = label(sel.value); close(); } }, 120); });

  /* 2b. Stepper for rooms */
  var rooms = $('ehRooms');
  var st = document.createElement('div'); st.className = 'eh-stp';
  rooms.parentNode.insertBefore(st, rooms);
  st.innerHTML = '<button type="button" aria-label="One room fewer">&minus;</button>'; st.appendChild(rooms);
  st.insertAdjacentHTML('beforeend', '<button type="button" aria-label="One room more">+</button>');
  var sb = st.querySelectorAll('button');
  sb[0].addEventListener('click', function () { rooms.value = Math.max(1, (parseInt(rooms.value, 10) || 1) - 1); fire(rooms); });
  sb[1].addEventListener('click', function () { rooms.value = Math.min(30, (parseInt(rooms.value, 10) || 0) + 1); fire(rooms); });

  /* 2c. Sliders for rent and running costs, kept in step with the boxes */
  function slider(id, min, max, step) {
    var inp = $(id), r = document.createElement('input');
    r.type = 'range'; r.min = min; r.max = max; r.step = step; r.className = 'eh-range'; r.setAttribute('aria-label', inp.closest('.eh-field').querySelector('label').textContent.trim());
    inp.closest('.eh-field').appendChild(r);
    var paint = function () { var v = Math.min(max, Math.max(min, parseFloat(inp.value) || 0)); r.value = v; r.style.setProperty('--f', ((v - min) / (max - min) * 100) + '%'); };
    r.addEventListener('input', function () { inp.value = r.value; fire(inp); r.style.setProperty('--f', ((r.value - min) / (max - min) * 100) + '%'); });
    inp.addEventListener('input', paint); paint();
  }
  slider('ehRent', 300, 1200, 10);
  slider('ehCosts', 5, 50, 1);

  /* 2d. Tap buttons for rent and costs: nothing changes unless a button is tapped on purpose */
  function stepper(id, by, min, max) {
    var inp = $(id), box = inp.closest('.eh-inwrap');
    var s = document.createElement('div'); s.className = 'eh-stp eh-stp-w';
    box.parentNode.insertBefore(s, box);
    s.innerHTML = '<button type="button" aria-label="Less">&minus;</button>'; s.appendChild(box);
    s.insertAdjacentHTML('beforeend', '<button type="button" aria-label="More">+</button>');
    var b = s.querySelectorAll('button');
    function nudge(d) { var v = (parseFloat(inp.value) || 0) + d; v = Math.min(max, Math.max(min, Math.round(v / by) * by)); inp.value = v; fire(inp); }
    b[0].addEventListener('click', function () { nudge(-by); });
    b[1].addEventListener('click', function () { nudge(by); });
  }
  stepper('ehRent', 25, 0, 5000);
  stepper('ehCosts', 1, 0, 80);

  /* 4. Range picture: mid-point large, conservative to upper on one bar */
  var vals = root.querySelector('.eh-vals');
  var viz = document.createElement('div'); viz.className = 'eh-viz';
  viz.innerHTML = '<p class="eh-viz-l">Mid-point value</p><p class="eh-viz-n" id="ehVizMid">£0</p><div class="eh-viz-bar"><i></i><b></b></div><div class="eh-viz-ends"><span><small>Conservative</small><em id="ehVizLo">£0</em></span><span><small>Upper</small><em id="ehVizHi">£0</em></span></div>';
  vals.insertAdjacentElement('beforebegin', viz);

  var last = null;
  document.addEventListener('eh:calc', function (e) {
    var d = last = e.detail;
    $('ehVizMid').textContent = EH.money(d.vMid);
    $('ehVizLo').textContent = EH.money(d.vHi);
    $('ehVizHi').textContent = EH.money(d.vLo);
    var span = Math.max(1, d.vLo - d.vHi), p = (d.vMid - d.vHi) / span * 100;
    viz.querySelector('b').style.left = p + '%';
    if (document.activeElement !== q) q.value = label(d.town);
  });
  fire(rooms);

  /* 5. Map or list on phones, and region chips on one swipeable row */
  var ms = $('yieldmap'), grid = ms.querySelector('.eh-mapgrid');
  var tg = document.createElement('div'); tg.className = 'eh-view'; tg.setAttribute('role', 'tablist');
  tg.innerHTML = '<button type="button" role="tab" data-v="map" aria-selected="true" class="on">Map</button><button type="button" role="tab" data-v="list" aria-selected="false">List</button>';
  grid.insertAdjacentElement('beforebegin', tg);
  ms.classList.add('v-map');
  tg.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var v = b.getAttribute('data-v');
    ms.classList.toggle('v-map', v === 'map'); ms.classList.toggle('v-list', v === 'list');
    Array.prototype.forEach.call(tg.children, function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
    window.dispatchEvent(new Event('resize'));
  });

  /* 6. Tap a town on the map: a card slides up */
  var sheet = document.createElement('div'); sheet.className = 'eh-sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'false');
  sheet.innerHTML = '<div class="eh-sheet-in"><button type="button" class="eh-sheet-x" aria-label="Close">&times;</button><p class="eh-sheet-r" id="ehShR"></p><p class="eh-sheet-t" id="ehShT"></p><div class="eh-sheet-y"><span>Yield range <b id="ehShY"></b></span><span class="eh-pill" id="ehShM"></span></div><button type="button" class="eh-sheet-go" id="ehShGo">Value my HMO here <span aria-hidden="true">&rarr;</span></button></div>';
  document.body.appendChild(sheet);
  var cur = null;
  function closeSheet() { sheet.classList.remove('on'); }
  sheet.querySelector('.eh-sheet-x').addEventListener('click', closeSheet);
  $('ehShGo').addEventListener('click', function () { if (cur) { q.value = cur.town; EH.pickTown(cur.town); } closeSheet(); });
  document.addEventListener('eh:town', function (e) {
    var r = cur = e.detail, b = EH.band(r.mid);
    $('ehShR').textContent = r.region; $('ehShT').textContent = r.town;
    $('ehShY').textContent = EH.pct(r.lo) + ' to ' + EH.pct(r.hi);
    var m = $('ehShM'); m.textContent = 'Mid ' + EH.pct(r.mid); m.style.background = b.col; m.style.color = (b.col === '#108257' || b.col === '#0A5A3C') ? '#fff' : '#0A2A1C';
    sheet.classList.add('on');
  });
  document.addEventListener('click', function (e) { if (sheet.classList.contains('on') && !sheet.contains(e.target) && !e.target.closest('.eh-hit,.eh-dotc')) closeSheet(); });

  /* 7. List: top 10 first, then show all */
  var tbox = ms.querySelector('.eh-tablebox');
  var more = document.createElement('button'); more.type = 'button'; more.className = 'eh-showall';
  tbox.appendChild(more);
  function moreLabel() { var n = tbox.querySelectorAll('tbody tr').length; more.textContent = tbox.classList.contains('all') ? 'Show top 10' : 'Show all ' + n + ' towns'; more.hidden = n <= 10; }
  more.addEventListener('click', function () { tbox.classList.toggle('all'); moreLabel(); });
  new MutationObserver(moreLabel).observe(tbox.querySelector('tbody'), { childList: true });
  $('ehSearch').addEventListener('input', function () { tbox.classList.toggle('all', !!this.value.trim()); moreLabel(); });
  moreLabel();

  /* 8. Email me this valuation */
  var res = root.querySelector('.eh-results');
  var em = document.createElement('div'); em.className = 'eh-email';
  em.innerHTML = '<button type="button" class="eh-email-open">Email me this valuation</button>' +
    '<form class="eh-email-f" novalidate hidden><p class="eh-email-h">We will email you these figures, and Jamie or a broker may follow up about the deal.</p>' +
    '<div class="eh-email-row"><input name="name" autocomplete="name" placeholder="Your name" aria-label="Your name" required /><input name="email" type="email" autocomplete="email" placeholder="Email address" aria-label="Email address" required /></div>' +
    '<div class="hp" aria-hidden="true"><input name="company_website" tabindex="-1" autocomplete="off" /></div>' +
    '<button type="submit">Send it to me</button><p class="eh-email-s" role="status"></p>' +
    '<p class="eh-email-p">We use your details to send the figures and to follow up about your deal. <a href="/privacy-policy">Privacy notice</a></p></form>';
  res.appendChild(em);
  var ef = em.querySelector('form'), es = em.querySelector('.eh-email-s');
  em.querySelector('.eh-email-open').addEventListener('click', function () { ef.hidden = false; this.hidden = true; ef.querySelector('input').focus(); });
  ef.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(ef), d = last || {};
    if (!fd.get('name') || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(fd.get('email') || ''))) { es.textContent = 'Please add your name and a valid email.'; return; }
    var desc = 'HMO yield map valuation. Town: ' + d.town + ' (' + EH.pct(d.lo) + ' to ' + EH.pct(d.hi) + '). Rooms: ' + d.rooms + ', rent per room ' + EH.money(d.rent) + ' a month, running costs ' + d.costs + '%. Net rent ' + EH.money(d.net) + ' a year. Indicative value ' + EH.money(d.vHi) + ' to ' + EH.money(d.vLo) + ', mid-point ' + EH.money(d.vMid) + '.';
    var btn = ef.querySelector('button[type=submit]'); btn.disabled = true; es.textContent = 'Sending...';
    fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ form: 'HMO yield map valuation', name: fd.get('name'), email: fd.get('email'), financeType: 'HMO mortgages', description: desc, page: location.pathname, source: 'hmo-yield-map', company_website: fd.get('company_website') }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) throw new Error(j.error || 'failed'); try { sessionStorage.setItem('eh_prefill', JSON.stringify({ name: String(fd.get('name') || ''), email: String(fd.get('email') || ''), desc: desc.slice(0, 1000) })); } catch (x) {} ef.innerHTML = '<p class="eh-email-done"><b>Sent.</b> Check your inbox for your figures. Want to talk it through? <a href="https://wa.me/447450343757">WhatsApp us</a>.</p><div class="next-deal"><p><b>Ready to move on this one?</b> Fill in our full deal form. Your details are already filled in.</p><a href="/contact?from=hmo-map&amp;type=hmo-mortgages">Complete the full deal form &rarr;</a></div>'; })
      .catch(function () { btn.disabled = false; es.textContent = 'That did not send. Please try again or call 0161 938 8146.'; });
  });
})();
