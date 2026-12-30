/* =========================================================
   CBM Corporate Site — script.js
   ========================================================= */
(function () {
  'use strict';

  // ------------------------------------------------
  // Header: scroll state
  // ------------------------------------------------
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (window.scrollY > 8) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ------------------------------------------------
  // Mobile drawer
  // ------------------------------------------------
  const toggle = document.querySelector('.nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (toggle && drawer) {
    // ヘッダーの backdrop-filter が position:fixed の基準になってしまい
    // ドロワーがヘッダー内に閉じ込められるため、body直下へ移動する
    if (drawer.parentElement !== document.body) document.body.appendChild(drawer);
    const closeDrawer = () => {
      toggle.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
      document.body.style.overflow = '';
    };
    const openDrawer = () => {
      toggle.setAttribute('aria-expanded', 'true');
      drawer.hidden = false;
      document.body.style.overflow = 'hidden';
    };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      open ? closeDrawer() : openDrawer();
    });
    // Close on nav link tap
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => closeDrawer());
    });
    // 背景の幕（drawer自身の余白部分＝::before）をタップで閉じる
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) closeDrawer();
    });
    // Escキーで閉じる
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeDrawer();
    });
    // Close when resizing back to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 960) closeDrawer();
    });
  }

  // ------------------------------------------------
  // Reveal on scroll
  // ------------------------------------------------
  const revealTargets = document.querySelectorAll(
    '.section-title, .section-lead, .hero-copy > *, .patent-hi-figure, .patent-points, ' +
    '.svc-card, .svc-row, .patent-block, .value-card, .news-item, .company-dl, .contact-form, .patent-hero-title, .patent-hero-lead'
  );
  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${Math.min(i, 6) * 40}ms`;
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // ------------------------------------------------
  // 押したボタンに合わせて「ご用件」を選んでおく（?topic=app ／ ?topic=patent）
  // ------------------------------------------------
  const typeSelect = document.getElementById('f-type');
  if (typeSelect) {
    const topics = { app: '特注アプリのご相談', patent: '特許ライセンス相談' };
    const pick = (key) => { if (topics[key]) typeSelect.value = topics[key]; };
    pick(new URLSearchParams(location.search).get('topic'));
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-topic]');
      if (!a) return;
      pick(a.dataset.topic);
      // 同じページの中なら、読み込み直さずにフォームへ動く
      if ((a.getAttribute('href') || '').startsWith('?')) {
        e.preventDefault();
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // ------------------------------------------------
  // Contact form
  // ------------------------------------------------
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple required check
      const required = form.querySelectorAll('[required]');
      let ok = true;
      required.forEach((el) => {
        if (!el.value.trim()) {
          el.style.borderColor = '#ff8080';
          ok = false;
        } else {
          el.style.borderColor = '';
        }
      });
      if (!ok) {
        const first = form.querySelector('[required]:invalid, [required]:placeholder-shown, [style*="ff8080"]');
        if (first && first.focus) first.focus();
        return;
      }

      // Formspree へ実送信
      var submitBtn = form.querySelector('button[type="submit"]');
      var originalLabel = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '送信中…';
      }

      var errBox = document.getElementById('form-error');
      if (errBox) errBox.hidden = true;

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (!res.ok) throw new Error('送信に失敗しました');
          form.hidden = true;
          // アクセス解析：お問い合わせ完了を記録（解析が動いていないときは何もしない）
          try {
            if (window.gtag) {
              var typeEl = form.querySelector('[name="ご用件"]');
              window.gtag('event', 'generate_lead', {
                form_type: typeEl ? typeEl.value : 'unknown'
              });
            }
          } catch (e) {}
          if (success) {
            success.hidden = false;
            success.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        })
        .catch(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalLabel;
          }
          if (errBox) {
            errBox.hidden = false;
            errBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
    });
  }
})();

/* ヒーロー背景のパララックス（INQTEL方式）2026-07-27 追加 */
(function () {
  var bg = document.querySelector('.hero-photo-bg');
  if (!bg) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ticking = false;
  function update() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (y < window.innerHeight * 1.2) {
      bg.style.transform = 'translate3d(0,' + (y * 0.12) + 'px,0)';
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
})();
