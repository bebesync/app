/* BébéSync v44: "ניהול" shortcut, shown only on devices that belong to the owner's family.
   This only hides a button. The admin page itself needs Google sign-in as the owner, and the server rules enforce it. */
(function(){
  var OWN=['ABWRTHKA3G','CMSSJYQT69'];
  var fam='';try{fam=localStorage.getItem('bbFamily')||''}catch(e){}
  /* Owner can switch the button on for any device by opening bebesync.app/?admin=1 once (stored locally, hides nothing sensitive). */
  var on='';try{if(/[?&]admin=1(&|$)/.test(location.search))localStorage.setItem('bbAdminUI','1');on=localStorage.getItem('bbAdminUI')||''}catch(e){}
  if(OWN.indexOf(fam)<0&&on!=='1')return;
  function add(){
    if(document.getElementById('t-admin'))return true;
    var nav=document.querySelector('.nav-tabs');if(!nav)return false;
    var a=document.createElement('button');a.id='t-admin';a.className='tab-btn';a.type='button';a.textContent='⚙️ ניהול';
    a.onclick=function(){location.href='admin.html'};
    nav.appendChild(a);return true;
  }
  var n=0,iv=setInterval(function(){if(add()||++n>20)clearInterval(iv)},500);
})();
