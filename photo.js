/* BébéSync v50: child photo on the avatar, shared with the family.
   The picture is cropped to a square, shrunk to 256px and saved as a small JPEG (data URL).
   It is kept on this device (localStorage) and, when the app is linked to a family, also stored in the
   family's private Firestore document (members only) so every family device shows it.
   The remove option deletes it for everyone. No photo: the emoji stays. */
(function () {
  var KEY = 'bbBabyPhoto';
  var T = {
    he: ['תמונה של התינוק', 'בחירה או צילום', 'הסרת התמונה', 'סגירה', 'התמונה משותפת עם בני המשפחה.', 'הוסיפי תמונה', 'החליפי תמונה'],
    en: ['Baby photo', 'Choose or take a photo', 'Remove photo', 'Close', 'The photo is shared with your family.', 'Add a photo', 'Change photo'],
    es: ['Foto del bebé', 'Elegir o tomar una foto', 'Quitar la foto', 'Cerrar', 'La foto se comparte con tu familia.', 'Añade una foto', 'Cambiar foto'],
    ar: ['صورة الطفل', 'اختيار أو التقاط صورة', 'إزالة الصورة', 'إغلاق', 'تتم مشاركة الصورة مع العائلة.', 'أضيفي صورة', 'غيّري الصورة'],
    ru: ['Фото малыша', 'Выбрать или сделать фото', 'Убрать фото', 'Закрыть', 'Фото видно вашей семье.', 'Добавить фото', 'Сменить фото'],
    fr: ['Photo du bébé', 'Choisir ou prendre une photo', 'Supprimer la photo', 'Fermer', 'La photo est partagée avec votre famille.', 'Ajouter une photo', 'Changer la photo']
  };
  function lang() { var s = (document.getElementById('langSelect') || {}).value || 'he'; return T[s] ? s : 'he'; }
  function get() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function setLocal(d) { try { if (d) localStorage.setItem(KEY, d); else localStorage.removeItem(KEY); } catch (e) {} }
  /* Discoverability: a camera badge pinned to the avatar corner and a small hint
     label under it, always visible (not only in edit mode). Both open the photo sheet. */
  function extras(a) {
    a.style.position = 'relative';
    if (!document.getElementById('bbPhotoBadge')) {
      var g = document.createElement('span'); g.id = 'bbPhotoBadge'; g.textContent = '\u{1F4F7}';
      g.style.cssText = 'position:absolute;bottom:-2px;font-size:12px;line-height:1;background:#fff;border:1.5px solid #C4694A;border-radius:50%;width:20px;height:20px;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px rgba(0,0,0,.25);pointer-events:none;color:initial';
      g.style.setProperty('inset-inline-end', '-2px');
      a.appendChild(g);
    }
    if (!document.getElementById('bbAvatarWrap')) {
      var w = document.createElement('div'); w.id = 'bbAvatarWrap';
      w.style.cssText = 'display:flex;flex-direction:column;align-items:center;flex:none;gap:4px';
      a.parentNode.insertBefore(w, a); w.appendChild(a);
      var h = document.createElement('span'); h.id = 'bbPhotoHint';
      h.style.cssText = 'font-size:11px;font-weight:700;color:#B8583A;cursor:pointer;text-align:center;font-family:Rubik,system-ui,sans-serif';
      h.onclick = function () { sheet(); };
      w.appendChild(h);
    }
  }
  function apply() {
    var a = document.querySelector('.baby-avatar'); if (!a) return;
    extras(a);
    var h = document.getElementById('bbPhotoHint'); if (h) h.textContent = get() ? T[lang()][6] : T[lang()][5];
    var p = get();
    if (p) {
      a.style.backgroundImage = 'url(' + p + ')'; a.style.backgroundSize = 'cover'; a.style.backgroundPosition = 'center';
      a.style.fontSize = '0'; a.style.color = 'transparent';
    } else { a.style.backgroundImage = ''; a.style.fontSize = ''; a.style.color = ''; }
    a.style.cursor = 'pointer'; a.setAttribute('role', 'button');
    a.setAttribute('aria-label', T[lang()][0]);
  }
  /* Fit the JPEG under the Firestore rule limit (22000 chars for the data URL). */
  function shrink(file, cb) {
    var r = new FileReader();
    r.onload = function () {
      var im = new Image();
      im.onload = function () {
        var s = Math.min(im.width, im.height), sx = (im.width - s) / 2, sy = (im.height - s) / 2;
        var c = document.createElement('canvas');
        var sizes = [256, 224, 192], qs = [0.8, 0.7, 0.6, 0.5], out = '';
        for (var i = 0; i < sizes.length && !out; i++) {
          c.width = c.height = sizes[i];
          c.getContext('2d').drawImage(im, sx, sy, s, s, 0, 0, sizes[i], sizes[i]);
          for (var j = 0; j < qs.length; j++) {
            var d = c.toDataURL('image/jpeg', qs[j]);
            if (d.length <= 20000) { out = d; break; }
          }
        }
        if (!out) out = c.toDataURL('image/jpeg', 0.45);
        cb(out);
      };
      im.onerror = function () { cb(''); };
      im.src = r.result;
    };
    r.onerror = function () { cb(''); };
    r.readAsDataURL(file);
  }
  /* Family sync through the Firestore REST API, using the app's own anonymous session. */
  function famId() { try { return (window.BBSync && BBSync.getFamilyId && BBSync.getFamilyId()) || ''; } catch (e) { return ''; } }
  function docUrl() {
    var f = famId(); if (!f) return '';
    return 'https://firestore.googleapis.com/v1/projects/bebesync-family/databases/(default)/documents/families/' + f + '/private/photo';
  }
  var remoteAt = 0, seenDoc = false;
  function withToken(fn) {
    try { BBSync.getToken().then(function (t) { if (t) fn(t); }).catch(function () {}); } catch (e) {}
  }
  function upload(d) {
    var u = docUrl(); if (!u) return;
    var at = Date.now();
    withToken(function (t) {
      fetch(u + '?updateMask.fieldPaths=img&updateMask.fieldPaths=at', {
        method: 'PATCH',
        headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: { img: { stringValue: d }, at: { integerValue: at } } })
      }).then(function (r) { if (r.ok) { remoteAt = at; seenDoc = true; } }).catch(function () {});
    });
  }
  function removeRemote() {
    var u = docUrl(); if (!u) return;
    withToken(function (t) {
      fetch(u, { method: 'DELETE', headers: { Authorization: 'Bearer ' + t } })
        .then(function (r) { if (r.ok || r.status === 404) { remoteAt = 0; seenDoc = false; } }).catch(function () {});
    });
  }
  function pull() {
    var u = docUrl(); if (!u) return;
    withToken(function (t) {
      fetch(u, { headers: { Authorization: 'Bearer ' + t } }).then(function (r) {
        if (r.status === 404) {
          /* Remote photo was removed for everyone: clear ours, but only if we had seen it.
             A local photo with no remote copy yet gets uploaded instead (move from v49). */
          if (seenDoc && remoteAt > 0) { remoteAt = 0; seenDoc = false; setLocal(''); apply(); }
          else if (!seenDoc && get()) upload(get());
          return null;
        }
        return r.ok ? r.json() : null;
      }).then(function (j) {
        if (!j) return;
        var img = (j.fields && j.fields.img && j.fields.img.stringValue) || '';
        var at = Number((j.fields && j.fields.at && j.fields.at.integerValue) || 0);
        seenDoc = true;
        if (at > remoteAt) { remoteAt = at; setLocal(img); apply(); }
      }).catch(function () {});
    });
  }
  function sheet() {
    var t = T[lang()], old = document.getElementById('bbPhotoSheet'); if (old) old.remove();
    var o = document.createElement('div'); o.id = 'bbPhotoSheet';
    o.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(60,35,25,.45);display:flex;align-items:flex-end;justify-content:center;font-family:Rubik,system-ui,sans-serif';
    var b = document.createElement('div'); b.setAttribute('dir', (lang() === 'he' || lang() === 'ar') ? 'rtl' : 'ltr');
    b.style.cssText = 'background:#FBF3EA;width:100%;max-width:480px;border-radius:24px 24px 0 0;padding:20px 18px 28px;box-sizing:border-box;text-align:center';
    var h = document.createElement('div'); h.textContent = t[0]; h.style.cssText = 'font-weight:700;color:#B8583A;font-size:18px;margin-bottom:12px';
    function btn(txt, bg, fg, fn) { var x = document.createElement('button'); x.type = 'button'; x.textContent = txt; x.style.cssText = 'display:block;width:100%;margin:8px 0;padding:14px;border-radius:16px;border:0;font:700 16px Rubik,system-ui,sans-serif;background:' + bg + ';color:' + fg; x.onclick = fn; return x; }
    var f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.style.display = 'none';
    f.onchange = function () {
      var file = f.files && f.files[0]; if (!file) return;
      shrink(file, function (d) { if (d) { setLocal(d); upload(d); } apply(); o.remove(); });
    };
    b.appendChild(h); b.appendChild(f);
    b.appendChild(btn(t[1], '#C4694A', '#fff', function () { f.click(); }));
    if (get()) b.appendChild(btn(t[2], '#fff', '#B8583A', function () { setLocal(''); removeRemote(); apply(); o.remove(); }));
    var n = document.createElement('div'); n.textContent = t[4]; n.style.cssText = 'font-size:13px;color:#8a6a5a;margin:6px 0 2px'; b.appendChild(n);
    b.appendChild(btn(t[3], 'transparent', '#8a6a5a', function () { o.remove(); }));
    o.appendChild(b); o.onclick = function (e) { if (e.target === o) o.remove(); };
    document.body.appendChild(o);
  }
  function init() {
    var a = document.querySelector('.baby-avatar'); if (!a) return false;
    if (!a._bbp) { a._bbp = 1; a.addEventListener('click', sheet); }
    apply(); return true;
  }
  var n = 0, iv = setInterval(function () { if (init() || ++n > 30) clearInterval(iv); }, 300);
  setInterval(apply, 3000);
  setInterval(pull, 20000);
  setTimeout(pull, 4000);
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'langSelect') setTimeout(apply, 300); });
})();
