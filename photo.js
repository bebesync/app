/* BébéSync v49: child photo on the avatar. Stored only on this device (localStorage), never uploaded.
   The picture is cropped to a square, shrunk to 256px and saved as a small JPEG. No photo: the emoji stays. */
(function () {
  var KEY = 'bbBabyPhoto';
  var T = {
    he: ['תמונה של התינוק', 'בחירה או צילום', 'הסרת התמונה', 'סגירה', 'התמונה נשמרת רק במכשיר הזה.'],
    en: ['Baby photo', 'Choose or take a photo', 'Remove photo', 'Close', 'The photo stays on this device only.'],
    es: ['Foto del bebé', 'Elegir o tomar una foto', 'Quitar la foto', 'Cerrar', 'La foto se guarda solo en este dispositivo.'],
    ar: ['صورة الطفل', 'اختيار أو التقاط صورة', 'إزالة الصورة', 'إغلاق', 'تبقى الصورة على هذا الجهاز فقط.'],
    ru: ['Фото малыша', 'Выбрать или сделать фото', 'Убрать фото', 'Закрыть', 'Фото хранится только на этом устройстве.'],
    fr: ['Photo du bébé', 'Choisir ou prendre une photo', 'Supprimer la photo', 'Fermer', 'La photo reste uniquement sur cet appareil.']
  };
  function lang() { var s = (document.getElementById('langSelect') || {}).value || 'he'; return T[s] ? s : 'he'; }
  function get() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function apply() {
    var a = document.querySelector('.baby-avatar'); if (!a) return;
    var p = get();
    if (p) {
      a.style.backgroundImage = 'url(' + p + ')'; a.style.backgroundSize = 'cover'; a.style.backgroundPosition = 'center';
      a.style.fontSize = '0'; a.style.color = 'transparent';
    } else { a.style.backgroundImage = ''; a.style.fontSize = ''; a.style.color = ''; }
    a.style.cursor = 'pointer'; a.setAttribute('role', 'button');
    a.setAttribute('aria-label', T[lang()][0]);
  }
  function shrink(file, cb) {
    var r = new FileReader();
    r.onload = function () {
      var im = new Image();
      im.onload = function () {
        var s = Math.min(im.width, im.height), sx = (im.width - s) / 2, sy = (im.height - s) / 2;
        var c = document.createElement('canvas'); c.width = c.height = 256;
        c.getContext('2d').drawImage(im, sx, sy, s, s, 0, 0, 256, 256);
        cb(c.toDataURL('image/jpeg', 0.8));
      };
      im.onerror = function () { cb(''); };
      im.src = r.result;
    };
    r.onerror = function () { cb(''); };
    r.readAsDataURL(file);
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
      shrink(file, function (d) { if (d) { try { localStorage.setItem(KEY, d); } catch (e) {} } apply(); o.remove(); });
    };
    b.appendChild(h); b.appendChild(f);
    b.appendChild(btn(t[1], '#C4694A', '#fff', function () { f.click(); }));
    if (get()) b.appendChild(btn(t[2], '#fff', '#B8583A', function () { try { localStorage.removeItem(KEY); } catch (e) {} apply(); o.remove(); }));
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
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'langSelect') setTimeout(apply, 300); });
})();
