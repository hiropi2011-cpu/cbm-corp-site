/* アプリ画面を、メニューの順に自動で切り替える */
(function () {
  var INTERVAL = 2000;
  document.querySelectorAll('[data-slides]').forEach(function (box) {
    var slides = box.querySelectorAll('.app-slide');
    var tabs = box.querySelectorAll('[data-i]');
    var play = box.querySelector('.app-slides__play');
    var i = 0, timer = null, visible = false, paused = false;

    function ready(n) { var img = slides[n].querySelector('img'); return img.complete && img.naturalWidth > 0; }
    function show(n) {
      i = n;
      slides.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
      tabs.forEach(function (t, k) { t.classList.toggle('is-on', k === i); t.setAttribute('aria-pressed', k === i); });
    }
    function load() { slides.forEach(function (s) { s.querySelector('img').loading = 'eager'; }); }
    function run() {
      clearInterval(timer); timer = null;
      if (visible && !paused) timer = setInterval(function () {
        var next = (i + 1) % slides.length;
        if (ready(next)) show(next);
      }, INTERVAL);
    }
    function setPaused(v) { paused = v; play.textContent = v ? '▶ 再生' : '❚❚ 停止'; run(); }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () { load(); show(+t.dataset.i); setPaused(true); });
    });
    play.addEventListener('click', function () { setPaused(!paused); });

    if (!('IntersectionObserver' in window)) { load(); visible = true; run(); return; }
    new IntersectionObserver(function (es, ob) {
      if (es[0].isIntersecting) { load(); ob.disconnect(); }
    }, { rootMargin: '600px 0px' }).observe(box);
    new IntersectionObserver(function (es) {
      visible = es[es.length - 1].isIntersecting; run();
    }, { threshold: 0.3 }).observe(box.querySelector('.app-slides'));
  });
})();
