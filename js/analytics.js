/* アクセス解析（2026-12-29）。IDはこのファイルの2か所だけ。
   ・本番（cbm-corp.net）でのみ動く。手元の確認用・GitHub Pagesの試作では数えない
   ・社内の閲覧は数えない：アドレスに ?cbm_internal=1 を付けて1回開くと、そのブラウザは以後カウントしない（?cbm_internal=0 で解除）
   ・お問い合わせフォームはトップページの中にあるため、ページ単位でClarityを外すことができない。
     Clarityは既定で入力欄の中身を伏せて記録する（プライバシーポリシーにも明記）
   ・IDが空のあいだは何も動かない（差し替え前に公開しても害がない） */
(function () {
  var GA_ID = 'G-LS1K9DJNJS';        // ← Googleアナリティクスの測定ID（G- で始まる）
  var CLARITY_ID = '100iv2ogro1';   // ← Clarity のプロジェクトID

  if (location.hostname !== 'cbm-corp.net') return;

  var internal = false;
  try {
    var q = location.search;
    if (q.indexOf('cbm_internal=1') > -1) localStorage.setItem('cbm_internal', '1');
    if (q.indexOf('cbm_internal=0') > -1) localStorage.removeItem('cbm_internal');
    internal = localStorage.getItem('cbm_internal') === '1';
  } catch (e) {}
  if (internal) return;

  // Googleアナリティクス
  if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(g);
  }

  // Microsoft Clarity
  if (CLARITY_ID) {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
  }
})();
