/* BébéSync v63/v64: one price in one currency. Default follows the display language, the user can switch. Stored on this device only (bbCur). */
(function(){
  var P={ILS:19.9,USD:4.99,EUR:4.99};
  var SYM={ILS:'₪',USD:'$',EUR:'€'};
  var LOC={he:'he-IL',en:'en-US',es:'es-ES',ar:'ar-u-nu-latn',ru:'ru-RU',fr:'fr-FR'};
  var PER={he:'לחודש',en:'per month',es:'al mes',ar:'شهرياً',ru:'в месяц',fr:'par mois'};
  var REN={he:'חיוב חודשי מתחדש',en:'Monthly, renews automatically',es:'Mensual, se renueva automáticamente',ar:'اشتراك شهري يتجدد تلقائياً',ru:'Ежемесячно, с автопродлением',fr:'Mensuel, renouvellement automatique'};
  function lang(){var s=document.getElementById('langSelect');var l=(s&&s.value)||'he';return LOC[l]?l:'he'}
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null}
  /* default follows the app display language (he/ar: shekel, es/fr: euro, en/ru: dollar); a manual pick (bbCur) overrides it */
  var BYLANG={he:'ILS',ar:'ILS',es:'EUR',fr:'EUR',en:'USD',ru:'USD'};
  function detect(){return BYLANG[lang()]||'USD'}
  function cur(){var c=ls('bbCur');return P[c]?c:detect()}
  function set(c){if(P[c])ls('bbCur',c)}
  function fmt(c){c=c||cur();try{return new Intl.NumberFormat(LOC[lang()],{style:'currency',currency:c}).format(P[c])}catch(e){return SYM[c]+P[c].toFixed(2)}}
  function chips(onchange){
    var w=document.createElement('div');w.setAttribute('role','radiogroup');w.style.cssText='display:flex;gap:8px;justify-content:center;margin:10px 0 4px';
    function draw(){w.innerHTML='';['ILS','USD','EUR'].forEach(function(c){var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');var on=cur()===c;b.setAttribute('aria-checked',on?'true':'false');
      b.textContent=SYM[c]+' '+c;b.style.cssText='flex:1;max-width:96px;border-radius:12px;padding:8px 6px;font:700 14px Rubik,system-ui,sans-serif;cursor:pointer;border:1.5px solid '+(on?'#C4694A':'#E5CDBF')+';background:'+(on?'#C4694A':'#fff')+';color:'+(on?'#fff':'#8A4B35');
      b.onclick=function(e){e.stopPropagation();set(c);draw();if(onchange)onchange(c)};w.appendChild(b)})}
    draw();return w}
  window.BBPrice={cur:cur,set:set,fmt:fmt,per:function(){return PER[lang()]},renew:function(){return REN[lang()]},chips:chips,
    line:function(){return fmt()+' '+PER[lang()]},card:function(){return fmt()+' '+PER[lang()]+' • '+REN[lang()]}};
})();
