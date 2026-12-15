/* BébéSync trial + registration (v21).
   DORMANT by default: nothing is locked and no banner shows unless window.BB_LOCK_ENABLED === true
   (app-config.js) AND the matching Firestore rule lockOn() is true. See README.
   What it collects (new families only, at creation): one name + one phone number + consent time.
   Stored in Firestore accounts/<familyCode>. No baby data. Fail-open: any network or permission
   error never blocks the app. Families in EXEMPT are never locked, never asked, never contacted. */
(function () {
  'use strict';
  var DAY = 86400000;
  var CFG = {
    days: Number(window.BB_TRIAL_DAYS) || 5,
    lock: window.BB_LOCK_ENABLED === true,
    askExisting: window.BB_ASK_EXISTING === true,
    graceUntil: Number(window.BB_LOCK_GRACE_UNTIL) || 0,
    remindAfterDays: 3, /* reminder shows from day 4 of the 5-day trial */
    exempt: ['ABWRTHKA3G', 'CMSSJYQT69'],
    privacyV: '2026-12'
  };
  function now() { return typeof window.BB_NOW === 'function' ? window.BB_NOW() : Date.now(); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  function fam() { return ls('bbFamily'); }
  function isExempt(f) { return CFG.exempt.indexOf(String(f || '').toUpperCase()) >= 0; }

  var STR = {
    he: { regT: 'כמעט סיימנו: פרטי קשר', regD: 'כדי לנהל את תקופת הניסיון ולשמור על קשר, נבקש שם ומספר טלפון אחד לכל משפחה. הפרטים נשמרים רק אצלנו, לא נמכרים ולא משותפים. פרטי התינוק לא נשמרים כאן.', name: 'שם', phone: 'טלפון נייד', consent: 'אני מסכימ/ה לשמירת השם והטלפון שלי לצורך ניהול הניסיון, התשלום והקשר איתי. אפשר לבקש מחיקה בכל עת.', save: 'שמירה והמשך', later: 'להמשיך בינתיים', err: 'לא הצלחנו לשמור כרגע. אפשר לנסות שוב.', badName: 'נא למלא שם', badPhone: 'נא למלא מספר טלפון תקין', needC: 'יש לאשר את ההסכמה כדי להמשיך',
      ban: function (n) { return 'תקופת הניסיון החינמית שלך מסתיימת ' + (n <= 1 ? 'בעוד פחות מיום' : 'בעוד ' + n + ' ימים') + '. אחרי תקופת הניסיון האפליקציה נסגרת לשימוש, ומשתמשים משלמים ממשיכים עם גישה מלאה.'; },
      lockT: 'תקופת הניסיון הסתיימה', lockD: 'האפליקציה סגורה כרגע. משתמשים משלמים ממשיכים עם גישה מלאה. להצטרפות ולפרטים אפשר לפנות אלינו.', contact: 'יצירת קשר', recheck: 'כבר שילמת? בדיקה מחדש' },
    en: { regT: 'Almost done: contact details', regD: 'To manage the free trial and stay in touch, we ask for one name and one phone number per family. They are stored only with us, never sold or shared. No baby data is stored here.', name: 'Name', phone: 'Mobile phone', consent: 'I agree to my name and phone number being stored to manage the trial, payment and contact with me. I can ask for deletion at any time.', save: 'Save and continue', later: 'Continue for now', err: 'Could not save right now. Please try again.', badName: 'Please enter a name', badPhone: 'Please enter a valid phone number', needC: 'Please accept to continue',
      ban: function (n) { return 'Your free trial ends ' + (n <= 1 ? 'in less than a day' : 'in ' + n + ' days') + '. After the trial the app closes, and paying users keep full access.'; },
      lockT: 'The free trial has ended', lockD: 'The app is closed for now. Paying users keep full access. Get in touch to join and for details.', contact: 'Contact us', recheck: 'Already paid? Check again' },
    es: { regT: 'Casi listo: datos de contacto', regD: 'Para gestionar la prueba gratuita y mantenernos en contacto, pedimos un nombre y un teléfono por familia. Se guardan solo con nosotros, no se venden ni se comparten. Aquí no se guardan datos del bebé.', name: 'Nombre', phone: 'Teléfono móvil', consent: 'Acepto que se guarden mi nombre y teléfono para gestionar la prueba, el pago y el contacto conmigo. Puedo pedir su eliminación en cualquier momento.', save: 'Guardar y continuar', later: 'Continuar por ahora', err: 'No se pudo guardar ahora. Inténtalo de nuevo.', badName: 'Escribe un nombre', badPhone: 'Escribe un teléfono válido', needC: 'Acepta para continuar',
      ban: function (n) { return 'Tu prueba gratuita termina ' + (n <= 1 ? 'en menos de un día' : 'en ' + n + ' días') + '. Después, la app se cierra, y los usuarios de pago mantienen el acceso completo.'; },
      lockT: 'La prueba gratuita ha terminado', lockD: 'La app está cerrada por ahora. Los usuarios de pago mantienen el acceso completo. Contáctanos para unirte y para más información.', contact: 'Contactar', recheck: '¿Ya pagaste? Comprobar de nuevo' },
    ar: { regT: 'اقتربنا من النهاية: بيانات التواصل', regD: 'لإدارة فترة التجربة المجانية والبقاء على تواصل، نطلب اسمًا ورقم هاتف واحدًا لكل عائلة. تُحفظ البيانات لدينا فقط ولا تُباع ولا تُشارك. لا تُحفظ بيانات الطفل هنا.', name: 'الاسم', phone: 'رقم الهاتف المحمول', consent: 'أوافق على حفظ اسمي ورقم هاتفي لإدارة التجربة والدفع والتواصل معي. يمكنني طلب الحذف في أي وقت.', save: 'حفظ ومتابعة', later: 'المتابعة الآن', err: 'تعذّر الحفظ الآن. حاول مرة أخرى.', badName: 'يرجى إدخال اسم', badPhone: 'يرجى إدخال رقم هاتف صحيح', needC: 'يرجى الموافقة للمتابعة',
      ban: function (n) { return 'تنتهي فترة تجربتك المجانية ' + (n <= 1 ? 'خلال أقل من يوم' : 'خلال ' + n + ' أيام') + '. بعد التجربة يُغلق التطبيق، ويحتفظ المستخدمون المشتركون بالوصول الكامل.'; },
      lockT: 'انتهت فترة التجربة المجانية', lockD: 'التطبيق مغلق حاليًا. يحتفظ المستخدمون المشتركون بالوصول الكامل. تواصل معنا للاشتراك ولمزيد من التفاصيل.', contact: 'تواصل معنا', recheck: 'هل دفعت؟ تحقق مرة أخرى' },
    ru: { regT: 'Почти готово: контакты', regD: 'Чтобы управлять бесплатным пробным периодом и оставаться на связи, мы просим одно имя и один номер телефона на семью. Данные хранятся только у нас, не продаются и не передаются. Данные ребёнка здесь не хранятся.', name: 'Имя', phone: 'Мобильный телефон', consent: 'Я согласен(на) на хранение моего имени и телефона для управления пробным периодом, оплатой и связи со мной. Я могу в любой момент попросить удалить данные.', save: 'Сохранить и продолжить', later: 'Продолжить пока', err: 'Сейчас не удалось сохранить. Попробуйте ещё раз.', badName: 'Введите имя', badPhone: 'Введите корректный номер телефона', needC: 'Подтвердите согласие, чтобы продолжить',
      ban: function (n) { return 'Бесплатный пробный период закончится ' + (n <= 1 ? 'менее чем через день' : 'через ' + n + ' дн.') + '. После этого приложение закроется, а платящие пользователи сохранят полный доступ.'; },
      lockT: 'Пробный период закончился', lockD: 'Приложение пока закрыто. Платящие пользователи сохраняют полный доступ. Свяжитесь с нами, чтобы присоединиться и узнать подробности.', contact: 'Связаться', recheck: 'Уже оплатили? Проверить снова' },
    fr: { regT: 'Presque fini : coordonnées', regD: 'Pour gérer l’essai gratuit et rester en contact, nous demandons un nom et un numéro de téléphone par famille. Ils sont conservés uniquement chez nous, jamais vendus ni partagés. Aucune donnée sur le bébé n’est conservée ici.', name: 'Nom', phone: 'Téléphone mobile', consent: 'J’accepte que mon nom et mon téléphone soient conservés pour gérer l’essai, le paiement et le contact avec moi. Je peux demander leur suppression à tout moment.', save: 'Enregistrer et continuer', later: 'Continuer pour l’instant', err: 'Impossible d’enregistrer pour le moment. Réessayez.', badName: 'Saisissez un nom', badPhone: 'Saisissez un numéro valide', needC: 'Acceptez pour continuer',
      ban: function (n) { return 'Votre essai gratuit se termine ' + (n <= 1 ? 'dans moins d’un jour' : 'dans ' + n + ' jours') + '. Ensuite l’application se ferme, et les utilisateurs payants gardent l’accès complet.'; },
      lockT: 'L’essai gratuit est terminé', lockD: 'L’application est fermée pour le moment. Les utilisateurs payants gardent l’accès complet. Contactez-nous pour vous abonner et pour plus de détails.', contact: 'Nous contacter', recheck: 'Déjà payé ? Vérifier à nouveau' }
  };
  /* v37: friendly lock screen. Data is kept (rules only block access), payment shows "coming soon". */
  var LOCK2 = {
    he: ['תקופת הניסיון של 5 הימים הסתיימה, והאפליקציה סגורה כרגע. הנתונים שלכם שמורים ולא נמחקו. לתשלום לחצו.', 'תשלום'],
    en: ['Your 5-day free trial has ended and the app is closed for now. Your data is saved and has not been deleted. To pay, click.', 'Pay'],
    es: ['Tu prueba gratuita de 5 días ha terminado y la app está cerrada por ahora. Tus datos están guardados y no se han borrado. Para pagar, haz clic.', 'Pagar'],
    ar: ['انتهت الفترة التجريبية المجانية (5 أيام) والتطبيق مغلق حالياً. بياناتكم محفوظة ولم تُحذف. للدفع انقروا.', 'الدفع'],
    ru: ['Пробный период в 5 дней закончился, приложение пока закрыто. Ваши данные сохранены и не удалены. Для оплаты нажмите.', 'Оплатить'],
    fr: ['Votre essai gratuit de 5 jours est terminé et l’application est fermée pour le moment. Vos données sont conservées et n’ont pas été supprimées. Pour payer, cliquez.', 'Payer']
  };
  Object.keys(LOCK2).forEach(function (k) { if (STR[k]) { STR[k].lockD = LOCK2[k][0]; STR[k].pay = LOCK2[k][1]; } });
  function lang() { var l = (document.getElementById('langSelect') || {}).value || ls('bbLang') || 'he'; return STR[l] ? l : 'he'; }
  function T() { return STR[lang()]; }
  function dir() { var l = lang(); return (l === 'he' || l === 'ar') ? 'rtl' : 'ltr'; }

  /* ---- Firestore REST (uses the same signed-in user as the rest of the app) ---- */
  function base() { return window.BB_ACCT_BASE || ('https://firestore.googleapis.com/v1/projects/' + ((window.BB_FIREBASE_CONFIG || {}).projectId) + '/databases/(default)/documents'); }
  function ready() {
    if (window.BB_ACCT_TOKEN) return Promise.resolve();
    return new Promise(function (res, rej) {
      var t0 = Date.now();
      (function poll() {
        var u = null; try { u = window.BBSync && BBSync.getUid && BBSync.getUid(); } catch (e) {}
        if (u) return res();
        if (Date.now() - t0 > 20000) return rej(new Error('no-auth'));
        setTimeout(poll, 500);
      })();
    });
  }
  function token() { return window.BB_ACCT_TOKEN ? window.BB_ACCT_TOKEN() : BBSync.getToken(); }
  function api(method, path, body) {
    return ready().then(token).then(function (tk) {
      var o = { method: method, headers: { 'Authorization': 'Bearer ' + tk } };
      if (body) { o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(body); }
      return fetch(base() + path, o);
    });
  }
  function val(v) { if (!v) return undefined; if ('stringValue' in v) return v.stringValue; if ('integerValue' in v) return Number(v.integerValue); if ('doubleValue' in v) return Number(v.doubleValue); return undefined; }
  function decode(doc) { var o = {}; var f = (doc && doc.fields) || {}; Object.keys(f).forEach(function (k) { o[k] = val(f[k]); }); return o; }
  function getAcct(f) {
    return api('GET', '/accounts/' + encodeURIComponent(f)).then(function (r) {
      if (r.status === 404) return { none: true };
      if (!r.ok) return { err: r.status };
      return r.json().then(function (j) { return { ok: true, data: decode(j) }; });
    }).catch(function () { return { err: 'net' }; });
  }
  function famCreated(f) {
    return api('GET', '/families/' + encodeURIComponent(f)).then(function (r) { if (!r.ok) throw new Error('fam ' + r.status); return r.json(); })
      .then(function (j) { var c = val((j.fields || {}).createdAt); if (!c) throw new Error('no createdAt'); return c; });
  }
  /* Non-identifying signup signal: a random id and a timestamp, nothing else. No name, phone or family code. Fire and forget. */
  function signal() {
    try {
      var id = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      api('POST', '/signups?documentId=' + id, { fields: { at: { integerValue: String(now()) } } }).catch(function () {});
    } catch (e) {}
  }
  function register(f, name, phone) {
    return famCreated(f).then(function (created) {
      var body = { fields: {
        name: { stringValue: name }, phone: { stringValue: phone },
        consentAt: { integerValue: String(now()) }, privacyV: { stringValue: CFG.privacyV },
        trialStart: { integerValue: String(created) }, status: { stringValue: 'trial' } } };
      return api('POST', '/accounts?documentId=' + encodeURIComponent(f), body).then(function (r) {
        if (r.ok) { signal(); }
        if (r.ok || r.status === 409) return { created: created };
        throw new Error('save ' + r.status);
      });
    });
  }

  /* ---- status ---- */
  function status(f, acct, created) {
    if (isExempt(f) || (acct && acct.status === 'exempt')) return { s: 'exempt' };
    var t = now();
    if (acct && acct.status === 'paid') { if (acct.paidUntil > t) return { s: 'paid', until: acct.paidUntil }; return t < CFG.graceUntil ? { s: 'grace' } : { s: 'expired' }; }
    var start = acct && acct.trialStart ? acct.trialStart : created;
    if (!start) return { s: 'unknown' };
    var end = start + CFG.days * DAY;
    if (t < end) return { s: 'trial', left: Math.ceil((end - t) / DAY), elapsed: t - start };
    if (t < CFG.graceUntil) return { s: 'grace' }; /* v75: app stays open until BB_LOCK_GRACE_UNTIL */
    return { s: 'expired' };
  }

  /* ---- UI ---- */
  function rm(id) { var e = document.getElementById(id); if (e && e.parentNode) e.parentNode.removeChild(e); if (id === 'bbTrialBar') document.body.style.paddingTop = ''; }
  function mk(id, css, html) { rm(id); var d = document.createElement('div'); d.id = id; d.style.cssText = css; d.setAttribute('dir', dir()); d.innerHTML = html; document.body.appendChild(d); return d; }
  function esc(s) { var d = document.createElement('span'); d.textContent = s; return d.innerHTML; }
  var OVER = 'position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(59,42,34,.62);font-family:inherit;';
  var CARD = 'background:#FBF3EA;border-radius:24px;max-width:420px;width:100%;padding:24px 22px;box-shadow:0 20px 50px rgba(0,0,0,.35);color:#3B2A22;max-height:92vh;overflow:auto;';
  var BTN = 'display:block;width:100%;border:0;border-radius:16px;padding:14px;font-size:17px;font-weight:700;font-family:inherit;cursor:pointer;margin-top:10px;';
  var INP = 'width:100%;box-sizing:border-box;border:1.5px solid #E5CDBF;border-radius:12px;padding:12px;font-size:17px;font-family:inherit;background:#fff;margin:4px 0 10px;';

  function showReg(f, errKey) {
    var t = T();
    var d = mk('bbReg', OVER,
      '<div style="' + CARD + '"><h2 style="margin:0 0 8px;font-size:21px;color:#B8583A">' + esc(t.regT) + '</h2>' +
      '<p style="margin:0 0 14px;font-size:15px;line-height:1.5">' + esc(t.regD) + '</p>' +
      '<label style="font-size:14px;font-weight:700">' + esc(t.name) + '</label><input id="bbRegName" maxlength="40" autocomplete="name" style="' + INP + '">' +
      '<label style="font-size:14px;font-weight:700">' + esc(t.phone) + '</label><input id="bbRegPhone" type="tel" inputmode="tel" maxlength="20" autocomplete="tel" dir="ltr" style="' + INP + '">' +
      '<label style="display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.4"><input id="bbRegC" type="checkbox" style="margin-top:3px;width:20px;height:20px;flex:none"><span>' + esc(t.consent) + '</span></label>' +
      '<div id="bbRegE" style="color:#B3261E;font-size:14px;min-height:18px;margin-top:8px"></div>' +
      '<button id="bbRegSave" style="' + BTN + 'background:#C4694A;color:#fff">' + esc(t.save) + '</button>' +
      '<button id="bbRegLater" style="' + BTN + 'background:transparent;color:#7B5A4C;display:none">' + esc(t.later) + '</button></div>');
    document.getElementById('bbRegName').value = ls('bbName') || '';
    var E = document.getElementById('bbRegE');
    if (errKey) { E.textContent = t[errKey]; document.getElementById('bbRegLater').style.display = 'block'; }
    document.getElementById('bbRegLater').onclick = function () { rm('bbReg'); }; /* fail-open: asked again next launch */
    document.getElementById('bbRegSave').onclick = function () {
      var nm = document.getElementById('bbRegName').value.trim();
      var ph = document.getElementById('bbRegPhone').value.trim();
      var digits = ph.replace(/\D/g, '');
      if (!nm) { E.textContent = t.badName; return; }
      if (digits.length < 9 || digits.length > 15 || !/^[+\d\s\-()]+$/.test(ph)) { E.textContent = t.badPhone; return; }
      if (!document.getElementById('bbRegC').checked) { E.textContent = t.needC; return; }
      var b = document.getElementById('bbRegSave'); b.disabled = true; b.style.opacity = '.6'; E.textContent = '';
      register(f, nm, ph).then(function () {
        ls('bbRegPending', null); ls('bbAcctDone:' + f, '1'); rm('bbReg'); check();
      }).catch(function () { b.disabled = false; b.style.opacity = ''; E.textContent = t.err; document.getElementById('bbRegLater').style.display = 'block'; });
    };
  }
  var LAST = null;
  function showBanner(st) {
    LAST = st;
    var t = T();
    mk('bbTrialBar', 'position:fixed;top:0;left:0;right:0;z-index:9999;background:#FFF1E3;border-bottom:2px solid #E8B79F;color:#6B3A26;padding:10px 14px;font-size:14px;line-height:1.45;text-align:center;font-family:inherit;box-shadow:0 4px 14px rgba(0,0,0,.12);', esc(t.ban(st.left)));
    var b = document.getElementById('bbTrialBar');
    document.body.style.paddingTop = b.offsetHeight + 'px';
  }
  /* v63: real pay screen: benefits, one price in one currency (switchable), pay, contact, re-check. */
  var LK = {
    he: { sub: 'הניסיון החינמי הסתיים. הנתונים שלכם שמורים ולא נמחקו.', what: 'מה כלול ב-Premium', soon: 'התשלום ייפתח בקרוב', b: ['סנכרון משפחתי חי בין כל המטפלים', 'התראות כשמישהו מהמשפחה מתעד', 'דוחות יומיים ושבועיים ב-PDF', 'תיעוד מהיר: האכלה, שינה, החתלה, טעימות, ויטמינים ותרופות', 'יומן אבני דרך והתפתחות'] },
    en: { sub: 'The free trial has ended. Your data is saved and has not been deleted.', what: 'What Premium includes', soon: 'Payment opens soon', b: ['Live family sync between everyone who helps', 'Notifications when a family member logs something', 'Daily and weekly PDF reports', 'Quick logging: feeds, sleep, diapers, foods, vitamins and medicines', 'Milestones and development log'] },
    es: { sub: 'La prueba gratuita ha terminado. Tus datos están guardados y no se han borrado.', what: 'Qué incluye Premium', soon: 'El pago abrirá pronto', b: ['Sincronización familiar en vivo entre todos los cuidadores', 'Avisos cuando alguien de la familia registra algo', 'Informes diarios y semanales en PDF', 'Registro rápido: tomas, sueño, pañales, comidas, vitaminas y medicamentos', 'Hitos y diario de desarrollo'] },
    ar: { sub: 'انتهت الفترة التجريبية المجانية. بياناتكم محفوظة ولم تُحذف.', what: 'ماذا يشمل Premium', soon: 'الدفع سيُفتح قريباً', b: ['مزامنة عائلية مباشرة بين كل من يعتني بالطفل', 'إشعارات عندما يسجّل أحد أفراد العائلة شيئاً', 'تقارير يومية وأسبوعية بصيغة PDF', 'تسجيل سريع: الرضاعة، النوم، الحفاضات، الأكل، الفيتامينات والأدوية', 'سجل المراحل والتطور'] },
    ru: { sub: 'Бесплатный период закончился. Ваши данные сохранены и не удалены.', what: 'Что входит в Premium', soon: 'Оплата скоро откроется', b: ['Семейная синхронизация в реальном времени', 'Уведомления, когда кто-то из семьи что-то записывает', 'Дневные и недельные отчёты в PDF', 'Быстрые записи: кормление, сон, подгузники, прикорм, витамины и лекарства', 'Журнал важных этапов развития'] },
    fr: { sub: 'L’essai gratuit est terminé. Vos données sont conservées et n’ont pas été supprimées.', what: 'Ce que comprend Premium', soon: 'Le paiement ouvrira bientôt', b: ['Synchro familiale en direct entre tous les proches', 'Notifications quand un proche note quelque chose', 'Rapports quotidiens et hebdomadaires en PDF', 'Saisie rapide : repas, sommeil, couches, aliments, vitamines et médicaments', 'Journal des étapes et du développement'] }
  };
  function showLock(f) {
    var t = T(); var mail = window.BB_SUPPORT_EMAIL || ''; var k = LK[lang()];
    var price = window.BBPrice;
    var list = k.b.map(function (x) { return '<li style="display:flex;gap:10px;align-items:flex-start;margin:0 0 9px;line-height:1.45"><span style="flex:none;width:22px;height:22px;border-radius:50%;background:#C4694A;color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;margin-top:1px">✓</span><span>' + esc(x) + '</span></li>'; }).join('');
    mk('bbLock', OVER + 'background:#FBF3EA;z-index:100001;align-items:flex-start;overflow:auto;',
      '<div style="' + CARD + 'box-shadow:none;background:transparent;padding:18px 6px 28px;max-height:none;overflow:visible">' +
      '<div style="text-align:center"><div style="width:72px;height:72px;margin:0 auto 8px;border-radius:50%;background:linear-gradient(135deg,#E8A98E,#C4694A);display:flex;align-items:center;justify-content:center;font-size:34px;box-shadow:0 8px 20px rgba(196,105,74,.35)">🔒</div>' +
      '<h2 style="margin:6px 0 6px;color:#B8583A;font-size:24px">' + esc(t.lockT) + '</h2>' +
      '<p style="font-size:15px;line-height:1.55;margin:0 0 16px;color:#5A4338">' + esc(k.sub) + '</p></div>' +
      '<div style="background:#fff;border-radius:22px;padding:18px 18px 8px;box-shadow:0 6px 20px rgba(120,70,50,.12);margin-bottom:14px">' +
      '<div style="font-weight:700;font-size:16px;color:#3B2A22;margin-bottom:12px">✨ ' + esc(k.what) + '</div><ul style="list-style:none;margin:0;padding:0;font-size:15px">' + list + '</ul></div>' +
      '<div style="background:linear-gradient(160deg,#D98466,#B8583A);color:#fff;border-radius:22px;padding:18px;text-align:center;box-shadow:0 8px 22px rgba(184,88,58,.35)">' +
      '<div id="bbLockPrice" style="font-size:32px;font-weight:700"></div><div id="bbLockRen" style="font-size:13px;opacity:.92;margin-top:2px"></div><div id="bbLockCur"></div>' +
      '<button id="bbLockPay" style="' + BTN + 'background:#fff;color:#B8583A;margin-top:12px">💳 ' + esc(t.pay) + '</button>' +
      '<div style="font-size:12px;opacity:.9;margin-top:6px">' + esc(k.soon) + '</div></div>' +
      (mail ? '<a href="mailto:' + esc(mail) + '" style="' + BTN + 'background:#fff;color:#B8583A;border:1.5px solid #E5CDBF;text-decoration:none;box-sizing:border-box;text-align:center">' + esc(t.contact) + '</a>' : '') +
      '<button id="bbLockRe" style="' + BTN + 'background:transparent;color:#B8583A;border:1.5px solid #E5CDBF">' + esc(t.recheck) + '</button></div>');
    function draw() { var pe = document.getElementById('bbLockPrice'); if (pe && price) { pe.textContent = price.line(); document.getElementById('bbLockRen').textContent = price.renew(); } }
    if (price) {
      draw();
      var host = document.getElementById('bbLockCur'); var ch; var restyle; ch = price.chips(function () { draw(); restyle(); });
      /* chips are styled for a light card: restyle for the terracotta card */
      host.appendChild(ch);
      restyle = function () { Array.prototype.forEach.call(ch.children, function (b) { var on = b.getAttribute('aria-checked') === 'true'; b.style.background = on ? '#fff' : 'rgba(255,255,255,.14)'; b.style.color = on ? '#B8583A' : '#fff'; b.style.borderColor = on ? '#fff' : 'rgba(255,255,255,.5)'; }); };
      restyle();
    }
    document.getElementById('bbLockRe').onclick = function () { check(); };
    document.getElementById('bbLockPay').onclick = function () { if (window.premiumInfo) window.premiumInfo(); };
  }
  function clearUI() { rm('bbLock'); rm('bbTrialBar'); }

  /* ---- main check ---- */
  var BUSY = false;
  function check() {
    var f = fam();
    if (!f || BUSY) return Promise.resolve();
    if (isExempt(f)) { window.__bbTrialSt = 'exempt'; clearUI(); rm('bbReg'); return Promise.resolve(); }
    /* v78: free launch. With both switches off there is no registration, banner or lock. */
    if (!CFG.lock && !CFG.askExisting) { ls('bbRegPending', null); clearUI(); rm('bbReg'); return Promise.resolve(); }
    var pending = ls('bbRegPending') === f;
    BUSY = true;
    return getAcct(f).then(function (r) {
      BUSY = false;
      if (r.err) { return; } /* fail-open: rules not live, offline, etc. */
      if (r.none) {
        if (pending || CFG.askExisting || CFG.lock) showReg(f);
        return;
      }
      ls('bbRegPending', null);
      if (!CFG.lock) return;
      var st = status(f, r.data, null);
      window.__bbTrialSt = st.s;
      rm('bbReg');
      if (st.s === 'expired') { rm('bbTrialBar'); showLock(f); }
      else if (st.s === 'trial') { rm('bbLock'); if (st.elapsed >= CFG.remindAfterDays * DAY) showBanner(st); else rm('bbTrialBar'); }
      else clearUI();
    });
  }
  function afterCreate(id) { if (!id || isExempt(id) || (!CFG.lock && !CFG.askExisting)) return; ls('bbRegPending', id); setTimeout(check, 400); }

  window.BBTrial = { check: check, afterCreate: afterCreate, status: status, cfg: CFG, strings: STR };
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(check, 2500);
    var sel = document.getElementById('langSelect');
    if (sel) sel.addEventListener('change', function () { if (document.getElementById('bbTrialBar') && LAST) showBanner(LAST); });
  });
})();
