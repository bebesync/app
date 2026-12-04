/* BébéSync v44: "ניהול" shortcut, shown only on devices that belong to the owner's family.
   This only hides a button. The admin page itself needs Google sign-in as the owner, and the server rules enforce it. */
(function(){
  var OWN=['ABWRTHKA3G','CMSSJYQT69'];
  var fam='';try{fam=localStorage.getItem('bbFamily')||''}catch(e){}
  /* Owner can switch the button on for any device by opening bebesync.app/?admin=1 once (stored locally, hides nothing sensitive). */
  var on='';try{if(/[?&]admin=1(&|$)/.test(location.search))localStorage.setItem('bbAdminUI','1');on=localStorage.getItem('bbAdminUI')||''}catch(e){}
  if(OWN.indexOf(fam)<0&&on!=='1')return;
  function add(){
    if(document.getElementById('bbAdminLink'))return true;
    var badge=document.querySelector('.sync-badge');if(!badge||!badge.parentNode)return false;
    var a=document.createElement('a');a.id='bbAdminLink';a.href='admin.html';a.textContent='⚙️ ניהול';
    a.style.cssText='display:inline-block;margin:8px 6px 0;padding:6px 14px;border-radius:16px;background:#fff;color:#B8583A;border:1.5px solid #E5CDBF;font-size:14px;font-weight:700;text-decoration:none;font-family:inherit';
    badge.parentNode.insertBefore(a,badge.nextSibling);return true;
  }
  var n=0,iv=setInterval(function(){if(add()||++n>20)clearInterval(iv)},500);
})();
