window.onerror=function(m,s,l){var a=document.getElementById('app');if(a)a.innerHTML='<div class="note">Error: '+m+' (line '+l+')</div>';};
(function(){
var TEL='tel:+79028450340',TG='https://t.me/MUNO_CH',WA='https://wa.me/79028450340',MAIL='chilalamoono2002@gmail.com';
var MAP='https://yandex.ru/maps/?text='+encodeURIComponent('РНИМУ им. Н.И Пирогова, ул. Островитянова, 1');
var $=function(s){return document.querySelector(s)};
function load(k,d){try{var v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var L=load('lang',0)===1?1:0,A=load('a11y',false)===true,orders=load('orders',[]),favs=load('favs',[]);
if(!Array.isArray(orders))orders=[];if(!Array.isArray(favs))favs=[];
var view='home',filter='all',query='',instEv=null;
function t(s){var p=String(s).split('|');return p[L]||p[0]||''}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return '&#'+c.charCodeAt(0)+';'})}

var CATS=[
{id:'w',bg:'#DDF4F0',col:'#00686F',name:'Зимняя аптечка|Winter Care',sym:'❄️'},
{id:'sp',bg:'#E5F1FC',col:'#1E6B9B',name:'Весенняя аптечка|Spring Care',sym:'🌷'},
{id:'su',bg:'#EAF7E8',col:'#C96A00',name:'Летняя аптечка|Summer Care',sym:'☀️'},
{id:'au',bg:'#FDF0E1',col:'#A8551B',name:'Осенняя аптечка|Autumn Care',sym:'🍂'},
{id:'pain',bg:'#FDE8EE',col:'#C8104A',name:'От боли и жара|Pain & Fever',sym:'🌡️'},
{id:'aid',bg:'#E3F4EF',col:'#007A78',name:'Первая помощь|First Aid',sym:'🩹'},
{id:'vit',bg:'#EAF3FB',col:'#2B6CB0',name:'Витамины|Vitamins',sym:'💊'},
{id:'gi',bg:'#E6F4EA',col:'#2F855A',name:'ЖКТ|Digestive',sym:'🍵'},
{id:'heart',bg:'#FDECEF',col:'#B91C1C',name:'Сердце|Heart & BP',sym:'❤️'},
{id:'mom',bg:'#FDF4E7',col:'#B7791F',name:'Мама и ребёнок|Mother & Child',sym:'👶'},
{id:'rx',bg:'#EEF2FF',col:'#4338CA',name:'По рецепту|Prescription',sym:'📄'}
];
var PRODS=[
{name:'Парацетамол 500 мг|Paracetamol 500 mg',cats:['pain','w'],price:60,old:75,rat:'4.8',col:'#00686F',sub:'500 мг • 20 таб.',hit:1},
{name:'Ибупрофен 200 мг|Ibuprofen 200 mg',cats:['pain'],price:90,old:115,rat:'4.9',col:'#C8104A',sub:'200 мг • 50 таб.',hit:1},
{name:'Лоратадин 10 мг|Loratadine 10 mg',cats:['sp'],price:110,old:140,rat:'4.7',col:'#2B6CB0',sub:'10 мг • 10 таб.'},
{name:'Витамин D3 2000 МЕ|Vitamin D3 2000 IU',cats:['w','vit'],price:480,old:620,rat:'4.9',col:'#C96A00',sub:'2000 МЕ • 60 капс.',hit:1},
{name:'Пантенол спрей 5%|Panthenol spray 5%',cats:['su','aid','mom'],price:420,old:520,rat:'4.8',col:'#007A78',sub:'5% • 130 г'},
{name:'Нафазолин 0,1%|Naphazoline 0.1%',cats:['w'],price:80,old:95,rat:'4.6',col:'#00686F',sub:'0,1% • 15 мл'},
{name:'Крем SPF 50|Sunscreen SPF 50',cats:['su'],price:650,old:790,rat:'4.8',col:'#C96A00',sub:'SPF 50 • 100 мл'},
{name:'Сироп от кашля|Cough syrup',cats:['au','w'],price:390,old:460,rat:'4.7',col:'#A8551B',sub:'100 мл'},
{name:'Солевой спрей|Saline spray',cats:['mom','au'],price:260,old:310,rat:'4.9',col:'#2B6CB0',sub:'0,65% • 150 мл'},
{name:'Соли регидратации|Rehydration salts',cats:['su','gi'],price:180,old:220,rat:'4.8',col:'#2F855A',sub:'4,2 г • 10 саше'},
{name:'Смектит|Diosmectite',cats:['gi'],price:210,old:260,rat:'4.7',col:'#2F855A',sub:'3 г • 10 саше'},
{name:'Витамин C + цинк|Vitamin C + zinc',cats:['au','sp','vit'],price:390,old:450,rat:'4.9',col:'#C8104A',sub:'500 мг • 30 таб.'},
{name:'Фолиевая кислота|Folic acid',cats:['mom','vit'],price:150,old:180,rat:'4.8',col:'#B7791F',sub:'400 мкг • 50 таб.'},
{name:'Пластыри|Plasters',cats:['aid'],price:130,old:160,rat:'4.7',col:'#007A78',sub:'20 шт.'},
{name:'Тонометр|BP monitor',cats:['heart'],price:2400,old:2790,rat:'4.9',col:'#B91C1C',sub:'Авто • плечевой'},
{name:'Амоксициллин 500 мг|Amoxicillin 500 mg',cats:['rx'],rx:1,price:190,old:225,rat:'4.8',col:'#4338CA',sub:'500 мг • 20 капс.'},
{name:'Амлодипин 5 мг|Amlodipine 5 mg',cats:['rx','heart'],rx:1,price:170,old:205,rat:'4.8',col:'#4338CA',sub:'5 мг • 30 таб.'}
];
var FAQ=[
['Как забронировать лекарство?|How to reserve a medicine?','Нажмите «Забронировать», заполните форму и отправьте фармацевту в WhatsApp или Telegram (@MUNO_CH).|Tap Reserve, fill in the form and send to pharmacist via WhatsApp or Telegram (@MUNO_CH).'],
['Есть доставка в общежитие?|Dorm delivery?','Для безрецептурных товаров после подтверждения по телефону или в мессенджере.|For OTC items after confirmation by phone or messenger.'],
['Есть скидки студентам и сотрудникам?|Student and staff discounts?','Уточняйте при бронировании, возьмите пропуск или студенческий РНИМУ.|Ask when reserving, bring your Pirogov University ID.'],
['Можно отправить фото рецепта?|Upload prescription photo?','Да, отправьте фото в Telegram @MUNO_CH или WhatsApp. Оригинал нужен при получении.|Yes, send photo to Telegram @MUNO_CH or WhatsApp. Bring original on pickup.'],
['Что если товара нет?|Out of stock?','Напишите в Telegram @MUNO_CH — сообщим срок поставки или предложим аналог.|Message @MUNO_CH on Telegram — we will give a restock date or alternative.'],
['Консультируют на английском?|English supported?','Да, приложение и консультации доступны на русском и английском языках.|Yes, app and consultations are available in Russian and English.']
];
var rxNote='Рецептурные препараты отпускаются только по рецепту врача.|Prescription medicines require a valid prescription.';
function catName(id){for(var i=0;i<CATS.length;i++)if(CATS[i].id===id)return t(CATS[i].name);return''}
function link(h,s,cls){return '<a class="btn '+(cls||'')+'" href="'+h+'" target="'+(h.indexOf('http')===0?'_blank':'_self')+'">'+s+'</a>'}

function boxSVG(col,label,sub,badge){
return '<svg class="pic" viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg"><ellipse cx="110" cy="132" rx="72" ry="10" fill="#D2E3E6"/><polygon points="34,42 138,26 184,44 80,60" fill="#fff" stroke="#BCD2D6" stroke-width="2"/><polygon points="80,60 184,44 184,118 80,136" fill="'+col+'" stroke="#9BB9BE" stroke-width="2"/><polygon points="34,42 80,60 80,136 34,116" fill="#EEF6F7" stroke="#BCD2D6" stroke-width="2"/><rect x="86" y="64" width="90" height="26" rx="4" fill="#fff" opacity="0.95"/><text x="92" y="77" font-family="Arial" font-size="10" font-weight="800" fill="#12333B">'+esc(label).slice(0,14)+'</text><text x="92" y="87" font-family="Arial" font-size="8" fill="#46646A">'+esc(sub).slice(0,18)+'</text><rect x="86" y="96" width="60" height="15" rx="3" fill="#fff" opacity="0.85"/><text x="92" y="107" font-family="Arial" font-size="8.5" font-weight="700" fill="#00545B">'+esc(badge)+'</text><rect x="152" y="100" width="22" height="24" fill="#fff" opacity="0.92"/><rect x="156" y="105" width="2" height="14" fill="#111"/><rect x="160" y="105" width="1.5" height="14" fill="#111"/><rect x="163" y="105" width="3" height="14" fill="#111"/><rect x="168" y="105" width="2" height="14" fill="#111"/><circle cx="56" cy="88" r="12" fill="#00686F" opacity="0.18"/><circle cx="56" cy="88" r="7" fill="#00686F"/></svg>';
}
function catSVG(bg,col,sym){
return '<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="100" rx="14" fill="'+bg+'"/><circle cx="160" cy="26" r="22" fill="#fff" opacity="0.92"/><text x="160" y="34" text-anchor="middle" font-size="22">'+sym+'</text><polygon points="34,40 108,28 140,42 66,54" fill="#fff" stroke="#BDD5D9" stroke-width="1.8"/><polygon points="66,54 140,42 140,82 66,94" fill="'+col+'" stroke="#9BB9BE" stroke-width="1.8"/><polygon points="34,40 66,54 66,94 34,80" fill="#EEF6F7" stroke="#BDD5D9" stroke-width="1.8"/><rect x="74" y="58" width="52" height="14" rx="3" fill="#fff" opacity="0.92"/><text x="79" y="68" font-family="Arial" font-size="8.5" font-weight="800" fill="#12333B">РНИМУ</text></svg>';
}
var HERO_BOX='<svg class="hero-box" viewBox="0 0 180 150" xmlns="http://www.w3.org/2000/svg"><ellipse cx="92" cy="134" rx="62" ry="9" fill="rgba(0,70,75,0.16)"/><polygon points="26,40 106,24 150,42 70,58" fill="#fff" stroke="#B6D0D4" stroke-width="2"/><polygon points="70,58 150,42 150,116 70,132" fill="#00686F" stroke="#8FB2B8" stroke-width="2"/><polygon points="26,40 70,58 70,132 26,114" fill="#E7F2F4" stroke="#B6D0D4" stroke-width="2"/><rect x="78" y="64" width="64" height="24" rx="4" fill="#fff"/><text x="83" y="76" font-family="Arial" font-size="9" font-weight="900" fill="#00686F">РНИМУ</text><text x="83" y="85" font-family="Arial" font-size="6.5" fill="#475569">СЕЗОН КОМПЛЕКТ</text><rect x="78" y="94" width="42" height="14" rx="3" fill="#C8104A"/><text x="83" y="104" font-family="Arial" font-size="8" font-weight="700" fill="#fff">-20%</text></svg>';
var PHARM_ART='<svg class="pharm-art" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#B9D9DC" stroke-width="2"/><path d="M26 104c4-22 20-30 34-30s30 8 34 30" fill="#E6F4F6" stroke="#007279" stroke-width="2"/><circle cx="60" cy="50" r="18" fill="#FFE3D3"/><path d="M42 44c3-14 33-14 36 0-6-5-14-7-18-7s-12 2-18 7z" fill="#2A2422"/><circle cx="53" cy="50" r="2.5" fill="#2A2422"/><circle cx="67" cy="50" r="2.5" fill="#2A2422"/><path d="M55 57c3 2 7 2 10 0" stroke="#9B4B3B" stroke-width="1.8" fill="none"/><rect x="38" y="74" width="44" height="26" rx="6" fill="#00686F"/><circle cx="98" cy="28" r="15" fill="#00686F"/><text x="98" y="33" text-anchor="middle" font-size="14" fill="#fff">💬</text></svg>';

function isFav(n){return favs.indexOf(n)!==-1}
function productCard(p,i){
var f=isFav(p.name);
return '<article class="product-card">'+(p.hit?'<span class="hit">'+t('Хит продаж|Best seller')+'</span>':'')+(p.rx?'<span class="rx-tag">Rx</span>':'')+'<button type="button" class="fav-btn" onclick="window.__fav('+i+')" aria-label="Fav">'+(f?'❤️':'🤍')+'</button><div>'+boxSVG(p.col,t(p.name).split(' ')[0],p.sub,p.rat+' ★')+'<b style="font-size:.9rem">'+esc(t(p.name))+'</b><div class="stars">★★★★★ <span style="color:#334">'+p.rat+'</span></div><div><span class="pill ok">'+t('В наличии|In stock')+'</span><span class="pill">'+esc(catName(p.cats[0]))+'</span></div></div><div><div class="price">'+p.price+' ₽ <span class="old-price">'+p.old+' ₽</span></div><div class="small">📍 '+t('Самовывоз РНИМУ • Доставка в общежитие|Pirogov Pickup • Dorm delivery')+'</div><div class="row"><button type="button" class="btn-blue" onclick="window.__res('+i+')">'+t('Забронировать|Reserve')+'</button></div></div></article>';
}
function renderList(){
var q=query.trim().toLowerCase();
var html=PRODS.map(function(p,i){
var m=filter==='all'||(filter==='fav'?isFav(p.name):filter==='otc'?!p.rx:p.cats.indexOf(filter)!==-1);
var txt=(p.name+' '+p.cats.map(catName).join(' ')+' '+p.sub).toLowerCase();
return (m&&txt.indexOf(q)!==-1)?productCard(p,i):'';
}).join('');
if($('#list'))$('#list').innerHTML=html||'<div class="card">'+t('Ничего не найдено.|Nothing found.')+'</div>';
}
function searchHTML(){return '<form onsubmit="window.__find(event)" style="display:flex;gap:.4rem;margin-bottom:.6rem"><input type="search" id="q" value="'+esc(query)+'" placeholder="'+t('Поиск лекарств, витаминов, брендов...|Search medicines, vitamins, brands...')+'"><button type="submit" class="btn-blue" style="flex:none">'+t('Найти|Search')+'</button></form>'}
window.__find=function(e){e.preventDefault();query=$('#q')?$('#q').value:'';if(view==='home'){filter='all';go('catalog')}else renderList()};

function homeView(){
var seasons=[['w','❄️|Зима|Winter'],['sp','🌷|Весна|Spring'],['su','☀️|Лето|Summer'],['au','🍂|Осень|Autumn']];
var deal=PRODS[3];
return searchHTML()+'<section class="hero"><span class="hero-tag">'+t('Выгодное предложение|Seasonal offer')+'</span><h1>'+t('Сезонная забота круглый год|Care for every season')+'</h1><p>'+t('Витамины, защита от простуды и онлайн-консультация фармацевта.|Vitamins, cold protection and online pharmacist advice.')+'</p><button type="button" class="btn-blue" onclick="window.__pick(\'w\')">'+t('Смотреть каталог|View catalog')+' →</button><span class="disc-badge">-20%</span>'+HERO_BOX+'</section><div class="season-bar">'+seasons.map(function(s){var a=s[1].split('|');return '<button type="button" class="season-btn" onclick="window.__pick(\''+s[0]+'\')"><span>'+a[0]+'</span><span>'+t(a[1]+'|'+a[2])+'</span></button>'}).join('')+'</div><div class="quick-grid"><div class="quick-card q-blue"><div><b>📋 '+t('Подобрать за 1 минуту|Quick finder')+'</b><small>'+t('Напишите симптому фармацевту @MUNO_CH|Message @MUNO_CH or reserve online')+'</small></div><button type="button" class="btn-out" onclick="window.__go(\'consult\')">'+t('Открыть помощь|Open helper')+'</button></div><div class="quick-card q-mint"><div><b>🔥 '+t('Товар дня|Deal of the day')+'</b><small>'+esc(t(deal.name))+'</small><div class="price">'+deal.price+' ₽ <span class="old-price">'+deal.old+' ₽</span></div></div><button type="button" onclick="window.__pick(\'vit\')">'+t('Забрать скидку|Get deal')+'</button></div></div><h2>'+t('Категории|Categories')+'</h2><div class="cat-row">'+CATS.map(function(c){return '<button type="button" class="cat" onclick="window.__pick(\''+c.id+'\')">'+catSVG(c.bg,c.col,c.sym)+'<span>'+esc(t(c.name))+'</span></button>'}).join('')+'</div><div class="card" style="margin-top:.8rem;background:linear-gradient(135deg,#E8F7F2,#E5F2FB)">🛡️ <b>'+t('Оригинальная продукция • Поддержка студентов РНИМУ|Original products • Pirogov student support')+'</b></div>';
}
function catalogView(){
var chips=[{id:'all',name:'Все|All'},{id:'otc',name:'Без рецепта|OTC'},{id:'fav',name:'❤️ Избранное|Favorites'}].concat(CATS);
return '<h1>'+t('Каталог|Catalog')+'</h1>'+searchHTML()+'<div class="chips">'+chips.map(function(c){return '<button type="button" class="'+(filter===c.id?'on':'')+'" onclick="window.__pick(\''+c.id+'\')">'+esc(t(c.name))+'</button>'}).join('')+'</div><div class="note">'+t(rxNote)+'</div><div class="grid-products" id="list"></div>'+(orders.length?'<h2>'+t('Мои брони|My reservations')+'</h2>'+orders.map(function(o){return '<div class="card" style="white-space:pre-wrap">'+esc(o)+'</div>'}).join('')+'<button type="button" class="btn-out" onclick="window.__clr()">'+t('Очистить брони|Clear reservations')+'</button>':'');
}
function consultView(){
return '<h1>'+t('Онлайн-консультация|Online consultation')+'</h1><div class="pharm-card">'+PHARM_ART+'<div><span class="online-dot"><i></i>'+t('Сейчас в сети @MUNO_CH|Online @MUNO_CH')+'</span><br><b>'+t('Дежурный фармацевт|Duty pharmacist')+'</b><p class="small">'+t('Поможем с дозировкой, профилактикой и выбором аналогов.|We help with dosage, prevention and alternatives.')+'</p></div></div><div class="card"><b>'+t('Популярные темы|Popular topics')+'</b><details style="margin-top:.5rem"><summary>'+t('Как выбрать витамин D?|How to choose Vitamin D?')+'</summary><p class="small" style="margin-top:.3rem">'+t('Обсудите дозировку с врачом или фармацевтом в @MUNO_CH.|Discuss dosage with doctor or pharmacist on @MUNO_CH.')+'</p></details><details style="margin-top:.4rem"><summary>'+t('Совместимость лекарств|Drug compatibility')+'</summary><p class="small" style="margin-top:.3rem">'+t('Сообщите обо всех препаратах, которые принимаете.|Tell us all medicines you take.')+'</p></details></div><form class="card" onsubmit="window.__ask(event)"><b>'+t('Задать вопрос фармацевту|Ask a pharmacist')+'</b><input id="nm" required placeholder="'+t('Ваше имя|Your name')+'" style="margin-top:.5rem"><textarea id="msg" rows="3" required placeholder="'+t('Ваш вопрос|Your question')+'"></textarea><button type="submit">'+t('Сформировать сообщение|Create message')+'</button></form><div class="row">'+link(TG,'✈️ Telegram @MUNO_CH','btn-blue')+link(WA,'💬 WhatsApp','btn-blue')+link(TEL,'📞 +7 902 845-03-40')+link('mailto:'+MAIL,'✉️ Email','btn-out')+'</div><div class="note">🚑 '+t('При неотложных состояниях звоните 103. Онлайн-консультация не заменяет визит к врачу.|For emergencies call 103. Online advice does not replace a doctor.')+'</div>';
}
function faqView(){return '<h1>'+t('Частые вопросы|FAQ')+'</h1>'+FAQ.map(function(f){return '<details class="card"><summary>'+t(f[0])+'</summary><p class="small" style="margin-top:.4rem">'+t(f[1])+'</p></details>'}).join('')}
function contactView(){
return '<h1>'+t('Контакты и карта|Contact & Map')+'</h1><div class="card"><p>📍 <b>'+t('г. Москва, ул. Островитянова, д. 1, РНИМУ им. Н.И. Пирогова|1 Ostrovityanova St., Moscow, Pirogov University')+'</b></p><p style="margin-top:.35rem">🕗 '+t('Пн–Сб: 08:00–21:00 · Вс: 09:00–18:00|Mon–Sat: 08:00–21:00 · Sun: 09:00–18:00')+'</p><div class="row">'+link(TEL,'📞 +7 902 845-03-40','btn-blue')+link(WA,'💬 WhatsApp +7 902 845-03-40','btn-blue')+link(TG,'✈️ Telegram @MUNO_CH','btn-blue')+link('mailto:'+MAIL,'✉️ '+MAIL,'btn-out')+link(MAP,t('🗺️ Яндекс Карты|🗺️ Yandex Maps'))+'</div></div><div class="card" style="background:linear-gradient(135deg,#E6F6F3,#E3F0FA)"><b>👩‍⚕️ '+t('Прямая связь с фармацевтом|Direct pharmacist contact')+'</b><p class="small" style="margin-top:.3rem">✈️ Telegram: <b>@MUNO_CH</b><br>💬 WhatsApp / Tel: <b>+7 902 845-03-40</b><br>✉️ Email: <b>'+MAIL+'</b></p><div class="row">'+link(TG,'Написать в Telegram','btn-blue')+link(WA,'Написать в WhatsApp','btn-blue')+'</div></div><div class="card" style="text-align:center"><div style="font-size:2.4rem">🗺️</div><b>'+t('Кампус РНИМУ • Москва|Pirogov Campus • Moscow')+'</b><p class="small">'+t('Удобная доступность из учебных корпусов и общежитий.|Easy walk from study buildings and dorms.')+'</p></div><div class="card"><b>'+t('О проекте|About project')+'</b><p class="small" style="margin-top:.3rem">'+t('Учебный проект Пироговского университета. Цены и наличие демонстрационные.|University study project for Pirogov University. Demo prices and stock.')+'</p></div>';
}
var VIEWS={home:homeView,catalog:catalogView,consult:consultView,faq:faqView,contact:contactView};
function go(v){view=v;render();window.scrollTo(0,0)}
window.__go=go;
window.__pick=function(f){filter=f;query='';go('catalog')};
window.__fav=function(i){var n=PRODS[i].name;if(isFav(n))favs=favs.filter(function(x){return x!==n});else favs.push(n);save('favs',favs);renderList()};
window.__clr=function(){orders=[];save('orders',orders);render()};
window.__close=function(){if($('#dlg')&&$('#dlg').open)$('#dlg').close()};
window.__res=function(i){
var p=PRODS[i],dlg=$('#dlg');if(!p||!dlg)return;
dlg.innerHTML='<form onsubmit="window.__ord(event,'+i+')"><h2>'+esc(t(p.name))+'</h2><p class="price">'+p.price+' ₽</p><input id="on" required placeholder="'+t('Имя|Name')+'"><select id="or"><option>'+t('Студент РНИМУ|Pirogov Student')+'</option><option>'+t('Сотрудник|Staff')+'</option><option>'+t('Посетитель|Visitor')+'</option></select><select id="od"><option>'+t('Самовывоз из аптеки|Campus pickup')+'</option><option>'+t('Доставка в общежитие|Dorm delivery')+'</option></select><input id="oc" required placeholder="'+t('Телефон или Telegram (@MUNO_CH)|Phone or Telegram (@MUNO_CH)')+'"><div class="row"><button type="submit">'+t('Сформировать бронь|Create reservation')+'</button><button type="button" class="btn-out" onclick="window.__close()">'+t('Закрыть|Close')+'</button></div></form>';
dlg.showModal();
};
window.__ord=function(e,i){
e.preventDefault();
var p=PRODS[i],txt=t('Бронь|Reservation')+': '+t(p.name)+', '+p.price+' ₽\n'+t('Имя|Name')+': '+$('#on').value+'\n'+t('Роль|Role')+': '+$('#or').value+'\n'+t('Получение|Delivery')+': '+$('#od').value+'\n'+t('Контакт|Contact')+': '+$('#oc').value;
orders.push(txt);save('orders',orders);render();out(txt);
};
window.__ask=function(e){e.preventDefault();out(t('Вопрос фармацевту|Question for pharmacist')+'\n'+t('Имя|Name')+': '+$('#nm').value+'\n'+$('#msg').value)};
function out(txt){
var dlg=$('#dlg');
dlg.innerHTML='<h2>'+t('Сообщение готово|Message ready')+'</h2><textarea id="out" rows="6" readonly></textarea><div class="row"><button type="button" onclick="window.__cp(this)">'+t('Копировать|Copy')+'</button>'+link(WA+'?text='+encodeURIComponent(txt),'WhatsApp','btn-blue')+link(TG,'Telegram @MUNO_CH','btn-blue')+link('mailto:'+MAIL+'?subject=Pharmacy&body='+encodeURICo
