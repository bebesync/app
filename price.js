/* BébéSync v63: one price in one currency. Default comes from the device locale, the user can switch. Stored on this device only (bbCur). */
(function(){
  var P={ILS:19.9,USD:4.99,EUR:4.99};
  var SYM={ILS:'₪',USD:'$',EUR:'€'};
  var EU={AT:1,BE:1,CY:1,EE:1,FI:1,FR:1,DE:1,GR:1,IE:1,IT:1,LV:1,LT:1,LU:1,MT:1,NL:1,PT:1,SK:1,SI:1,ES:1,HR:1};
  var LOC={he:'he-IL',en:'en-US',es:'es-ES',ar:'ar-u-nu-latn',ru:'ru-RU',fr:'fr-FR'};
  var PER={he:'לחודש',en:'per month',es:'al mes',ar:'شهرياً',ru:'в месяц',fr:'par mois'};
  var REN={he:'חיוב חודשי מתחדש',en:'Monthly, renews automatically',es:'Mensual, se renueva automáticamente',ar:'اشتراك شهري يتجدد تلقائياً',ru:'Ежемесячно, с автопродлением',fr:'Mensuel, renouvellement automatique'};
  function lang(){var s=document.getElementById('langSelect');var l=(s&&s.value)||'he';return LOC[l]?l:'he'}
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null}
  function detect(){
    var L=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||''];
    for(var i=0;i<L.length;i++){var m=/[-_]([A-Za-z]{2})$/.exec(L[i]||'');if(m){var r=m[1].toUpperCase();if(r==='IL')return 'ILS';if(EU[r])return 'EUR';return 'USD'}}
    var b=String(L[0]||'').slice(0,2).toLowerCase();
    return b==='he'?'ILS':'USD'}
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
