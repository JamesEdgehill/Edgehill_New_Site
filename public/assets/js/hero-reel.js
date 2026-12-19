/* Home hero: plays a short reel of clips, each for a few seconds, dissolving into the next,
   so the background reads as one film rather than a single loop. Two video layers swap roles. */
(function () {
  function init() {
    var reel = document.querySelector('.hreel');
    if (!reel || reel.dataset.ready) return; reel.dataset.ready = 1;
    var clips = []; try { clips = JSON.parse(reel.dataset.clips || '[]'); } catch (e) {}
    var vids = reel.querySelectorAll('video'), a = vids[0], b = vids[1];
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var SHOW = 6500, FADE = 1400, i = 0, timer = 0, failed = {};
    a.loop = clips.length < 2 || reduce;
    if (reduce) { a.removeAttribute('autoplay'); a.pause(); return; }
    if (clips.length < 2) return;
    function next(n) { for (var k = 1; k <= clips.length; k++) { var j = (n + k) % clips.length; if (!failed[j]) return j; } return n; }
    function prep(v, j) { v.dataset.i = j; v.preload = 'auto'; v.src = clips[j]; v.load(); }
    var ni = next(0); prep(b, ni);
    a.addEventListener('error', function () { failed[0] = 1; swap(); });
    function swap() {
      if (!document.body.contains(reel)) { clearTimeout(timer); return; }
      var incoming = b, outgoing = a;
      var go = function () {
        incoming.currentTime = 0;
        var p = incoming.play(); if (p && p.catch) p.catch(function () {});
        incoming.classList.add('on'); outgoing.classList.remove('on');
        a = incoming; b = outgoing; i = +a.dataset.i;
        setTimeout(function () { outgoing.pause(); var n2 = next(i); prep(outgoing, n2); }, FADE + 100);
        timer = setTimeout(swap, SHOW);
      };
      if (incoming.readyState >= 3) go();
      else {
        var done = false, ok = function () { if (done) return; done = true; go(); };
        incoming.addEventListener('canplay', ok, { once: true });
        incoming.addEventListener('error', function () { if (done) return; done = true; failed[+incoming.dataset.i] = 1; prep(incoming, next(+incoming.dataset.i)); timer = setTimeout(swap, 400); }, { once: true });
        setTimeout(function () { if (!done) { done = true; failed[+incoming.dataset.i] = 1; prep(incoming, next(+incoming.dataset.i)); timer = setTimeout(swap, SHOW); } }, 8000);
      }
    }
    a.dataset.i = 0;
    timer = setTimeout(swap, SHOW);
    /* pause off screen or in a background tab, to save data and battery */
    document.addEventListener('visibilitychange', function () {
      if (!document.body.contains(reel)) return;
      clearTimeout(timer);
      if (document.hidden) a.pause(); else { var p = a.play(); if (p && p.catch) p.catch(function () {}); timer = setTimeout(swap, SHOW); }
    });
  }
  if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
  document.addEventListener('astro:page-load', init);
})();
