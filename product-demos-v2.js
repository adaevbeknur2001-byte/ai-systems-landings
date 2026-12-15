
(()=>{"use strict";
const products=[
["sales","AI Sales","Диалоги и сделки",["Диалоги","Воронка","Следующий шаг"]],
["procurement","AI Procurement","Закупки и предложения",["Поставщики","Калькуляция","Коммерческое предложение"]],
["director","AI Director","Управленческий центр",["Сводка","Финансы","Вопросы к данным"]],
["documents","AI Documents","Центр документов",["Входящие","Проверка","Экспорт"]],
["control","AI Control","Контроль качества",["Диалоги","Чек-лист","Рекомендации"]],
["business-os","AI Business OS","Операционный центр",["Операции","Согласования","Модули"]]];
const money=n=>Math.round(n).toLocaleString("ru-RU")+" ₸";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const btn=(text,action,secondary=false)=>'<button type="button" class="app-action'+(secondary?' secondary':'')+'" data-act="'+action+'">'+text+'</button>';
const pill=(s,w=false)=>'<span class="app-pill'+(w?' warn':'')+'">'+s+'</span>';
const heading=(title,desc,action="")=>'<div class="app-heading"><div><h3>'+title+'</h3><p>'+desc+'</p></div>'+action+'</div>';
const stats=a=>'<div class="app-stats">'+a.map(([n,v,t])=>'<div class="app-stat"><span>'+n+'</span><strong>'+v+'</strong><small>'+t+'</small></div>').join("")+'</div>';
const panel=(t,b)=>'<div class="app-panel"><h4>'+t+'</h4>'+b+'</div>';
const pad=s=>'<div class="app-pad">'+s+'</div>';
const cols=(a,b)=>'<div class="app-cols">'+a+b+'</div>';
const note=s=>'<div class="app-note">'+s+'</div>';
const list=(items,idx)=>'<div class="app-list">'+items.map((a,i)=>'<button type="button" class="'+(i===idx?'active':'')+'" data-act="select:'+i+'"><b>'+a[0]+'</b><small>'+a[1]+'</small></button>').join("")+'</div>';
const field=(label,id,v,type="text",extra="")=>'<label>'+label+'<input data-field="'+id+'" type="'+type+'" value="'+esc(v)+'" '+extra+'></label>';
const table=(heads,rows)=>'<div class="app-scroll"><table class="app-table"><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join("")+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
const download=(filename,text)=>{const u=URL.createObjectURL(new Blob(["\ufeff"+text],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
const clients=[["Алия · WhatsApp","Квартира · 2 комнаты","Здравствуйте! Есть двухкомнатные до 32 млн?","Есть несколько вариантов. Уточните, пожалуйста, желаемый район и первоначальный взнос.","Бюджет 32 млн ₸ · интерес: 2 комнаты"],["ТОО Арман · сайт","50 единиц оборудования","Нужны 50 мониторов, сможете поставить?","Да, уточните диагональ, разрешение и срок поставки.","Количество 50 · спецификация ожидается"],["Данияр · Telegram","Запись на показ","Можно посмотреть квартиру завтра?","Предлагаю выбрать удобное время: 11:00 или 16:00.","Показ · требуется согласование времени"]];
const vendors=[["Поставщик A",24800,80000,7],["Поставщик B",23700,115000,12],["Поставщик C",26200,55000,5]];
const docs=[["Счёт №0148","Сумма и реквизиты","ТОО Альфа","0148","1240000","2026-12-15"],["Накладная №91","Требуется дата","ТОО Бета","91","382000",""],["Акт №026","Проверка суммы","ТОО Гамма","026","715000","2026-12-12"]];
const calls=[["Звонок №028 · Алина","Недвижимость · 3:24",["Менеджер: Добрый день! Чем могу помочь?","Клиент: Ищу квартиру до 30 млн.","Менеджер: Есть два варианта. Удобно завтра на показ?","Клиент: Да, в 11:00."],[1,1,1,1]],["Звонок №041 · Ерлан","Оборудование · 2:10",["Менеджер: Здравствуйте.","Клиент: Сколько стоят 50 мониторов?","Менеджер: Прайс отправлю.","Клиент: Хорошо."],[1,0,0,0]],["Звонок №052 · Алия","Поставка · 4:05",["Менеджер: Какой срок поставки вам нужен?","Клиент: До конца месяца. Дорого у вас.","Менеджер: Уточню наличие и предложу альтернативу.","Клиент: Жду предложение."],[1,1,1,0]]];
function mount(root,key){
const product=products.find(p=>p[0]===key)||products[0];let s={tab:0,idx:0,sent:{},qty:50,margin:20,period:"week",question:0,approved:{},docValues:docs.map(d=>d.slice(2)),checks:calls.map(c=>c[3].slice()),tasks:[false,false,false]};
root.innerHTML='<div class="app"><div class="app-top"><span class="app-logo">A</span><b>'+product[1]+'</b><span class="app-dim">/ Рабочее пространство</span><small>Интерактивное демо</small></div><div class="app-grid"><aside class="app-side"><label>Workspace</label>'+product[3].map((x,i)=>'<button type="button" data-act="tab:'+i+'">'+x+'</button>').join("")+'</aside><div class="app-main" aria-live="polite"></div></div></div><div class="app-caption">Демонстрационные данные · действия выполняются локально · без подключения к вашим системам</div>';
const main=root.querySelector(".app-main");
function render(){
root.querySelectorAll("[data-act^='tab:']").forEach((b,i)=>{b.classList.toggle("active",s.tab===i);b.setAttribute("aria-pressed",String(s.tab===i))});
if(key==="sales"){
let c=clients[s.idx],done=!!s.sent[s.idx];
let chat=panel("Диалог · "+c[0],pad('<div class="app-msg">'+c[2]+'</div><div class="app-msg mine">'+c[3]+'</div>'+(done?'<div class="app-msg mine">Передаю запрос специалисту. Он подтвердит детали и свяжется с вами.</div>':'')+note(c[4])+'<div class="app-form">'+btn(done?"Передано менеджеру ✓":"Передать менеджеру","send")+'</div>'));
let board=table(["Клиент","Потребность","Этап"],clients.map((c,i)=>[c[0],c[1],pill(s.sent[i]?"Передано":"Квалификация",!s.sent[i])]));
main.innerHTML=heading(s.tab===0?"Входящие обращения":s.tab===1?"Воронка продаж":"Карточка следующего шага","Пример работы ИИ-менеджера")+stats([["Новых заявок","48","Сегодня"],["Передано менеджерам",String(12+Object.keys(s.sent).length),"Демо-сессия"],["Ожидают ответа",String(3-Object.keys(s.sent).length),"В примере"]])+(s.tab===0?cols(panel("Входящие",list(clients,s.idx)),chat):s.tab===1?panel("Сделки",board):cols(panel("Выберите клиента",list(clients,s.idx)),panel("Карточка CRM",pad('<b>'+c[0]+'</b><p>'+c[4]+'</p>'+pill(done?"Передано":"Требует передачи",!done)+'<div class="app-form">'+btn("Передать менеджеру","send")+'</div>'))));
}
if(key==="procurement"){
let v=vendors[s.idx],cost=v[1]*s.qty+v[2],sale=cost*(1+s.margin/100);
const inputs='<div class="app-form">'+field("Количество","qty",s.qty,"number",'min="1" max="100000"')+field("Наценка, %","margin",s.margin,"number",'min="0" max="500"')+btn("Рассчитать","calc")+'</div>';
let rows=vendors.map((v,i)=>[ '<button type="button" class="app-action secondary" data-act="select:'+i+'">'+(s.idx===i?"✓ ":"")+v[0]+'</button>',money(v[1]),money(v[2]),v[3]+" дн.",money(v[1]*s.qty+v[2])]);
main.innerHTML=heading(s.tab===0?"Сравнение поставщиков":s.tab===1?"Калькуляция сделки":"Коммерческое предложение","Запрос #RFQ-024 · оборудование",btn("Скачать КП","quote"))+stats([["Себестоимость",money(cost),"Товар + доставка"],["Цена продажи",money(sale),"Наценка "+s.margin+"%"],["Валовая прибыль",money(sale-cost),"До прочих расходов"]])+(s.tab===0?panel("Предложения · выберите поставщика",table(["Поставщик","За шт.","Доставка","Срок","Всего"],rows))+inputs:panel(s.tab===1?"Параметры расчёта":"Черновик КП",pad('<b>'+v[0]+' · '+s.qty+' шт.</b><p>Доставка: '+money(v[2])+' · срок '+v[3]+' дней</p>'+inputs+note("Цена предложения: "+money(sale)+". Налоги и дополнительные расходы в демо не включены."))));
}
if(key==="director"){
const data=s.period==="day"?[3800000,2100000,480000,[30,44,40,66,55,81,72]]:s.period==="week"?[24300000,15800000,2400000,[40,58,44,73,62,87,95]]:[92400000,64100000,7200000,[25,38,48,62,73,90,84]];
const controls='<select aria-label="Период" data-field="period"><option value="day"'+(s.period==="day"?" selected":"")+'>Сегодня</option><option value="week"'+(s.period==="week"?" selected":"")+'>Неделя</option><option value="month"'+(s.period==="month"?" selected":"")+'>Месяц</option></select>';
let answers=["Выручка за период — "+money(data[0])+". Расходы — "+money(data[1])+".","Разница выручки и расходов составляет "+money(data[0]-data[1])+". Это демонстрационная операционная сводка, не бухгалтерская прибыль.","Просроченная дебиторская задолженность — "+money(data[2])+". Приоритет: проверить сроки оплаты по счетам."];
main.innerHTML=heading(s.tab===0?"Сводка собственника":s.tab===1?"Финансовая аналитика":"Спросите о бизнесе","Демонстрационный управленческий отчёт",controls)+stats([["Выручка",money(data[0]),"За выбранный период"],["Расходы",money(data[1]),"За выбранный период"],["Дебиторка",money(data[2]),"Просрочено"]])+(s.tab===0?cols(panel("Динамика выручки",pad('<div class="app-chart">'+data[3].map(h=>'<i style="height:'+h+'%"></i>').join("")+'</div>')),panel("Требуют внимания",pad(pill("2 счета просрочены",true)+'<p>Проверить оплату по контрагентам.</p>'+pill("План продаж 92%")+'<p>Сверить воронку с планом.</p>'))):s.tab===1?panel("Сводка движения средств",table(["Показатель","Сумма"],[["Выручка",money(data[0])],["Расходы",money(data[1])],["Разница",money(data[0]-data[1])]])):panel("Вопросы к демонстрационным данным",pad('<div class="app-form">'+["Какая выручка?","Какой результат?","Где риски?"].map((q,i)=>btn(q,"question:"+i,true)).join("")+'</div>'+note(answers[s.question]))));
}
if(key==="documents"){
let d=docs[s.idx],v=s.docValues[s.idx],ok=s.approved[s.idx],form=field("Контрагент","doc0",v[0])+field("Номер","doc1",v[1])+field("Сумма, ₸","doc2",v[2],"number",'min="0"')+field("Дата","doc3",v[3],"date");
let preview='<div class="app-doc"><h4>'+d[0]+'</h4><p>Поставщик: '+esc(d[2])+'</p><p>Сумма: '+money(Number(d[4]))+'</p><p>Дата: '+(d[5]||"не указана")+'</p><small>Образец документа</small></div>';
main.innerHTML=heading(s.tab===2?"Экспорт в учёт":s.tab===1?"Проверка реквизитов":"Входящие документы","Образцы счетов, накладных и актов",btn("Скачать CSV","csv"))+stats([["Документов","3","В демо"],["Подтверждено",String(Object.keys(s.approved).length),"Ручная проверка"],["Ожидают",String(3-Object.keys(s.approved).length),"На проверке"]])+(s.tab===2?panel("Подтверждённые записи",table(["Документ","Контрагент","Сумма"],docs.map((d,i)=>s.approved[i]?[d[0],esc(s.docValues[i][0]),money(Number(s.docValues[i][2]))]:null).filter(Boolean))+pad(note("В CSV попадут только подтверждённые записи."))):cols(panel("Очередь",list(docs,s.idx)+pad(preview)),panel("Извлечённые поля",pad('<div class="app-form">'+form+'</div><div class="app-form">'+btn(ok?"Подтверждено ✓":"Подтвердить реквизиты","approveDoc")+'</div>'+note(s.docError||"Проверьте поля перед экспортом. Распознавание в демо смоделировано.")))));
}
if(key==="control"){
let c=calls[s.idx],checks=s.checks[s.idx],score=checks.filter(Boolean).length*25,labels=["Приветствие / контакт","Выявление потребности","Ответ на запрос / возражение","Следующий шаг согласован"];
let review=panel("Оценка по стандарту",pad(labels.map((l,i)=>'<label class="app-check"><input type="checkbox" data-field="check:'+i+'" '+(checks[i]?"checked":"")+'> '+l+'</label>').join("")+note("Оценка: "+score+"%. Вы можете корректировать результаты проверки.")));
main.innerHTML=heading(s.tab===0?"Разбор разговора":s.tab===1?"Стандарт качества":"Рекомендации менеджеру","Текстовые примеры звонков · без аудиозаписей")+stats([["Проверено","3","Примеры"],["Оценка диалога",score+"%","По четырём критериям"],["Недочётов",String(4-checks.filter(Boolean).length),"В выбранном звонке"]])+(s.tab===0?cols(panel("Выберите диалог",list(calls,s.idx)),panel("Транскрипт",pad(c[2].map((m,i)=>'<div class="app-msg'+(i%2?"":" mine")+'">'+m+'</div>').join(""))))+review:s.tab===1?cols(panel("Диалоги",list(calls,s.idx)),review):cols(panel("Диалоги",list(calls,s.idx)),panel("План улучшений",pad(labels.filter((_,i)=>!checks[i]).map(x=>'<p>• Отработать: '+x+'</p>').join("")||"<p>Все критерии выполнены.</p>"))));
}
if(key==="business-os"){
const tasks=["Согласовать закупку · 1 320 000 ₸","Подтвердить счёт · 480 000 ₸","Назначить ответственного за заявку"];
const modules=[["Продажи","12 активных заявок","sales"],["Закупки","3 предложения поставщиков","procurement"],["Документы","2 записи на проверке","documents"],["Управление","Обновлена сводка","director"],["Контроль","3 диалога на разбор","control"]];
let queue=panel("Очередь решений",pad(tasks.map((x,i)=>'<div class="app-check">'+(s.tasks[i]?pill("Согласовано"):'<button class="app-action secondary" type="button" data-act="task:'+i+'">Согласовать</button>')+' '+x+'</div>').join("")));
let mod=panel("Связанные модули",table(["Модуль","Состояние",""],modules.map(m=>[m[0],m[1],'<a href="ai-'+m[2]+'.html" style="color:#3449e5;font-weight:650">Открыть →</a>'])));
main.innerHTML=heading(s.tab===0?"Операционный центр":s.tab===1?"Согласования":"Модули системы","Единое пространство руководителя")+stats([["Модулей","5","Связанные процессы"],["Решений ожидают",String(3-s.tasks.filter(Boolean).length),"В демо"],["Согласовано",String(s.tasks.filter(Boolean).length),"За сессию"]])+(s.tab===0?mod+'<div style="height:12px"></div>'+queue:s.tab===1?queue:mod);
}}
root.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const [a,n]=b.dataset.act.split(":");if(a==="tab")s.tab=Number(n);if(a==="select"){s.idx=Number(n);s.docError=""}if(a==="send")s.sent[s.idx]=true;if(a==="question")s.question=Number(n);if(a==="task")s.tasks[Number(n)]=true;if(a==="calc"){const q=main.querySelector('[data-field="qty"]'),m=main.querySelector('[data-field="margin"]');if(q&&m){s.qty=Math.max(1,Math.min(100000,Number(q.value)||1));s.margin=Math.max(0,Math.min(500,Number(m.value)||0))}}if(a==="quote"){const v=vendors[s.idx],cost=v[1]*s.qty+v[2];download("KP-demo.txt","Демонстрационное КП\n"+v[0]+"\nКоличество: "+s.qty+"\nСтоимость: "+money(cost*(1+s.margin/100))+"\nСрок: "+v[3]+" дней");return}if(a==="approveDoc"){const v=s.docValues[s.idx];if(v[0].trim()&&v[1].trim()&&v[3]&&Number(v[2])>0){s.approved[s.idx]=true;s.docError=""}else s.docError="Заполните контрагента, номер, положительную сумму и дату."}if(a==="csv"){const csv=v=>'"'+String(v).replace(/"/g,'""')+'"';download("documents-demo.csv",["Контрагент;Номер;Сумма;Дата",...s.docValues.filter((_,i)=>s.approved[i]).map(v=>v.map(csv).join(";"))].join("\n"));return}render()});
root.addEventListener("input",e=>{const f=e.target.dataset.field;if(!f)return;if(f.startsWith("doc")){s.docValues[s.idx][Number(f.slice(3))]=e.target.value;delete s.approved[s.idx];}});
root.addEventListener("change",e=>{let f=e.target.dataset.field;if(f==="period"){s.period=e.target.value;render()}if(f&&f.startsWith("check:")){s.checks[s.idx][Number(f.split(":")[1])]=e.target.checked;render()}});
render();
}
const root=document.querySelector("[data-product-demo]");
if(root)mount(root,root.dataset.productDemo);
const catalog=document.querySelector("[data-catalog-demo]");
if(catalog){catalog.innerHTML='<div class="demo-tabs" role="group" aria-label="Выбор продукта">'+products.map((p,i)=>'<button type="button" data-key="'+p[0]+'" class="'+(!i?"active":"")+'">'+p[1]+'</button>').join("")+'</div><div data-live></div><p class="micro"><a id="demo-product-link" href="ai-sales.html">Подробнее о продукте →</a></p>';const live=catalog.querySelector("[data-live]");const switcher=k=>{catalog.querySelectorAll("[data-key]").forEach(b=>{b.classList.toggle("active",b.dataset.key===k);b.setAttribute("aria-pressed",String(b.dataset.key===k))});catalog.querySelector("#demo-product-link").href="ai-"+k+".html";const next=document.createElement("div");live.replaceChildren(next);mount(next,k)};catalog.querySelectorAll("[data-key]").forEach(b=>b.addEventListener("click",()=>switcher(b.dataset.key)));switcher("sales")}
})();
