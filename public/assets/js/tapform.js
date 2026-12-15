/* Edgehill standard enquiry form: one tap per screen. */
(function () {
  var V = 14; window.__tfV = V;
  var qs;
  var MAP = { 'bridging-finance': 'Bridging', 'auction-finance': 'Bridging', 'refurbishment-finance': 'Bridging', 'btl-mortgages': 'Buy-to-let or HMO mortgage', 'hmo-mortgages': 'Buy-to-let or HMO mortgage', 'development-finance': 'Development', 'commercial-finance': 'Commercial' };
  function init() {
  if (window.__tfV !== V) return; /* a newer copy of this script has taken over */
  qs = new URLSearchParams(location.search);
  document.documentElement.classList.remove('tf-lock');
  Array.prototype.forEach.call(document.querySelectorAll('form.tf'), function (f) {
    if (f.dataset.ready == V) return; f.dataset.ready = V;
    var $ = function (s) { return f.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(f.querySelectorAll(s)); };
    var steps = $$('.tf-step'), bar = $('.tf-bar i'), count = $('.tf-count b'), back = $('.tf-back'), err = $('.tf-err');
    var cur = 0, partialSent = '', N = steps.length;
    var leadId = 'L' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

    /* always start blank: stop the browser refilling answers from a previous visit */
    f.reset(); $$('input[type=radio],input[type=checkbox]').forEach(function (i) { i.checked = false; });
    var pre = MAP[(qs.get('type') || '').replace(/[^a-z-]/g, '')] || f.dataset.preset;
    if (pre) { var o = f.querySelector('input[name=financeType][value="' + pre + '"]'); if (o) o.checked = true; }
    var desc = qs.get('desc'); if (desc) $('input[name=description]').value = desc.slice(0, 1000);
    /* came from another form (calculator, clinic, club...): carry their details over so they do not type them twice */
    if (qs.get('from')) {
      try {
        var pf = JSON.parse(sessionStorage.getItem('eh_prefill') || 'null');
        if (pf) {
          ['name', 'email', 'phone'].forEach(function (k) { var el = $('input[name=' + k + ']'); if (el && pf[k]) el.value = String(pf[k]).slice(0, 120); });
          if (pf.desc && !desc) $('input[name=description]').value = String(pf.desc).slice(0, 1000);
        }
      } catch (e) {}
    }

    function val(n) { var e = f.querySelector('[name="' + n + '"]:checked'); return e ? e.value : ''; }
    function dev() { return val('financeType') === 'Development'; }
    function setQ2() {
      var d = dev();
      $('.tf-type').hidden = d; $('.tf-plan').hidden = !d;
      $('.tf-l2').textContent = d ? 'Do you have planning permission?' : 'What type of property?';
    }
    /* phones: once someone starts, the form takes the whole screen */
    var phone = window.matchMedia('(max-width: 760px)'), isFull = false, x = $('.tf-x');
    function full(on) {
      if (on === isFull) return;
      isFull = on;
      f.classList.toggle('tf-full', on); document.documentElement.classList.toggle('tf-lock', on);
      x.hidden = !on;
      if (on) { try { history.pushState({ tf: 1 }, ''); } catch (e) {} f.scrollTop = 0; }
      else { var r = f.getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top - 90); }
    }
    x.addEventListener('click', function () { if (history.state && history.state.tf) history.back(); else full(false); });

    /* phones: a Start card first, then the form opens full screen */
    var started = false, done = false, go = $('.tf-go');
    function setPre() { f.classList.toggle('tf-pre', phone.matches && !isFull && !done); if (go) go.firstChild.textContent = started && cur > 0 ? 'Carry on ' : 'Start '; }
    function open() { if (!phone.matches) { var r = f.getBoundingClientRect(); window.scrollTo({ top: window.scrollY + r.top - 90, behavior: 'smooth' }); return; } started = true; full(true); setPre(); show(cur, false); }
    $$('.tf-sel select').forEach(function (s) { var t = function () { s.classList.toggle('empty', !s.value); }; s.addEventListener('change', t); t(); });
    f.__open = open; f.__close = function () { if (isFull) { full(false); return true; } };
    if (go) go.addEventListener('click', open);
    var _full = full; full = function (on) { _full(on); setPre(); };
    phone.addEventListener ? phone.addEventListener('change', setPre) : phone.addListener(setPre);
    setPre();
    var want = false; try { want = sessionStorage.getItem('tf_open') === '1'; sessionStorage.removeItem('tf_open'); } catch (e) {}
    if (want || location.hash === '#start') setTimeout(open, 80);

    function show(i, focus) {
      if (i === 1) setQ2();
      steps.forEach(function (s, n) { s.hidden = n !== i; s.classList.toggle('on', n === i); });
      bar.style.width = ((i + 1) / N * 100) + '%';
      count.textContent = i + 1; back.hidden = i === 0; cur = i;
      if (err) err.hidden = true;
      if (isFull) f.scrollTop = 0;
      if (focus !== false && !isFull) {
        var t = steps[i].querySelector('input:checked') || steps[i].querySelector('input:not([type=hidden]):not([tabindex="-1"])');
        if (t && i > 0) t.focus({ preventScroll: true });
        var r = f.getBoundingClientRect();
        if (r.top < 70 || r.top > window.innerHeight * 0.5) window.scrollTo({ top: window.scrollY + r.top - 90, behavior: 'smooth' });
      }
      if (isFull && i === 4) { var n = steps[i].querySelector('input[name=name]'); if (n && !n.value) n.focus({ preventScroll: true }); }
    }
    function data(stage) {
      var d = { form: f.getAttribute('data-form'), formStage: stage, leadId: leadId, page: location.pathname, source: document.referrer || 'direct' };
      new FormData(f).forEach(function (v, k) { if (v !== '') d[k] = v; });
      if (!dev()) delete d.planning; else delete d.propertyType;
      d.consentMarketing = (d.consentEmail || d.consentWhatsApp || d.consentPhone) ? 'yes' : 'no';
      return d;
    }
    function post(d) {
      return fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); });
    }

    /* taps on steps 1 to 4 move on by themselves */
    $$('.tf-step input[type=radio]').forEach(function (inp) {
      var s = inp.closest('.tf-step'), i = steps.indexOf(s);
      if (i > 3) return;
      inp.addEventListener('change', function () { setTimeout(function () { if (cur === i) show(i + 1); }, 220); });
      inp.closest('label').addEventListener('click', function () { if (inp.checked && cur === i) setTimeout(function () { if (cur === i) show(i + 1); }, 220); });
    });
    back.addEventListener('click', function () { show(Math.max(0, cur - 1)); });

    function validContact() {
      var ok = true, first = null;
      $$('.tf-step[data-k=q5] [required]').forEach(function (el) {
        var v = (el.value || '').trim();
        var bad = !v || (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) || (el.type === 'tel' && v.replace(/\D/g, '').length < 10);
        el.classList.toggle('bad', bad); el.setAttribute('aria-invalid', bad);
        if (bad && !first) first = el; if (bad) ok = false;
      });
      if (!ok) { err.hidden = false; err.textContent = 'Please check the highlighted details.'; first.focus(); }
      return ok;
    }
    $$('.tf-step[data-k=q5] input').forEach(function (el) { el.addEventListener('input', function () { el.classList.remove('bad'); }); });

    /* email typo check: suggest, never block */
    var DOMS = ['gmail.com', 'googlemail.com', 'hotmail.com', 'hotmail.co.uk', 'outlook.com', 'live.co.uk', 'live.com', 'yahoo.com', 'yahoo.co.uk', 'icloud.com', 'me.com', 'aol.com', 'btinternet.com', 'sky.com', 'msn.com', 'virginmedia.com', 'talktalk.net', 'protonmail.com'];
    function dist(a, b) {
      var m = [], i, j; for (i = 0; i <= a.length; i++) m[i] = [i];
      for (j = 0; j <= b.length; j++) m[0][j] = j;
      for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
        m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      return m[a.length][b.length];
    }
    var em = $('input[name=email]'), fix = $('.tf-fix');
    function checkEmail() {
      var v = em.value.trim().toLowerCase(), at = v.lastIndexOf('@'); fix.hidden = true;
      if (at < 1) return;
      var dom = v.slice(at + 1); if (!dom || DOMS.indexOf(dom) > -1) return;
      var best = '', bd = 9;
      DOMS.forEach(function (d) { var x = dist(dom, d); if (x < bd) { bd = x; best = d; } });
      if (best && bd <= 2 && bd < dom.length / 2) {
        var sug = em.value.trim().slice(0, at + 1) + best;
        fix.innerHTML = 'Did you mean <button type="button">' + sug.replace(/[<>&"]/g, '') + '</button>?';
        fix.hidden = false;
        fix.querySelector('button').onclick = function () { em.value = sug; fix.hidden = true; em.classList.remove('bad'); };
      }
    }
    em.addEventListener('blur', checkEmail);
    em.addEventListener('input', function () { fix.hidden = true; });
    $('.tf-next').addEventListener('click', function () {
      if (!validContact()) return;
      var d = data('partial'), key = d.email + d.phone;
      if (key !== partialSent) { partialSent = key; post(d).catch(function () {}); }
      show(5);
    });

    if (pre) show(1, false); else show(0, false);

    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (cur !== N - 1) return;
      var btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.style.opacity = .6;
      var d = data('complete');
      post(d).then(function (res) {
        if (!res.ok || !res.j.ok) throw new Error((res.j && res.j.error) || 'fail');
        steps.forEach(function (s) { s.hidden = true; });
        $('.tf-top').hidden = true; $('.tf-bar').hidden = true; $('.tf-foot').hidden = true;
        done = true; var dn = $('.tf-done');
        var first = String(d.name || '').trim().split(/\s+/)[0];
        if (first) $('.tf-nm').textContent = ', ' + first.charAt(0).toUpperCase() + first.slice(1);
        var how = { Call: 'call you on ' + d.phone, WhatsApp: 'WhatsApp you on ' + d.phone, Email: 'email you at ' + d.email }[d.contactPreference];
        $('.tf-how').textContent = 'Jamie or one of our brokers will ' + (how || 'be in touch on ' + d.phone) + '.';
        $('.tf-sum').innerHTML = [d.financeType, d.propertyType || d.planning, d.loanNeeded, d.timescale].filter(Boolean).map(function (t) { return '<span>' + String(t).replace(/[<>&]/g, '') + '</span>'; }).join('');
        $('.tf-clinic').hidden = d.timescale !== 'Just exploring';
        dn.hidden = false; dn.classList.remove('play'); void dn.offsetWidth; dn.classList.add('play'); dn.focus({ preventScroll: true });
        if (isFull) f.scrollTop = 0; else { var rr = f.getBoundingClientRect(); if (rr.top < 0) window.scrollTo({ top: window.scrollY + rr.top - 90, behavior: 'smooth' }); }
        var hb = $('.tf-home'); if (hb) { hb.hidden = !isFull; hb.onclick = function () {
          if (history.state && history.state.tf) history.back();
          setTimeout(function () { if (isFull) full(false); }, 250); /* fallback if the browser did not go back */
        }; }
        /* Investor Club invite: details carried over so it is one tap to join */
        var cl = $('.tf-club'), joined = false; try { joined = !!sessionStorage.getItem('eh_club_joined'); } catch (e) {}
        if (cl) { cl.hidden = !document.getElementById('ihq');
          if (joined) { cl.querySelector('.tf-club-k').lastChild.textContent = 'Member'; cl.querySelector('.tf-club-s').textContent = "You're already in the club. Your log-in details will follow by email."; var b0 = cl.querySelector('.tf-club-b'); if (b0) b0.hidden = true; } var cb = $('.tf-club-b'); if (cb) cb.onclick = function () {
          var nm = String(d.name || '').trim().split(/\s+/), pre = { first: nm[0] || '', last: nm.slice(1).join(' '), email: d.email || '', phone: d.phone || '' };
          var go2 = function () { var hq = document.getElementById('ihq'); if (hq && hq.__open) hq.__open(pre); };
          if (isFull) { if (history.state && history.state.tf) history.back(); setTimeout(function () { if (isFull) full(false); go2(); }, 320); } else go2();
        }; }
        if (res.j.preview) f.querySelector('.wz-pv').hidden = false;
        if (window.gtag) gtag('event', 'generate_lead', { form: d.form, finance_type: d.financeType });
      }).catch(function (x) {
        btn.disabled = false; btn.style.opacity = '';
        err.hidden = false;
        err.textContent = (x && x.message && x.message !== 'fail' && x.message.indexOf('JSON') < 0) ? x.message : 'That did not send. Please call 0161 938 8146 or WhatsApp 07450 343757.';
      });
    });
  });
  }
  if (window.__tfBound !== V) {
    window.__tfBound = V;
    document.addEventListener('astro:page-load', init);

  }
  init();
})();
