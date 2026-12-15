try{localStorage.removeItem('bbMem')}catch(e){}
/* BébéSync family sync UI layer */
(function(){
"use strict";
var S={fam:null,name:'',role:'',state:'local',events:[],names:{},inited:false,bootAt:Date.now()};
try{S.fam=localStorage.getItem('bbFamily')||null;S.name=localStorage.getItem('bbName')||'';S.role=localStorage.getItem('bbRole')||''}catch(e){}
var ROLES=['mom','dad','grandma','grandpa','nanny','other'];
var I18N={
he:{chipLocal:'🔗 סנכרון משפחתי',chipConnecting:'מתחברת…',chipLive:'מסונכרן בלייב: ',chipOff:'לא מקוון — יסונכרן אחר כך',addTitle:'קישור אדם נוסף (אבא, סבתא, מטפלת…)',famTitle:'👨‍👩‍👧 סנכרון משפחתי',famSub:'תיעוד משותף בלייב של ההאכלה, השינה, הגן ואבני הדרך.',yourName:'השם שלך (כפי שהמשפחה תראה)',namePh:'למשל: אמא, אבא, סבתא',createBtn:'יצירת סנכרון חדש למשפחה',orJoin:'או הצטרפות עם קוד שקיבלת',joinPh:'ABCD-EFGH',joinBtn:'הצטרפות',shareLead:'שתפי את הקישור עם מי שצריך לראות את היומן:',shareBtn:'📤 שיתוף קישור',waBtn:'💬 שליחה בוואטסאפ',copyBtn:'📋 העתקת קישור',copied:'✓ הקישור הועתק',membersNow:'מחוברים עכשיו:',leaveBtn:'הפסקת סנכרון במכשיר זה',leaveQ:'להפסיק את הסנכרון במכשיר זה? הנתונים נשארים אצל שאר המשפחה.',badCode:'הקוד לא נמצא. כדאי לבדוק שוב.',joinErr:'משהו השתבש בהצטרפות. נסי שוב.',needName:'קודם כתבי את השם שלך',created:'✓ נוצר סנכרון משפחתי',joined:'✓ הצטרפת ליומן המשפחתי',saved:'✓ נשמר וסונכרן',savedLocal:'✓ נשמר',evCar:'יציאה מהרכב',evDay:'הגעה בטוחה לגן',byX:'ע"י ',nowT:'עכשיו',updatedBy:'✓ עודכן עכשיו',invite:'הצטרפו ליומן התינוק המשותף שלנו ב-BébéSync:',notifOff:'🔔 הפעל התראות',pdfD:'הפק דוח מעקב יומי (PDF)',pdfW:'הפק דוח מעקב שבועי (PDF)',tabLog:'יומן',tabDay:'יומי',tabWeek:'שבועי',showMore:'הצג עוד',today:'היום',yesterday:'אתמול',repFeeds:'האכלות',repSleep:'שינה',repDiaper:'החתלות',repFoods:'טעימות',repVit:'ויטמינים',repMed:'תרופות',repCarDay:'רכב וגן',repEmpty:'אין תיעוד בטווח הזה',times:'פעמים',bottleW:'בקבוק',breastW:'הנקה',pumpW:'שאיבה',hU:'שע׳',bEditT:"עריכת כמות",bEditS:"שמירה",bEditC:"ביטול",noAmt:"כמות לא תועדה",mlU:'מ"ל',mU:'דק׳',notifOn:'🔔 התראות מופעלות ✓',msDone:'אבן דרך הושגה 🌟',roleLbl:'התפקיד שלך',roles:{mom:'אמא',dad:'אבא',grandma:'סבתא',grandpa:'סבא',nanny:'מטפלת',other:'אחר'},banNone:'✔️ ללא אלרגיות מוכרות',banHas:'⚠️ אלרגיות: ',rejoin:'החיבור נותק. הצטרפי שוב עם קוד המשפחה',pendingLocal:'ממתין לסנכרון'},
en:{chipLocal:'🔗 Family sync',chipConnecting:'Connecting…',chipLive:'Live synced: ',chipOff:'Offline — will sync later',addTitle:'Link another person (dad, grandma, nanny…)',famTitle:'👨‍👩‍👧 Family sync',famSub:'One shared live log of feeds, sleep, daycare and milestones.',yourName:'Your name (as the family will see it)',namePh:'e.g. Mom, Dad, Grandma',createBtn:'Create a new family sync',orJoin:'Or join with a code you received',joinPh:'ABCD-EFGH',joinBtn:'Join',shareLead:'Share the link with anyone who should see the log:',shareBtn:'📤 Share link',waBtn:'💬 Send on WhatsApp',copyBtn:'📋 Copy link',copied:'✓ Link copied',membersNow:'Linked now:',leaveBtn:'Stop syncing on this device',leaveQ:'Stop syncing on this device? The data stays with the family.',badCode:'Code not found. Please check it.',joinErr:'Could not join. Please try again.',needName:'Please write your name first',created:'✓ Family sync created',joined:'✓ Joined the family log',saved:'✓ Saved and synced',savedLocal:'✓ Saved',evCar:'Left the car',evDay:'Arrived safely at daycare',byX:'by ',nowT:'now',updatedBy:'✓ Updated just now',invite:'Join our shared baby log on BébéSync:',notifOff:'🔔 Turn on notifications',pdfD:'Export Daily Report (PDF)',pdfW:'Export Weekly Report (PDF)',tabLog:'Log',tabDay:'Daily',tabWeek:'Weekly',showMore:'Show more',today:'Today',yesterday:'Yesterday',repFeeds:'Feeds',repSleep:'Sleep',repDiaper:'Diapers',repFoods:'Solids',repVit:'Vitamins',repMed:'Medicine',repCarDay:'Car & daycare',repEmpty:'No activity in this range',times:'times',bottleW:'bottle',breastW:'breast',pumpW:'pump',hU:'h',bEditT:"Edit amount",bEditS:"Save",bEditC:"Cancel",noAmt:"amount not recorded",mlU:'ml',mU:'min',notifOn:'🔔 Notifications on ✓',msDone:'Milestone achieved 🌟',roleLbl:'Your role',roles:{mom:'Mom',dad:'Dad',grandma:'Grandma',grandpa:'Grandpa',nanny:'Babysitter',other:'Other'},banNone:'✔️ No known allergies',banHas:'⚠️ Allergies: ',rejoin:'Connection lost. Rejoin with your family code',pendingLocal:'waiting to sync'},
es:{chipLocal:'🔗 Sincronización familiar',chipConnecting:'Conectando…',chipLive:'Sincronizado en vivo: ',chipOff:'Sin conexión — se sincronizará luego',addTitle:'Vincular a otra persona (papá, abuela, niñera…)',famTitle:'👨‍👩‍👧 Sincronización familiar',famSub:'Un registro compartido en vivo de tomas, sueño, guardería e hitos.',yourName:'Tu nombre (como lo verá la familia)',namePh:'ej. Mamá, Papá, Abuela',createBtn:'Crear una nueva sincronización',orJoin:'O únete con un código recibido',joinPh:'ABCD-EFGH',joinBtn:'Unirse',shareLead:'Comparte el enlace con quien deba ver el registro:',shareBtn:'📤 Compartir enlace',waBtn:'💬 Enviar por WhatsApp',copyBtn:'📋 Copiar enlace',copied:'✓ Enlace copiado',membersNow:'Vinculados ahora:',leaveBtn:'Dejar de sincronizar en este dispositivo',leaveQ:'¿Dejar de sincronizar en este dispositivo? Los datos quedan con la familia.',badCode:'Código no encontrado. Revísalo.',joinErr:'No se pudo unir. Inténtalo de nuevo.',needName:'Escribe primero tu nombre',created:'✓ Sincronización creada',joined:'✓ Te uniste al registro familiar',saved:'✓ Guardado y sincronizado',savedLocal:'✓ Guardado',evCar:'Salió del coche',evDay:'Llegó bien a la guardería',byX:'por ',nowT:'ahora',updatedBy:'✓ Actualizado ahora',invite:'Únete a nuestro registro del bebé en BébéSync:',notifOff:'🔔 Activar notificaciones',pdfD:'Exportar informe diario (PDF)',pdfW:'Exportar informe semanal (PDF)',tabLog:'Registro',tabDay:'Diario',tabWeek:'Semanal',showMore:'Ver más',today:'Hoy',yesterday:'Ayer',repFeeds:'Tomas',repSleep:'Sueño',repDiaper:'Pañales',repFoods:'Sólidos',repVit:'Vitaminas',repMed:'Medicina',repCarDay:'Coche y guardería',repEmpty:'Sin actividad en este rango',times:'veces',bottleW:'biberón',breastW:'pecho',pumpW:'extracción',hU:'h',bEditT:"Editar cantidad",bEditS:"Guardar",bEditC:"Cancelar",noAmt:"cantidad sin registrar",mlU:'ml',mU:'min',notifOn:'🔔 Notificaciones activadas ✓',msDone:'Hito conseguido 🌟',roleLbl:'Tu rol',roles:{mom:'Mamá',dad:'Papá',grandma:'Abuela',grandpa:'Abuelo',nanny:'Niñera',other:'Otro'},banNone:'✔️ Sin alergias conocidas',banHas:'⚠️ Alergias: ',rejoin:'Conexión perdida. Únete de nuevo con el código familiar',pendingLocal:'esperando sincronizar'},
ar:{chipLocal:'🔗 مزامنة العائلة',chipConnecting:'جارٍ الاتصال…',chipLive:'متزامن مباشر: ',chipOff:'غير متصل — ستتم المزامنة لاحقاً',addTitle:'ربط شخص آخر (الأب، الجدة، المربية…)',famTitle:'👨‍👩‍👧 مزامنة العائلة',famSub:'سجل مشترك مباشر للرضاعة والنوم والحضانة ومراحل النمو.',yourName:'اسمك (كما ستراه العائلة)',namePh:'مثال: ماما، بابا، الجدة',createBtn:'إنشاء مزامنة عائلية جديدة',orJoin:'أو انضمي برمز استلمتِه',joinPh:'ABCD-EFGH',joinBtn:'انضمام',shareLead:'شاركي الرابط مع من يجب أن يرى السجل:',shareBtn:'📤 مشاركة الرابط',waBtn:'💬 إرسال عبر واتساب',copyBtn:'📋 نسخ الرابط',copied:'✓ تم نسخ الرابط',membersNow:'المربوطون الآن:',leaveBtn:'إيقاف المزامنة على هذا الجهاز',leaveQ:'إيقاف المزامنة على هذا الجهاز؟ تبقى البيانات لدى العائلة.',badCode:'الرمز غير موجود. تحققي منه.',joinErr:'تعذر الانضمام. حاولي مجدداً.',needName:'اكتبي اسمك أولاً',created:'✓ تم إنشاء المزامنة العائلية',joined:'✓ انضممتِ إلى سجل العائلة',saved:'✓ حُفظ وتمت المزامنة',savedLocal:'✓ حُفظ',evCar:'غادر السيارة',evDay:'وصل بأمان إلى الحضانة',byX:'بواسطة ',nowT:'الآن',updatedBy:'✓ تم التحديث الآن',invite:'انضموا إلى سجل طفلنا المشترك على BébéSync:',notifOff:'🔔 تفعيل الإشعارات',pdfD:'تصدير التقرير اليومي (PDF)',pdfW:'تصدير التقرير الأسبوعي (PDF)',tabLog:'سجل',tabDay:'يومي',tabWeek:'أسبوعي',showMore:'عرض المزيد',today:'اليوم',yesterday:'أمس',repFeeds:'رضعات',repSleep:'نوم',repDiaper:'حفاضات',repFoods:'طعام صلب',repVit:'فيتامينات',repMed:'أدوية',repCarDay:'سيارة وروضة',repEmpty:'لا يوجد تسجيل في هذا النطاق',times:'مرات',bottleW:'زجاجة',breastW:'رضاعة',pumpW:'شفط',hU:'س',bEditT:"تعديل الكمية",bEditS:"حفظ",bEditC:"إلغاء",noAmt:"لم تُسجَّل الكمية",mlU:'مل',mU:'د',notifOn:'🔔 الإشعارات مفعّلة ✓',msDone:'تم تحقيق مرحلة 🌟',roleLbl:'دورك',roles:{mom:'أم',dad:'أب',grandma:'جدة',grandpa:'جد',nanny:'مربية',other:'آخر'},banNone:'✔️ لا توجد حساسية معروفة',banHas:'⚠️ حساسية: ',rejoin:'انقطع الاتصال. انضمي مجدداً برمز العائلة',pendingLocal:'بانتظار المزامنة'},
ru:{chipLocal:'🔗 Семейная синхронизация',chipConnecting:'Подключение…',chipLive:'Синхронизировано: ',chipOff:'Офлайн — синхронизируется позже',addTitle:'Привязать человека (папа, бабушка, няня…)',famTitle:'👨‍👩‍👧 Семейная синхронизация',famSub:'Общий живой журнал кормлений, сна, сада и этапов развития.',yourName:'Ваше имя (как его увидит семья)',namePh:'напр. Мама, Папа, бабушка',createBtn:'Создать новую синхронизацию',orJoin:'Или присоединиться по коду',joinPh:'ABCD-EFGH',joinBtn:'Присоединиться',shareLead:'Поделитесь ссылкой с теми, кто должен видеть журнал:',shareBtn:'📤 Поделиться ссылкой',waBtn:'💬 Отправить в WhatsApp',copyBtn:'📋 Копировать ссылку',copied:'✓ Ссылка скопирована',membersNow:'Сейчас привязаны:',leaveBtn:'Отключить синхронизацию на этом устройстве',leaveQ:'Отключить синхронизацию на этом устройстве? Данные останутся у семьи.',badCode:'Код не найден. Проверьте его.',joinErr:'Не удалось присоединиться. Попробуйте ещё раз.',needName:'Сначала укажите имя',created:'✓ Семейная синхронизация создана',joined:'✓ Вы присоединились к журналу семьи',saved:'✓ Сохранено и синхронизировано',savedLocal:'✓ Сохранено',evCar:'Вышли из машины',evDay:'Благополучно приехали в сад',byX:'— ',nowT:'сейчас',updatedBy:'✓ Обновлено только что',invite:'Присоединяйтесь к нашему общему журналу малыша в BébéSync:',notifOff:'🔔 Включить уведомления',pdfD:'Дневной отчёт (PDF)',pdfW:'Еженедельный отчёт (PDF)',tabLog:'Журнал',tabDay:'День',tabWeek:'Неделя',showMore:'Показать ещё',today:'Сегодня',yesterday:'Вчера',repFeeds:'Кормления',repSleep:'Сон',repDiaper:'Подгузники',repFoods:'Прикорм',repVit:'Витамины',repMed:'Лекарства',repCarDay:'Машина и сад',repEmpty:'Нет записей за этот период',times:'раз',bottleW:'бутылочка',breastW:'грудь',pumpW:'сцеживание',hU:'ч',bEditT:"Изменить количество",bEditS:"Сохранить",bEditC:"Отмена",noAmt:"количество не записано",mlU:'мл',mU:'мин',notifOn:'🔔 Уведомления включены ✓',msDone:'Этап достигнут 🌟',roleLbl:'Ваша роль',roles:{mom:'Мама',dad:'Папа',grandma:'Бабушка',grandpa:'Дедушка',nanny:'Няня',other:'Другое'},banNone:'✔️ Аллергий нет',banHas:'⚠️ Аллергии: ',rejoin:'Соединение потеряно. Присоединитесь снова по коду семьи',pendingLocal:'ожидает синхронизации'},
fr:{chipLocal:'🔗 Synchro familiale',chipConnecting:'Connexion…',chipLive:'Synchronisé en direct : ',chipOff:'Hors ligne — synchro plus tard',addTitle:'Lier une personne (papa, mamie, nounou…)',famTitle:'👨‍👩‍👧 Synchro familiale',famSub:'Un journal commun en direct : repas, sommeil, crèche et étapes.',yourName:'Votre nom (tel que la famille le verra)',namePh:'ex. Maman, Papa, Mamie',createBtn:'Créer une nouvelle synchro',orJoin:'Ou rejoindre avec un code reçu',joinPh:'ABCD-EFGH',joinBtn:'Rejoindre',shareLead:'Partagez le lien avec ceux qui doivent voir le journal :',shareBtn:'📤 Partager le lien',waBtn:'💬 Envoyer sur WhatsApp',copyBtn:'📋 Copier le lien',copied:'✓ Lien copié',membersNow:'Liés actuellement :',leaveBtn:'Arrêter la synchro sur cet appareil',leaveQ:'Arrêter la synchro sur cet appareil ? Les données restent avec la famille.',badCode:'Code introuvable. Vérifiez-le.',joinErr:'Impossible de rejoindre. Réessayez.',needName:'Écrivez d’abord votre nom',created:'✓ Synchro familiale créée',joined:'✓ Vous avez rejoint le journal familial',saved:'✓ Enregistré et synchronisé',savedLocal:'✓ Enregistré',evCar:'Sortie de la voiture',evDay:'Bien arrivé à la crèche',byX:'par ',nowT:'à l’instant',updatedBy:'✓ Mis à jour à l’instant',invite:'Rejoignez notre journal de bébé partagé sur BébéSync :',notifOff:'🔔 Activer les notifications',pdfD:'Exporter le rapport quotidien (PDF)',pdfW:'Exporter le rapport hebdo (PDF)',tabLog:'Journal',tabDay:'Quotidien',tabWeek:'Hebdo',showMore:'Voir plus',today:"Aujourd'hui",yesterday:'Hier',repFeeds:'Tétées',repSleep:'Sommeil',repDiaper:'Couches',repFoods:'Aliments',repVit:'Vitamines',repMed:'Médicaments',repCarDay:'Voiture et crèche',repEmpty:'Aucune activité sur cette période',times:'fois',bottleW:'biberon',breastW:'sein',pumpW:'tire-lait',hU:'h',bEditT:"Modifier la quantité",bEditS:"Enregistrer",bEditC:"Annuler",noAmt:"quantité non notée",mlU:'ml',mU:'min',notifOn:'🔔 Notifications activées ✓',msDone:'Étape franchie 🌟',roleLbl:'Votre rôle',roles:{mom:'Maman',dad:'Papa',grandma:'Mamie',grandpa:'Papi',nanny:'Nounou',other:'Autre'},banNone:'✔️ Aucune allergie connue',banHas:'⚠️ Allergies : ',rejoin:'Connexion perdue. Rejoignez avec le code famille',pendingLocal:'en attente de synchro'}};
function T(){var l=(document.getElementById('langSelect')||{}).value||'he';return I18N[l]||I18N.he}
function el(id){return document.getElementById(id)}
function esc(s){var d=document.createElement('span');d.textContent=s;return d.innerHTML}
function hsh(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)}
function lang(){return (el('langSelect')||{}).value||'he'}
function actLabel(type){var tr=(typeof translations!=='undefined'&&translations[lang()])||{};var map={nursing:'actNursing',bottle:'actBottle',tasting:'actTasting',diaper:'actDiaper',sleep:'actSleep',pump:'actPump'};return tr[map[type]]||type||''}
function actIcon(type){return {nursing:'🤱',bottle:'🍼',tasting:'🥑',diaper:'🧷',sleep:'😴',pump:'🥛',car:'🚗',day:'🏫',ms:'🌟',med:'🌡️',vit:'💊'}[type]||'✨'}
function msKey(m){return m.id!=null?'d'+m.id:'c_'+hsh(m.t)}
function decName(s){s=String(s||'');var i=s.indexOf(':');if(i>0){var p=s.slice(0,i);if(ROLES.indexOf(p)>=0)return {role:p,name:s.slice(i+1)}}return {role:null,name:s}}
function encName(n){return (S.role?S.role+':':'')+n}
function memberList(){var out=[],seen={};for(var u in S.names){var d=decName(S.names[u]);if(!d.name)continue;var k=fmtMember(d);if(seen[k])continue;seen[k]=1;out.push(d)}return out}
function fmtMember(m){var t=T();return m.name+(m.role?' ('+(t.roles[m.role]||m.role)+')':'')}
/* toast */
var toastT=null;
function toast(msg){var d=el('bbToast');if(!d){d=document.createElement('div');d.id='bbToast';document.body.appendChild(d)}d.textContent=msg;d.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){d.classList.remove('show')},2600)}
/* chip */
function setChip(flash){var badge=document.querySelector('.sync-badge');if(!badge)return;var t=T();var txt;
if(flash)txt=t.updatedBy;
else if(S.state==='connecting')txt=t.chipConnecting;
else if(S.state==='offline')txt=t.chipOff;
else if(S.fam){var ns=memberList();txt=t.chipLive+(ns.length?ns.map(fmtMember).join(', '):'…')}
else txt=t.chipLocal;
var st=el('syncStatus');if(st)st.textContent=txt;
var ab=el('bbAddPerson');if(ab){ab.title=t.addTitle;ab.setAttribute('aria-label',t.addTitle)}
bbUpdateBell();
if(flash){clearTimeout(setChip._t);setChip._t=setTimeout(function(){setChip(false)},2800)}}
/* family modal */
function inviteUrl(){return location.href.split('#')[0].split('?')[0]+'#join='+S.fam}
function buildModal(){if(el('bbFamModal'))return;var d=document.createElement('div');d.id='bbFamModal';d.className='modal';d.innerHTML='<div class="modal-content bb-fam"><div class="modal-header"><h3 id="bbFamTitle"></h3><button class="close-btn" id="bbFamClose">✕</button></div><div id="bbFamBody"></div></div>';
document.body.appendChild(d);
el('bbFamClose').onclick=function(){d.style.display='none'};
d.addEventListener('click',function(e){if(e.target===d)d.style.display='none'})}
function roleSelectHtml(){var t=T();return '<label class="bb-lbl">'+esc(t.roleLbl)+'</label><select id="bbRole" class="bb-inp">'+ROLES.map(function(r){return '<option value="'+r+'"'+(S.role===r?' selected':'')+'>'+esc(t.roles[r])+'</option>'}).join('')+'</select>'}
function renderFamBody(){var t=T();var b=el('bbFamBody');if(!b)return;var h='';
if(!S.fam){
h+='<p class="bb-fam-sub">'+esc(t.famSub)+'</p>';
h+='<label class="bb-lbl">'+esc(t.yourName)+'</label><input id="bbName" class="bb-inp" maxlength="34" placeholder="'+esc(t.namePh)+'" value="'+esc(S.name)+'">';
h+=roleSelectHtml();
h+='<button class="btn-submit" id="bbCreate">'+esc(t.createBtn)+'</button>';
h+='<div class="bb-or">'+esc(t.orJoin)+'</div>';
h+='<input id="bbCode" class="bb-inp bb-code" dir="ltr" placeholder="'+esc(t.joinPh)+'"><button class="btn-submit bb-sec" id="bbJoin">'+esc(t.joinBtn)+'</button>';
}else{
if(S.fam==='ABWRTHKA3G'||S.fam==='CMSSJYQT69')h+='<a class="btn-submit bb-sec" id="bbAdmin" href="admin.html" style="display:block;text-align:center;text-decoration:none;margin-bottom:14px">ניהול</a>';
h+='<p class="bb-fam-sub">'+esc(t.shareLead)+'</p>';
h+='<div class="bb-codebox" dir="ltr">'+esc(BBSync.prettyCode(S.fam))+'</div>';
h+='<button class="btn-submit" id="bbShare">'+esc(t.shareBtn)+'</button>';
h+='<div class="bb-row2"><button class="btn-submit bb-sec" id="bbWa">'+esc(t.waBtn)+'</button><button class="btn-submit bb-sec" id="bbCopy">'+esc(t.copyBtn)+'</button></div>';
h+='<label class="bb-lbl">'+esc(t.yourName)+'</label><input id="bbName" class="bb-inp" maxlength="34" value="'+esc(S.name)+'">';
h+=roleSelectHtml();
h+='<div class="bb-lbl">'+esc(t.membersNow)+'</div><div class="bb-members">'+memberList().map(function(m){return '<span class="bb-chip">'+esc(fmtMember(m))+'</span>'}).join('')+'</div>';

h+='<button class="bb-leave" id="bbLeave">'+esc(t.leaveBtn)+'</button>';
}
b.innerHTML=h;
if(S.fam&&window.BBPush)try{BBPush.mount(b)}catch(e){}
var nameInp=el('bbName');
function pushIdentity(){var nm=(el('bbName')||{}).value.trim();var rl=(el('bbRole')||{}).value||'';S.name=nm;S.role=rl;try{localStorage.setItem('bbName',nm);localStorage.setItem('bbRole',rl)}catch(e){};if(S.fam&&nm)BBSync.setMyName(encName(nm)).catch(function(){});setChip()}
if(nameInp)nameInp.addEventListener('change',pushIdentity);
var roleSel=el('bbRole');if(roleSel)roleSel.addEventListener('change',pushIdentity);
if(el('bbCreate'))el('bbCreate').onclick=doCreate;
if(el('bbJoin'))el('bbJoin').onclick=function(){doJoin()};
if(el('bbShare'))el('bbShare').onclick=function(){var msg=t.invite+' '+inviteUrl();if(navigator.share){navigator.share({title:'BébéSync',text:msg,url:inviteUrl()}).catch(function(){})}else{window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank')}};
if(el('bbWa'))el('bbWa').onclick=function(){window.open('https://wa.me/?text='+encodeURIComponent(t.invite+' '+inviteUrl()),'_blank')};
if(el('bbCopy'))el('bbCopy').onclick=function(){copyText(inviteUrl())};
if(el('bbLeave'))el('bbLeave').onclick=function(){if(confirm(t.leaveQ)){leaveFamily()}};}
function copyText(s){function ok(){toast(T().copied)}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(ok,ok)}else{var ta=document.createElement('textarea');ta.value=s;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove();ok()}}
function openFamModal(){buildModal();el('bbFamTitle').textContent=T().famTitle;renderFamBody();el('bbFamModal').style.display='flex'}
window.bbOpenFam=openFamModal;
/* family ops */
function ensureInit(){if(S.inited)return Promise.resolve();if(!window.BB_FIREBASE_CONFIG||!window.BBSync)return Promise.reject(new Error('no-config'));S.state='connecting';setChip();return BBSync.init(window.BB_FIREBASE_CONFIG).then(function(){S.inited=true;wireSync()})}
var BUSY=false,BUSYT=null;var SLOWMSG={he:'לוקח יותר מדי זמן. אם פתחת מתוך וואטסאפ, פתחי את הקישור בספארי.',en:'Taking too long. If you opened this inside WhatsApp, open the link in Safari.',es:'Tarda demasiado. Si lo abriste dentro de WhatsApp, abre el enlace en Safari.',ar:'الأمر يستغرق وقتاً طويلاً. إذا فتحت الرابط داخل واتساب، افتحه في سفاري.',ru:'Слишком долго. Если вы открыли ссылку в WhatsApp, откройте её в Safari.',fr:'C\'est trop long. Si vous avez ouvert le lien dans WhatsApp, ouvrez-le dans Safari.'};
function busyOn(){BUSY=true;clearTimeout(BUSYT);BUSYT=setTimeout(function(){if(BUSY){busyOff();S.state=S.fam?S.state:'local';try{setChip()}catch(e){}var l=(document.getElementById('langSelect')||{}).value||'he';toast(SLOWMSG[l]||SLOWMSG.he)}},22000);['bbCreate','bbJoin'].forEach(function(i){var e=el(i);if(e){e.disabled=true;e.style.opacity='.6'}})}function busyOff(){BUSY=false;clearTimeout(BUSYT);['bbCreate','bbJoin'].forEach(function(i){var e=el(i);if(e){e.disabled=false;e.style.opacity=''}})}
function doCreate(){if(BUSY)return;var t=T();var nm=(el('bbName')||{}).value||'';nm=nm.trim();if(!nm){toast(t.needName);return}
S.role=(el('bbRole')||{}).value||S.role;S.name=nm;try{localStorage.setItem('bbName',nm);localStorage.setItem('bbRole',S.role)}catch(e){}
busyOn();ensureInit().then(function(){return BBSync.createFamily(encName(nm))}).then(function(id){S.fam=id;try{localStorage.setItem('bbFamily',id)}catch(e){};BBSync.start(id);S.state='live';migrateLocal();setChip();renderFamBody();toast(t.created);busyOff();try{window.BBTrial&&BBTrial.afterCreate(id)}catch(e){}}).catch(function(e){busyOff();S.state=S.fam?'offline':'local';setChip();toast(t.joinErr)})}
function doJoin(code){if(BUSY)return;var t=T();var nm=(el('bbName')||{}).value||S.name||'';nm=nm.trim();if(!nm){toast(t.needName);return}
var raw=code||((el('bbCode')||{}).value||'');if(!raw.trim()){toast(t.badCode);return}
S.role=(el('bbRole')||{}).value||S.role;S.name=nm;try{localStorage.setItem('bbName',nm);localStorage.setItem('bbRole',S.role)}catch(e){}
busyOn();ensureInit().then(function(){return BBSync.joinFamily(raw,encName(nm))}).then(function(id){S.fam=id;try{localStorage.setItem('bbFamily',id)}catch(e){};BBSync.start(id);S.state='live';setChip();migrateLocalSafe();renderFamBody();renderFeed();toast(t.joined);if(location.hash.indexOf('#join=')===0)history.replaceState(null,'',location.pathname);busyOff()}).catch(function(e){busyOff();S.state='local';setChip();toast(e&&e.code==='not-found'?t.badCode:t.joinErr)})}
function leaveFamily(){if(window.BBPush)try{BBPush.off()}catch(e){}BBSync.stop();S.fam=null;S.names={};S.events=[];try{localStorage.removeItem('bbFamily');localStorage.removeItem('bbProfile')}catch(e){};S.state='local';setChip();location.reload()}
/* sync wiring */
function wireSync(){BBSync.on('events',function(items){S.events=items;renderFeed()});
BBSync.on('milestones',function(items){applyRemoteMs(items)});
BBSync.on('family',function(data){S.names=(data&&data.names)||{};setChip();if(el('bbFamModal')&&el('bbFamModal').style.display==='flex')renderFamBody();var bb=data&&data.baby;if(bb&&bb.name){PROF=bb;try{localStorage.setItem('bbProfile',JSON.stringify(bb))}catch(e){};applyProfile()}});
BBSync.on('error',function(err){if(S.fam){S.state='offline';setChip();var c=String((err&&(err.code||err.message))||'');if(/permission|insufficient/i.test(c))toast(T().rejoin)}})}
function migrateLocal(){try{ms.forEach(function(m){BBSync.setMilestone(msKey(m),msDoc(m))});var ev=[];try{ev=JSON.parse(localStorage.getItem('bbEvents'))||[]}catch(e){}ev.slice(-40).forEach(function(e){BBSync.addEvent(e.id,stripEv(e))});if(PROF&&PROF.name)BBSync.setBaby(PROF).catch(function(){})}catch(e){}}
/* Upload events saved locally while the family link was down (stuck on "connecting").
   An event leaves the local queue only after Firestore accepts it, so a failed upload
   never loses a log. Events stamped for a different family stay in the queue. */
function migrateLocalSafe(){var ev=localEvents();if(!ev.length)return;var fam=S.fam||'';ev.forEach(function(x){if(!x)return;if(x._lfam&&x._lfam!==fam)return;BBSync.addEvent(x.id,stripEv(x)).then(function(){dropLocal(x.id)}).catch(function(){})});renderFeed()}
function dropLocal(id){var ev=localEvents().filter(function(x){return x.id!==id});try{if(ev.length)localStorage.setItem('bbEvents',JSON.stringify(ev));else localStorage.removeItem('bbEvents')}catch(e){}renderFeed()}
function msDoc(m){var d={d:!!m.d,date:m.date||'',by:S.name||'',at:Date.now()};if(m.id==null)d.t=m.t;return d}
function stripEv(e){var o={type:e.type,by:e.by,at:e.at};if(e.text)o.text=e.text;if(e.extra)o.extra=e.extra;if(e.mkey)o.mkey=e.mkey;if(e.mid!=null)o.mid=e.mid;if(e.mt)o.mt=e.mt;if(e.date)o.date=e.date;return o}
function applyRemoteMs(items){var defs=(typeof msDefault!=='undefined')?msDefault:[];var next=[];var byId={};items.forEach(function(it){byId[it.id]=it});
for(var i=0;i<defs.length;i++){var key='d'+i;var it=byId[key];if(it)next.push({id:i,t:defs[i]?defs[i].t:'',d:!!it.d,date:it.date||''});else next.push({id:i,t:defs[i]?defs[i].t:'',d:false,date:''})}
items.forEach(function(it){if(it.id.indexOf('c_')===0)next.push({id:null,t:it.t||'',d:!!it.d,date:it.date||''})});
try{ms.length=0;next.forEach(function(m){ms.push(m)});saveMs();renderMs()}catch(e){}}
/* feed */
function rowHtml(icon,title,desc,time){return '<div class="feed-icon">'+icon+'</div><div class="feed-details"><h4>'+esc(title)+'</h4><p>'+desc+'</p></div><div class="feed-time">'+esc(time)+'</div>'}
var ACTK={nursing:'actNursing',bottle:'actBottle',diaper:'actDiaper',pump:'actPump',sleep:'actSleep',tasting:'actTasting'};
function locMV(e){try{if(e.type==='med'&&window.BBMedL)return window.BBMedL(e.mkey,e.at);if(e.type==='vit'&&window.BBVitL)return window.BBVitL(e.mkey,e.at)}catch(x){}return null}
function evTitle(e){var t=T();if(e.type==='car')return t.evCar;if(e.type==='day')return t.evDay;if(e.type==='ms')return (typeof msText!=='undefined'?msText().activity:t.msDone);
var mv=locMV(e);if(mv)return mv.t;
/* v73: type names always render in the viewer's language, not the language of whoever logged it */
try{var tr=translations[lang()]||translations.en;if(ACTK[e.type]&&tr&&tr[ACTK[e.type]])return tr[ACTK[e.type]]}catch(x){}
return e.text||''}
function locExtra(e){var x=e.extra;try{var mv=locMV(e);if(mv&&mv.e)return mv.e;
if(e.type==='sleep'&&e.mid!=null){if(e.mkey==='start')return edT().fell.replace('{t}',hhmm(e.mid));if(e.mkey==='end'&&e.at>e.mid)return hhmm(e.mid)+' → '+hhmm(e.at)+' • '+fmtDur((e.at-e.mid)/60000)}}catch(z){}return locParts(x)}
/* v73: stored details such as "פיפי", "ימין", "5 דקות", "בננה", "120 מ"ל" are shown in the viewer's language */
function locParts(x){if(!x)return x;try{var l=lang(),Q=window.BBQ||{},tr=window.BBU||{},cur=Q[l]||Q.en;if(!cur)return x;
return String(x).split(' • ').map(function(p){var q=p.trim(),m;
if((m=q.match(/^(\d+)\s*(מ"ל|מ״ל|ml|מל|مل|мл)$/i)))return m[1]+' '+cur.unit;
if((m=q.match(/^(\d+)\s*(דקות|דק'|דק׳|min|ד'|دقائق|мин)$/i)))return m[1]+' '+cur.min;
var k,i,a;for(k in Q){a=Q[k].dia;i=a?a.indexOf(q):-1;if(i>=0)return cur.dia[i];a=Q[k].foods;i=a?a.indexOf(q):-1;if(i>=0)return cur.foods[i]}
var ks=['optR','optL','optB'];for(k in tr){for(i=0;i<3;i++){if(tr[k]&&tr[k][ks[i]]===q&&tr[l]&&tr[l][ks[i]])return tr[l][ks[i]]}}
var sd={'ימין':0,'שמאל':1,'שניהם':2};if(sd[q]!=null&&tr[l]&&tr[l][ks[sd[q]]])return tr[l][ks[sd[q]]];
return p}).join(' • ')}catch(e){return x}}
function evDesc(e){var t=T();var parts=[];if(e.type==='ms'){var nm=e.mt||(e.mid!=null&&typeof msText!=='undefined'?(msText().defaults[e.mid]||''):'');if(nm)parts.push(nm);if(e.date)parts.push((typeof msText!=='undefined'?msText().activityDate+' ':'')+(typeof formatMsDate!=='undefined'?formatMsDate(e.date):e.date))}
var lx=locExtra(e);if(lx)parts.push(lx);else if(e.type==='bottle')parts.push(t.noAmt);var byn=decName(e.by).name||e.by||'';if(byn)parts.push(t.byX+byn);return esc(parts.join(' • '))}
function evTime(e){var d=new Date(e.at);var today=new Date();var same=d.toDateString()===today.toDateString();var hh=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');return same?hh:d.toLocaleDateString(lang(),{day:'numeric',month:'short'})+' '+hh}
window.__bbFeedV2=1;
var feedView='log',feedShown=6;
function mergedEvents(keepMarks){var out=[],seen={};
if(S.fam){S.events.forEach(function(e){if(!e)return;seen[e.id]=1;if(keepMarks||e.mkey!=='mark')out.push(e)});
localEvents().forEach(function(e){if(!e||seen[e.id])return;if(!keepMarks&&e.mkey==='mark')return;var c={};for(var k in e)c[k]=e[k];c._pending=1;out.push(c)})}
else{localEvents().forEach(function(e){if(!e)return;if(!keepMarks&&e.mkey==='mark')return;out.push(e)})}
out.sort(function(a,b){return (b.at||0)-(a.at||0)});return out}
function hhmm(ts){var d=new Date(ts);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function dayLbl(ts){var t=T(),d=new Date(ts),n=new Date();var a=new Date(d.getFullYear(),d.getMonth(),d.getDate()),b=new Date(n.getFullYear(),n.getMonth(),n.getDate());var diff=Math.round((b-a)/86400000);
if(diff===0)return t.today;if(diff===1)return t.yesterday;
return d.toLocaleDateString(lang(),{weekday:'long',day:'numeric',month:'long'})}
function feedChrome(){var feed=el('feedList');if(!feed)return null;
if(!el('bbFeedTabs')){var tabs=document.createElement('div');tabs.id='bbFeedTabs';tabs.className='bb-feedtabs';
[['log','tabLog'],['day','tabDay'],['week','tabWeek']].forEach(function(p){var b=document.createElement('button');b.type='button';b.id='bbFt_'+p[0];b.setAttribute('data-v',p[0]);b.onclick=function(){feedView=p[0];renderFeedUI()};tabs.appendChild(b)});
feed.parentNode.insertBefore(tabs,feed);
var rep=document.createElement('div');rep.id='bbFeedReport';rep.style.display='none';feed.parentNode.insertBefore(rep,feed.nextSibling)}
var t=T();[['log','tabLog'],['day','tabDay'],['week','tabWeek']].forEach(function(p){var b=el('bbFt_'+p[0]);b.textContent=t[p[1]];b.classList.toggle('on',feedView===p[0])});
return feed}
function renderFeedUI(){var feed=feedChrome();if(!feed)return;
var pdfB=document.querySelector('.pdf-export-btn');
if(pdfB){if(feedView==='log')pdfB.style.display='none';else{pdfB.style.display='';var pbt=el('pdf-btn-text')||pdfB;pbt.textContent=(feedView==='day'?T().pdfD:T().pdfW);pdfB.onclick=function(){window.exportPDF(feedView==='day'?1:7)}}}
var rep=el('bbFeedReport'),empty=el('feedEmpty'),more=el('bbFeedMore');
if(feedView!=='log'){feed.style.display='none';if(empty)empty.style.display='none';if(more)more.style.display='none';rep.style.display='';renderReport(feedView==='day'?1:7);return}
rep.style.display='none';feed.style.display='';if(more)more.style.display='';
feed.querySelectorAll('[data-bbv2]').forEach(function(n){n.remove()});
var evs=mergedEvents(false),shown=evs.slice(0,feedShown),lastKey='';
shown.forEach(function(e){var k=dayLbl(e.at);
if(k!==lastKey){lastKey=k;var h=document.createElement('div');h.className='bb-day-head';h.setAttribute('data-bbv2','1');h.textContent=k;feed.appendChild(h)}
var d=document.createElement('div');d.className='feed-item'+(e._pending?' bb-pending':'');d.setAttribute('data-bbv2','1');
d.innerHTML=rowHtml(actIcon(e.type),evTitle(e),evDesc(e)+(e._pending?' · '+esc(T().pendingLocal):''),hhmm(e.at));if(e.type==='bottle'&&!e._pending&&e.id&&!/\d/.test(String(e.extra||''))){var eb=document.createElement('button');eb.type='button';eb.className='bb-ae';eb.setAttribute('aria-label',T().bEditT);eb.textContent='✏️';eb.onclick=function(ev){ev.stopPropagation();openAmtEdit(e)};d.appendChild(eb)}if(editable(e)){d.classList.add('bb-tap');d.onclick=function(){openEvEdit(e)};var pe=document.createElement('span');pe.className='bb-pen';pe.textContent='✎';pe.setAttribute('aria-hidden','true');d.appendChild(pe)}feed.appendChild(d)});
if(empty)empty.style.display=evs.length?'none':'';
if(!more){more=document.createElement('div');more.id='bbFeedMore';feed.parentNode.insertBefore(more,el('bbFeedReport'))}
if(evs.length>feedShown){more.innerHTML='<button type="button" class="btn-submit bb-sec bb-more" id="bbMoreBtn">'+esc(T().showMore)+' ('+(evs.length-feedShown)+')</button>';
el('bbMoreBtn').onclick=function(){feedShown+=20;renderFeedUI()}}
else more.innerHTML=''}
function pMl(x){var m=String(x||'').match(/(\d+)\s*(מ"ל|מ״ל|ml|מל|مل|мл)/i);return m?+m[1]:0}
function pMin(x){var m=String(x||'').match(/(\d+)\s*(דקות|דק'|דק׳|min|ד')/i);return m?+m[1]:0}
function fmtDur(min){var t=T(),h=Math.floor(min/60),r=Math.round(min%60);if(h&&r)return h+' '+t.hU+' '+r+' '+t.mU;if(h)return h+' '+t.hU;return r+' '+t.mU}
var RTOT={he:'סה״כ',en:'total',es:'total',ar:'المجموع',ru:'всего',fr:'total'};
var RN={
he:{nursing:['הנקה','הנקות'],bottle:['בקבוק','בקבוקים'],pump:['שאיבה','שאיבות'],sleep:['שינה','שינות'],diaper:['החתלה','החתלות'],tasting:['ארוחת מוצקים','ארוחות מוצקים'],vit:['ויטמין','ויטמינים'],med:['תרופה','תרופות']},
en:{nursing:['breastfeed','breastfeeds'],bottle:['bottle','bottles'],pump:['pump','pumps'],sleep:['sleep','sleeps'],diaper:['diaper','diapers'],tasting:['solid food log','solid food logs'],vit:['vitamin','vitamins'],med:['medicine','medicines']},
es:{nursing:['toma de pecho','tomas de pecho'],bottle:['biberón','biberones'],pump:['extracción','extracciones'],sleep:['siesta','siestas'],diaper:['pañal','pañales'],tasting:['registro de sólidos','registros de sólidos'],vit:['vitamina','vitaminas'],med:['medicamento','medicamentos']},
ar:{nursing:['رضعة طبيعية','رضعات طبيعية'],bottle:['زجاجة','زجاجات'],pump:['شفطة','شفطات'],sleep:['نومة','نومات'],diaper:['حفاض','حفاضات'],tasting:['تسجيل أطعمة صلبة','تسجيلات أطعمة صلبة'],vit:['فيتامين','فيتامينات'],med:['دواء','أدوية']},
ru:{nursing:['кормление грудью','кормления грудью','кормлений грудью'],bottle:['бутылочка','бутылочки','бутылочек'],pump:['сцеживание','сцеживания','сцеживаний'],sleep:['сон','сна','снов'],diaper:['смена подгузника','смены подгузника','смен подгузника'],tasting:['запись твёрдой пищи','записи твёрдой пищи','записей твёрдой пищи'],vit:['витамин','витамина','витаминов'],med:['лекарство','лекарства','лекарств']},
fr:{nursing:['tétée','tétées'],bottle:['biberon','biberons'],pump:['extraction','extractions'],sleep:['sommeil','sommeils'],diaper:['couche','couches'],tasting:['repas solide','repas solides'],vit:['vitamine','vitamines'],med:['médicament','médicaments']}};
function rplural(l,k,n){var f=(RN[l]||RN.en)[k];if(l==='ru'){var m=n%10,h=n%100;return f[(m===1&&h!==11)?0:((m>=2&&m<=4&&(h<12||h>14))?1:2)]}return n===1?f[0]:f[1]}
function renderReport(days){var rep=el('bbFeedReport'),t=T();if(!rep)return;
var n=new Date(),from=new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime()-(days-1)*86400000;
var evs=mergedEvents(true).filter(function(e){return (e.at||0)>=from});
var feeds=0,nn=0,bn=0,pn=0,bml=0,bmin=0,pml=0,sleepN=0,sleepMin=0,dia=0,foods=0,vit=0,med=0,car=0,day=0;
evs.forEach(function(e){var x=e.extra||'';
if(e.type==='nursing'){feeds++;nn++;bmin+=pMin(x)}
else if(e.type==='bottle'){feeds++;bn++;bml+=pMl(x)}
else if(e.type==='pump'){pn++;pml+=pMl(x)}
else if(e.type==='sleep'){if(e.mkey==='end'){sleepN++;if(e.mid)sleepMin+=Math.max(0,((e.at||0)-(e.mid||0))/60000)}}
else if(e.type==='diaper')dia++;
else if(e.type==='tasting'){if(e.mkey!=='mark')foods++}
else if(e.type==='vit')vit++;
else if(e.type==='med')med++;
else if(e.type==='car')car++;
else if(e.type==='day')day++});
var rows=[];var L2=lang(),RT=RTOT[L2]||RTOT.en;
function nf(v){return v.toLocaleString(L2==='ar'?'en':L2)}
function ph(k,n,extra){return nf(n)+' '+rplural(L2,k,n)+(extra?' · '+RT+' '+extra:'')}
if(bn)rows.push(['🍼',ph('bottle',bn,bml?nf(bml)+' '+t.mlU:'')]);
if(nn)rows.push(['🤱',ph('nursing',nn,bmin?fmtDur(bmin):'')]);
if(pn)rows.push(['🥛',ph('pump',pn,pml?nf(pml)+' '+t.mlU:'')]);
if(sleepN)rows.push(['😴',ph('sleep',sleepN,sleepMin>0?fmtDur(sleepMin):'')]);
if(dia)rows.push(['🧷',ph('diaper',dia)]);
if(foods)rows.push(['🥑',ph('tasting',foods)]);
if(vit)rows.push(['💊',ph('vit',vit)]);
if(med)rows.push(['🌡️',ph('med',med)]);
if(car||day){var cd=[];if(car)cd.push('🚗 '+car);if(day)cd.push('🏫 '+day);rows.push(['🚗',t.repCarDay,cd.join(' · ')])}
rep.innerHTML=rows.length?rows.map(function(r){return '<div class="bb-rep-row"><span class="ic">'+r[0]+'</span><span class="lb">'+esc(r[1])+'</span>'+(r.length>2?'<span class="val">'+esc(r[2])+'</span>':'')+'</div>'}).join(''):'<div class="bb-rep-empty">'+esc(t.repEmpty)+'</div>'}
function openAmtEdit(e){var t=T(),d=el('bbAmtModal');if(!d){d=document.createElement('div');d.id='bbAmtModal';d.className='modal';document.body.appendChild(d);d.addEventListener('click',function(ev){if(ev.target===d)d.style.display='none'})}
var cur=pMl(e.extra),rtl=(lang()==='he'||lang()==='ar');
d.innerHTML='<div class="modal-content bb-fam" dir="'+(rtl?'rtl':'ltr')+'"><div class="modal-header"><h3>'+esc(t.bEditT)+'</h3><button class="close-btn" id="bamX" type="button">✕</button></div><div class="bb-amt-row"><input id="bamIn" class="bb-inp" type="number" inputmode="numeric" min="1" max="500" step="5" dir="ltr" value="'+(cur||'')+'"><span class="bb-amt-u">'+esc(t.mlU)+'</span></div><button class="btn-submit" id="bamSave" type="button">'+esc(t.bEditS)+'</button><button class="bb-leave" id="bamCancel" type="button">'+esc(t.bEditC)+'</button></div>';
d.style.display='flex';el('bamX').onclick=el('bamCancel').onclick=function(){d.style.display='none'};
el('bamSave').onclick=function(){var v=Math.round(+el('bamIn').value);if(!(v>=1&&v<=500)){el('bamIn').focus();return}saveAmt(e,v);d.style.display='none'};
setTimeout(function(){try{el('bamIn').focus()}catch(x){}},50)}
function saveAmt(e,v){var parts=String(e.extra||'').split(' • ').map(function(p){return p.trim()}).filter(Boolean).filter(function(p){return !/^\d+\s*(מ"ל|מ״ל|ml|מל|مل|мл)$/i.test(p)});
parts.unshift(v+' '+T().mlU);var nx=parts.join(' • ');
if(S.fam&&S.inited){var o=stripEv(e);o.extra=nx;e.extra=nx;renderFeed();BBSync.addEvent(e.id,o).catch(function(){})}
else{var ev=localEvents();ev.forEach(function(x){if(x.id===e.id)x.extra=nx});try{localStorage.setItem('bbEvents',JSON.stringify(ev))}catch(x){}renderFeed()}
toast(T().saved)}
/* v73: tap a feed row to correct its time (sleep start/end, nursing duration, any other row's time) */
var ED={
he:{t:'עריכת פעילות',tm:'שעה',st:'שעת הירדמות',en:'שעת התעוררות',du:'משך (דקות)',sv:'שמירה',cn:'ביטול',bad:'השעות לא הגיוניות, בדקו שוב',fell:'נרדם/ה ב-{t}'},
en:{t:'Edit activity',tm:'Time',st:'Fell asleep',en:'Woke up',du:'Duration (min)',sv:'Save',cn:'Cancel',bad:'Check the times',fell:'Fell asleep {t}'},
es:{t:'Editar actividad',tm:'Hora',st:'Se durmió',en:'Se despertó',du:'Duración (min)',sv:'Guardar',cn:'Cancelar',bad:'Revisa las horas',fell:'Se durmió {t}'},
ar:{t:'تعديل النشاط',tm:'الوقت',st:'وقت النوم',en:'وقت الاستيقاظ',du:'المدة (دقائق)',sv:'حفظ',cn:'إلغاء',bad:'تحققي من الأوقات',fell:'نام {t}'},
ru:{t:'Изменить запись',tm:'Время',st:'Заснул(а)',en:'Проснулся(ась)',du:'Длительность (мин)',sv:'Сохранить',cn:'Отмена',bad:'Проверьте время',fell:'Заснул(а) {t}'},
fr:{t:'Modifier l’activité',tm:'Heure',st:'Endormi à',en:'Réveillé à',du:'Durée (min)',sv:'Enregistrer',cn:'Annuler',bad:'Vérifiez les heures',fell:'Endormi {t}'}};
function edT(){return ED[lang()]||ED.en}
function p2(n){return n<10?'0'+n:''+n}
function dtl(ts){var d=new Date(ts);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())+'T'+p2(d.getHours())+':'+p2(d.getMinutes())}
function editable(e){return !!(e&&e.id&&!e._pending&&e.type!=='ms'&&e.mkey!=='mark')}
function allEv(){return S.fam&&S.inited?S.events:localEvents()}
function persistEv(x){if(S.fam&&S.inited){BBSync.addEvent(x.id,stripEv(x)).catch(function(){})}else{var ev=localEvents();ev.forEach(function(y){if(y.id===x.id)for(var k in x)if(k.charAt(0)!=='_'||k==='_lfam')y[k]=x[k]});try{localStorage.setItem('bbEvents',JSON.stringify(ev))}catch(z){}}}
function openEvEdit(e){var t=edT(),rtl=(lang()==='he'||lang()==='ar'),all=allEv(),kind='time',endE=null,startE=null;
if(e.type==='sleep'&&e.mid!=null){if(e.mkey==='end'){endE=e;startE=all.filter(function(x){return x&&x.type==='sleep'&&x.mkey==='start'&&x.mid===e.mid})[0]||null;kind='sleep'}
else if(e.mkey==='start'){var m=all.filter(function(x){return x&&x.type==='sleep'&&x.mkey==='end'&&x.mid===e.mid})[0];if(m){endE=m;startE=e;kind='sleep'}else{startE=e;kind='open'}}}
var isNurs=(e.type==='nursing'),curMin=pMin(e.extra);
var d=el('bbEvModal');if(!d){d=document.createElement('div');d.id='bbEvModal';d.className='modal';document.body.appendChild(d);d.addEventListener('click',function(ev){if(ev.target===d)d.style.display='none'})}
var f='';
if(kind==='sleep'){f='<label class="bb-el" for="bevS">'+esc(t.st)+'</label><input id="bevS" class="bb-inp" type="datetime-local" dir="ltr" value="'+dtl(endE.mid)+'"><label class="bb-el" for="bevE">'+esc(t.en)+'</label><input id="bevE" class="bb-inp" type="datetime-local" dir="ltr" value="'+dtl(endE.at)+'">'}
else if(kind==='open'){f='<label class="bb-el" for="bevS">'+esc(t.st)+'</label><input id="bevS" class="bb-inp" type="datetime-local" dir="ltr" value="'+dtl(startE.mid)+'">'}
else{f='<label class="bb-el" for="bevT">'+esc(t.tm)+'</label><input id="bevT" class="bb-inp" type="datetime-local" dir="ltr" value="'+dtl(e.at)+'">';
if(isNurs)f+='<label class="bb-el" for="bevD">'+esc(t.du)+'</label><input id="bevD" class="bb-inp" type="number" inputmode="numeric" min="0" max="180" dir="ltr" value="'+(curMin||'')+'">'}
d.innerHTML='<div class="modal-content bb-fam" dir="'+(rtl?'rtl':'ltr')+'"><div class="modal-header"><h3>'+esc(evTitle(e)||t.t)+' · '+esc(t.t)+'</h3><button class="close-btn" id="bevX" type="button">✕</button></div>'+f+'<div class="bs-msg" id="bevM" style="color:#c0392b;font-size:13px;min-height:16px;margin-top:6px"></div><button class="btn-submit" id="bevSave" type="button">'+esc(t.sv)+'</button><button class="bb-leave" id="bevCancel" type="button">'+esc(t.cn)+'</button></div>';
d.style.display='flex';el('bevX').onclick=el('bevCancel').onclick=function(){d.style.display='none'};
function bad(){el('bevM').textContent=t.bad}
el('bevSave').onclick=function(){var now=Date.now()+90000,v;
if(kind==='sleep'){var st=new Date(el('bevS').value).getTime(),en=new Date(el('bevE').value).getTime();if(!(st>0)||!(en>0)||en<=st||en>now||en-st>72*3600000)return bad();
var oldMid=endE.mid;endE.mid=st;endE.at=en;endE.extra=hhmm(st)+' → '+hhmm(en)+' • '+fmtDur((en-st)/60000);persistEv(endE);
if(startE){startE.mid=st;startE.at=st;startE.extra=t.fell.replace('{t}',hhmm(st));persistEv(startE)}}
else if(kind==='open'){var s2=new Date(el('bevS').value).getTime();if(!(s2>0)||s2>now)return bad();startE.mid=s2;startE.at=s2;startE.extra=t.fell.replace('{t}',hhmm(s2));persistEv(startE)}
else{v=new Date(el('bevT').value).getTime();if(!(v>0)||v>now)return bad();e.at=v;
if(isNurs){var mn=Math.round(+el('bevD').value||0);if(mn<0||mn>180)return bad();var parts=String(e.extra||'').split(' • ').map(function(p){return p.trim()}).filter(Boolean).filter(function(p){return !/^\d+\s*(דקות|דק'|דק׳|min|ד')$/i.test(p)});if(mn)parts.push(mn+' '+T().mU);e.extra=parts.join(' • ')}
persistEv(e)}
d.style.display='none';renderFeed();try{if(window.BBSleep&&document.getElementById('bsBanner'))document.getElementById('bsBanner').style.display='none'}catch(x){}toast(T().saved)}}
function renderFeed(){renderFeedUI()}
function localEvents(){try{return JSON.parse(localStorage.getItem('bbEvents'))||[]}catch(e){return[]}}
function pushLocalEvent(e){e._lfam=S.fam||'';var ev=localEvents();ev.push(e);if(ev.length>60)ev=ev.slice(-60);try{localStorage.setItem('bbEvents',JSON.stringify(ev))}catch(e2){}}
function renderLocalEvents(){renderFeedUI()}
function pushEvent(e){e.at=Date.now();e.by=encName(S.name)||'';e.id='e_'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);if(S.fam&&S.inited){BBSync.addEvent(e.id,stripEv(e)).then(function(){if(window.BBPush&&e.mkey!=='mark')BBPush.notify(e)}).catch(function(){})}else{pushLocalEvent(e);renderLocalEvents();renderFeed()}
toast(S.fam?T().saved:T().savedLocal);setChip(true)}
window.BBEv={push:pushEvent,list:function(){return S.fam?S.events.slice():localEvents().slice().reverse()},remove:function(id){if(S.fam&&S.inited)return BBSync.removeEvent(id);var ev=localEvents().filter(function(x){return x.id!==id});try{localStorage.setItem('bbEvents',JSON.stringify(ev))}catch(e){}renderLocalEvents();return Promise.resolve()},name:function(){return encName(S.name)||''}};
/* wrappers over original functions */
var _triggerEvent=window.triggerEvent;
window.triggerEvent=function(type){var isCar=type==='car_exit';pushEvent({type:isCar?'car':'day',text:isCar?T().evCar:T().evDay});var btn=el(isCar?'btn-car':'btn-day');if(btn){btn.classList.add('bb-flash');setTimeout(function(){btn.classList.remove('bb-flash')},1400)}};
var _openModal=window.openModal;
window.openModal=function(type){window.__bbActType=type;_openModal(type)};
var _saveActivity=window.saveActivity;
window.saveActivity=function(){var detail=(el('actionDetail')||{}).value||'';var type=window.__bbActType||'';var side='';if(type==='nursing'&&el('sideGroup')&&el('sideGroup').style.display!=='none'){side=(el('nursingSide')||{}).value||''}
var extra=[side,detail].filter(Boolean).join(' • ');pushEvent({type:type||'activity',text:actLabel(type)||detail||'✨',extra:extra});if(el('actionDetail'))el('actionDetail').value='';closeModal()};
var _saveMsDate=window.saveMsDate;
window.saveMsDate=function(){var idx=msEditingIndex,mode=msDateMode;var before=idx!=null?{d:ms[idx].d,date:ms[idx].date}:null;_saveMsDate();if(!S.fam||!S.inited||idx==null)return;var m=ms[idx];BBSync.setMilestone(msKey(m),msDoc(m)).catch(function(){});
if(m.d&&(!before.d||before.date!==m.date)){var e={type:'ms',mkey:msKey(m),date:m.date,at:Date.now(),by:encName(S.name)||''};if(m.id!=null)e.mid=m.id;else e.mt=m.t;BBSync.addEvent('ms_'+e.mkey,e).then(function(){if(window.BBPush&&e.mkey!=='mark')BBPush.notify(e)}).catch(function(){});toast(T().saved);setChip(true)}};
var _unmarkMs=window.unmarkMs;
window.unmarkMs=function(index){var key=msKey(ms[index]);_unmarkMs(index);if(S.fam&&S.inited){BBSync.removeMilestone(key).catch(function(){});BBSync.removeEvent('ms_'+key).catch(function(){})}};
var _addMs=window.addMs;
window.addMs=function(){_addMs();if(S.fam&&S.inited){var m=ms[ms.length-1];if(m)BBSync.setMilestone(msKey(m),msDoc(m)).catch(function(){})}};
/* baby profile */
var PROF=null;try{PROF=JSON.parse(localStorage.getItem('bbProfile'))}catch(e){}
var PI={
he:{onbT:'👶 ברוכה הבאה ל-BébéSync!',onbS:'לפני שמתחילים — ספרי לנו מי התינוק. הפרטים יסונכרנו עם כל המשפחה.',pName:'שם התינוק/ת',pBoy:'בן 👦',pGirl:'בת 👧',pBirth:'תאריך לידה',pPlace:'מקום / גן (לא חובה)',pAll:'אלרגיות (חובה)',pAllNone:'אין אלרגיות ✔️',pAllHas:'יש אלרגיות ⚠️',pAllPh:'למשל: בוטנים, חלבון חלב…',pNotes:'הערות (לא חובה)',pSave:'שמירה והתחלה',pLater:'אולי אחר כך',pNeed:'חסרים שם, מין, תאריך לידה או אלרגיות',pSaved:'✓ הפרופיל נשמר',editT:'✏️ פרטי התינוק',msHead:'🌟 אבני הדרך של ',sonOf:'בן',dauOf:'בת',monthsW:'חודשים',yearsW:'שנים',andW:'ו-'},
en:{onbT:'👶 Welcome to BébéSync!',onbS:'Before we start — tell us about the baby. Details sync with the whole family.',pName:"Baby's name",pBoy:'Boy 👦',pGirl:'Girl 👧',pBirth:'Birth date',pPlace:'Place / daycare (optional)',pAll:'Allergies (required)',pAllNone:'No allergies ✔️',pAllHas:'Has allergies ⚠️',pAllPh:'e.g. peanuts, milk protein…',pNotes:'Notes (optional)',pSave:'Save and start',pLater:'Maybe later',pNeed:'Name, gender, birth date or allergies missing',pSaved:'✓ Profile saved',editT:'✏️ Baby details',msHead:'🌟 Milestones of ',sonOf:'',dauOf:'',monthsW:'months',yearsW:'years',andW:' '},
es:{onbT:'👶 ¡Bienvenida a BébéSync!',onbS:'Antes de empezar, cuéntanos sobre el bebé. Los datos se sincronizan con la familia.',pName:'Nombre del bebé',pBoy:'Niño 👦',pGirl:'Niña 👧',pBirth:'Fecha de nacimiento',pPlace:'Lugar / guardería (opcional)',pAll:'Alergias (obligatorio)',pAllNone:'Sin alergias ✔️',pAllHas:'Tiene alergias ⚠️',pAllPh:'ej. cacahuates, leche…',pNotes:'Notas (opcional)',pSave:'Guardar y empezar',pLater:'Quizás luego',pNeed:'Faltan nombre, sexo, fecha o alergias',pSaved:'✓ Perfil guardado',editT:'✏️ Datos del bebé',msHead:'🌟 Hitos de ',sonOf:'',dauOf:'',monthsW:'meses',yearsW:'años',andW:' '},
ar:{onbT:'👶 أهلاً بك في BébéSync!',onbS:'قبل أن نبدأ — أخبرينا عن الطفل. تتم مزامنة البيانات مع العائلة.',pName:'اسم الطفل/ة',pBoy:'ولد 👦',pGirl:'بنت 👧',pBirth:'تاريخ الولادة',pPlace:'المكان / الحضانة (اختياري)',pAll:'الحساسية (إلزامي)',pAllNone:'لا توجد حساسية ✔️',pAllHas:'لديه حساسية ⚠️',pAllPh:'مثال: فول سوداني، حليب…',pNotes:'ملاحظات (اختياري)',pSave:'حفظ والبدء',pLater:'لاحقاً',pNeed:'ينقص الاسم أو الجنس أو تاريخ الولادة أو الحساسية',pSaved:'✓ حُفظ الملف',editT:'✏️ بيانات الطفل',msHead:'🌟 مراحل ',sonOf:'ابن',dauOf:'ابنة',monthsW:'أشهر',yearsW:'سنوات',andW:'و-'},
ru:{onbT:'👶 Добро пожаловать в BébéSync!',onbS:'Сначала расскажите о малыше. Данные синхронизируются с семьёй.',pName:'Имя малыша',pBoy:'Мальчик 👦',pGirl:'Девочка 👧',pBirth:'Дата рождения',pPlace:'Место / сад (необязательно)',pAll:'Аллергии (обязательно)',pAllNone:'Нет аллергий ✔️',pAllHas:'Есть аллергии ⚠️',pAllPh:'напр. арахис, молоко…',pNotes:'Заметки (необязательно)',pSave:'Сохранить и начать',pLater:'Позже',pNeed:'Не хватает имени, пола, даты или аллергий',pSaved:'✓ Профиль сохранён',editT:'✏️ Данные малыша',msHead:'🌟 Этапы: ',sonOf:'',dauOf:'',monthsW:'мес.',yearsW:'г.',andW:' '},
fr:{onbT:'👶 Bienvenue sur BébéSync !',onbS:'Avant de commencer, parlez-nous du bébé. Les infos se synchronisent avec la famille.',pName:'Prénom du bébé',pBoy:'Garçon 👦',pGirl:'Fille 👧',pBirth:'Date de naissance',pPlace:'Lieu / crèche (facultatif)',pAll:'Allergies (obligatoire)',pAllNone:'Pas d’allergies ✔️',pAllHas:'A des allergies ⚠️',pAllPh:'ex. cacahuètes, lait…',pNotes:'Remarques (facultatif)',pSave:'Enregistrer et commencer',pLater:'Plus tard',pNeed:'Il manque le prénom, le sexe, la date ou les allergies',pSaved:'✓ Profil enregistré',editT:'✏️ Infos du bébé',msHead:'🌟 Étapes de ',sonOf:'',dauOf:'',monthsW:'mois',yearsW:'ans',andW:' '}};
function P(){var l=lang();return PI[l]||PI.he}
function monthsOld(b){var d=new Date(b+'T12:00:00');if(isNaN(d))return null;var n=new Date();var m=(n.getFullYear()-d.getFullYear())*12+(n.getMonth()-d.getMonth());if(n.getDate()<d.getDate())m--;return m<0?0:m}
function ageStr(){if(!PROF||!PROF.birth)return '';var m=monthsOld(PROF.birth);if(m==null)return '';var p=P();var a;if(m<24)a=m+' '+p.monthsW;else{var y=Math.floor(m/12),rm=m%12;a=y+' '+p.yearsW+(rm?' '+p.andW+rm+' '+p.monthsW:'')}
if(lang()==='he')return (PROF.gender==='girl'?p.dauOf:p.sonOf)+' '+a;return a}
var AL={
he:{ftT:"טעימות",ftSub:"נבדקו {n} מתוך {m} מאכלים",ftZero:"{m} מאכלים מחכים לטעימה ראשונה",ftDone:"כל {m} המאכלים נבדקו",ftNone:"ללא אלרגיות מוכרות",ftMore:"מאכלים נוספים",ftCats:["פירות", "ירקות", "דגנים וקטניות", "חלבונים", "מוצרי חלב", "ממרחים"],unk:'עדיין לא נבדקו כל המאכלים · נבדקו {n} מתוך {m}',all:'נבדקו כל המאכלים ברשימה ({m} מתוך {m})',has:'⚠️ אלרגיות: ',title:"טעימות",kn:'אלרגיות מוכרות',knPh:'למשל: בוטנים, חלבון חלב…',knSave:'שמירה',knClear:'אין אלרגיה רשומה',tl:'מאכלים שנבדקו ({n} מתוך {m})',tlSub:'לחצי על מאכל כדי לסמן שנבדק. לחיצה נוספת מבטלת.',tested:'נבדק ✓',tag:'טעימה נרשמה ביומן',note:'רישום בלבד, לא ייעוץ רפואי. בכל שאלה יש לפנות לרופא/ה.',saved:'✓ נשמר',close:'סגירה',addPh:'מאכל אחר…',add:'הוספה',dup:'המאכל כבר ברשימה'},
en:{ftT:"Tastings",ftSub:"{n} of {m} foods tested",ftZero:"{m} foods waiting for a first taste",ftDone:"All {m} foods tested",ftNone:"No known allergies",ftMore:"More foods",ftCats:["Fruits", "Vegetables", "Grains & legumes", "Protein", "Dairy", "Spreads"],unk:'Not all foods tested yet · {n} of {m} tested',all:'All listed foods tested ({m} of {m})',has:'⚠️ Allergies: ',title:"Tastings",kn:'Known allergies',knPh:'e.g. peanuts, milk protein…',knSave:'Save',knClear:'No allergy recorded',tl:'Foods tested ({n} of {m})',tlSub:'Tap a food to mark it as tested. Tap again to undo.',tested:'Tested ✓',tag:'Tasting logged',note:'A record only, not medical advice. Ask your doctor with any question.',saved:'✓ Saved',close:'Close',addPh:'Another food…',add:'Add',dup:'Already on the list'},
es:{ftT:"Pruebas",ftSub:"{n} de {m} alimentos probados",ftZero:"{m} alimentos esperan su primera prueba",ftDone:"Los {m} alimentos probados",ftNone:"Sin alergias conocidas",ftMore:"Más alimentos",ftCats:["Frutas", "Verduras", "Cereales y legumbres", "Proteínas", "Lácteos", "Cremas"],unk:'Aún no se han probado todos los alimentos · {n} de {m} probados',all:'Todos los alimentos de la lista probados ({m} de {m})',has:'⚠️ Alergias: ',title:"Pruebas",kn:'Alergias conocidas',knPh:'ej. cacahuetes, leche…',knSave:'Guardar',knClear:'Sin alergia registrada',tl:'Alimentos probados ({n} de {m})',tlSub:'Toca un alimento para marcarlo como probado. Toca otra vez para deshacer.',tested:'Probado ✓',tag:'Prueba registrada',note:'Solo un registro, no es consejo médico. Consulta a tu médico ante cualquier duda.',saved:'✓ Guardado',close:'Cerrar',addPh:'Otro alimento…',add:'Añadir',dup:'Ya está en la lista'},
ar:{ftT:"التذوق",ftSub:"جُرّب {n} من {m} طعامًا",ftZero:"{m} طعامًا بانتظار أول تذوق",ftDone:"جُرّبت كل الأطعمة ({m})",ftNone:"لا توجد حساسية معروفة",ftMore:"أطعمة أخرى",ftCats:["فواكه", "خضار", "حبوب وبقوليات", "بروتين", "ألبان", "معاجين"],unk:'لم تُجرَّب كل الأطعمة بعد · جُرّب {n} من {m}',all:'جُرّبت كل الأطعمة في القائمة ({m} من {m})',has:'⚠️ حساسية: ',title:"التذوق",kn:'الحساسية المعروفة',knPh:'مثال: فول سوداني، حليب…',knSave:'حفظ',knClear:'لا توجد حساسية مسجلة',tl:'الأطعمة المجرّبة ({n} من {m})',tlSub:'اضغطي على طعام لتحديده كمجرَّب. اضغطي مرة أخرى للتراجع.',tested:'جُرّب ✓',tag:'سُجّل التذوق',note:'تسجيل فقط وليس نصيحة طبية. استشيري الطبيب عند أي سؤال.',saved:'✓ حُفظ',close:'إغلاق',addPh:'طعام آخر…',add:'إضافة',dup:'موجود في القائمة'},
ru:{ftT:"Прикорм",ftSub:"Пробовали {n} из {m} продуктов",ftZero:"{m} продуктов ждут первой пробы",ftDone:"Все {m} продуктов опробованы",ftNone:"Известных аллергий нет",ftMore:"Другое",ftCats:["Фрукты", "Овощи", "Крупы и бобовые", "Белок", "Молочное", "Пасты"],unk:'Не все продукты ещё пробовали · {n} из {m}',all:'Все продукты из списка пробовали ({m} из {m})',has:'⚠️ Аллергии: ',title:"Прикорм",kn:'Известные аллергии',knPh:'напр. арахис, молоко…',knSave:'Сохранить',knClear:'Аллергия не записана',tl:'Опробованные продукты ({n} из {m})',tlSub:'Нажмите на продукт, чтобы отметить его как опробованный. Повторное нажатие отменяет.',tested:'Пробовали ✓',tag:'Проба записана',note:'Только запись, не медицинский совет. С вопросами обращайтесь к врачу.',saved:'✓ Сохранено',close:'Закрыть',addPh:'Другой продукт…',add:'Добавить',dup:'Уже в списке'},
fr:{ftT:"Dégustations",ftSub:"{n} aliments sur {m} testés",ftZero:"{m} aliments attendent une première dégustation",ftDone:"Les {m} aliments sont testés",ftNone:"Aucune allergie connue",ftMore:"Autres",ftCats:["Fruits", "Légumes", "Céréales et légumineuses", "Protéines", "Produits laitiers", "Pâtes à tartiner"],unk:'Tous les aliments ne sont pas encore testés · {n} sur {m} testés',all:'Tous les aliments de la liste testés ({m} sur {m})',has:'⚠️ Allergies : ',title:"Dégustations",kn:'Allergies connues',knPh:'ex. cacahuètes, lait…',knSave:'Enregistrer',knClear:'Aucune allergie notée',tl:'Aliments testés ({n} sur {m})',tlSub:'Touchez un aliment pour le marquer comme testé. Touchez encore pour annuler.',tested:'Testé ✓',tag:'Dégustation notée',note:'Simple suivi, pas un avis médical. Demandez à votre médecin en cas de question.',saved:'✓ Enregistré',close:'Fermer',addPh:'Autre aliment…',add:'Ajouter',dup:'Déjà dans la liste'}};
function AT(){return AL[lang()]||AL.he}
function afill(s,n,m){return s.replace(/\{n\}/g,n).replace(/\{m\}/g,m)}
function foodsList(){var Q=window.BBQ||{};var cur=(Q[lang()]||Q.he||{}).foods||[];return cur}
/* tasting events that match a food (any language) */
function tastedMap(){var Q=window.BBQ||{},cur=foodsList(),out={};var evs=(window.BBEv&&BBEv.list())||[];
var names=cur.map(function(_,i){var a=[];Object.keys(Q).forEach(function(l){var f=Q[l]&&Q[l].foods&&Q[l].foods[i];if(f)a.push(String(f).toLowerCase())});return a});
evs.forEach(function(e){if(!e||e.type!=='tasting'||!e.extra)return;var parts=String(e.extra).split(' • ').map(function(x){return x.trim().toLowerCase()});
names.forEach(function(a,i){if(a.some(function(nm){return parts.indexOf(nm)>=0})){(out[i]=out[i]||[]).push(e)}})});return out}
function tastedCount(){var m=tastedMap();return Object.keys(m).length}
/* custom foods: tasting events whose name is not in the built-in list (any language).
   They live in the family event log, so they sync like every other tasting. */
function allBuiltinNames(){var Q=window.BBQ||{},out=[];Object.keys(Q).forEach(function(l){(Q[l].foods||[]).forEach(function(f){out.push(String(f).toLowerCase())})});return out}
function customFoods(){var evs=(window.BBEv&&BBEv.list())||[],bi=allBuiltinNames(),out=[],seen={};
evs.forEach(function(e){if(!e||e.type!=='tasting'||!e.extra)return;var nm=String(e.extra).trim(),k=nm.toLowerCase();
if(!k||bi.indexOf(k)>=0||seen[k])return;seen[k]=1;out.push(nm)});return out}
function addCustomFood(){var a=AT(),inp=el('alCustInp');if(!inp)return;var nm=inp.value.replace(/[\u2022\u2023]/g,'').trim();
if(!nm)return;var k=nm.toLowerCase();
if(allBuiltinNames().indexOf(k)>=0||customFoods().some(function(c){return c.toLowerCase()===k})){toast(a.dup);return}
var tr=(typeof translations!=='undefined'&&translations[lang()])||{};
pushEvent({type:'tasting',text:AT().ftT,extra:nm,mkey:'mark'});
inp.value='';setTimeout(function(){renderAllergyModal(false);renderBanner()},200);setTimeout(function(){renderAllergyModal(false);renderBanner()},1300)}
function renderBanner(){var host=document.querySelector('#appTab .bt-card')||document.querySelector('#appTab .card');if(!host)return;var b=el('bbAllergy'),ln=el('bbAlLine');
if(!PROF||!PROF.name){if(b)b.remove();if(ln)ln.remove();return}
var a=AT(),m=foodsList().length,n=tastedCount(),done=m&&n>=m,pct=m?Math.min(100,Math.round(n*100/m)):0;
if(!b){b=document.createElement('div');b.id='bbAllergy';b.setAttribute('role','button');b.tabIndex=0;b.onclick=openAllergyModal;b.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openAllergyModal()}};host.parentNode.insertBefore(b,host.nextSibling)}
if(!ln){ln=document.createElement('div');ln.id='bbAlLine';b.parentNode.insertBefore(ln,b.nextSibling)}
var chev=(lang()==='he'||lang()==='ar')?'‹':'›';
var sub=done?afill(a.ftDone,n,m):(n?afill(a.ftSub,n,m):afill(a.ftZero,n,m));
b.className='bb-fc';
b.innerHTML='<span class="bb-fc-i">'+(done?'🎉':'🥑')+'</span><span class="bb-fc-b"><span class="bb-fc-t">'+esc(a.ftT)+'</span><span class="bb-fc-s">'+esc(sub)+'</span><span class="bb-fc-bar"><i style="width:'+pct+'%"></i></span></span><span class="bb-fc-c" aria-hidden="true">'+chev+'</span>';
var al=PROF.allergies;
if(al&&al!=='NONE'){ln.className='bb-fc-al has';ln.textContent=a.has+al;ln.style.display=''}
else if(al==='NONE'){ln.className='bb-fc-al none';ln.textContent='✔️ '+a.ftNone;ln.style.display=''}
else{ln.className='bb-fc-al';ln.textContent='';ln.style.display='none'}}
function saveAllergies(val){var v=(val||'').trim();if(!PROF){return false}
PROF.allergies=v||'NONE';PROF.at=Date.now();try{localStorage.setItem('bbProfile',JSON.stringify(PROF))}catch(e){}
if(S.fam&&S.inited&&PROF.name&&PROF.gender&&PROF.birth)BBSync.setBaby(PROF).catch(function(){});renderBanner();return true}
function openAllergyModal(){var d=el('bbAlModal');if(!d){d=document.createElement('div');d.id='bbAlModal';d.className='modal';document.body.appendChild(d);
d.addEventListener('click',function(e){if(e.target===d)d.style.display='none'})}
d.style.display='flex';renderAllergyModal(true)}
function renderAllergyModal(full){var d=el('bbAlModal');if(!d||d.style.display!=='flex')return;var a=AT(),fl=foodsList(),tm=tastedMap(),n=Object.keys(tm).length,m=fl.length;
var has=PROF&&PROF.allergies&&PROF.allergies!=='NONE';
var rtl=(lang()==='he'||lang()==='ar');
if(full||!el('alKn')){
d.innerHTML='<div class="modal-content bb-fam" dir="'+(rtl?'rtl':'ltr')+'"><div class="modal-header"><h3>'+esc(a.title)+'</h3><button class="close-btn" id="alX">✕</button></div>'
+'<label class="bb-lbl">'+esc(a.kn)+'</label><input id="alKn" class="bb-inp" maxlength="200" placeholder="'+esc(a.knPh)+'" value="'+esc(has?PROF.allergies:'')+'">'
+'<div class="bb-gender"><button class="btn-submit" id="alSave" type="button">'+esc(a.knSave)+'</button><button class="btn-submit bb-sec" id="alNone" type="button">'+esc(a.knClear)+'</button></div>'
+'<label class="bb-lbl" id="alTl"></label><div class="bb-al-sub">'+esc(a.tlSub)+'</div><div id="alFoods" class="bb-al-foods"></div>'
+'<div class="bb-al-add"><input id="alCustInp" class="bb-inp" maxlength="40" placeholder="'+esc(a.addPh)+'"><button class="btn-submit bb-al-addbtn" id="alCustAdd" type="button">+</button></div>'
+'<div class="bb-al-note">'+esc(a.note)+'</div></div>';
el('alX').onclick=function(){d.style.display='none'};
el('alSave').onclick=function(){if(saveAllergies(el('alKn').value)){toast(a.saved)}};
el('alNone').onclick=function(){el('alKn').value='';if(saveAllergies('')){toast(a.saved)}};
el('alCustAdd').onclick=addCustomFood;
el('alCustInp').onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();addCustomFood()}}}
el('alTl').textContent=afill(a.tl,n,m);
var evs=(window.BBEv&&BBEv.list())||[];
var h='';var CATS=[[0,1,3,14,15,26],[2,4,9,10,11,12,13,24,25],[5,19,20,21,22,27],[6,18,23],[16,17],[7,8]];var seenI={};CATS.forEach(function(g,gi){var hh='';g.forEach(function(i){if(i>=fl.length)return;seenI[i]=1;var on=!!tm[i];hh+='<button type="button" class="bb-al-f'+(on?' on':'')+'" data-i="'+i+'" aria-pressed="'+(on?'true':'false')+'"><span>'+esc(fl[i])+'</span>'+(on?'<small>'+esc(a.tested)+'</small>':'')+'</button>'});if(hh)h+='<div class="bb-al-cat">'+esc((a.ftCats||[])[gi]||'')+'</div><div class="bb-al-grp">'+hh+'</div>'});var rest='';fl.forEach(function(f,i){if(seenI[i])return;var on=!!tm[i];rest+='<button type="button" class="bb-al-f'+(on?' on':'')+'" data-i="'+i+'" aria-pressed="'+(on?'true':'false')+'"><span>'+esc(f)+'</span>'+(on?'<small>'+esc(a.tested)+'</small>':'')+'</button>'});if(rest)h+='<div class="bb-al-grp">'+rest+'</div>';var cfStart=h.length;
var cfl=customFoods();if(cfl.length)h+='<div class="bb-al-cat">'+esc(a.ftMore)+'</div><div class="bb-al-grp">';cfl.forEach(function(nm){var on=evs.some(function(e){return e&&e.type==='tasting'&&String(e.extra).trim().toLowerCase()===nm.toLowerCase()});
h+='<button type="button" class="bb-al-f bb-al-cust'+(on?' on':'')+'" data-c="'+esc(nm)+'" aria-pressed="'+(on?'true':'false')+'"><span>'+esc(nm)+'</span>'+(on?'<small>'+esc(a.tested)+'</small>':'')+'</button>'});
if(cfl.length)h+='</div>';var box=el('alFoods');box.innerHTML=h;
Array.prototype.forEach.call(box.querySelectorAll('.bb-al-f'),function(btn){btn.onclick=function(){var c=btn.getAttribute('data-c');
if(c!==null){var nm=c.toLowerCase(),mine=((window.BBEv&&BBEv.list())||[]).filter(function(e){return e&&e.type==='tasting'&&String(e.extra).trim().toLowerCase()===nm});
if(mine.length){mine.forEach(function(e){BBEv.remove(e.id)})}else{var tr=(typeof translations!=='undefined'&&translations[lang()])||{};pushEvent({type:'tasting',text:AT().ftT,extra:c,mkey:'mark'})}
setTimeout(function(){renderAllergyModal(false);renderBanner()},200);setTimeout(function(){renderAllergyModal(false);renderBanner()},1300);return}
var i=+btn.getAttribute('data-i'),cur=tastedMap()[i];
if(cur&&cur.length){cur.forEach(function(e){BBEv.remove(e.id)})}else{var tr=(typeof translations!=='undefined'&&translations[lang()])||{};pushEvent({type:'tasting',text:AT().ftT,extra:fl[i],mkey:'mark'})}
setTimeout(function(){renderAllergyModal(false);renderBanner()},200);setTimeout(function(){renderAllergyModal(false);renderBanner()},1300)}})}
setInterval(function(){try{renderBanner();renderAllergyModal(false)}catch(e){}},4000);
function applyProfile(){renderBanner();if(!PROF||!PROF.name)return;var h=el('babyName');if(h){h.textContent=PROF.name;try{injectEdit()}catch(e){}}var ag=el('babyAge');if(ag)ag.textContent=[ageStr(),PROF.place].filter(Boolean).join(' • ');var mh=el('msHeading');if(mh)mh.textContent=P().msHead+PROF.name}
function openProfModal(first){var p=P();var d=el('bbProfModal');if(!d){d=document.createElement('div');d.id='bbProfModal';d.className='modal';document.body.appendChild(d)}
var allIsNone=PROF&&PROF.allergies==='NONE',allHas=PROF&&PROF.allergies&&PROF.allergies!=='NONE';
d.innerHTML='<div class="modal-content bb-fam"><div class="modal-header"><h3>'+esc(first?p.onbT:p.editT)+'</h3><button class="close-btn" id="bbProfX">✕</button></div>'
+(first?'<p class="bb-fam-sub">'+esc(p.onbS)+'</p>':'')
+'<label class="bb-lbl">'+esc(p.pName)+' *</label><input id="bpName" class="bb-inp" maxlength="60" value="'+esc(PROF&&PROF.name||'')+'">'
+'<label class="bb-lbl"></label><div class="bb-gender"><button class="btn-submit bb-sec" id="bpBoy" type="button">'+esc(p.pBoy)+'</button><button class="btn-submit bb-sec" id="bpGirl" type="button">'+esc(p.pGirl)+'</button></div>'
+'<label class="bb-lbl">'+esc(p.pBirth)+' *</label><input id="bpBirth" type="date" class="bb-inp" dir="ltr" value="'+esc(PROF&&PROF.birth||'')+'">'
+'<label class="bb-lbl">'+esc(p.pAll)+'</label><div class="bb-gender"><button class="btn-submit bb-sec" id="bpAllNone" type="button">'+esc(p.pAllNone)+'</button><button class="btn-submit bb-sec" id="bpAllHas" type="button">'+esc(p.pAllHas)+'</button></div>'
+'<input id="bpAllText" class="bb-inp" style="display:none;margin-top:8px" maxlength="200" placeholder="'+esc(p.pAllPh)+'" value="'+esc(allHas?PROF.allergies:'')+'">'
+'<label class="bb-lbl">'+esc(p.pPlace)+'</label><input id="bpPlace" class="bb-inp" maxlength="80" value="'+esc(PROF&&PROF.place||'')+'">'
+'<label class="bb-lbl">'+esc(p.pNotes)+'</label><textarea id="bpNotes" class="bb-inp" maxlength="300">'+esc(PROF&&PROF.notes||'')+'</textarea>'
+'<button class="btn-submit" id="bpSave">'+esc(p.pSave)+'</button>'
+(first?'<button class="bb-leave" id="bpLater">'+esc(p.pLater)+'</button>':'')+'</div>';
d.style.display='flex';
var g=(PROF&&PROF.gender)||'';var allM=allIsNone?'none':(allHas?'has':'');
function markBtn(id,on){var e=el(id);e.classList.toggle('on',!!on);e.setAttribute('aria-pressed',on?'true':'false')}
function markAll(){markBtn('bpAllNone',allM==='none');markBtn('bpAllHas',allM==='has');el('bpAllText').style.display=allM==='has'?'block':'none'}
el('bpBoy').onclick=function(){g='boy';markBtn('bpBoy',true);markBtn('bpGirl',false)};
el('bpGirl').onclick=function(){g='girl';markBtn('bpGirl',true);markBtn('bpBoy',false)};
el('bpAllNone').onclick=function(){allM='none';markAll()};
el('bpAllHas').onclick=function(){allM='has';markAll();el('bpAllText').focus()};
markBtn('bpBoy',g==='boy');markBtn('bpGirl',g==='girl');markAll();
el('bbProfX').onclick=function(){d.style.display='none'};
if(el('bpLater'))el('bpLater').onclick=function(){try{localStorage.setItem('bbProfileSkip','1')}catch(e){};d.style.display='none'};
el('bpSave').onclick=function(){var name=el('bpName').value.trim(),birth=el('bpBirth').value;
var allergies=allM==='none'?'NONE':(allM==='has'?el('bpAllText').value.trim():'');
if(!name||!g||!birth||!allergies){toast(p.pNeed);return}
PROF={name:name,gender:g,birth:birth,place:el('bpPlace').value.trim(),allergies:allergies,notes:el('bpNotes').value.trim(),at:Date.now()};
try{localStorage.setItem('bbProfile',JSON.stringify(PROF));localStorage.setItem('bbProfileSkip','1')}catch(e){}
applyProfile();d.style.display='none';toast(p.pSaved);
if(S.fam&&S.inited)BBSync.setBaby(PROF).catch(function(){})}}
/* bell on the chip: status + one-tap enable/disable */
var BNT={he:['התראות','פעילות','כבויות'],en:['Notifications','On','Off'],es:['Notificaciones','Activadas','Desactivadas'],ar:['الإشعارات','مفعّلة','متوقفة'],ru:['Уведомления','Включены','Выключены'],fr:['Notifications','Activées','Désactivées']};
function bellSet(b,on){var n=BNT[lang()]||BNT.en;b.innerHTML='<span class="bb-nl">🔔 '+n[0]+'</span><span class="bb-nr"><span class="bb-nst">'+(on?n[1]:n[2])+'</span><span class="bb-sw"><i></i></span></span>';b.setAttribute('role','switch');b.setAttribute('aria-checked',on?'true':'false')}
function bbUpdateBell(){var b=el('bbBell');if(!b||!window.BBPush||!BBPush.state)return;BBPush.state().then(function(s){var t=BBPush.t();bellSet(b,s==='on');b.classList.toggle('on',s==='on');var lbl=s==='on'?t.on:(s==='off'?(t.off||t.on):(s==='blocked'?t.blocked:(s==='ios'?t.ios:(s==='nocfg'?t.noCfg:t.unsup))));b.title=lbl;b.setAttribute('aria-label',lbl)}).catch(function(){})}
function bbBellTap(){
  if(!S.fam){openFamModal();return}
  if(!window.BBPush||!BBPush.state){openFamModal();return}
  BBPush.state().then(function(s){var t=BBPush.t();
    if(s==='on'){BBPush.off().then(function(){toast(t.off||'');bbUpdateBell()})}
    else if(s==='off'){BBPush.on().then(function(){toast(t.on);bbUpdateBell()}).catch(function(e){var m=String(e&&e.message);toast(m==='denied'?t.blocked:(m==='nocfg'?t.noCfg:t.err));bbUpdateBell()})}
    else{toast(s==='blocked'?t.blocked:(s==='ios'?t.ios:(s==='nocfg'?t.noCfg:t.unsup)))}
  }).catch(function(){openFamModal()})
}
/* boot */
function injectChip(){var badge=document.querySelector('.sync-badge');if(!badge)return;
if(!el('bbBell')){var bl=document.createElement('button');bl.id='bbBell';bl.className='bb-notif-btn';bl.type='button';bellSet(bl,false);bl.onclick=function(e){e.stopPropagation();bbBellTap()};badge.parentNode.insertBefore(bl,badge.nextSibling)}
if(!el('bbAddPerson')){var b=document.createElement('button');b.id='bbAddPerson';b.className='bb-add';b.type='button';b.textContent='\u2795';b.onclick=function(e){e.stopPropagation();
  if(S.fam){var msg=T().invite+' '+inviteUrl();if(navigator.share){navigator.share({title:'BébéSync',text:msg,url:inviteUrl()}).catch(function(){})}else{openFamModal()}}
  else{openFamModal()}};badge.appendChild(b)}
badge.addEventListener('click',openFamModal);
bbUpdateBell()}
function injectEdit(){var bi=document.querySelector('.baby-info h2');if(!bi||el('bbEditProf'))return;var b=document.createElement('button');b.id='bbEditProf';b.className='bb-edit';b.type='button';b.textContent='✏️';b.onclick=function(){openProfModal(false)};bi.appendChild(b)}
var _applyMsLanguage=window.applyMsLanguage;
if(_applyMsLanguage)window.applyMsLanguage=function(){_applyMsLanguage();localizeWidgets();injectEdit();applyProfile();setChip();if(S.fam)renderFeed();else renderLocalEvents()};
var WTXT={he:['עוד 20 דקות!','בטטה, גזר, אבוקדו'],en:['In 20 min!','Sweet potato, carrot, avocado'],es:['¡En 20 min!','Batata, zanahoria, aguacate'],ar:['بعد 20 دقيقة!','بطاطا حلوة، جزر، أفوكادو'],ru:['Через 20 мин!','Батат, морковь, авокадо'],fr:['Dans 20 min !','Patate douce, carotte, avocat']};
function localizeWidgets(){var w=WTXT[lang()]||WTXT.he;var a=el('nextFeedTime'),b=el('w-tast-val');if(a)a.textContent=w[0];if(b)b.textContent=w[1]}
function boot(){localizeWidgets();injectEdit();injectChip();applyProfile();setChip();renderLocalEvents();
var ls=el('langSelect');if(ls)ls.addEventListener('change',function(){setTimeout(function(){if(window.BBPush)BBPush.refresh();localizeWidgets();injectEdit();setChip();applyProfile();if(S.fam)renderFeed();else renderLocalEvents()},50)});
var m=location.hash.match(/#join=([A-Za-z0-9-]+)/);
if(m){if(S.name){doJoin(m[1])}else{openFamModal();var c=el('bbCode');if(c)c.value=m[1]}}
/* Reconnect at boot when a family is set. If Firebase init never settles (a hung auth on
   the device), stop showing "connecting" after 15s and show the honest offline state;
   a fresh app start retries from scratch, and returning to the app while offline reloads
   once (10-minute cooldown) so a transient hang heals itself. */
function bootConnect(){S.state='connecting';setChip();renderFeed();
/* v25: if init is still not done after 8s, the device's IndexedDB cache is probably stuck (seen in iOS home-screen apps).
   Switch this device to the in-memory cache once and restart. Local entries are kept by the existing local queue. */
var hang=setTimeout(function(){if(S.inited)return;var tried=false;try{tried=sessionStorage.getItem('bbMemTry')==='1'}catch(e){}
if(tried)return;try{sessionStorage.setItem('bbMemTry','1');sessionStorage.setItem('bbMem','1')}catch(e){return}location.reload()},8000);
var to=setTimeout(function(){if(S.state==='connecting'){S.state='offline';setChip()}},15000);ensureInit().then(function(){clearTimeout(to);clearTimeout(hang);BBSync.start(S.fam);S.state='live';setChip();migrateLocalSafe()}).catch(function(){clearTimeout(to);clearTimeout(hang);S.state='offline';setChip()})}
if(S.fam)bootConnect();
document.addEventListener('visibilitychange',function(){if(document.hidden||!S.fam||S.state!=='offline')return;var last=0;try{last=Number(sessionStorage.getItem('bbVisReload')||0)}catch(e){}if(Date.now()-last<600000)return;try{sessionStorage.setItem('bbVisReload',String(Date.now()))}catch(e){}location.reload()});
if(!PROF&&!m&&!localStorage.getItem('bbProfileSkip'))setTimeout(function(){openProfModal(true)},600)}
window.__bbPushCtx=function(){return {fam:S.fam,name:decName(encName(S.name)).name||S.name,inited:S.inited}};
window.__bbExportData=function(){return {prof:PROF,fam:!!S.fam,events:(S.fam?S.events:localEvents()).filter(function(e){return !e._pending||true}).map(function(e){return {type:e.type,mkey:e.mkey||'',text:e.text||'',extra:e.extra||'',at:e.at,by:decName(e.by).name||'',mt:e.mt||'',mid:e.mid,date:e.date||''}})}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
