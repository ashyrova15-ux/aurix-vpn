/* AURIX VPN — логика сайта-приложения. Настройки лежат в config.js */
(function(){
'use strict';
const C=window.AURIX_CONFIG;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

/* ===== тексты: [русский, english, türkmen] ===== */
const T={
install:['Установить','Install','Gurnamak'],
off:['Отключено','Disconnected','Öçürilen'], con:['Подключаем','Connecting','Birikdirilýär'], on:['Подключено','Connected','Birikdirildi'],
tap_on:['Нажмите, чтобы подключить','Tap to connect','Birikdirmek üçin basyň'], finding:['Ищем самый быстрый сервер','Finding the fastest server','Iň çalt serweri gözleýäris'],
need:['Оформите подписку, чтобы подключить','Get a plan to connect','Birikmek üçin ýazylyş alyň'],
tap_off:['Нажмите на логотип, чтобы отключить','Tap the logo to disconnect','Öçürmek üçin nyşana basyň'],
apk:['Приложение для Android','Android app','Android programmasy'], apk_tg:['Файл придёт в чат с ботом','The bot will send you the file','Faýl bot çatyna geler'], apk_web:['Скачать без Google Play','Download without Google Play','Google Play-siz ýüklemek'], apk_ok:['Файл отправлен в чат с ботом','The file is in your bot chat','Faýl bot çatyna iberildi'],
tr_tag:['Пробный','Trial','Synag'], tr_s:['Один раз на человека','Once per person','Adam başyna bir gezek'], free:['Бесплатно','Free','Mugt'], tr_btn:['Попробовать','Try it','Synap gör'], tr_row:['% бесплатно','% free','% mugt'],
ob1:['Добро пожаловать в AURIX','Welcome to AURIX','AURIX-e hoş geldiňiz'], ob1s:['Одна кнопка включает защиту. Сервер выбирается сам.','One button turns protection on. The server is picked for you.','Bir düwme goragy açýar. Serwer özi saýlanýar.'],
ob1g:['Войдите через Telegram, чтобы подписка была с вами на любом устройстве.','Sign in with Telegram to keep your plan on any device.','Ýazylyşyňyz ähli enjamda bolar ýaly Telegram arkaly giriň.'],
ob2:['Попробуйте AURIX','Try AURIX','AURIX-i synap görüň'], ob2s:['% бесплатно. Платить не нужно, само ничего не спишется.','% free. Nothing to pay, and nothing is charged later.','% mugt. Tölemek gerek däl, özi pul alynmaýar.'],
ob3:['Нажмите на шар','Tap the orb','Şara basyň'], ob3s:['Засветился синим и появился логотип: VPN включён. Нажмите ещё раз, чтобы выключить.','When it glows blue with the logo, VPN is on. Tap again to turn it off.','Gök reňkde ýanyp, nyşan görünse, VPN işleýär. Öçürmek üçin ýene basyň.'],
next:['Дальше','Next','Indiki'], lat:['Позже','Later','Soň'], ob_go:['Начать','Start','Başlamak'],
soon:['Скоро запуск','Launching soon','Ýakynda açylýar'], soon_s:['Нажмите, и мы сообщим, когда всё заработает','Tap and we will tell you when it works','Basyň, işläp başlanda habar bereris'],
soon_t:['AURIX скоро заработает','AURIX is almost ready','AURIX ýakynda işlär'], soon_x:['Мы готовим серверы, поэтому VPN пока не включается. Напишем вам в Telegram в день запуска.','We are preparing the servers, so the VPN does not turn on yet. We will message you in Telegram on launch day.','Serwerleri taýýarlaýarys, şonuň üçin VPN entek açylmaýar. Açylan güni Telegramda ýazarys.'],
soon_go:['Сообщить мне','Notify me','Maňa habar ber'], soon_how:['Откроется бот AURIX. Нажмите «Запустить», и вы в списке.','The AURIX bot will open. Tap Start and you are on the list.','AURIX boty açylar. «Başlat» basyň, sanawda bolarsyňyz.'],
soon_ok:['Вы в списке','You are on the list','Siz sanawda'], soon_okx:['Напишем в Telegram, когда VPN заработает.','We will message you in Telegram when the VPN works.','VPN işlände Telegramda ýazarys.'], soon_a:['Остался один шаг','One step left','Bir ädim galdy'], soon_ax:['Нажмите «Запустить» в боте AURIX, и мы напишем, когда VPN заработает.','Tap Start in the AURIX bot and we will message you when the VPN works.','AURIX botunda «Başlat» basyň, VPN işlände ýazarys.'], soon_bot:['Открыть бота','Open the bot','Boty açmak'],
soon_plan:['Откроется вместе с запуском','Opens at launch','Açylanda elýeterli bolar'],
connect:['Подключить','Connect','Birikdirmek'], disconnect:['Отключить','Disconnect','Öçürmek'],
auto:['Сервер выбирается сам','Server is picked for you','Serwer özi saýlanýar'],
plan:['Подписка','Plan','Ýazylyş'], no_plan:['Пока не оформлена','Not active yet','Entek ýok'], till_s:['До %','Until %','% çenli'], get_plan:['Оформить','Get plan','Almak'], renew:['Продлить','Extend','Uzaltmak'],
inv:['Пригласить друга','Invite a friend','Dostuňy çagyr'], inv_plain:['Отправьте свою ссылку','Send your link','Salgyňyzy iberiň'], share:['Поделиться','Share','Paýlaşmak'],
fr_t:['Пригласите друга','Invite a friend','Dostuňyzy çagyryň'], copy:['Копировать','Copy','Göçürmek'], share_l:['Поделиться ссылкой','Share link','Salgyny paýlaşmak'], share_tg:['Отправить в Telegram','Send in Telegram','Telegramda ibermek'],
n_join:['друзей пришло','friends joined','dost goşuldy'], n_days:['дней в подарок','bonus days','sowgat gün'],
share_txt:['Пользуюсь AURIX. Присоединяйся по моей ссылке:','I use AURIX. Join with my link:','Men AURIX ulanýaryn. Salgym bilen goşul:'],
lg:['Войти через Telegram','Sign in with Telegram','Telegram arkaly girmek'], lg_s:['Подписка и друзья сохранятся','Keeps your plan and friends','Ýazylyş we dostlar saklanar'],
lg_t:['Вход через Telegram','Sign in with Telegram','Telegram arkaly giriş'], lg1:['Откройте бота','Open the bot','Boty açyň'], lg1s:['Нажмите кнопку ниже, затем «Запустить».','Tap the button below, then Start.','Aşakdaky düwmä, soň «Başlat» basyň.'], lg2:['Нажмите «Да, это я»','Tap Yes, it is me','«Hawa, bu men» basyň'], lg3:['Вернитесь сюда','Come back here','Şu ýere dolanyň'], lg3s:['Вход выполнится сам.','You will be signed in automatically.','Giriş özi ýerine ýetiriler.'],
lg_go:['Открыть Telegram','Open Telegram','Telegramy açmak'], lg_ok:['Вы вошли','You are signed in','Girdiňiz'], lg_err:['Нет связи. Попробуйте ещё раз','No connection. Please try again','Baglanyşyk ýok. Täzeden synanyşyň'], out:['Выйти','Sign out','Çykmak'],
guest:['Гость','Guest','Myhman'], dev:['Подключить устройство','Set up a device','Enjam birikdirmek'], dev_s:['iPhone, Android, Windows','iPhone, Android, Windows','iPhone, Android, Windows'],
sup:['Поддержка','Support','Goldaw'], sup_s:['Написать в Telegram','Message us in Telegram','Telegramda ýazmak'], lang:['Язык','Language','Dil'],
inst_r:['Установить приложение','Install the app','Programmany gurnamak'], inst_s:['Иконка AURIX на экране','AURIX icon on your screen','Ekranda AURIX nyşany'],
law:['Сервис для защиты данных и приватности. Соблюдайте законы своей страны.','A data protection and privacy service. Follow the laws of your country.','Maglumatlary goramak hyzmaty. Ýurduňyzyň kanunlaryny berjaý ediň.'],
nav1:['VPN','VPN','VPN'], nav2:['Друзья','Friends','Dostlar'], nav3:['Профиль','Profile','Profil'],
pay_t:['Подписка','Plan','Ýazylyş'], pay_s:['Выберите срок. При продлении дни прибавляются.','Choose a period. Extending adds days.','Möhleti saýlaň. Uzaldylanda günler goşulýar.'], how:['Способ оплаты','Payment method','Töleg usuly'],
m_stars:['Telegram Stars','Telegram Stars','Telegram Stars'], m_stars_s:['Оплата внутри Telegram','Pay inside Telegram','Telegramyň içinde töleg'], st_note:['Звёзды продаёт Telegram, поэтому цена в рублях примерная.','Telegram sells Stars, so the rouble price is approximate.','Ýyldyzlary Telegram satýar, rubl bahasy takmynan.'], pay_off:['Оплата пока закрыта','Payments are not open yet','Töleg entek açyk däl'], tr_no:['Пробный период уже был','You have already used the trial','Synag möhleti eýýäm ulanyldy'], pay_ok:['Оплата прошла, добавляем дни','Payment received, adding days','Töleg geçdi, günler goşulýar'], pay_bad:['Оплата не прошла','Payment failed','Töleg geçmedi'],
pay:['Оплатить','Pay','Tölemek'],
done_t:['Подписка готова','Your plan is active','Ýazylyş taýýar'], done_s:['Работает до','Active until','Şu güne çenli:'],
auto_t:['Автоматический сервер','Automatic server','Awtomatik serwer'],
a1:['Выбирает самый быстрый','Picks the fastest one','Iň çaltyny saýlaýar'], a1s:['Проверяет все серверы и берёт тот, что отвечает быстрее.','Checks every server and takes the quickest.','Ähli serwerleri barlap, iň çaltyny alýar.'],
a2:['Следит за соединением','Watches the connection','Baglanyşyga gözegçilik edýär'], a2s:['Пока VPN включён, проверка повторяется сама.','While VPN is on, the check repeats by itself.','VPN işleýän wagty barlag gaýtalanýar.'],
a3:['Переключает, если лагает','Switches if it lags','Haýallasa, çalyşýar'], a3s:['Если сервер тормозит или упал, трафик идёт через другой. Нажимать ничего не нужно.','If a server slows down or fails, traffic moves to another. Nothing to tap.','Serwer haýallasa ýa-da öçse, başgasyna geçýär. Hiç zat basmaly däl.'],
ok:['Понятно','Got it','Düşnükli'],
set_t:['Подключить устройство','Set up a device','Enjam birikdirmek'], s1:['Установите','Install','Gurnaň'], s1s:['Это приложение держит защищённое соединение.','This app keeps the secure connection running.','Bu programma goralan baglanyşygy saklaýar.'], get:['Скачать','Download','Ýüklemek'],
s2:['Добавьте AURIX одним нажатием','Add AURIX in one tap','AURIX-i bir basyşda goşuň'], s2s:['Все серверы появятся сразу, вводить ничего не нужно.','All servers appear at once, nothing to type.','Ähli serwerler birden peýda bolar.'], add:['Добавить','Add','Goşmak'],
s3:['Дальше только кнопка в AURIX','Then just use the AURIX button','Soň diňe AURIX düwmesi'], s3s:['Она включает и выключает VPN. В первый раз телефон спросит разрешение.','It turns VPN on and off. The first time your phone asks for permission.','Ol VPN-i açýar we öçürýär. Ilkinji gezek telefon rugsat sorar.'], ready:['Готово','Done','Taýýar'],
ios_t:['Установка на iPhone','Install on iPhone','iPhone-a gurnamak'], i1:['Нажмите «Поделиться»','Tap Share','«Paýlaşmak» düwmesine basyň'], i1s:['Квадрат со стрелкой вверх в Safari.','The square with an arrow in Safari.','Safari-de ýokaryk okly dörtburçluk.'], i2:['Выберите «На экран „Домой“»','Choose Add to Home Screen','«Baş ekrana goşmak» saýlaň'], i3:['Нажмите «Добавить»','Tap Add','«Goşmak» basyň'],
ins_t:['Установка приложения','Install the app','Programmany gurnamak'], n1:['Android','Android','Android'], n1s:['Меню браузера ⋮, затем «Установить приложение» или «Добавить на главный экран».','Browser menu ⋮, then Install app or Add to Home screen.','Brauzer menýusy ⋮, soň «Programmany gurnamak».'], n2:['Windows','Windows','Windows'], n2s:['Значок установки справа в адресной строке Chrome или Edge.','The install icon at the right of the address bar in Chrome or Edge.','Chrome ýa-da Edge salgy setirinde gurnamak nyşany.'],
copied:['Ссылка скопирована','Link copied','Salgy göçürildi'], installed:['AURIX установлен','AURIX installed','AURIX gurnaldy'], expired:['Подписка закончилась','Your plan has ended','Ýazylyş gutardy'],
later:['Заработает, когда подключим серверы','Works once servers are connected','Serwerler birikdirilende işlär'],
d_terms:['Пользовательское соглашение','Terms of use','Ulanyş şertleri'], d_privacy:['Конфиденциальность','Privacy','Gizlinlik'], d_refund:['Оплата и возврат','Payments and refunds','Töleg we yzyna gaýtarmak']
};
const LI={ru:0,en:1,tm:2};
let lang='ru';
const t=k=>T[k]?T[k][LI[lang]]:k;
const mem={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
{const l=mem.get('aurix-lang')||(navigator.language||'ru').slice(0,2).replace('tk','tm');lang=l in LI?l:'ru'}

const days=n=>{if(lang==='en')return n+(n===1?' day':' days');if(lang==='tm')return n+' gün';const a=n%10,b=n%100;return n+' '+(a===1&&b!==11?'день':a>=2&&a<=4&&(b<12||b>14)?'дня':'дней')};
const money=n=>n.toLocaleString('ru-RU')+' ₽';
const TM=['ýanwar','fewral','mart','aprel','maý','iýun','iýul','awgust','sentýabr','oktýabr','noýabr','dekabr'];
const date=ts=>{const d=new Date(ts);if(lang==='tm')return d.getDate()+' '+TM[d.getMonth()];const o={day:'numeric',month:'long'};if(d.getFullYear()!==new Date().getFullYear())o.year='numeric';return d.toLocaleDateString(lang==='en'?'en-GB':'ru-RU',o).replace(/\s*г\.$/,'')};

/* ===== данные на этом устройстве ===== */
const DAY=864e5;
let S={real:0,notify:false,since:0,setup:false,code:'',key:'',joined:0,bonus:0,token:'',me:null,trial:true};
try{Object.assign(S,JSON.parse(mem.get('aurix-app')||'{}'))}catch(e){}
if(!S.code)S.code=Math.random().toString(36).slice(2,8);
const save=()=>mem.set('aurix-app',JSON.stringify(S));
/* До запуска (live:false) все видят честное «Скоро запуск». Подписка только настоящая, из базы */
const soon=()=>!C.live;
const active=()=>S.real>Date.now();
const end=()=>S.real;
const left=()=>Math.max(0,Math.ceil((end()-Date.now())/DAY));

/* ===== Telegram ===== */
const WANT=new URLSearchParams(location.search).get('go');
let tg=null, user=null;
const fromTG=/tgWebApp/.test(location.hash)||!!window.TelegramWebviewProxy;
function startTG(){const w=window.Telegram&&Telegram.WebApp;if(!w||!w.initData)return;tg=w;
  try{tg.ready();tg.expand();tg.setHeaderColor('#020617');tg.setBackgroundColor('#020617');tg.disableVerticalSwipes&&tg.disableVerticalSwipes();tg.BackButton&&tg.BackButton.onClick(close)}catch(e){}
  user=tg.initDataUnsafe&&tg.initDataUnsafe.user||null;if(user)S.code=String(user.id);method='stars';render();installUI();pull();if(WANT==='pay')payOpen();else obStart()}
if(fromTG){const s=document.createElement('script');s.src='https://telegram.org/js/telegram-web-app.js';s.onload=startTG;document.head.appendChild(s)}

/* ===== база: свой профиль, подписка и друзья ===== */
async function call(path,body){const r=await fetch(C.api+path,{method:'POST',headers:{'content-type':'application/json',...(S.token?{'x-aurix-token':S.token}:{})},body:JSON.stringify(body||{})});if(r.status===401)return{denied:true};if(!r.ok)throw new Error(r.status);return r.json()}
function take(m){user={id:m.id,first_name:m.name,username:m.username,admin:!!m.admin};S.me=user;S.code=String(m.id);S.joined=m.joined;S.bonus=m.bonus;S.key=m.key;if(C.live||m.trial===false)S.trial=m.trial!==false;
  const got=before!==null&&m.until>before;if(got)before=null;
  S.real=m.until;if(soon()&&vpn!=='off')set('off');save();render();if(got)open('done')}
async function pull(){if(!C.api||!(tg||S.token))return;try{const m=await call('/me',tg?{init:tg.initData}:{});if(m.denied){if(!tg)forget()}else take(m)}catch(e){}}
function forget(){S.token='';S.me=null;S.key='';S.joined=S.bonus=0;S.code='';S.real=0;user=null;if($('#s-owner').classList.contains('cur'))go('home');if(vpn!=='off'){command('disconnect');set('off')}save();render()}
let ticket=null,poll=0;
async function login(){ticket=null;const b=$('#lgGo');b.removeAttribute('href');b.classList.add('wait');open('login');
  try{const x=await call('/login');if(!x.url)throw 0;ticket={code:x.code,secret:x.secret,end:Date.now()+6e5};b.href=x.url;b.classList.remove('wait')}catch(e){close();toast(t('lg_err'))}}
async function look(){clearTimeout(poll);if(!ticket)return;if(Date.now()>ticket.end){ticket=null;return}
  const k=ticket;try{const r=await call('/login/check',{code:k.code,secret:k.secret});if(r.token&&ticket===k){ticket=null;S.token=r.token;take(r.me);if(cur==='login')close();toast(t('lg_ok'));if(ob===0)obNext();return}}catch(e){}
  if(ticket===k&&!document.hidden)poll=setTimeout(look,2500)}
const logged=()=>!!(tg||S.token);

/* ===== кнопка ===== */
let vpn=S.since&&active()&&!soon()?'on':'off', timer=0, wait=0;
const pad=n=>String(n).padStart(2,'0');
const clock=ms=>{const s=Math.max(0,Math.floor(ms/1000));return pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60)};
function paint(){
  document.body.classList.toggle('on',vpn==='on');document.body.classList.toggle('con',vpn==='con');
  const w=soon();document.body.classList.toggle('soon',w);
  $('#state').textContent=w?t('soon'):t(vpn);
  $('#sub').textContent=w?t(S.notify?'soon_okx':'soon_s'):vpn==='on'?clock(Date.now()-S.since):vpn==='con'?t('finding'):active()?t('tap_on'):t('need');
  const p=$('#power');p.setAttribute('aria-label',t(w?'soon':vpn==='off'?'connect':'disconnect'));p.setAttribute('aria-pressed',vpn==='on');
}
function buzz(p){try{if(tg&&tg.HapticFeedback)tg.HapticFeedback.impactOccurred('medium');else if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
function set(v){vpn=v;clearInterval(timer);clearTimeout(wait);
  if(v==='on'){if(!S.since)S.since=Date.now();timer=setInterval(tickOn,1000)}
  if(v==='off')S.since=0;
  save();paint()}
function tickOn(){if(!active()){command('disconnect');set('off');render();toast(t('expired'));return}$('#sub').textContent=clock(Date.now()-S.since)}

/* Команда приложению-клиенту: incy://connect, incy://disconnect, incy://import/… */
function command(a,key){
  if(!C.live)return;
  if(tg){const u=new URL('go.html',location.href);u.hash='';u.search='?a='+a+(key?'&k='+encodeURIComponent(key):'');tg.openLink(u.href);return}
  location.href=a==='import'?C.client.scheme+'://import/'+C.subBase+key:C.client.scheme+'://'+a;
}
/* Реальное состояние: спрашиваем свой сервер, идёт ли запрос через VPN */
async function check(){if(!C.live||!C.statusUrl)return null;try{const r=await fetch(C.statusUrl,{cache:'no-store'});return !!(await r.json()).vpn}catch(e){return null}}
async function sync(){const v=await check();if(v===true&&vpn!=='on')set('on');else if(v===false&&vpn==='on')set('off')}

/* возвращает true, если вместо подключения открылось окно */
function connect(){
  if(soon()){open('soon');return true}
  if(!active()){payOpen();return true}
  if(C.live&&!S.setup){openSetup();return true}
  buzz(15);set('con');command('connect');
  wait=setTimeout(async()=>{const v=await check();if(vpn!=='con')return;set(v===false?'off':'on');if(v!==false)buzz([20,40,20])},C.live?3500:1900);
  return false;
}
function power(){if(soon()){buzz(15);open('soon');return}if(vpn==='off')connect();else{buzz(15);command('disconnect');set('off')}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){sync();paint();ticket?look():pull()}});

/* ===== отрисовка ===== */
let plan=1, method='stars';
const canTry=()=>!!C.trial&&S.trial&&!active();
const offer=()=>plan<0?C.trial:C.plans[plan];
const tr=k=>t(k).replace('%',days(C.trial.days));
const METHODS=()=>[['stars','star','m_stars','m_stars_s']];
const refText=()=>!C.refDays?t('inv_plain'):lang==='en'?`+${days(C.refDays)} for you and your friend`:lang==='tm'?`Size we dostuňyza +${days(C.refDays)}`:`+${days(C.refDays)} вам и другу`;
const refLong=()=>!C.refDays?t('inv_plain')+'.':lang==='en'?`When a friend pays for 30 days or more, you both receive ${days(C.refDays)} free.`:lang==='tm'?`Dostuňyz 30 gün ýa-da köp töläninde, ikiňize-de ${days(C.refDays)} sowgat.`:`Друг оплатит подписку от 30 дней, и вы оба получите ${days(C.refDays)} в подарок.`;
const refLink=()=>'https://t.me/'+C.bot+(logged()?'?start=ref_'+S.code:'');
/* цифры растут плавно, но читалкам сразу отдаём итог */
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('lite');
function num(e,v){const a=+(e.dataset.v||0);if(a===v){e.textContent=v;return}e.dataset.v=v;if(calm()){e.textContent=v;return}
  const t0=performance.now(),d=650;(function f(n){if(+e.dataset.v!==v)return;const p=Math.min(1,(n-t0)/d);e.textContent=Math.round(a+(v-a)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
function render(){
  $$('[data-t2]').forEach(e=>e.textContent=t(e.dataset.t2));
  document.documentElement.lang=lang==='tm'?'tk':lang;
  $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
  const w=soon();
  $('#soonT').textContent=t(S.notify?'soon_ok':asked?'soon_a':'soon_t');$('#soonX').textContent=t(S.notify?'soon_okx':asked?'soon_ax':'soon_x');$('#soonGo span').textContent=t(asked?'soon_bot':'soon_go');$('#soonGo').hidden=S.notify;$('#soonHow').hidden=S.notify||asked||!!tg||!!S.token;$('#soonDone').hidden=!S.notify;
  const p=active()?(lang==='en'?days(left())+' left, until '+date(end()):lang==='tm'?days(left())+' galdy, '+date(end())+' çenli':(left()%10===1&&left()%100!==11?'Остался ':'Осталось ')+days(left())+', до '+date(end())):t('no_plan');
  $('#planTxt').textContent=active()?t('till_s').replace('%',date(end())):p;$('#planTxt2').textContent=p;
  if(w&&!active()){$('#planTxt').textContent=$('#planTxt2').textContent=t('soon_plan')}
  else if(canTry())$('#planTxt').textContent=tr('tr_row');else if(plan<0)plan=1;
  $('#planBtn').textContent=w?t(S.notify?'ok':'soon_go'):t(active()?'renew':canTry()?'tr_btn':'get_plan');$('#planBtn').hidden=w&&(S.notify||active());$('#planBtn').classList.toggle('hot',!active()||left()<=3);
  $$('.js-refs').forEach(e=>e.textContent=refText());$$('.js-refl').forEach(e=>e.textContent=refLong());
  $('#refLink').textContent=refLink().replace('https://','');
  num($('#nJoin'),S.joined);num($('#nDays'),S.bonus);$$('.js-guest').forEach(e=>e.hidden=logged()||!C.api);$('#ownRow').hidden=!(S.me&&S.me.admin&&logged());$('#lgOut').hidden=!S.token||!!tg;
  const name=user?[user.first_name,user.last_name].filter(Boolean).join(' '):t('guest');
  $('#uname').textContent=name;$('#ava').textContent=[...name][0]||'A';$('#uid').textContent=user?(user.username?'@'+user.username:'ID '+user.id):'AURIX VPN';
  $$('#langs button').forEach(b=>b.classList.toggle('sel',b.dataset.l===lang));
  const base=C.plans[0].price/C.plans[0].days;
  $('#plans').innerHTML=(canTry()?`<button class="opt${plan<0?' sel':''}" data-a="plan" data-i="-1" aria-pressed="${plan<0}"><span class="tx"><b>${days(C.trial.days)}<span class="save">${t('tr_tag')}</span></b><small>${t('tr_s')}</small></span><span class="pr">${t('free')}</span></button>`:'')+C.plans.map((x,i)=>{const cut=Math.round((1-x.price/(base*x.days))*100);return `<button class="opt${i===plan?' sel':''}" data-a="plan" data-i="${i}" aria-pressed="${i===plan}"><span class="tx"><b>${days(x.days)}${cut>=5?`<span class="save">−${cut}%</span>`:''}</b><small>${money(Math.round(x.price/x.days*10)/10)} ${lang==='en'?'a day':lang==='tm'?'günde':'в день'}</small></span><span class="pr">${money(x.price)}<small>${x.stars} ⭐</small></span></button>`}).join('');
  $('#meth').innerHTML=METHODS().map(m=>`<button class="opt${m[0]===method?' sel':''}" data-a="meth" data-m="${m[0]}" aria-pressed="${m[0]===method}"><svg class="ic"><use href="#i-${m[1]}"/></svg><span class="tx"><b>${t(m[2])}</b>${m[3]?`<small>${t(m[3])}</small>`:''}</span></button>`).join('');
  $('#payBtn').textContent=plan<0?t('tr_btn'):t('pay')+' '+offer().stars+' ⭐';$('#payHow').hidden=plan<0;
  $('#doneTxt').textContent=t('done_s')+' '+date(end());
  $('#s1').textContent=lang==='tm'?C.client.name+' '+t('s1').toLowerCase():t('s1')+' '+C.client.name;
  $$('#oses button').forEach(b=>b.classList.toggle('sel',b.dataset.o===os));
  const d=Object.entries(C.docs).filter(x=>x[1]);$('#docs').hidden=!d.length;
  $('#docs').innerHTML=d.map(([k,u])=>`<a class="row" href="${encodeURI(u)}" target="_blank" rel="noopener"><svg class="ic"><use href="#i-doc"/></svg><div class="tx"><b>${t('d_'+k)}</b></div><svg class="ic go"><use href="#i-chev"/></svg></a>`).join('');
  if(ob>=0)obShow();
  paint();
}

/* ===== экраны и окна ===== */
const PAGES=['home','friends','me','owner'];
let page='home';
function go(p){if(!PAGES.includes(p)||(p==='owner'&&!(S.me&&S.me.admin)))p='home';{const a=PAGES.indexOf(page),z=PAGES.indexOf(p);document.body.dataset.dir=z===a?'':z>a?'r':'l';page=p;$('#nav').style.setProperty('--i',Math.min(z,2))}
  $$('.scr').forEach(e=>e.classList.toggle('cur',e.id==='s-'+p));$$('#nav button').forEach(b=>{const s=b.dataset.p===(p==='owner'?'me':p);b.classList.toggle('sel',s);s?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});scrollTo(0,0)}
let cur=null, pushed=false, skip=0, back=null;
function hide(){if(!cur)return;$('#sh-'+cur).classList.remove('show');$('#veil').classList.remove('show');cur=null;try{tg&&tg.BackButton&&tg.BackButton.hide()}catch(e){}if(back&&back.focus)back.focus({preventScroll:true})}
function open(id){const el=$('#sh-'+id);if(!el)return;if(cur)$('#sh-'+cur).classList.remove('show');else{back=document.activeElement;try{history.pushState({sheet:1},'');pushed=true}catch(e){}}
  cur=id;el.classList.add('show');el.scrollTop=0;$('#veil').classList.add('show');el.tabIndex=-1;el.focus({preventScroll:true});try{tg&&tg.BackButton&&tg.BackButton.show()}catch(e){}}
function close(){if(!cur)return;hide();if(pushed){pushed=false;skip++;try{history.back()}catch(e){skip--}}}
addEventListener('popstate',()=>{if(skip){skip--;return}pushed=false;hide()});
addEventListener('keydown',e=>{if(e.key==='Escape')close();
  if(e.key==='Tab'&&cur){const f=[...$('#sh-'+cur).querySelectorAll('button,a')].filter(x=>x.offsetParent),a=document.activeElement;if(!f.length)return;if(e.shiftKey&&(a===f[0]||a===$('#sh-'+cur))){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}});
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),2300)}

/* Окно можно смахнуть вниз. Крестик и «назад» работают по-прежнему */
{let y0=0,x0=0,t0=0,dy=0,el=null,drag=false;const veil=$('#veil');
const drop=k=>{const e=el;el=null;if(!e||!drag)return;drag=false;e.style.transition=veil.style.transition='';veil.style.opacity='';
  if(k){e.style.transform='';close()}else{e.style.transform='';}};
document.addEventListener('touchstart',e=>{const s=e.target.closest('.sheet.show');if(!s||e.touches.length>1||innerWidth>=700){if(drag)drop(false);el=null;return}el=s;drag=false;dy=0;y0=e.touches[0].clientY;x0=e.touches[0].clientX;t0=e.timeStamp},{passive:true});
document.addEventListener('touchmove',e=>{if(!el)return;const c=e.touches[0],d=c.clientY-y0;
  if(!drag){if(Math.abs(d)<7&&Math.abs(c.clientX-x0)<7)return;if(d<=0||Math.abs(c.clientX-x0)>d||el.scrollTop>0){el=null;return}drag=true;y0=c.clientY;t0=e.timeStamp;el.style.transition=veil.style.transition='none'}
  if(e.cancelable)e.preventDefault();dy=Math.max(0,c.clientY-y0);el.style.transform='translate(-50%,'+dy+'px)';veil.style.opacity=Math.max(0,1-dy/el.offsetHeight)},{passive:false});
document.addEventListener('touchend',e=>drop(dy>120||(dy>30&&dy/Math.max(1,e.timeStamp-t0)>.55)));
document.addEventListener('touchcancel',()=>drop(false))}

/* ===== ссылка для друзей ===== */
function copy(txt){const ok=()=>toast(t('copied'));const old=()=>{const a=document.createElement('textarea');a.value=txt;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let r=false;try{r=document.execCommand('copy')}catch(e){}a.remove();r?ok():toast(txt)};
  if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(txt).then(ok,old);else old()}
function shareTG(){const u='https://t.me/share/url?url='+encodeURIComponent(refLink())+'&text='+encodeURIComponent(t('share_txt').replace(/:$/,'.'));if(tg)tg.openTelegramLink(u);else window.open(u,'_blank','noopener')}
function share(){if(tg)return shareTG();if(navigator.share)navigator.share({title:'AURIX VPN',text:t('share_txt'),url:refLink()}).catch(e=>{if(e&&e.name!=='AbortError')copy(refLink())});else copy(refLink())}

/* ===== установка на экран ===== */
let ask=null;
const iOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let os=iOS?'ios':/android/i.test(navigator.userAgent)?'android':/windows/i.test(navigator.userAgent)?'windows':'ios';
const inApp=/AurixApp/.test(navigator.userAgent);
async function apk(){if(tg){try{const r=await call('/app',{init:tg.initData});if(!r.ok)throw 0;toast(t('apk_ok'));setTimeout(()=>tg.close(),1300);return}catch(e){tg.openLink(new URL(C.apk,location.href.split('#')[0]).href);return}}location.href=C.apk}
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function installUI(){const can=inApp?false:tg?!!(tg.addToHomeScreen&&tg.isVersionAtLeast&&tg.isVersionAtLeast('8.0')):!standalone();$$('.js-inst').forEach(e=>e.hidden=!can);$$('.js-apk').forEach(e=>e.hidden=inApp||os!=='android');$('#apkSub').textContent=t(tg?'apk_tg':'apk_web')}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;installUI()});
addEventListener('appinstalled',()=>{ask=null;$$('.js-inst').forEach(e=>e.hidden=true);toast(t('installed'))});
function install(){if(tg){tg.addToHomeScreen();return}if(ask){ask.prompt();ask.userChoice.finally(()=>{ask=null})}else open(iOS?'ios':'inst')}

function openSetup(){open('setup')}
let asked=false;
function notify(){
  const ok=()=>{S.notify=true;save();render()};
  if(tg&&tg.requestWriteAccess&&tg.isVersionAtLeast&&tg.isVersionAtLeast('6.9'))return tg.requestWriteAccess(y=>{if(y)ok()});
  if(S.token)return ok();                          // вошёл через бота, значит, бот может ему писать
  const u='https://t.me/'+C.bot+'?start=soon';if(tg)tg.openTelegramLink(u);else window.open(u,'_blank','noopener');setTimeout(()=>{asked=true;render()},600)}
function payOpen(){if(soon()){render();open('soon');return}plan=canTry()?-1:1;render();open('pay')}

/* ===== первый запуск: три экрана, показываем один раз ===== */
let ob=-1;
const obSteps=()=>['hi',...(soon()?['soon']:[...(canTry()?['try']:[]),'orb'])];
function obShow(){const L=obSteps(),k=L[ob];if(!k)return obEnd();const el=$('#ob');el.hidden=false;el.dataset.k=k;
  const guest=C.api&&!logged();
  if(C.trial)$('#obPr').textContent=days(C.trial.days);
  $('#obT').textContent=t(k==='hi'?'ob1':k==='soon'?'soon':k==='try'?'ob2':'ob3');
  $('#obS').textContent=k==='hi'?t('ob1s')+(guest?' '+t('ob1g'):''):k==='soon'?t('soon_x'):k==='try'?tr('ob2s'):t('ob3s');
  $('#obMain').textContent=k==='hi'?t(guest?'lg':'next'):k==='soon'?t('soon_go'):k==='try'?t('tr_btn'):t('ob_go');
  $('#obSkip').textContent=t('lat');$('#obSkip').style.visibility=(k==='hi'&&!guest)||k==='orb'?'hidden':'';
  $('#obDots').innerHTML=L.map((x,i)=>`<i${i===ob?' class="c"':''}></i>`).join('')}
function obMain(){const k=$('#ob').dataset.k;if(k==='hi'&&C.api&&!logged())return login();if(k==='try')return payOpen();if(k==='soon'){obEnd();open('soon');return}obNext()}
function obNext(){ob++;obShow()}
function obEnd(){ob=-1;$('#ob').hidden=true;document.body.classList.remove('first');$('.app').inert=$('#nav').inert=false;mem.set('aurix-ob','1')}
function obStart(){if(mem.get('aurix-ob'))return;ob=0;document.body.classList.add('first');$('.app').inert=$('#nav').inert=true;obShow()}
/* Оплата: счёт выставляет бот, дни добавляет только база, когда Telegram подтвердит звёзды */
let paying=false, before=null, seek=0;
async function pay(){
  if(soon()){open('soon');return}
  if(!logged()){login();return}
  if(paying)return;
  const who=tg?{init:tg.initData}:{}, b=$('#payBtn'), w=plan>=0&&!tg?window.open('','_blank'):null;   // окно открываем сразу, иначе браузер его не пустит
  paying=true;b.classList.add('wait');
  try{
    if(plan<0){const m=await call('/trial',who);if(m.id){take(m);plan=1;render();open('done')}else toast(t(m.error==='no'?'tr_no':'lg_err'));return}
    const r=await call('/pay',{...who,days:offer().days,lang});
    if(!r.url){if(w)w.close();if(r.denied&&!tg){forget();login()}else toast(t(r.error==='off'?'pay_off':'lg_err'));return}
    before=end();
    if(tg&&tg.openInvoice)tg.openInvoice(r.url,s=>{if(s==='paid'){toast(t('pay_ok'));waitPaid(8)}else{before=null;if(s==='failed')toast(t('pay_bad'))}});
    else if(tg)tg.openTelegramLink(r.url);
    else if(w){w.opener=null;w.location.href=r.url}else location.href=r.url;
  }catch(e){if(w)w.close();toast(t('lg_err'))}
  finally{paying=false;b.classList.remove('wait')}
}
function waitPaid(n){clearTimeout(seek);if(before===null||!n)return;pull();seek=setTimeout(()=>waitPaid(n-1),1800)}
const url=u=>{if(tg)tg.openLink(u);else window.open(u,'_blank','noopener')};

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const d=b.dataset;
  switch(d.a){
    case'power':power();break;
    case'go':go(d.p);break;
    case'open':if(d.s==='pay')payOpen();else open(d.s);break;
    case'ob-main':obMain();break;
    case'ob-skip':obNext();break;
    case'close':close();break;
    case'plan':plan=+d.i;render();break;
    case'meth':method=d.m;render();break;
    case'pay':pay();break;
    case'after-pay':obEnd();go('home');if(vpn!=='off'||!connect())close();break;
    case'notify':notify();break;
    case'login':login();break;
    case'lg-go':if(ticket){clearTimeout(poll);poll=setTimeout(look,2500)}break;
    case'logout':call('/logout').catch(()=>{});forget();break;
    case'share':if(C.api&&!logged())login();else share();break;
    case'share-tg':if(C.api&&!logged())login();else shareTG();break;
    case'copy':if(C.api&&!logged())login();else copy(refLink());break;
    case'support':if(tg)tg.openTelegramLink(C.support);else window.open(C.support,'_blank','noopener');break;
    case'lang':lang=d.l;mem.set('aurix-lang',lang);render();installUI();break;
    case'install':install();break;
    case'apk':apk();break;
    case'setup':openSetup();break;
    case'os':os=d.o;render();break;
    case'get':url(C.client[os]);break;
    case'import':if(C.live&&C.subBase&&S.key)command('import',S.key);else toast(t('later'));break;
    case'setup-ok':S.setup=true;save();close();go('home');break;
  }});

/* для owner.js */
window.AURIX={bot:C.bot,go,open,close,toast,date,days,money,openTG:u=>{if(tg)tg.openTelegramLink(u);else window.open(u,'_blank','noopener')},
  owner:async b=>{const r=await fetch(C.ownerApi,{method:'POST',headers:{'content-type':'application/json',...(S.token?{'x-aurix-token':S.token}:{})},body:JSON.stringify({...b,...(tg?{init:tg.initData}:{})})});if(!r.ok)throw new Error(r.status);return r.json()}};

/* ===== старт ===== */
if(S.token&&S.me)user=S.me;
render();installUI();pull();
if(vpn==='on')set('on');else{S.since=0;save()}
if(!fromTG){const h=location.hash.slice(1);if(h==='pay'||WANT==='pay')payOpen();else if(PAGES.includes(h))go(h);else obStart()}
sync();
if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
