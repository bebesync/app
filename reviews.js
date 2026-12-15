/* BébéSync reviews (v80). Family testimonials: anyone can write one, Batia approves in the admin
   page, only approved reviews show. Stored in Firestore reviews/<id>: {text, name, lang, at, status}.
   status starts 'pending' and never becomes public until the admin sets 'approved'.
   No auth and no personal details: an optional first name only, no family code, no uid. */
(function () {
  'use strict';
  var STR = {
    he: { sec: 'ביקורות משפחות', write: 'כתיבת חוות דעת', title: 'חוות הדעת שלכם', name: 'שם (לא חובה)', text: 'ספרו לנו איך BébéSync עוזרת לכם', send: 'שליחה', cancel: 'ביטול', thanks: 'תודה! חוות הדעת נשלחה ותופיע לאחר אישור.', err: 'לא הצלחנו לשלוח כרגע. נסו שוב.', short: 'נא לכתוב לפחות כמה מילים', anon: 'משפחה מהקהילה', empty: 'עוד אין ביקורות. כתבו ראשונות!' },
    en: { sec: 'Family reviews', write: 'Write a review', title: 'Your review', name: 'Name (optional)', text: 'Tell us how BébéSync helps your family', send: 'Send', cancel: 'Cancel', thanks: 'Thank you! Your review was sent and will appear once approved.', err: 'Could not send right now. Please try again.', short: 'Please write at least a few words', anon: 'A BébéSync family', empty: 'No reviews yet. Be the first!' },
    es: { sec: 'Opiniones de familias', write: 'Escribe una opinión', title: 'Tu opinión', name: 'Nombre (opcional)', text: 'Cuéntanos cómo BébéSync ayuda a tu familia', send: 'Enviar', cancel: 'Cancelar', thanks: '¡Gracias! Tu opinión se envió y aparecerá cuando sea aprobada.', err: 'No se pudo enviar ahora. Inténtalo de nuevo.', short: 'Escribe al menos unas palabras', anon: 'Una familia de BébéSync', empty: 'Aún no hay opiniones. ¡Sé la primera!' },
    ar: { sec: 'آراء العائلات', write: 'اكتبوا رأيكم', title: 'رأيكم', name: 'الاسم (اختياري)', text: 'أخبرونا كيف تساعد BébéSync عائلتكم', send: 'إرسال', cancel: 'إلغاء', thanks: 'شكراً! أُرسل رأيك وسيظهر بعد الموافقة عليه.', err: 'تعذّر الإرسال الآن. حاولوا مرة أخرى.', short: 'يرجى كتابة بضع كلمات على الأقل', anon: 'عائلة من مجتمع BébéSync', empty: 'لا توجد آراء بعد. كونوا أول من يكتب!' },
    ru: { sec: 'Отзывы семей', write: 'Написать отзыв', title: 'Ваш отзыв', name: 'Имя (необязательно)', text: 'Расскажите, как BébéSync помогает вашей семье', send: 'Отправить', cancel: 'Отмена', thanks: 'Спасибо! Отзыв отправлен и появится после одобрения.', err: 'Не удалось отправить. Попробуйте ещё раз.', short: 'Напишите хотя бы пару слов', anon: 'Семья из сообщества', empty: 'Отзывов пока нет. Будьте первыми!' },
    fr: { sec: 'Avis des familles', write: 'Écrire un avis', title: 'Votre avis', name: 'Prénom (facultatif)', text: 'Dites-nous comment BébéSync aide votre famille', send: 'Envoyer', cancel: 'Annuler', thanks: 'Merci ! Votre avis a été envoyé et apparaîtra après validation.', err: 'Envoi impossible pour le moment. Réessayez.', short: 'Écrivez au moins quelques mots', anon: 'Une famille BébéSync', empty: 'Pas encore d’avis. Soyez la première !' }
  };
  function lang() { var l = (document.getElementById('langSelect') || {}).value || 'he'; return STR[l] ? l : 'he'; }
  function T() { return STR[lang()]; }
  function dir() { var l = lang(); return (l === 'he' || l === 'ar') ? 'rtl' : 'ltr'; }
  function esc(s) { var d = document.createElement('span'); d.textContent = s; return d.innerHTML; }
  function base() { return 'https://firestore.googleapis.com/v1/projects/' + ((window.BB_FIREBASE_CONFIG || {}).projectId) + '/databases/(default)/documents'; }

  /* Latest approved reviews, newest first. The rule allows reads only for approved docs,
     so the query filters on status == 'approved' (no index needed, we sort here). */
  function fetchApproved(limit) {
    var q = { structuredQuery: { from: [{ collectionId: 'reviews' }], where: { fieldFilter: { field: { fieldPath: 'status' }, op: 'EQUAL', value: { stringValue: 'approved' } } }, limit: 50 } };
    return fetch(base() + ':runQuery', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(q) })
      .then(function (r) { if (!r.ok) throw new Error('q ' + r.status); return r.json(); })
      .then(function (rows) {
        var out = [];
        (rows || []).forEach(function (w) {
          var f = (w.document && w.document.fields) || {};
          out.push({ text: (f.text || {}).stringValue || '', name: (f.name || {}).stringValue || '', at: Number((f.at || {}).integerValue || 0) });
        });
        out = out.filter(function (r) { return r.text; });
        out.sort(function (a, b) { return b.at - a.at; });
        return out.slice(0, limit || 6);
      });
  }
  function submit(text, name) {
    var id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    return fetch(base() + '/reviews?documentId=' + id, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: { text: { stringValue: text }, name: { stringValue: name || '' }, lang: { stringValue: lang() }, at: { integerValue: String(Date.now()) }, status: { stringValue: 'pending' } } })
    }).then(function (r) { if (!r.ok) throw new Error('save ' + r.status); });
  }

  /* ---- in-app card (About tab) ---- */
  var OVER = 'position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(59,42,34,.62);font-family:inherit;';
  var CARD = 'background:#FBF3EA;border-radius:24px;max-width:420px;width:100%;padding:24px 22px;box-shadow:0 20px 50px rgba(0,0,0,.35);color:#3B2A22;max-height:92vh;overflow:auto;';
  var BTN = 'display:block;width:100%;border:0;border-radius:16px;padding:14px;font-size:17px;font-weight:700;font-family:inherit;cursor:pointer;margin-top:10px;';
  var INP = 'width:100%;box-sizing:border-box;border:1.5px solid #E5CDBF;border-radius:12px;padding:12px;font-size:17px;font-family:inherit;background:#fff;margin:4px 0 10px;';
  function showForm(onDone) {
    var t = T();
    var d = document.createElement('div');
    d.id = 'bbRevForm'; d.style.cssText = OVER; d.setAttribute('dir', dir());
    d.innerHTML = '<div style="' + CARD + '"><h2 style="margin:0 0 12px;font-size:21px;color:#B8583A">' + esc(t.title) + '</h2>' +
      '<input id="bbRevName" maxlength="40" placeholder="' + esc(t.name) + '" style="' + INP + '">' +
      '<textarea id="bbRevText" maxlength="500" rows="4" placeholder="' + esc(t.text) + '" style="' + INP + 'resize:vertical"></textarea>' +
      '<div id="bbRevE" style="color:#B3261E;font-size:14px;min-height:18px"></div>' +
      '<button id="bbRevSend" style="' + BTN + 'background:#C4694A;color:#fff">' + esc(t.send) + '</button>' +
      '<button id="bbRevX" style="' + BTN + 'background:transparent;color:#7B5A4C">' + esc(t.cancel) + '</button></div>';
    document.body.appendChild(d);
    document.getElementById('bbRevX').onclick = function () { d.remove(); };
    document.getElementById('bbRevSend').onclick = function () {
      var tx = document.getElementById('bbRevText').value.trim();
      var nm = document.getElementById('bbRevName').value.trim();
      var E = document.getElementById('bbRevE');
      if (tx.length < 10) { E.textContent = t.short; return; }
      var b = document.getElementById('bbRevSend'); b.disabled = true; b.style.opacity = '.6';
      submit(tx, nm).then(function () { d.remove(); if (onDone) onDone(); })
        .catch(function () { b.disabled = false; b.style.opacity = ''; E.textContent = t.err; });
    };
  }
  function renderInto(host, reviews) {
    var t = T();
    host.textContent = '';
    if (!reviews.length) { var e = document.createElement('div'); e.style.cssText = 'text-align:center;color:#9a7f72;font-size:14px;padding:10px 0'; e.textContent = t.empty; host.appendChild(e); return; }
    reviews.forEach(function (r) {
      var c = document.createElement('div');
      c.style.cssText = 'background:#fff;border-radius:14px;padding:12px 14px;margin-bottom:8px;box-shadow:0 3px 10px rgba(120,60,30,.08)';
      c.innerHTML = '<div style="font-size:14.5px;line-height:1.55;color:#3B2A22">' + esc(r.text) + '</div>' +
        '<div style="font-size:12.5px;color:#B8583A;font-weight:700;margin-top:6px">' + esc(r.name || t.anon) + '</div>';
      host.appendChild(c);
    });
  }
  function build() {
    var tab = document.getElementById('aboutTab');
    if (!tab || document.getElementById('bbRevCard')) return;
    var t = T();
    var card = document.createElement('div');
    card.id = 'bbRevCard'; card.className = 'card'; card.setAttribute('dir', dir());
    card.innerHTML = '<h3 class="section-title">💬 ' + esc(t.sec) + '</h3><div id="bbRevList"></div>' +
      '<button id="bbRevWrite" style="' + BTN + 'background:#fff;color:#B8583A;border:1.5px solid #E5CDBF">✏️ ' + esc(t.write) + '</button>';
    tab.appendChild(card);
    document.getElementById('bbRevWrite').onclick = function () { showForm(function () { load(true); }); };
    load(false);
  }
  function load(reload) {
    var host = document.getElementById('bbRevList');
    if (!host) return;
    fetchApproved(6).then(function (rs) {
      renderInto(host, rs);
      if (reload) { var t = T(); var ok = document.createElement('div'); ok.style.cssText = 'text-align:center;color:#1E6B2E;font-size:14px;padding:8px 0'; ok.textContent = t.thanks; host.insertBefore(ok, host.firstChild); }
    }).catch(function () { /* fail-open: card just stays without reviews */ });
  }
  window.BBReviews = { build: build, load: load, fetchApproved: fetchApproved, strings: STR };
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(build, 800);
    var sel = document.getElementById('langSelect');
    if (sel) sel.addEventListener('change', function () { var c = document.getElementById('bbRevCard'); if (c) c.remove(); setTimeout(build, 60); });
    /* rebuild when the About tab is shown */
    document.addEventListener('click', function (e) { if (e.target && e.target.id === 't-about') setTimeout(build, 60); });
  });
})();
