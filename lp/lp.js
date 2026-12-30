// CBM 特注アプリのページ 第2版：御社名の差し込み・画面の切り替え・仕事の確かめ・相談フォーム
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var form = document.getElementById('form');
  var company = form.querySelector('input[name="会社名"]');
  var hasIO = 'IntersectionObserver' in window;

  /* ---- 御社名（入力欄か、アドレスの ?for=山田設備 から） ---- */
  var nameInput = document.querySelector('[data-name]');
  var slots = document.querySelectorAll('[data-co]');
  var root = document.querySelector('.hero h1');
  var companyTouched = false;
  company.addEventListener('input', function () { companyTouched = true; });

  function clean(v) {
    return String(v || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
  }
  function setName(v) {
    var name = clean(v), shown = name || '御社';
    slots.forEach(function (s) { s.textContent = shown; });
    // 名前の長さに合わせて、見出しが1行に収まる大きさにする
    var len = Array.from(shown).length;
    root.style.setProperty('--n', len + 10.4);
    root.style.setProperty('--m', Math.max(len + 4.4, 6.4));
    if (!companyTouched) company.value = name.replace(/様$/, '');
  }
  var given = '';
  try { given = clean(new URLSearchParams(location.search).get('for')); } catch (e) { /* 読めないときは入力欄だけで使う */ }
  if (given) nameInput.value = given;
  setName(nameInput.value);
  nameInput.addEventListener('input', function (e) { if (!e.isComposing) setName(nameInput.value); });
  nameInput.addEventListener('compositionend', function () { setName(nameInput.value); });
  nameInput.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) nameInput.blur(); });

  /* ---- アプリ画面の切り替え（2秒） ---- */
  var DIR = '../assets/apps/slides/';
  document.querySelectorAll('[data-screens]').forEach(function (win) {
    var view = win.querySelector('.window__view'), now = win.querySelector('[data-now]');
    var play = win.querySelector('[data-play]'), tabs = win.querySelector('[data-tabs]');
    var app = win.dataset.app ? win.dataset.app + 'の' : '';
    var list = win.dataset.screens.split('|').map(function (s) { var p = s.split(':'); return { file: p[0], label: p[1] }; });
    var pics = [view.querySelector('picture')], buttons = [];
    var at = 0, playing = !still, seen = false, built = false, timer = null;

    function build() { // 残りの画面は、見える所に来てから読み込む
      if (built) return; built = true;
      list.slice(1).forEach(function (s) {
        var pic = document.createElement('picture'), src = document.createElement('source'), img = document.createElement('img');
        src.media = '(max-width:700px)'; src.srcset = DIR + s.file + '_sp.webp'; src.width = 1080; src.height = 1350;
        img.width = 1920; img.height = 1200; img.alt = app + '「' + s.label + '」画面のイメージ';
        pic.appendChild(src); pic.appendChild(img); img.src = DIR + s.file + '_pc.webp';
        view.appendChild(pic); pics.push(pic);
        // 描く準備ができてから切り替える（一瞬白くなるのを防ぐ）
        (img.decode ? img.decode() : Promise.resolve()).then(function () { pic.dataset.ready = '1'; }, function () { pic.dataset.ready = img.naturalWidth ? '1' : ''; });
      });
    }
    function ready(i) { return i === 0 || pics[i].dataset.ready === '1'; }
    function go(i) {
      at = i;
      pics.forEach(function (p, n) { p.classList.toggle('is-on', n === i); });
      buttons.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); });
      now.textContent = list[i].label;
    }
    function run() {
      clearInterval(timer);
      play.textContent = playing ? '停止' : '再生';
      play.setAttribute('aria-label', '画面の自動切り替えを' + (playing ? '停止' : '再生'));
      if (playing && seen) timer = setInterval(function () { var n = (at + 1) % list.length; if (ready(n)) go(n); }, 2000);
    }
    if (tabs) list.forEach(function (s, i) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = s.label;
      b.addEventListener('click', function () { build(); playing = false; go(i); run(); });
      tabs.appendChild(b); buttons.push(b);
    });
    play.addEventListener('click', function () { playing = !playing; run(); });
    go(0); run();
    if (hasIO) {
      new IntersectionObserver(function (e) { if (e[0].isIntersecting) build(); }, { rootMargin: '500px 0px' }).observe(view);
      new IntersectionObserver(function (e) { seen = e[0].isIntersecting; run(); }, { threshold: 0.3 }).observe(view);
    } else { build(); seen = true; run(); }
  });

  /* ---- 残っている仕事 → 相談の欄へ ---- */
  var boxes = Array.prototype.slice.call(document.querySelectorAll('input[name="pain"]'));
  var countEl = document.querySelector('[data-count]'), msgEl = document.querySelector('[data-msg]');
  var bar = document.querySelector('[data-bar]');
  var textarea = form.querySelector('textarea'), filled = '';
  function picked() { return boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; }); }
  boxes.forEach(function (b) {
    b.addEventListener('change', function () {
      var n = picked().length;
      countEl.textContent = n; countEl.hidden = n === 0;
      bar.classList.toggle('is-on', n > 0);
      msgEl.textContent = n === 0 ? '当てはまるものを選ぶと、ご相談の欄に入ります。'
        : n < 3 ? 'つの仕事を、ご相談の欄に入れます。'
        : 'つの仕事を、ご相談の欄に入れます。どこから手をつけるかも、ご一緒に考えます。';
    });
  });
  document.querySelector('[data-send]').addEventListener('click', function () {
    var list = picked();
    var text = list.length ? '次の仕事で困っています。\n' + list.map(function (v) { return '・' + v; }).join('\n') + '\n' : '';
    put(text);
  });
  // 相談の欄に文を入れて、フォームへ移る（ご本人が書いた文は消さない）
  function put(text) {
    if (textarea.value === '' || textarea.value === filled) textarea.value = text;
    else if (text && textarea.value.indexOf(text) === -1) textarea.value += '\n\n' + text;
    filled = text;
    document.getElementById('contact').scrollIntoView();
    form.querySelector('input[name="お名前"]').focus({ preventScroll: true });
  }
  /* 業種の例 → 相談の欄へ */
  document.querySelectorAll('[data-ex]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); put(a.getAttribute('data-ex') + '\n'); });
  });

  /* ---- 相談フォーム ---- */
  var err = form.querySelector('.err'), done = document.querySelector('.done');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; err.hidden = true;
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error('send');
        form.hidden = true; done.hidden = false; done.focus();
        if (window.gtag) window.gtag('event', 'generate_lead', { form_name: 'cbm_lp' });
      })
      .catch(function () { btn.disabled = false; err.hidden = false; });
  });

  /* ---- スマホの下のボタン（冒頭・仕事の確かめ・相談欄では隠す） ---- */
  var dock = document.querySelector('[data-dock]');
  if (hasIO) {
    var shown = new Set([1]);
    var io = new IntersectionObserver(function (list) {
      shown.delete(1);
      list.forEach(function (en) { if (en.isIntersecting) shown.add(en.target); else shown.delete(en.target); });
      dock.classList.toggle('is-on', shown.size === 0);
    });
    ['.hero', '#check', '#contact'].forEach(function (s) { io.observe(document.querySelector(s)); });
  }
})();
