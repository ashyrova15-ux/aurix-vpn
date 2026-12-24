/* AURIX — страница владельца. Данные отдаёт база и только владельцу. */
(function(){
'use strict';
const A=window.AURIX,$=s=>document.querySelector(s);
let list=[],who=null,wait=0,turn=0;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const ago=t=>{const m=Math.floor((Date.now()-t)/6e4);if(m<2)return'сейчас';if(m<60)return m+' мин назад';if(m<1440)return Math.floor(m/60)+' ч назад';if(m<2880)return'вчера';return A.date(t)};
const dur=s=>{const h=Math.floor(s/3600),m=Math.floor(s/60)%60;return h?h+' ч '+m+' мин':m+' мин'};
const size=b=>b<1e9?Math.round(b/1e6)+' МБ':(b/1e9).toFixed(1).replace('.',',')+' ГБ';
const sum=x=>x.stars?x.stars+' ⭐'+(Number(x.rub)?' + '+A.money(Number(x.rub)):''):Number(x.rub)?A.money(Number(x.rub)):'0 ⭐';
const on=u=>u.until>Date.now();
function draw(d){
  $('#oUsers').textContent=d.users;$('#oToday').textContent=d.today;$('#oActive').textContent=d.active;$('#oRub').textContent=sum(d);
  const max=Math.max(1,...d.chart.map(x=>x.n)),b=$('#oBars');b.textContent='';
  d.chart.forEach(x=>{const i=el('i',x.n?'':'z');i.style.height=Math.max(2,x.n/max*66)+'px';if(x.n)i.append(el('span','',x.n));b.append(i)});
  b.setAttribute('aria-label','Людей по дням: '+d.chart.map(x=>x.n).join(', '));
  $('#oFrom').textContent=A.date(new Date(d.chart[0].d+'T12:00').getTime());
  list=d.list;const box=$('#oList');box.textContent='';box.hidden=!list.length;
  list.forEach((u,n)=>{const r=el('button','row');r.dataset.n=n;const t=el('div','tx');t.append(el('b','',u.name||'Без имени'),el('small','',(u.username?'@'+u.username+', ':'')+ago(u.seen)));r.append(t,el('span','tag'+(on(u)?' y':''),on(u)?'до '+A.date(u.until):'нет подписки'));box.append(r)});
  $('#oNote').textContent=list.length?(d.users>list.length&&!$('#oq').value?'Показаны последние '+list.length+'. Остальных найдёте поиском. ':'')+'Время в VPN и трафик начнут считаться, когда подключим сервер.':'Никого не нашли.';
}
async function load(b){const k=++turn;try{const d=await A.owner({q:$('#oq').value.trim(),...b});if(k===turn)draw(d);return true}catch(e){A.toast(e.message==='403'?'Доступ только владельцу':'Нет связи. Попробуйте ещё раз');return false}}
function person(u){who=u;$('#h-person').textContent=u.name||'Без имени';$('#oWho').textContent=(u.username?'@'+u.username+', ':'')+'ID '+u.id;
  const f=[['Подписка',on(u)?'до '+A.date(u.until):'нет'],['Был в AURIX',ago(u.seen)],['Заходов',u.opens+' за '+A.days(u.days)],['Время в VPN',u.vpn?dur(u.vpn):'пока нет данных'],['Трафик',u.traffic?size(u.traffic):'пока нет данных'],['Оплат',u.pays?u.pays+' на '+sum(u):'0'],['Пригласил друзей',u.joined],['Кто пригласил',u.inviter||'пришёл сам'],['С нами с',A.date(u.created)]];
  const box=$('#oFacts');box.textContent='';f.forEach(x=>{const r=el('div');r.append(el('dt','',x[0]),el('dd','',x[1]));box.append(r)});
  $('#oWrite').hidden=!u.username}
document.addEventListener('click',async e=>{
  const a=e.target.closest('[data-a]'),r=e.target.closest('#oList .row');
  if(r){person(list[+r.dataset.n]);A.open('person');return}
  if(e.target.closest('#oWrite')){e.preventDefault();A.openTG('https://t.me/'+who.username);return}
  if(e.target.closest('#oNews')){A.openTG('https://t.me/'+A.bot+'?start=news');return}
  if(!a)return;
  if(a.dataset.a==='owner'){A.go('owner');load()}
  if(a.dataset.a==='gift'&&who){const n=+a.dataset.n,id=who.id,name=who.name||'человеку';if(!confirm('Подарить '+A.days(n)+': '+name+'?'))return;
    document.querySelectorAll('.ogift button').forEach(b=>b.disabled=true);
    if(await load({gift:{id,days:n}})){const u=list.find(x=>x.id===id);if(u)person(u);A.toast('Готово: +'+A.days(n))}
    document.querySelectorAll('.ogift button').forEach(b=>b.disabled=false)}
});
$('#oq').addEventListener('input',()=>{clearTimeout(wait);wait=setTimeout(load,350)});
})();
