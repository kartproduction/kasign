/* © 2026 Kasign / Kart Production. All rights reserved. */
/* KASIGN comments and reactions (Giscus, GitHub Discussions). One thread per post slug. */
(function () {
  var GISCUS = {
    'data-repo': 'kartproduction/kasign', 'data-repo-id': 'R_kgDOU12ajg',
    'data-category': 'Comments', 'data-category-id': 'DIC_kwDOU12ajs4DHMSU'
  };
  var root = document.documentElement;
  function theme() { return root.classList.contains('dark') ? 'dark' : 'light'; }
  window.kasignComments = function (slug) {
    var holder = document.getElementById('bm-comments-mount');
    if (!holder) return;
    holder.innerHTML = '';
    var s = document.createElement('script');
    s.src = 'https://giscus.app/client.js';
    s.async = true;
    s.crossOrigin = 'anonymous';
    var a = Object.assign({}, GISCUS, {
      'data-mapping': 'specific', 'data-term': slug, 'data-strict': '0',
      'data-reactions-enabled': '1', 'data-emit-metadata': '0',
      'data-input-position': 'top', 'data-theme': theme(), 'data-lang': 'en'
    });
    Object.keys(a).forEach(function (k) { s.setAttribute(k, a[k]); });
    holder.appendChild(s);
  };
  new MutationObserver(function () {
    var f = document.querySelector('iframe.giscus-frame');
    if (f) f.contentWindow.postMessage({ giscus: { setConfig: { theme: theme() } } }, 'https://giscus.app');
  }).observe(root, { attributes: true, attributeFilter: ['class'] });
})();
