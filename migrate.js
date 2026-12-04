/* BébéSync address move (v42): bebesync.github.io -> https://bebesync.app
   Old address: once the new one answers, send the person there. If they already belong to a family,
   the family code, display name and role travel in the URL fragment (same #join= link format as an invite),
   and the new address joins that family by itself. Nothing is sent to any server by this file.
   New address: reads that fragment, prefills name and role, and leaves only #join=CODE for the normal join flow. */
(function () {
  var NEW_ORIGIN = window.BB_NEW_ORIGIN || 'https://bebesync.app';
  var OLD_HOST = window.BB_OLD_HOST || 'bebesync.github.io';
  var newHost = NEW_ORIGIN.replace(/^https?:\/\//, '').replace(/[:\/].*$/, '');
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  if (location.hostname === newHost) {
    var m = location.hash.match(/^#join=([A-Za-z0-9-]+)((?:&[nr]=[^&]*)*)$/);
    if (m) {
      var extra = m[2] || '', n = extra.match(/&n=([^&]*)/), r = extra.match(/&r=([^&]*)/);
      try { if (n && !ls('bbName')) lsSet('bbName', decodeURIComponent(n[1]).slice(0, 34)); } catch (e) {}
      try { if (r && !ls('bbRole')) lsSet('bbRole', decodeURIComponent(r[1]).slice(0, 20)); } catch (e) {}
      if (extra) { try { history.replaceState(null, '', location.pathname + location.search + '#join=' + m[1]); } catch (e) {} }
    }
    return;
  }
  if (location.hostname !== OLD_HOST) return;

  var TXT = {
    he: ['עברנו לכתובת חדשה', 'bebesync.app. מעבירים אתכן עכשיו. אם הוספתן את האפליקציה למסך הבית, כדאי להוסיף אותה מחדש מהכתובת החדשה.', 'המשך'],
    en: ['We moved to a new address', 'bebesync.app. Taking you there now. If you added the app to your home screen, add it again from the new address.', 'Continue'],
    es: ['Nos mudamos a una nueva dirección', 'bebesync.app. Te llevamos ahora. Si añadiste la app a la pantalla de inicio, vuelve a añadirla desde la nueva dirección.', 'Continuar'],
    ar: ['انتقلنا إلى عنوان جديد', 'bebesync.app. سننقلكم الآن. إذا أضفتم التطبيق إلى الشاشة الرئيسية فأضيفوه من جديد من العنوان الجديد.', 'متابعة'],
    ru: ['Мы переехали на новый адрес', 'bebesync.app. Переходим туда. Если вы добавляли приложение на экран «Домой», добавьте его снова с нового адреса.', 'Продолжить'],
    fr: ['Nous avons changé d’adresse', 'bebesync.app. Nous vous y emmenons. Si vous aviez ajouté l’app à l’écran d’accueil, ajoutez-la de nouveau depuis la nouvelle adresse.', 'Continuer']
  };
  function lang() { var s = (document.getElementById('langSelect') || {}).value || ls('bbLang') || (navigator.language || 'he').slice(0, 2); return TXT[s] ? s : 'he'; }

  function target() {
    var fam = ls('bbFamily'), h = location.hash || '', inv = h.match(/^#join=([A-Za-z0-9-]+)/);
    var url = NEW_ORIGIN + '/';
    if (fam && /^[A-Za-z0-9-]+$/.test(fam)) {
      url += '#join=' + fam;
      var nm = ls('bbName'), rl = ls('bbRole');
      if (nm) url += '&n=' + encodeURIComponent(nm.slice(0, 34));
      if (rl) url += '&r=' + encodeURIComponent(rl.slice(0, 20));
    } else if (inv) {
      url += '#join=' + inv[1];
    }
    return url;
  }

  function notice(url) {
    var t = TXT[lang()], d = document.createElement('div');
    d.setAttribute('dir', (lang() === 'he' || lang() === 'ar') ? 'rtl' : 'ltr');
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#FBF3EA;display:flex;align-items:center;justify-content:center;padding:24px;font-family:Rubik,system-ui,sans-serif;text-align:center;color:#3B2A22';
    var c = document.createElement('div'); c.style.cssText = 'max-width:380px';
    var h = document.createElement('h2'); h.textContent = t[0]; h.style.cssText = 'color:#B8583A;margin:0 0 10px;font-size:22px';
    var p = document.createElement('p'); p.textContent = t[1]; p.style.cssText = 'font-size:16px;line-height:1.5;margin:0 0 18px';
    var a = document.createElement('a'); a.textContent = t[2]; a.href = url;
    a.style.cssText = 'display:block;background:#C4694A;color:#fff;border-radius:14px;padding:13px;font-weight:700;font-size:17px;text-decoration:none';
    c.appendChild(h); c.appendChild(p); c.appendChild(a); d.appendChild(c);
    (document.body || document.documentElement).appendChild(d);
  }

  /* Move only when the new address really answers (certificate included), so nobody is sent to a dead page. */
  var url = target();
  if (ls('bbMovedSeen')) { try { document.documentElement.style.visibility = 'hidden'; } catch (e) {} }
  fetch(NEW_ORIGIN + '/app-config.js?x=' + Date.now(), { mode: 'no-cors', cache: 'no-store' }).then(function () {
    var seen = ls('bbMovedSeen');
    if (seen) { location.replace(url); return; }
    var go = function () { lsSet('bbMovedSeen', '1'); notice(url); setTimeout(function () { location.replace(url); }, 1200); };
    if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  }).catch(function () {});
})();
