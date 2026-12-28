window.onerror=function(m,s,l){var a=document.getElementById('app');if(a)a.innerHTML='<div class="note">Error: '+m+' (line '+l+')</div>'};
(function(){
var TEL='tel:+79028450340',TG='https://t.me/MUNO_CH',WA='https://wa.me/79028450340',MAIL='chilalamoono2002@gmail.com';
var MAP='https://yandex.ru/maps/?text='+encodeURIComponent('РНИМУ им. Н.И Пирогова, ул. Островитянова, 1');
var $=function(s){return document.querySelector(s)};
function ld(k,d){try{var v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var L=ld('lang',0)===1?1:0,A=ld('a11y',false)===true,ord=ld('orders',[]),fav=ld('favs',[]);
if(!Array.isArray(ord))ord=[];if(!Array.isArray(fav))fav=[];
var view='home',flt='all',q='',instEv=null;
function t(s){var p=String(s).split('|');return p[L]||p[0]||''}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return '&#'+c.charCodeAt(0)+';'})}

var CATS=[
{id:'w',bg:'#DDF4F0',col:'#00686F',n:'Зимняя аптечка|Winter Care',s:'❄️'},
{id:'sp',bg:'#E5F1FC',col:'#1E6B9B',n:'Весенняя аптечка|Spring Care',s:'🌷'},
{id:'su',bg:'#EAF7E8',col:'#C96A00',n:'Летняя аптечка|Summer Care',s:'☀️'},
{id:'au',bg:'#FDF0E1',col:'#A8551B',n:'Осенняя аптечка|Autumn Care',s:'🍂'},
{id:'pain',bg:'#FDE8EE',col:'#C8104A',n:'От боли и жара|Pain & Fever',s:'🌡️'},
{id:'aid',bg:'#E3F4EF',col:'#007A78',n:'Первая помощь|First Aid',s:'🩹'},
{id:'vit',bg:'#EAF3FB',col:'#2B6CB0',n:'Витамины|Vitamins',s:'💊'},
{id:'gi',bg:'#E6F4EA',col:'#2F855A',n:'ЖКТ|Digestive',s:'🍵'},
{id:'heart',bg:'#FDECEF',col:'#B91C1C',n:'Сердце|Heart & BP',s:'❤️'},
{id:'mom',bg:'#FDF4E7',col:'#B7791F',n:'Мама и ребёнок|Mother & Child',s:'👶'},
{id:'rx',bg:'#EEF2FF',col:'#4338CA',n:'По рецепту|Prescription',s:'📄'}];
var P=[
{n:'Парацетамол 500 мг|Paracetamol 500 mg',c:['pain','w'],p:60,o:75,r:'4.8',k:'#00686F',s:'500 мг • 20 таб.',h:1},
{n:'Ибупрофен 200 мг|Ibuprofen 200 mg',c:['pain'],p:90,o:115,r:'4.9',k:'#C8104A',s:'200 мг • 50 таб.',h:1},
{n:'Лоратадин 10 мг|Loratadine 10 mg',c:['sp'],p:110,o:140,r:'4.7',k:'#2B6CB0',s:'10 мг • 10 таб.'},
{n:'Витамин D3 2000 МЕ|Vitamin D3 2000 IU',c:['w','vit'],p:480,o:620,r:'4.9',k:'#C96A00',s:'2000 МЕ • 60 капс.',h:1},
{n:'Пантенол спрей 5%|Panthenol spray 5%',c:['su','aid','mom'],p:420,o:520,r:'4.8',k:'#007A78',s:'5% • 130 г'},
{n:'Нафазолин 0,1%|Naphazoline 0.1%',c:['w'],p:80,o:95,r:'4.6',k:'#00686F',s:'0,1% • 15 мл'},
{n:'Крем SPF 50|Sunscreen SPF 50',c:['su'],p:650,o:790,r:'4.8',k:'#C96A00',s:'SPF 50 • 100 мл'},
{n:'Сироп от кашля|Cough syrup',c:['au','w'],p:390,o:460,r:'4.7',k:'#A8551B',s:'100 мл'},
{n:'Солевой спрей|Saline spray',c:['mom','au'],p:260,o:310,r:'4.9',k:'#2B6CB0',s:'0,65% • 150 мл'},
{n:'Соли регидратации|Rehydration salts',c:['su','gi'],p:180,o:220,r:'4.8',k:'#2F855A',s:'4,2 г • 10 саше'},
{n:'Смектит|Diosmectite',c:['gi'],p:210,o:260,r:'4.7',k:'#2F855A',s:'3 г • 10 саше'},
{n:'Витамин C + цинк|Vitamin C + zinc',c:['au','sp','vit'],p:390,o:450,r:'4.9',k:'#C8104A',s:'500 мг • 30 таб.'},
{n:'Фолиевая кислота|Folic acid',c:['mom','vit'],p:150,o:180,r:'4.8',k:'#B7791F',s:'400 мкг • 50 таб.'},
{n:'Пластыри|Plasters',c:['aid'],p:130,o:160,r:'4.7',k:'#007A78',s:'20 шт.'},
{n:'Тонометр|BP monitor',c:['heart'],p:2400,o:2790,r:'4.9',k:'#B91C1C',s:'Авто • плечевой'},
{n:'Амоксициллин 500 мг|Amoxicillin 500 mg',c:['rx'],rx:1,p:190,o:225,r:'4.8',k:'#4338CA',s:'500 мг • 20 капс.'},
{n:'Амлодипин 5 мг|Amlodipine 5 mg',c:['rx','heart'],rx:1,p:170,o:205,r:'4.8',k:'#4338CA',s:'5 мг • 30 таб.'}];

var FAQ=[
['Как забронировать лекарство?|How to reserve a medicine?','Нажмите «Забронировать», заполните форму и отправьте в WhatsApp или Telegram @MUNO_CH.|Tap Reserve, fill in the form and send via WhatsApp or Telegram @MUNO_CH.'],
['Есть доставка в общежитие?|Dorm delivery?','Для безрецептурных товаров после подтверждения по телефону или в мессенджере.|For OTC items after confirmation by phone or messenger.'],
['Есть скидки студентам?|Student discounts?','Уточняйте при бронировании, возьмите пропуск или студенческий РНИМУ.|Ask when reserving, bring your Pirogov University ID.'],
['Можно отправить фото рецепта?|Upload prescription photo?','Да, отправьте фото в Telegram @MUNO_CH или WhatsApp. Оригинал при получении.|Yes, send photo to Telegram @MUNO_CH or WhatsApp. Original on pickup.'],
['Что если товара нет?|Out of stock?','Напишите в Telegram @MUNO_CH — сообщим срок поставки или предложим аналог.|Message @MUNO_CH on Telegram — we will give a restock date or alternative.'],
['Консультируют на английском?|English supported?','Да, приложение и консультации на русском и английском.|Yes, app and consultations are in Russian and English.']];

var RX='Рецептурные препараты отпускаются только по рецепту врача.|Prescription medicines require a valid prescription.';
function cn(id){for(var i=0;i<CATS.length;i++)if(CATS[i].id===id)return t(CATS[i].n);return''}
function lnk(h,s,c){return '<a class="btn '+(c||'')+'" href="'+h+'" target="'+(h.indexOf('http')===0?'_blank':'_self')+'">'+s+'</a>'}
function boxSVG(k,l,s,b){
return '<svg class="pic" viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg"><ellipse cx="110" cy="132" rx="72" ry="10" fill="#D2E3E6"/><polygon points="34,42 138,26 184,44 80,60" fill="#fff" stroke="#BCD2D6" stroke-width="2"/><polygon points="80,60 184,44 184,118 80,136" fill="'+k+'" stroke="#9BB9BE" stroke-width="2"/><polygon points="34,42 80,60 80,136 34,116" fill="#EEF6F7" stroke="#BCD2D6" stroke-width="2"/><rect x="86" y="64" width="90" height="26" rx="4" fill="#fff" opacity="0.95"/><text x="92" y="77" font-family="Arial" font-size="10" font-weight="800" fill="#12333B">'+esc(l).slice(0,14)+'</text><text x="92" y="87" font-family="Arial" font-size="8" fill="#46646A">'+esc(s).slice(0,18)+'</text><rect x="86" y="96" width="60" height="15" rx="3" fill="#fff" opacity="0.85"/><text x="92" y="107" font-family="Arial" font-size="8.5" font-weight="700" fill="#00545B">'+esc(b)+'</text><circle cx="56" cy="88" r="12" fill="#00686F" opacity="0.18"/><circle cx="56" cy="88" r="7" fill="#00686F"/></svg>'}
function catSVG(bg,k,sym){
return '<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="100" rx="14" fill="'+bg+'"/><circle cx="160" cy="26" r="22" fill="#fff" opacity="0.92"/><text x="160" y="34" text-anchor="middle" font-size="22">'+sym+'</text><polygon points="34,40 108,28 140,42 66,54" fill="#fff" stroke="#BDD5D9" stroke-width="1.8"/><polygon points="66,54 140,42 140,82 66,94" fill="'+k+'" stroke="#9BB9BE" stroke-width="1.8"/><polygon points="34,40 66,54 66,94 34,80" fill="#EEF6F7" stroke="#BDD5D9" stroke-width="1.8"/><rect x="74" y="58" width="52" height="14" rx="3" fill="#fff" opacity="0.92"/><text x="79" y="68" font-family="Arial" font-size="8.5" font-weight="800" fill="#12333B">РНИМУ</text></svg>'}
var HERO='<svg class="hero-box" viewBox="0 0 180 150" xmlns="http://www.w3.org/2000/svg"><ellipse cx="92" cy="134" rx="62" ry="9" fill="rgba(0,70,75,0.16)"/><polygon points="26,40 106,24 150,42 70,58" fill="#fff" stroke="#B6D0D4" stroke-width="2"/><polygon points="70,58 150,42 150,116 70,132" fill="#00686F" stroke="#8FB2B8" stroke-width="2"/><polygon points="26,40 70,58 70,132 26,114" fill="#E7F2F4" stroke="#B6D0D4" stroke-width="2"/><rect x="78" y="64" width="64" height="24" rx="4" fill="#fff"/><text x="83" y="76" font-family="Arial" font-size="9" font-weight="900" fill="#00686F">РНИМУ</text><rect x="78" y="94" width="42" height="14" rx="3" fill="#C8104A"/><text x="83" y="104" font-family="Arial" font-size="8" font-weight="700" fill="#fff">-20%</text></svg>';
var PHARM='<svg class="pharm-art" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#B9D9DC" stroke-width="2"/><path d="M26 104c4-22 20-30 34-30s30 8 34 30" fill="#E6F4F6" stroke="#007279" stroke-width="2"/><circle cx="60" cy="50" r="18" fill="#FFE3D3"/><path d="M42 44c3-14 33-14 36 0-6-5-14-7-18-7s-12 2-18 7z" fill="#2A2422"/><circle cx="53" cy="50" r="2.5" fill="#2A2422"/><circle cx="67" cy="50" r="2.5" fill="#2A2422"/><rect x="38" y="74" width="44" height="26" rx="6" fill="#00686F"/><circle cx="98" cy="28" r="15" fill="#00686F"/><text x="98" y="33" text-anchor="middle" font-size="14" fill="#fff">💬</text></svg>';

function isFav(n){return fav.indexOf(n)!==-1}
function card(p,i){
var f=isFav(p.n);
return '<article class="product-card">'+(p.h?'<span class="hit">'+t('Хит продаж|Best seller')+'</span>':'')+(p.rx?'<span class="rx-tag">Rx</span>':'')+'<button type="button" class="fav-btn" onclick="window.__fav('+i+')">'+(f?'❤️':'🤍')+'</button><div>'+boxSVG(p.k,t(p.n).split(' ')[0],p.s,p.r+' ★')+'<b style="font-size:.9rem">'+esc(t(p.n))+'</b><div class="stars">★★★★★ <span style="color:#334">'+p.r+'</span></div><div><span class="pill ok">'+t('В наличии|In stock')+'</span><span class="pill">'+esc(cn(p.c[0]))+'</span></div></div><div><div class="price">'+p.p+' ₽ <span class="old-price">'+p.o+' ₽</span></div><div class="small">📍 '+t('Самовывоз РНИМУ • Доставка в общежитие|Pirogov Pickup • Dorm delivery')+'</div><div class="row"><button type="button" class="btn-blue" onclick="window.__res('+i+')">'+t('Забронировать|Reserve')+'</button></div></div></article>'}
function renderList(){
var s=q.trim().toLowerCase();
var h=P.map(function(p,i){
var m=flt==='all'||(flt==='fav'?isFav(p.n):flt==='otc'?!p.rx:p.c.indexOf(flt)!==-1);
var txt=(p.n+' '+p.c.map(cn).join(' ')+' '+p.s).toLowerCase();
return (m&&txt.indexOf(s)!==-1)?card(p,i):'';
}).join('');
if($('#list'))$('#list').innerHTML=h||'<div class="card">'+t('Ничего не найдено.|Nothing found.')+'</div>'}
function searchBox(){return '<form onsubmit="window.__find(event)" style="display:flex;gap:.4rem;margin-bottom:.6rem"><input type="search" id="q" value="'+esc(q)+'" placeholder="'+t('Поиск лекарств, витаминов...|Search medicines, vitamins...')+'"><button type="submit" class="btn-blue" style="flex:none">'+t('Найти|Search')+'</button></form>'}
window.__find=function(e){e.preventDefault();q=$('#q')?$('#q').value:'';if(view==='home'){flt='all';go('catalog')}else renderList()};

function homeView(){
var sea=[['w','❄️|Зима|Winter'],['sp','🌷|Весна|Spring'],['su','☀️|Лето|Summer'],['au','🍂|Осень|Autumn']];
var d=P[3];
return searchBox()+'<section class="hero"><span class="hero-tag">'+t('Выгодное предложение|Seasonal offer')+'</span><h1>'+t('Сезонная забота круглый год|Care for every season')+'</h1><p>'+t('Витамины, защита от простуды и онлайн-консультация.|Vitamins, cold protection and online advice.')+'</p><button type="button" class="btn-blue" onclick="window.__pick(\'w\')">'+t('Смотреть каталог|View catalog')+' →</button><span class="disc-badge">-20%</span>'+HERO+'</section><div class="season-bar">'+sea.map(function(x){var a=x[1].split('|');return '<button type="button" class="season-btn" onclick="window.__pick(\''+x[0]+'\')"><span>'+a[0]+'</span><span>'+t(a[1]+'|'+a[2])+'</span></button>'}).join('')+'</div><div class="quick-grid"><div class="quick-card q-blue"><div><b>📋 '+t('Быстрый подбор|Quick finder')+'</b><small>'+t('Напишите фармацевту в @MUNO_CH|Message pharmacist at @MUNO_CH')+'</small></div><button type="button" class="btn-out" onclick="window.__go(\'consult\')">'+t('Открыть помощь|Open helper')+'</button></div><div class="quick-card q-mint"><div><b>🔥 '+t('Товар дня|Deal of the day')+'</b><small>'+esc(t(d.n))+'</small><div class="price">'+d.p+' ₽ <span class="old-price">'+d.o+' ₽</span></div></div><button type="button" onclick="window.__pick(\'vit\')">'+t('Забрать скидку|Get deal')+'</button></div></div><h2>'+t('Категории|Categories')+'</h2><div class="cat-row">'+CATS.map(function(c){return '<button type="button" class="cat" onclick="window.__pick(\''+c.id+'\')">'+catSVG(c.bg,c.col,c.s)+'<span>'+esc(t(c.n))+'</span></button>'}).join('')+'</div><div class="card" style="margin-top:.8rem;background:linear-gradient(135deg,#E8F7F2,#E5F2FB)">🛡️ <b>'+t('Оригинальная продукция • Поддержка студентов РНИМУ|Original products • Pirogov student support')+'</b></div>'}
function catalogView(){
var ch=[{id:'all',n:'Все|All'},{id:'otc',n:'Без рецепта|OTC'},{id:'fav',n:'❤️ Избранное|Favorites'}].concat(CATS);
return '<h1>'+t('Каталог|Catalog')+'</h1>'+searchBox()+'<div class="chips">'+ch.map(function(c){return '<button type="button" class="'+(flt===c.id?'on':'')+'" onclick="window.__pick(\''+c.id+'\')">'+esc(t(c.n))+'</button>'}).join('')+'</div><div class="note">'+t(RX)+'</div><div class="grid-products" id="list"></div>'+(ord.length?'<h2>'+t('Мои брони|My reservations')+'</h2>'+ord.map(function(o){return '<div class="card" style="white-space:pre-wrap">'+esc(o)+'</div>'}).join('')+'<button type="button" class="btn-out" onclick="window.__clr()">'+t('Очистить брони|Clear reservations')+'</button>':'')}
function consultView(){
return '<h1>'+t('Онлайн-консультация|Online consultation')+'</h1><div class="pharm-card">'+PHARM+'<div><span class="online-dot"><i></i>'+t('Сейчас в сети @MUNO_CH|Online @MUNO_CH')+'</span><br><b>'+t('Дежурный фармацевт|Duty pharmacist')+'</b><p class="small">'+t('Поможем с дозировкой, профилактикой и выбором.|We help with dosage, prevention and choices.')+'</p></div></div><form class="card" onsubmit="window.__ask(event)"><b>'+t('Задать вопрос фармацевту|Ask a pharmacist')+'</b><input id="nm" required placeholder="'+t('Ваше имя|Your name')+'" style="margin-top:.5rem"><textarea id="msg" rows="3" required placeholder="'+t('Ваш вопрос|Your question')+'"></textarea><button type="submit">'+t('Сформировать сообщение|Create message')+'</button></form><div class="row">'+lnk(TG,'✈️ Telegram @MUNO_CH','btn-blue')+lnk(WA,'💬 WhatsApp','btn-blue')+lnk(TEL,'📞 +7 902 845-03-40')+lnk('mailto:'+MAIL,'✉️ Email','btn-out')+'</div><div class="note">🚑 '+t('При неотложных состояниях звоните 103. Онлайн-консультация не заменяет визит к врачу.|For emergencies call 103. Online advice does not replace a doctor.')+'</div>'}
function faqView(){return '<h1>'+t('Частые вопросы|FAQ')+'</h1>'+FAQ.map(function(f){return '<details class="card"><summary>'+t(f[0])+'</summary><p class="small" style="margin-top:.4rem">'+t(f[1])+'</p></details>'}).join('')}
function contactView(){
return '<h1>'+t('Контакты и карта|Contact & Map')+'</h1><div class="card"><p>📍 <b>'+t('г. Москва, ул. Островитянова, д. 1, РНИМУ им. Н.И. Пирогова|1 Ostrovityanova St., Moscow, Pirogov University')+'</b></p><p style="margin-top:.35rem">🕗 '+t('Пн–Сб: 08:00–21:00 · Вс: 09:00–18:00|Mon–Sat: 08:00–21:00 · Sun: 09:00–18:00')+'</p><div class="row">'+lnk(TEL,'📞 +7 902 845-03-40','btn-blue')+lnk(WA,'💬 WhatsApp','btn-blue')+lnk(TG,'✈️ Telegram @MUNO_CH','btn-blue')+lnk('mailto:'+MAIL,'✉️ '+MAIL,'btn-out')+lnk(MAP,t('🗺️ Яндекс Карты|🗺️ Yandex Maps'))+'</div></div><div class="card" style="background:linear-gradient(135deg,#E6F6F3,#E3F0FA)"><b>👩‍⚕️ '+t('Прямая связь|Direct contact')+'</b><p class="small" style="margin-top:.3rem">✈️ Telegram: <b>@MUNO_CH</b><br>💬 WhatsApp / Tel: <b>+7 902 845-03-40</b><br>✉️ Email: <b>'+MAIL+'</b></p><div class="row">'+lnk(TG,'Написать в Telegram','btn-blue')+lnk(WA,'Написать в WhatsApp','btn-blue')+'</div></div><div class="card"><b>'+t('О проекте|About project')+'</b><p class="small" style="margin-top:.3rem">'+t('Учебный проект Пироговского университета. Цены и наличие демонстрационные.|University study project for Pirogov University. Demo prices and stock.')+'</p></div>'}

var VIEWS={home:homeView,catalog:catalogView,consult:consultView,faq:faqView,contact:contactView};
function go(v){view=v;render();window.scrollTo(0,0)}
window.__go=go;
window.__pick=function(f){flt=f;q='';go('catalog')};
window.__fav=function(i){var n=P[i].n;if(isFav(n))fav=fav.filter(function(x){return x!==n});else fav.push(n);sv('favs',fav);renderList()};
window.__clr=function(){ord=[];sv('orders',ord);render()};
window.__close=function(){if($('#dlg')&&$('#dlg').open)$('#dlg').close()};
window.__res=function(i){
var p=P[i],d=$('#dlg');if(!p||!d)return;
d.innerHTML='<form onsubmit="window.__ord(event,'+i+')"><h2>'+esc(t(p.n))+'</h2><p class="price">'+p.p+' ₽</p><input id="on" required placeholder="'+t('Имя|Name')+'"><select id="or"><option>'+t('Студент РНИМУ|Pirogov Student')+'</option><option>'+t('Сотрудник|Staff')+'</option><option>'+t('Посетитель|Visitor')+'</option></select><select id="od"><option>'+t('Самовывоз|Campus pickup')+'</option><option>'+t('Доставка в общежитие|Dorm delivery')+'</option></select><input id="oc" required placeholder="'+t('Телефон или Telegram (@MUNO_CH)|Phone or Telegram (@MUNO_CH)')+'"><div class="row"><button type="submit">'+t('Сформировать бронь|Create reservation')+'</button><button type="button" class="btn-out" onclick="window.__close()">'+t('Закрыть|Close')+'</button></div></form>';
d.showModal()};
window.__ord=function(e,i){
e.preventDefault();
var p=P[i],txt=t('Бронь|Reservation')+': '+t(p.n)+', '+p.p+' ₽\n'+t('Имя|Name')+': '+$('#on').value+'\n'+t('Роль|Role')+': '+$('#or').value+'\n'+t('Получение|Delivery')+': '+$('#od').value+'\n'+t('Контакт|Contact')+': '+$('#oc').value;
ord.push(txt);sv('orders',ord);render();out(txt)};
window.__ask=function(e){e.preventDefault();out(t('Вопрос|Question')+'\n'+$('#nm').value+': '+$('#msg').value)};
function out(txt){
var d=$('#dlg');
d.innerHTML='<h2>'+t('Сообщение готово|Message ready')+'</h2><textarea id="out" rows="6" readonly></textarea><div class="row"><button type="button" onclick="window.__cp(this)">'+t('Копировать|Copy')+'</button>'+lnk(WA+'?text='+encodeURIComponent(txt),'WhatsApp','btn-blue')+lnk(TG,'Telegram','btn-blue')+'<button type="button" class="btn-out" onclick="window.__close()">'+t('Закрыть|Close')+'</button></div>';
$('#out').value=txt;if(!d.open)d.showModal()}
window.__cp=function(b){var o=$('#out');o.select();try{if(document.execCommand('copy'))b.textContent=t('Скопировано|Copied')}catch(e){}};

function render(){
document.documentElement.lang=L?'en':'ru';
document.documentElement.classList.toggle('a11y',A);
document.title=t('Аптека Пироговского университета (РНИМУ)|Pirogov University Pharmacy');
if($('#brand'))$('#brand').textContent=document.title;
$('#ticker').textContent=t('🚚 Доставка в общежитие • Telegram @MUNO_CH • WhatsApp +7 902 845-03-40 • Скидки студентам|🚚 Dorm delivery • Telegram @MUNO_CH • WhatsApp +7 902 845-03-40 • Student discounts');
$('#ru').className=L?'':'on';$('#en').className=L?'on':'';$('#acc').className=A?'on':'';
$('#inst').textContent=t('⬇️ Установить|⬇️ Install');
$('#app').innerHTML=VIEWS[view]();
var tabs=[['home','🏠','Главная|Home'],['catalog','🛍️','Каталог|Catalog'],['consult','💬','Консульт.|Consult'],['faq','❓','Вопросы|FAQ'],['contact','📍','Контакты|Contact']];
$('#nav').innerHTML=tabs.map(function(n){return '<button type="button" class="'+(view===n[0]?'on':'')+'" onclick="window.__go(\''+n[0]+'\')"><span>'+n[1]+'</span>'+t(n[2])+'</button>'}).join('');
if(view==='catalog'){renderList();if($('#q'))$('#q').addEventListener('input',function(e){q=e.target.value;renderList()})}}

window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();instEv=e});
$('#ru').onclick=function(){L=0;sv('lang',L);render()};
$('#en').onclick=function(){L=1;sv('lang',L);render()};
$('#acc').onclick=function(){A=!A;sv('a11y',A);render()};
$('#inst').onclick=function(){if(instEv){instEv.prompt();instEv=null}else alert(t('Android: меню браузера → Добавить на главный экран.|Android: browser menu → Add to Home screen.'))};
render();
})();
