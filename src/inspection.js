// Единая панель. Состав статьи определяется проверенными полями записи.
const typeNames={
 temple:['Культовое сооружение','Religious building'],house:['Жильё','Housing'],public:['Общественное здание','Civic building'],
 water:['Гидротехника','Water infrastructure'],funerary:['Погребальное сооружение','Funerary architecture'],
 fort:['Укрепление','Fortification'],transport:['Транспортное сооружение','Transport infrastructure'],
 spectacle:['Зрелищное сооружение','Performance venue'],monument:['Монумент','Monument'],palace:['Дворец','Palace'],
 industry:['Производство','Production'],complex:['Комплекс','Complex']
}
function wikipediaLinks(en,ru,name,context=false){
 const button=(lang,title,label)=>{
  const [page,section]=(title||'').split('#')
  const encode=t=>encodeURIComponent(t.replaceAll(' ','_'))
  const url='https://'+lang+'.wikipedia.org/'+(page?'wiki/'+encode(page)+(section?'#'+encode(section):''):'w/index.php?search='+encodeURIComponent(name))
  const kind=!page?tr('Поиск · ','Search · '):section?tr('Раздел · ','Section · '):(context==='both'||context&&lang==='ru')?tr('См. также · ','Related · '):''
  return '<span title="'+esc(title||name)+'">'+link(url,kind+label)+'</span>'
 }
 return '<div class="wikiLinks">'+button('ru',ru,tr('Википедия RU','Wikipedia RU'))+button('en',en,'Wikipedia EN')+'</div>'
}
function detailPhoto(x){
 const photo=archive.details[x.id+'-detail']
 return photo&&{photo,example:photo.caption?.[+english]||x.example,place:x.place}
}
function inspectObject(x,rows){
 const lang=+english,other=archive.en.items[x.i]
 const [en,ru,,context]=archive.pairs[x.id]
 const study=archive.studies[x.id]||{}
 const val=k=>study[k]?.[lang]||''
 const person=x.id==='vitruvius',concept=person||x.id==='concrete'
 const name=val('title')||(concept||x.area||x.group==='rome'?x.name:x.example)
 const original=study.original||''
 const style=val('style')||(!x.area&&x.name!==name?x.name:'')
 const type=val('type')||typeNames[x.type]?.[lang]
 const facts=[
  [study.garden?tr('Архитекторы дворца','Palace architects'):tr('Архитектор','Architect'),val('architect')||x.architect?.[lang]||(!concept?tr('Авторство не указано','Attribution unavailable'):'')],
  [tr('Сады и парк','Gardens and park'),val('garden')],
  [tr('Росписи галереи','Gallery paintings'),val('decor')],
  [tr('Датировка','Date'),val('date')||dateOf(x)],
  [tr('Место','Location'),x.place],
  [tr('Раздел','Chapter'),chapterById.get(x.era).name],
  [tr('Эпоха','Period'),val('era')||x.period],
  [tr('Что показано','Model scope'),x.modelScope?.[lang]],
  [tr('Модель','Model'),x.geometry==='bob:'+x.id?tr('Схематическая реконструкция · пропорции приблизительны','Schematic reconstruction · approximate proportions'):''],
  [tr('Стиль','Style'),style],[tr('Типология','Building type'),type]
 ]
 let serial=0
 const part=(num,title,body)=>body?'<section class="chapterBlock"><h3><b>0'+(++serial)+'</b>'+title+'</h3>'+body+'</section>':''
 const p=s=>s?'<p>'+esc(s)+'</p>':''
 const text=(num,title,body)=>part(num,title,p(body))
 const full=!!study.key
 const panelTitle=person?tr('Автор и трактат','Author and treatise'):full?tr('Паспорт объекта','Building record'):tr('Справка','Overview')
 const native=original||(!english&&other.example!==name?other.example:'')
 const intro=val('intro')||x.description
 const history=val('history')||(!x.area?x.history:'')
 const composition=val('composition')||x.structure
 const construction=val('materials')||(!x.area?x.innovation:'')
 const sections=text(1,tr('Общая характеристика','Overview'),intro)
   +text(2,tr('Исторический контекст','Historical context'),history)
   +text(3,tr('Архитектурно-композиционное решение','Spatial composition'),composition)
   +text(4,person?tr('Вклад Витрувия','Vitruvius and his work'):tr('Конструкции и материалы','Construction and materials'),construction)
   +text(5,tr('Стилистические особенности','Stylistic features'),val('features'))
   +text(6,val('impact')?tr('Значение в истории архитектуры','Architectural significance'):tr('Сохранность и исследования','Survival and research'),val('impact')||x.legacy)
   +(full?part(7,tr('Ключевое для запоминания','Key facts to remember'),'<ul>'+val('key').map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>'):'')
 const ref=[...new Set([x.source,x.secondary,x.date?.source,...(study.sources||[])].filter(Boolean))]
 const caption=val('caption')||x.example
 const sheetButton='<button id="sheetToggle" aria-controls="sheetStory" aria-expanded="false">'+
   '<span class="sheetPreview"><strong>'+esc(name)+'</strong><small>'+esc(dateOf(x))+'</small></span>'+
   '<span class="sheetFold">'+tr('Свернуть','Collapse')+'</span>'+icon('right')+'</button>'
 const head='<div class="inspectBar"><span>'+panelTitle+'</span>'+sheetButton+closeBtn+'<i></i></div>'
 const title='<div class="identity"><h1>'+esc(name)+'</h1>'+(native&&native!==name?'<div class="original" dir="auto" lang="'+(study.lang||'en')+'">'+esc(native)+'</div>':'')+'</div>'
 const summary='<dl>'+facts.filter(([,s])=>s).map(([label,value])=>'<dt>'+label+'</dt><dd>'+esc(value)+'</dd>').join('')+'</dl>'
 const wiki=wikipediaLinks(en,ru,name,context)
 const links='<h3>'+tr('Источники','Sources')+'</h3><div class="references">'+ref.map(url=>link(url,study.sourceTitles?.[url]?.[lang]||new URL(url).hostname.replace(/^www\./,''))).join('')+'</div>'
 const more=val('fact')?'<aside class="asideFact"><strong>'+tr('Деталь','Detail')+'</strong>'+p(val('fact'))+'</aside>':''
 const detail=detailPhoto(x)
 const extra=detail?'<figure class="detailPhoto">'+hero(detail).replace('data-action="zoom"','data-action="detail"')+credits(detail)+'</figure>':''
 const visual='<figure>'+hero({...x,example:caption})+credits(x)+'</figure>'
 article.innerHTML=head+'<div class="story" id="sheetStory">'+title+summary+wiki+sections+(person?bookList():'')+more+visual+extra+
   '<h3>'+tr('Связи и сравнения','Connections and comparisons')+'</h3>'+rows+links+'</div>'
 article.setAttribute('aria-label',name)
 article.onscroll=()=>{const meter=article.querySelector('.inspectBar i');if(meter)meter.style.transform='scaleX('+article.scrollTop/Math.max(1,article.scrollHeight-article.clientHeight)+')'}
}
