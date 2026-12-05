/* BébéSync v45: tidy Premium card, "notify me" sheet (no dead end), customer-service footer. No data is collected: both are mailto links. */
(function(){
  var MAIL=window.BB_SUPPORT_EMAIL||'batiashelly@gmail.com';
  var X={
    he:{btn:'עדכנו אותי כשנפתח',soon:'תשלום בקרוב',h:'נעדכן אותך',p:'התשלום עדיין לא פתוח. שלחו לנו הודעה קצרה במייל ונחזור אליכם ברגע שהוא נפתח.',send:'שליחת בקשה במייל',close:'סגירה',sub:'BébéSync Premium: עדכנו אותי',body:'שלום, אשמח לקבל עדכון כשהתשלום ב-BébéSync נפתח.',foot:'שירות לקוחות ודיווח על תקלה',fsub:'BébéSync: פנייה לשירות לקוחות',dir:'rtl'},
    en:{btn:'Notify me when it opens',soon:'Payment coming soon',h:'We will let you know',p:'Payment is not open yet. Send us a short email and we will write back as soon as it opens.',send:'Send request by email',close:'Close',sub:'BébéSync Premium: notify me',body:'Hi, please let me know when payment opens in BébéSync.',foot:'Customer service & report a problem',fsub:'BébéSync: customer service',dir:'ltr'},
    es:{btn:'Avísame cuando abra',soon:'Pago próximamente',h:'Te avisaremos',p:'El pago aún no está abierto. Envíanos un correo breve y te responderemos en cuanto abra.',send:'Enviar solicitud por correo',close:'Cerrar',sub:'BébéSync Premium: avísame',body:'Hola, avísenme cuando se abra el pago en BébéSync.',foot:'Atención al cliente y reportar un problema',fsub:'BébéSync: atención al cliente',dir:'ltr'},
    ar:{btn:'أخبروني عند الافتتاح',soon:'الدفع قريباً',h:'سنخبرك',p:'الدفع غير متاح بعد. أرسل لنا بريداً قصيراً وسنرد عليك فور افتتاحه.',send:'إرسال الطلب بالبريد',close:'إغلاق',sub:'BébéSync Premium: أخبروني',body:'مرحباً، أرجو إعلامي عند افتتاح الدفع في BébéSync.',foot:'خدمة العملاء والإبلاغ عن مشكلة',fsub:'BébéSync: خدمة العملاء',dir:'rtl'},
    ru:{btn:'Сообщите, когда откроется',soon:'Оплата скоро',h:'Мы сообщим вам',p:'Оплата пока не открыта. Напишите нам короткое письмо, и мы ответим, как только она откроется.',send:'Отправить запрос по почте',close:'Закрыть',sub:'BébéSync Premium: сообщите мне',body:'Здравствуйте, сообщите мне, когда откроется оплата в BébéSync.',foot:'Поддержка и сообщение о проблеме',fsub:'BébéSync: поддержка',dir:'ltr'},
    fr:{btn:'Prévenez-moi à l’ouverture',soon:'Paiement bientôt',h:'Nous vous préviendrons',p:'Le paiement n’est pas encore ouvert. Écrivez-nous un court e-mail et nous répondrons dès son ouverture.',send:'Envoyer la demande par e-mail',close:'Fermer',sub:'BébéSync Premium : prévenez-moi',body:'Bonjour, merci de me prévenir à l’ouverture du paiement dans BébéSync.',foot:'Service client et signalement d’un problème',fsub:'BébéSync : service client',dir:'ltr'}};
  function lang(){var s=document.getElementById('langSelect');var l=(s&&s.value)||'he';return X[l]?l:'he'}
  function css(){if(document.getElementById('bbPremCss'))return;var s=document.createElement('style');s.id='bbPremCss';
    s.textContent='.premium-banner{flex-direction:column!important;align-items:center!important;text-align:center;gap:10px;padding:20px 18px!important}'+
    '.premium-banner h4{font-size:16px!important;margin:0 0 4px!important}.premium-banner p{font-size:13px!important;margin:0!important}'+
    '.premium-banner .bb-soon{display:inline-block;font-size:12px;font-weight:700;background:rgba(255,255,255,.22);border-radius:12px;padding:3px 12px}'+
    '.premium-banner .premium-btn{width:100%;max-width:280px;padding:11px 16px!important;font-size:15px!important;border-radius:14px!important;font-family:inherit}'+
    '#bbFoot{text-align:center;margin:14px 0 6px;padding-bottom:4px}#bbFoot a{color:#B8583A;font-size:13px;text-decoration:underline;font-family:inherit}';
    document.head.appendChild(s)}
  function apply(){
    var x=X[lang()];css();
    var b=document.getElementById('pb-btn');if(b)b.textContent=x.btn;
    var pd=document.getElementById('pb-desc');if(pd&&window.BBPrice)pd.textContent=BBPrice.card();
    var ban=document.querySelector('.premium-banner');
    if(ban){var chip=ban.querySelector('.bb-soon');if(!chip){chip=document.createElement('span');chip.className='bb-soon';var btn=ban.querySelector('.premium-btn');ban.insertBefore(chip,btn)}chip.textContent=x.soon}
    var f=document.getElementById('bbFoot');
    if(!f){var tl=document.getElementById('terms-link');if(!tl||!tl.parentNode)return;f=document.createElement('div');f.id='bbFoot';var a=document.createElement('a');f.appendChild(a);tl.parentNode.appendChild(f)}
    var a=f.firstChild;a.textContent=x.foot;a.href='mailto:'+MAIL+'?subject='+encodeURIComponent(x.fsub);
  }
  var TM={
    he:['עדיין בתקופת הניסיון','אתם עדיין בתקופת הניסיון החינמית. אפשרות התשלום תיפתח ביום החמישי.','הבנתי'],
    en:['You are still in your free trial','Payment opens on day 5 of the trial.','Got it'],
    es:['Sigues en tu periodo de prueba','La opción de pago se abrirá el quinto día.','Entendido'],
    ar:['ما زلتم في فترة التجربة','ستتاح إمكانية الدفع في اليوم الخامس.','حسناً'],
    ru:['Вы ещё в пробном периоде','Оплата откроется на пятый день.','Понятно'],
    fr:['Vous êtes encore en période d’essai','Le paiement s’ouvrira le cinquième jour.','Compris']};
  function trialMsg(){
    var x=X[lang()],m=TM[lang()];
    var old=document.getElementById('bbSoonOv');if(old)old.remove();
    var o=document.createElement('div');o.id='bbSoonOv';o.style.cssText='position:fixed;inset:0;z-index:100005;background:rgba(59,42,34,.55);display:flex;align-items:center;justify-content:center;padding:20px';
    var b=document.createElement('div');b.dir=x.dir;b.style.cssText='background:#FFFAF5;border-radius:22px;padding:24px 22px 18px;max-width:340px;width:100%;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.3);font-family:inherit;color:#3B2A22';
    var ic=document.createElement('div');ic.textContent='🎁';ic.style.cssText='font-size:34px;margin-bottom:6px';
    var h=document.createElement('h3');h.textContent=m[0];h.style.cssText='margin:0 0 8px;font-size:21px;color:#B8583A';
    var p=document.createElement('p');p.textContent=m[1];p.style.cssText='margin:0 0 14px;font-size:16px;line-height:1.55;color:#5A4338';
    var c=document.createElement('button');c.textContent=m[2];c.style.cssText='display:block;width:100%;background:#C4694A;color:#fff;border:0;border-radius:14px;padding:12px;font-size:16px;font-weight:700;font-family:inherit;cursor:pointer';
    var pr=document.createElement('div');pr.style.cssText='margin:0 0 14px';
    if(window.BBPrice){var pv=document.createElement('div');pv.style.cssText='font-size:26px;font-weight:700;color:#3B2A22';var pn=document.createElement('div');pn.style.cssText='font-size:13px;color:#8A6A5A;margin-top:2px';
      var upd=function(){pv.textContent=BBPrice.line();pn.textContent=BBPrice.renew();apply()};
      upd();pr.appendChild(pv);pr.appendChild(pn);pr.appendChild(BBPrice.chips(upd))}
    c.onclick=function(){o.remove()};o.addEventListener('click',function(e){if(e.target===o)o.remove()});
    b.appendChild(ic);b.appendChild(h);b.appendChild(p);b.appendChild(pr);b.appendChild(c);o.appendChild(b);document.body.appendChild(o)}
  window.premiumInfo=function(){
    /* still inside the trial, and not on the lock screen: explain instead of the pay sheet */
    var fm='';try{fm=localStorage.getItem('bbFamily')||''}catch(e){}
    var ts=window.__bbTrialSt;
    /* checkout is not live: anyone with a family who is not locked out or already paid sees the trial message (also owner/exempt families, and when the status check has not finished or failed) */
    if(fm&&ts!=='expired'&&ts!=='paid'&&!document.getElementById('bbLock'))return trialMsg();
    var x=X[lang()];
    var old=document.getElementById('bbSoonOv');if(old)old.remove();
    var o=document.createElement('div');o.id='bbSoonOv';o.style.cssText='position:fixed;inset:0;z-index:100005;background:rgba(59,42,34,.55);display:flex;align-items:center;justify-content:center;padding:20px';
    var b=document.createElement('div');b.dir=x.dir;b.style.cssText='background:#FFFAF5;border-radius:22px;padding:24px 22px 18px;max-width:340px;width:100%;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.3);font-family:inherit;color:#3B2A22';
    var ic=document.createElement('div');ic.textContent='💌';ic.style.cssText='font-size:34px;margin-bottom:6px';
    var h=document.createElement('h3');h.textContent=x.h;h.style.cssText='margin:0 0 8px;font-size:21px;color:#B8583A';
    var p=document.createElement('p');p.textContent=x.p;p.style.cssText='margin:0 0 16px;font-size:15px;line-height:1.55;color:#5A4338';
    var pr=document.createElement('div');pr.style.cssText='margin:0 0 12px';
    if(window.BBPrice){var pv=document.createElement('div');pv.style.cssText='font-size:26px;font-weight:700;color:#3B2A22';var pn=document.createElement('div');pn.style.cssText='font-size:13px;color:#8A6A5A;margin-top:2px';
      function upd(){pv.textContent=BBPrice.line();pn.textContent=BBPrice.renew();apply()}
      upd();pr.appendChild(pv);pr.appendChild(pn);pr.appendChild(BBPrice.chips(upd))}
    var a=document.createElement('a');a.textContent=x.send;a.href='mailto:'+MAIL+'?subject='+encodeURIComponent(x.sub)+'&body='+encodeURIComponent(x.body);a.style.cssText='display:block;background:#C4694A;color:#fff;text-decoration:none;font-weight:700;border-radius:14px;padding:12px;margin-bottom:6px;font-size:16px';
    var c=document.createElement('button');c.textContent=x.close;c.style.cssText='display:block;width:100%;background:none;color:#B8583A;border:0;padding:10px;font-size:15px;font-weight:600;font-family:inherit;cursor:pointer';
    c.onclick=function(){o.remove()};o.addEventListener('click',function(e){if(e.target===o)o.remove()});
    b.appendChild(ic);b.appendChild(h);b.appendChild(pr);b.appendChild(p);b.appendChild(a);b.appendChild(c);o.appendChild(b);document.body.appendChild(o)};
  var cl=window.changeLanguage;if(cl)window.changeLanguage=function(l){var r=cl.apply(this,arguments);setTimeout(apply,30);return r};
  var s=document.getElementById('langSelect');if(s)s.addEventListener('change',function(){setTimeout(apply,80)});
  apply();setTimeout(apply,600);setTimeout(apply,2000);
})();
