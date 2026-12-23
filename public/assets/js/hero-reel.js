/* Home hero film.
   Two video layers take turns. Shortly before the playing layer ends, the other layer starts
   and dissolves in, so the film never hard-cuts back to the start. Each pass gets a different
   slow camera move (push in, drift left, drift right, pull out), and plays slightly slowed,
   so one clip reads as a calm film rather than a loop. With several clips, they play in turn. */
(function () {
  var MOVES = ['mv-in', 'mv-left', 'mv-out', 'mv-right'];
  var RATE = 0.85, FADE = 1.6;
  function init() {
    var reel = document.querySelector('.hreel');
    if (!reel || reel.dataset.ready) return; reel.dataset.ready = 1;
    var clips = []; try { clips = JSON.parse(reel.dataset.clips || '[]'); } catch (e) {}
    var vids = reel.querySelectorAll('video'), cur = vids[0], nxt = vids[1];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { cur.removeAttribute('autoplay'); cur.pause(); return; }
    if (!clips.length) return;
    var pass = 0, ci = 0, switching = false, failed = {};
    function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    function setMove(v) { MOVES.forEach(function (m) { v.classList.remove(m); }); void v.offsetWidth; v.classList.add(MOVES[pass % MOVES.length]); }
    function nextClip() { for (var k = 1; k <= clips.length; k++) { var j = (ci + k) % clips.length; if (!failed[j]) return j; } return ci; }
    function load(v, j) { v.dataset.i = j; if (v.getAttribute('src') !== clips[j]) { v.src = clips[j]; v.load(); } }

    cur.dataset.i = 0; cur.playbackRate = RATE; setMove(cur);
    cur.addEventListener('loadedmetadata', function () { cur.playbackRate = RATE; });
    load(nxt, clips.length > 1 ? nextClip() : 0); nxt.preload = 'auto';

    function handOver() {
      if (switching || !document.body.contains(reel)) return;
      switching = true; pass++;
      var incoming = nxt, outgoing = cur;
      incoming.currentTime = 0; incoming.playbackRate = RATE;
      setMove(incoming); play(incoming);
      incoming.classList.add('on'); outgoing.classList.remove('on');
      cur = incoming; nxt = outgoing; ci = +cur.dataset.i;
      setTimeout(function () { outgoing.pause(); load(outgoing, clips.length > 1 ? nextClip() : ci); switching = false; }, FADE * 1000 + 150);
    }
    /* start the dissolve a little before the clip ends */
    function tick(e) {
      var v = e.target; if (v !== cur || !v.duration) return;
      if (v.duration - v.currentTime <= FADE * RATE + 0.25) handOver();
    }
    vids.forEach(function (v) {
      v.addEventListener('timeupdate', tick);
      v.addEventListener('ended', function () { if (v === cur) handOver(); });
      v.addEventListener('error', function () { failed[+v.dataset.i] = 1; if (v === cur && clips.length > 1) handOver(); });
    });
    document.addEventListener('visibilitychange', function () {
      if (!document.body.contains(reel)) return;
      if (document.hidden) cur.pause(); else play(cur);
    });
  }
  if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
  document.addEventListener('astro:page-load', init);
})();
