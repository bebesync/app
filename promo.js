/* Product of the week card. One public Firestore document (promo/current), written only by the
   admin account. Read over plain REST: no login, nothing is sent about the user. Hidden when empty or expired. */
(function () {
  var URL_ = 'https://firestore.googleapis.com/v1/projects/bebesync-family/databases/(default)/documents/promo/current';
  var T = {
    he: { tag: 'מוצר השבוע · מקודם על ידי BébéSync', was: 'במקום', go: 'לצפייה במוצר', ext: 'נפתח באתר חיצוני' },
    en: { tag: 'Product of the week · promoted by BébéSync', was: 'was', go: 'View product', ext: 'Opens an external site' },
    es: { tag: 'Producto de la semana · promocionado por BébéSync', was: 'antes', go: 'Ver producto', ext: 'Se abre un sitio externo' },
    ar: { tag: 'منتج الأسبوع · ترويج من BébéSync', was: 'بدلاً من', go: 'عرض المنتج', ext: 'يُفتح موقع خارجي' },
    ru: { tag: 'Товар недели · продвигается BébéSync', was: 'было', go: 'Смотреть товар', ext: 'Откроется внешний сайт' },
    fr: { tag: 'Produit de la semaine · promu par BébéSync', was: 'au lieu de', go: 'Voir le produit', ext: 'Ouvre un site externe' }
  };
  var item = null;
  try { item = JSON.parse(localStorage.getItem('bbPromo') || 'null'); } catch (e) {}
  function lang() { var s = document.getElementById('langSelect'); return (s && s.value) || 'he'; }
  function okImg(s) { return typeof s === 'string' && (s.indexOf('https://') === 0 || s.indexOf('data:image/jpeg;base64,') === 0); }
  function okLink(s) { return typeof s === 'string' && s.indexOf('https://') === 0; }
  function render() {
    var c = document.getElementById('bbPromoCard');
    if (!c) return;
    if (!item || !item.title || !okLink(item.link) || !(item.endAt > Date.now())) { c.style.display = 'none'; return; }
    var l = lang(), t = T[l] || T.he;
    c.style.display = '';
    c.setAttribute('dir', (l === 'he' || l === 'ar') ? 'rtl' : 'ltr');
    document.getElementById('bbPromoTag').textContent = t.tag;
    document.getElementById('bbPromoTitle').textContent = item.title;
    var img = document.getElementById('bbPromoImg');
    if (okImg(item.img)) { img.src = item.img; img.style.display = ''; } else { img.removeAttribute('src'); img.style.display = 'none'; }
    document.getElementById('bbPromoSale').textContent = item.sale || '';
    var w = document.getElementById('bbPromoWas');
    w.textContent = item.regular ? (t.was + ' ' + item.regular) : '';
    var b = document.getElementById('bbPromoGo');
    b.textContent = t.go + ' ↗';
    b.href = item.link;
    document.getElementById('bbPromoExt').textContent = t.ext;
  }
  function num(f) { return f ? +(f.integerValue || f.doubleValue || 0) : 0; }
  function str(f) { return f && typeof f.stringValue === 'string' ? f.stringValue : ''; }
  function load() {
    fetch(URL_ + '?x=' + Date.now(), { cache: 'no-store' }).then(function (r) {
      if (r.status === 404) return { none: 1 };
      return r.ok ? r.json() : null;
    }).then(function (j) {
      if (!j) return;
      if (j.none) { item = null; try { localStorage.removeItem('bbPromo'); } catch (e) {} render(); return; }
      var f = j.fields || {};
      item = { title: str(f.title), img: str(f.img), regular: str(f.regular), sale: str(f.sale), link: str(f.link), endAt: num(f.endAt) };
      try { localStorage.setItem('bbPromo', JSON.stringify(item)); } catch (e) {}
      render();
    }).catch(function () {});
  }
  var orig = window.changeLanguage;
  if (typeof orig === 'function') window.changeLanguage = function () { var r = orig.apply(this, arguments); render(); return r; };
  window.bbPromoRender = render;
  render(); load();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { render(); load(); } });
})();
