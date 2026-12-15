/* Edgehill Property Finance site script. No framework, no build step.
   The site navigates app-style (Astro ClientRouter): page parts are set up again after every page swap
   (astro:page-load), while window/document listeners are added once. */
(function () {
  /* the router may run this file again on page swaps: set everything up only once */
  if (window.__ehSite) return; window.__ehSite = true;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EH = window.EH || {};
  var nav, ov, burg, mbar, stm, hmk, pageObservers = [], firstLoad = true;
  function menu(open) {
    if (!ov || !burg) return;
    if (open) $$('a[href^="/"]', ov).forEach(function (a) { prefetch(a.href); });
    if (open) { $$('details', ov).forEach(function (d) { d.open = false; }); var n = $('.ov-nav', ov); if (n) n.scrollTop = 0; fitMenu(); lastH = window.innerHeight; }
    ov.classList.toggle('open', open);
    ov.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('menu-open', open);
    burg.setAttribute('aria-expanded', open);
    burg.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    /* freeze the page behind the menu so a swipe cannot move it or the address bar */
    var b = document.body;
    if (open && !b.dataset.lockY) {
      b.dataset.lockY = String(window.scrollY);
      b.style.position = 'fixed'; b.style.top = -window.scrollY + 'px'; b.style.left = '0'; b.style.right = '0'; b.style.overflow = 'hidden';
    } else if (!open && b.dataset.lockY) {
      var y = parseInt(b.dataset.lockY, 10) || 0; delete b.dataset.lockY;
      b.style.position = ''; b.style.top = ''; b.style.left = ''; b.style.right = ''; b.style.overflow = '';
      var se = document.documentElement.style.scrollBehavior; document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, y); document.documentElement.style.scrollBehavior = se;
    }
  }
  /* the open menu always fits one screen: drop descriptions, then the team row, only if needed */
  function fitMenu() {
    if (!ov) return;
    ov.style.setProperty('--ovh', window.innerHeight + 'px');
    ov.classList.remove('ov-tight', 'ov-tighter');
    var n = $('.ov-nav', ov); if (!n) return;
    var fits = function () { return n.scrollHeight <= n.clientHeight + 1; };
    if (!fits()) ov.classList.add('ov-tight');
    if (!fits()) ov.classList.add('ov-tighter');
    ov.classList.toggle('ov-scroll', !fits());
  }
  var lastH = 0;
  /* opening a section can make the list taller than the screen: allow scrolling only then */
  document.addEventListener('toggle', function (e) { if (ov && e.target.closest && e.target.closest('#ov')) { var n = $('.ov-nav', ov); if (n) ov.classList.toggle('ov-scroll', n.scrollHeight > n.clientHeight + 1); } }, true);
  window.addEventListener('resize', function () {
    if (!ov || !ov.classList.contains('open')) return;
    if (Math.abs(window.innerHeight - lastH) < 2) return; lastH = window.innerHeight; fitMenu();
  });
  document.addEventListener('touchmove', function (e) {
    if (!ov || !ov.classList.contains('open')) return;
    var n = e.target.closest && e.target.closest('.ov-nav');
    if (n && n.scrollHeight > n.clientHeight + 1) { ov.classList.add('ov-scroll'); return; }
    e.preventDefault();
  }, { passive: false });
  function onScroll() {
    var y = window.scrollY;
    if (nav) nav.classList.toggle('sc', y > 30);
    if (mbar) mbar.classList.toggle('on', y > 600);
    if (stm) {
      var r = stm.getBoundingClientRect(), vh = innerHeight;
      var p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      var ws = stm.querySelectorAll('.wd'), n = Math.round(p * ws.length);
      for (var i = 0; i < ws.length; i++) ws[i].classList.toggle('lit', reduce || i < n);
    }
    if (hmk && y < innerHeight && !reduce) hmk.style.translate = '0 ' + y * 0.18 + 'px';
  }
  /* ---------- cookie consent: non-essential OFF until accepted ---------- */
  var KEY = 'eh_consent', ck = $('#ck');
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function put(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function load(src, attrs) { var s = document.createElement('script'); s.src = src; s.async = true; for (var k in attrs || {}) s.setAttribute(k, attrs[k]); document.head.appendChild(s); return s; }
  var loaded = false;
  function enable() {
    if (loaded) return; loaded = true;
    // Trustpilot TrustBox
    if ($('.trustpilot-widget')) load('https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js');
    // Analytics and chat only on the live domain
    var live = location.hostname === EH.liveHost || location.hostname === 'www.' + EH.liveHost;
    if (live && EH.ga4) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date()); gtag('config', EH.ga4, { anonymize_ip: true });
      load('https://www.googletagmanager.com/gtag/js?id=' + EH.ga4);
    }
    if (live && EH.chat) load('https://widgets.leadconnectorhq.com/loader.js', { 'data-resources-url': 'https://widgets.leadconnectorhq.com/chat-widget/loader.js', 'data-widget-id': EH.chat });
  }
  function consentPage() {
  ck = $('#ck');
  var c = get();
  if (c === 'yes') enable(); else if (!c && ck) ck.hidden = false;
  $$('[data-consent]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-consent'); put(v); ck.hidden = true;
      if (v === 'yes') enable(); else if (loaded) location.reload();
    });
  });
  $$('[data-cookie-settings]').forEach(function (b) { b.addEventListener('click', function () { ck.hidden = false; }); });
  }

  function init() {
  /* ---------- intro: remove once played, tap to skip ---------- */
  var intro = firstLoad ? $('#intro') : null, introWait = 0;
  if (!firstLoad) { var oldIntro = $('#intro'); if (oldIntro) oldIntro.remove(); }
  if (intro) {
    if (!document.documentElement.classList.contains('no-intro')) introWait = 850;
    if (document.documentElement.classList.contains('no-intro')) intro.remove();
    else {
      var done = function () { if (intro && intro.parentNode) intro.remove(); };
      intro.addEventListener('animationend', function (e) { if (e.target === intro) done(); });
      intro.addEventListener('click', function () { intro.classList.add('skip-now'); setTimeout(done, 400); });
      setTimeout(done, 1300);
    }
  }

  /* ---------- menu ---------- */
  nav = $('#nav'); ov = $('#ov'); burg = $('#burg');
  if (burg) burg.addEventListener('click', function () { menu(!ov.classList.contains('open')); });
  if (ov) ov.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    /* tapping a page in the menu: leave the menu showing so it can slide away left as the new page slides in */
    var u = new URL(a.href, location.href);
    if (u.origin === location.origin && u.pathname !== location.pathname && !a.target && !a.classList.contains('ov-deal') && document.startViewTransition && !reduce) { window.__fromMenu = 1; return; }
    menu(false);
  });

  /* ---------- scroll: nav, mobile bar, statement, hero mark ---------- */
  mbar = $('#mbar'); stm = $('#stm'); hmk = $('.hmk');
  /* after a page change, put the header straight into its correct state (no fade), so text never shows through it */
  if (nav) { nav.classList.add('nav-now'); requestAnimationFrame(function () { requestAnimationFrame(function () { nav.classList.remove('nav-now'); }); }); }
  if (stm) stm.innerHTML = stm.innerHTML.replace(/(<em>)|(<\/em>)|([^\s<]+)/g, function (m, a, b, w) { return a || b || '<span class="wd">' + w + '</span>'; });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    pageObservers.push(io);
    $$('.rv').forEach(function (el) { io.observe(el); });
  } else { $$('.rv').forEach(function (el) { el.classList.add('on'); }); }

  /* ---------- hero lines: written in word by word, then out (after the intro) ---------- */
  setTimeout(function () {
  var lines = $$('.rot .ln');
  if (lines.length && reduce) lines[0].classList.add('on');
  if (lines.length > 1 && !reduce) {
    var k = 0;
    requestAnimationFrame(function () { requestAnimationFrame(function () { lines[0].classList.add('on'); }); });
    var hold = function (el) { return 2600 + el.querySelectorAll('.wd2').length * 140; };
    var next = function () {
      if (!lines[0].isConnected) return;
      if (document.hidden) { setTimeout(next, 1000); return; }
      var cur = lines[k], n = cur.querySelectorAll('.wd2').length;
      cur.classList.add('out');
      setTimeout(function () {
        cur.classList.remove('on', 'out');
        k = (k + 1) % lines.length;
        lines[k].classList.add('on');
        setTimeout(next, hold(lines[k]));
      }, 550 + n * 70);
    };
    setTimeout(next, hold(lines[0]));
  }

  }, introWait);

  /* ---------- roadmap: stones light up as you scroll ---------- */
  $$('.scrolly').forEach(function (el) {
    var names = JSON.parse(el.getAttribute('data-stages') || '[]');
    var pr = $('.pr', el), sn = $$('.sn', el), halo = $$('.halo', el), steps = $$('.s', el);
    function set(k) {
      var kk = Math.min(k, 6);
      pr.style.strokeDashoffset = 100 - (kk / 6) * 100;
      sn.forEach(function (c, i) { c.classList.toggle('done', i < kk || k === 7); c.classList.toggle('fut', i > kk); c.classList.toggle('act', i === kk && k < 7); });
      halo.forEach(function (h, i) { h.style.display = (i === kk && k < 7 && !reduce) ? '' : 'none'; });
      $('.cn', el).textContent = k === 7 ? 'Completed. Exit planned.' : names[kk];
      $('.ci', el).textContent = kk + 1;
      $('.bar i', el).style.width = ((k === 7 ? 7 : kk + 1) / 7) * 100 + '%';
      steps.forEach(function (s) { s.classList.toggle('on', +s.dataset.i === k); });
    }
    set(0);
    if ('IntersectionObserver' in window) {
      var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) set(+e.target.dataset.i); }); }, { rootMargin: '-45% 0px -45% 0px' });
      pageObservers.push(o);
      steps.forEach(function (s) { o.observe(s); });
    }
  });

  /* ---------- next Wednesday for the Funding Clinic ---------- */
  var nw = $('#nextwed');
  if (nw) {
    var d = new Date(), day = d.getDay(), add = (3 - day + 7) % 7;
    if (add === 0 && (d.getHours() > 14 || (d.getHours() === 14 && d.getMinutes() >= 30))) add = 7;
    d.setDate(d.getDate() + add);
    nw.textContent = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + ', 1:30pm';
  }

  /* ---------- forms: step wizard + post to /api/enquiry ---------- */
  var qs = new URLSearchParams(location.search), preset = qs.get('type');
  $$('form.wz').forEach(function (f) {
    var steps = $$('.wz-step', f), dots = $$('.wz-dots li', f), count = $('.wz-count b', f), err = $('.wz-err', f);
    var cur = 0;
    if (preset) {
      var sel = $('select[name=financeType]', f);
      var o = sel && sel.querySelector('option[data-slug="' + preset.replace(/[^a-z-]/g, '') + '"]');
      if (o) sel.value = o.value;
    }
    var dsc = qs.get('desc'), ta = $('textarea[name=description]', f);
    if (dsc && ta) ta.value = dsc;
    function show(i) {
      steps.forEach(function (s, n) { s.hidden = n !== i; s.classList.toggle('on', n === i); });
      dots.forEach(function (d, n) { d.classList.toggle('on', n <= i); });
      if (count) count.textContent = i + 1;
      cur = i;
      var first = $('select,input,textarea', steps[i]);
      if (first && i > 0) first.focus({ preventScroll: true });
    }
    function valid(step) {
      var ok = true, firstBad = null;
      $$('[required]', step).forEach(function (el) {
        var v = (el.value || '').trim(), bad = !v || (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        el.classList.toggle('bad', bad);
        el.setAttribute('aria-invalid', bad);
        if (bad && !firstBad) firstBad = el;
        if (bad) ok = false;
      });
      if (err) { err.hidden = ok; err.textContent = ok ? '' : 'Please fill in the highlighted fields.'; }
      if (firstBad) firstBad.focus();
      return ok;
    }
    $$('.wz-next', f).forEach(function (b) { b.addEventListener('click', function () { if (valid(steps[cur])) show(cur + 1); }); });
    $$('.wz-back', f).forEach(function (b) { b.addEventListener('click', function () { if (err) err.hidden = true; show(cur - 1); }); });
    $$('select', f).forEach(function (s) { s.addEventListener('change', function () { s.classList.remove('bad'); }); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valid(steps[cur])) return;
      var data = { form: f.getAttribute('data-form'), page: location.pathname, source: document.referrer || 'direct' };
      new FormData(f).forEach(function (v, k) { data[k] = v; });
      var btn = $('button[type=submit]', f); btn.disabled = true; btn.style.opacity = .6;
      fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (!res.ok || !res.j.ok) throw new Error((res.j && res.j.error) || 'fail');
          steps.forEach(function (s) { s.hidden = true; });
          var top = $('.wz-top', f), c = $('.wz-count', f); if (top) top.hidden = true; if (c) c.hidden = true;
          var done = $('.wz-done', f); done.hidden = false; done.focus();
          try { sessionStorage.setItem('eh_prefill', JSON.stringify({ name: data.name || '', email: data.email || '', phone: data.phone || '' })); } catch (e) {}
          if (res.j.preview) $('.wz-pv', f).hidden = false;
          if (window.gtag) gtag('event', 'generate_lead', { form: data.form });
        })
        .catch(function (x) {
          btn.disabled = false; btn.style.opacity = '';
          err.hidden = false;
          err.textContent = (x && x.message && x.message !== 'fail' && x.message.indexOf('JSON') < 0) ? x.message : 'That did not send. Please call 0161 938 8146 or WhatsApp 07450 343757.';
        });
    });
  });

  consentPage();
  }

  /* preload pages early: menu links when the menu opens, any link the moment a finger touches it */
  var pre = {};
  function prefetch(href) {
    try { var u = new URL(href, location.href); } catch (e) { return; }
    if (u.origin !== location.origin || u.pathname === location.pathname || pre[u.pathname]) return;
    pre[u.pathname] = 1;
    var l = document.createElement('link'); l.rel = 'prefetch'; l.href = u.pathname; document.head.appendChild(l);
  }
  document.addEventListener('touchstart', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a) prefetch(a.href); }, { passive: true });

  /* once: window and document listeners */
  addEventListener('scroll', function () { requestAnimationFrame(onScroll); }, { passive: true });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov && ov.classList.contains('open')) menu(false); });

  /* before a page swap: close the menu, stop this page's observers, keep the chat widget */
  document.addEventListener('astro:before-swap', function (e) {
    if (ov && ov.classList.contains('open')) menu(false);
    document.body.style.overflow = '';
    pageObservers.forEach(function (o) { o.disconnect(); }); pageObservers = [];
    $$('chat-widget, [id^="lc_"], [class*="lc_text-widget"]', document.body).forEach(function (el) { if (el.parentNode === document.body) e.newDocument.body.appendChild(el); });
  });

  /* every page, including the first */
  document.addEventListener('astro:page-load', function () {
    init();
    if (!firstLoad) {
      if (window.gtag && EH.ga4) gtag('event', 'page_view', { page_location: location.href, page_title: document.title });
      if (window.Trustpilot) $$('.trustpilot-widget').forEach(function (el) { Trustpilot.loadFromElement(el, true); });
    }
    firstLoad = false;
  });
})();
