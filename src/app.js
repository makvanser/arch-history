import {mountGraph} from './graph.js'

const $=s=>document.querySelector(s)
const shapes={
 network:'M14 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M7 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M22 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M10 7l-4 8M13 7l5 8M7 17h10',
 search:'M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v6M12 7v.6',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M5 5l14 14M19 5 5 19',
 focus:'M12 2v5M12 17v5M2 12h5M17 12h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 wide:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',narrow:'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6',
 rotate:'M8 8c-9 1-9 8 2 9 13 1 16-7 6-9M7 14l4 3-4 3M12 3v9',
 wheel:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 6v4',
 arrow:'M3 12h18m-7-7 7 7-7 7',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 external:'M5 19 19 5M6 5h13v13',expand:'M14 4h6v6M4 14v6h6M4 20l6-6m4-4 6-6'
}
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[n]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const chapters=archive.chapters.map(([id,key,ru,en])=>({id,key,name:tr(ru,en)}))
const reading=document.createElement('p')
reading.append(tr('Учебные разделы составлены по материалам ','The chapter structure draws on '))
for(const [i,url,title] of [
 [0,'https://studfile.net/preview/2990644/',tr('курса Е. Н. Полякова','E. N. Polyakov’s course')],
 [1,'https://totalarch.ru/general_history_architecture/content',tr('«Всеобщей истории архитектуры»','General History of Architecture')]
]){
 const a=document.createElement('a')
 a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=title
 if(i)reading.append(tr(' и ',' and '))
 reading.append(a)
}
$('#about').append(reading)
const chapterById=new Map(chapters.map(c=>[c.id,c]))
const chapterView=id=>id===0?'origins':id===2?'rome':'chapter:'+chapterById.get(id).key
const otherLanguage=english?archive:archive.en
const {items,books}=english?archive.en:archive
const {photos,edges,romanIds}=archive
const dateOf=x=>x.date?.[english?'en':'ru']||x.period
const index=new Map(items.map((x,i)=>{
  x.i=i
  x.group=chapterView(x.era)
  x.near=new Map()
  x.photo=photos[x.id]
  return [x.id,x]
}))
for(const node of items)for(const l of node.links){
  const dest=index.get(l.id)
  node.near.set(dest,l)
  dest.near.set(node,l)
}
function overview(id,name,era,period,exampleId,description,parts){
  const x=index.get(exampleId)
  const page={id,name,period,description,era,parts,overview:true,group:id,near:new Map(),
     anchor:[0,0,0],photo:x.photo,example:x.example,place:x.place}
  index.set(id,page)
}
overview('rome',tr('Древний Рим','Ancient Rome'),2,tr('VII в. до н. э. — IV в. н. э.','7th century BC – 4th century AD'),'colosseum',
 tr('За три столетия до Августа в Риме начали строить Аппиеву дорогу и первый акведук. Витрувий писал о материалах и устройстве театра ещё до появления Колизея. Сравните, как менялась работа камня и бетона от пролёта моста до купола Пантеона и сводов базилики Максенция.',
 'Three centuries before Augustus, Rome began its Appian Way and first aqueduct. Vitruvius wrote about materials and theatres before the Colosseum was built. Follow the changing role of masonry and concrete from a bridge span to the dome of the Pantheon and the vaults of the Basilica of Maxentius.'),[
 [tr('Ранний Рим и Республика','Early Rome and the Republic'),items.filter(x=>x.era===2&&x.year< -30).map(x=>x.id)],
 [tr('Витрувий и ранняя Империя','Vitruvius and the early Empire'),items.filter(x=>x.era===2&&x.year>=-30&&x.year<200).map(x=>x.id)],
 [tr('III век и поздняя Античность','The third century and Late Antiquity'),items.filter(x=>x.era===2&&x.year>=200).map(x=>x.id)]
])
index.set('atlas',{id:'atlas',group:'atlas',overview:true,era:-1,anchor:[0,0,0],near:new Map(),
 name:tr('Все эпохи','All eras'),period:items.length+tr(' тем · ',' topics · ')+edges+tr(' связи',' links')})
// Глава и традиция могут совпадать либо объединять разные наборы памятников.
function collection(id,name,members,era){
 if(!members.length)return
 const example=members.find(n=>n.photo)||members[0]
 const period=members.length===1?dateOf(example):shortDate(members[0].year)+' – '+shortDate(members.at(-1).year)
 const parts=new Map()
 for(const n of members){
   let label=archive.groups[n.culture][+english]
   if(n.culture==='greece')label=n.year< -480?tr('Архаика','Archaic'):n.year< -323?tr('Классика','Classical'):tr('Эллинизм','Hellenistic')
   if(n.culture==='egypt')label=n.year< -2180?tr('Древнее царство','Old Kingdom'):n.year>=-1550&&n.year< -1069?tr('Новое царство','New Kingdom'):n.year>=-332&&n.year< -30?tr('Птолемеевский Египет','Ptolemaic Egypt'):n.period
   if(!parts.has(label))parts.set(label,[])
   parts.get(label).push(n.id)
 }
 overview(id,name,era,period,example.id,example.example+' · '+example.place+'. '+example.description,[...parts])
}
for(const c of chapters)if(c.id!==2)collection(chapterView(c.id),c.name,items.filter(n=>n.era===c.id),c.id)
for(const [id,names] of Object.entries(archive.groups)){
 if(id==='rome')continue
 const members=items.filter(n=>n.culture===id)
 collection('culture:'+id,names[+english],members,members[0]?.era)
}
const photo=(x,small=false)=>x.photo?'<img '+(small?'loading="lazy" ':'')+'src="./'+esc(x.photo.file)+'" alt="'+esc(x.example)+'">':''
const link=(url,title)=>/^https?:\/\//.test(url)?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+icon('external')+'</a>':esc(title)
const credits=x=>x.photo?'<div class="credits">'+tr('Иллюстрация · ','Image · ')+''+link(x.photo.url,x.photo.author)+' · '+link(x.photo.licenseUrl||'',x.photo.license)+' · '+(x.photo.file.endsWith('.webp')?tr('Уменьшено и сохранено в WebP. Лицензия сохранена.','Resized and converted to WebP. Original licence retained.'):tr('Уменьшенная копия JPEG. Лицензия сохранена.','Resized JPEG. Original licence retained.'))+'</div>':''
const closeBtn='<button class="close" data-close aria-label="'+tr('Закрыть','Close')+'">'+icon('close')+'</button>'
const hero=x=>x.photo?'<button class="hero" data-action="zoom" aria-label="'+tr('Открыть фотографию','Open image')+'">'+photo(x)+'<span>'+icon('expand')+'</span><small>'+esc(x.example)+' · '+esc(x.place)+'</small></button>':'<p>'+esc(x.example)+' · '+esc(x.place)+'</p>'
const eraTag=x=>x.overview?'':'<div class="eraTag">'+chapterById.get(x.era).name+'</div>'
const topic=x=>'<h1>'+esc(x.name)+'</h1><div class="period">'+eraTag(x)+'<span>'+esc(dateOf(x))+'</span></div>'
const button=(dir,txt)=>'<button data-action="'+dir+'" aria-label="'+txt+'" title="'+txt+'">'+icon(dir)+'</button>'
let active,filter=-1
const canvas=$('#map')
const graph=mountGraph(canvas,items,n=>n===active&&n.overview?read():select(n))
const panel=$('#panel')
const library=$('#library'),article=$('#article'),light=$('#light')
const eraBar=$('#eras')
// На телефоне граф получает реальный свободный прямоугольник, в CSS-пикселях.
const mobileSheet=matchMedia('(max-width:960px) and (orientation:portrait)')
const touchGuide=$('#touchGuide')
touchGuide.textContent=tr('1 палец — вращение · 2 — масштаб и сдвиг','1 finger to rotate · 2 to zoom and pan')
try{touchGuide.hidden=sessionStorage.getItem('atlas-gesture')==='1'}catch{}
window.addEventListener('atlasgesture',()=>{
  touchGuide.hidden=true
  try{sessionStorage.setItem('atlas-gesture','1')}catch{}
},{once:true})
const shellHeader=$('header'),shellFooter=$('footer'),toolRail=$('#tools')
let mobileFrame=null,layoutQueued=false,sheetScroll=0
function measureMobileFrame(){
  if(!mobileSheet.matches)return null
  const top=shellHeader.getBoundingClientRect().bottom
  const tools=toolRail.getBoundingClientRect()
  const footer=shellFooter.getBoundingClientRect()
  const wide=document.body.classList.contains('wide')
  const detail=document.body.classList.contains('inspecting')
  const state=wide?'hidden':detail?article.dataset.sheet:'overview'
  let bottom=footer.top
  if(!wide&&detail&&article.open)bottom=article.getBoundingClientRect().top
  if(!wide&&!detail&&panel.childElementCount)bottom=Math.min(bottom,panel.getBoundingClientRect().top)
  const horizontal=tools.width>tools.height
  if(horizontal)bottom=Math.min(bottom,tools.top)
  const left=Math.max(0,parseFloat(getComputedStyle(shellHeader).paddingLeft)||0)
  const right=horizontal?footer.right:tools.left
  return {left,top,right,bottom,width:right-left,height:Math.max(0,bottom-top),state}
}
window.atlasMobileFrame=()=>mobileSheet.matches?mobileFrame:null
function refreshMobileFrame(){
  if(!mobileSheet.matches&&!mobileFrame)return
  mobileFrame=measureMobileFrame()
  if(layoutQueued)return
  layoutQueued=true
  requestAnimationFrame(()=>{
    layoutQueued=false
    mobileFrame=measureMobileFrame()
    window.dispatchEvent(new Event('atlaslayout'))
  })
}
const layoutObserver=new ResizeObserver(refreshMobileFrame)
for(const el of [article,panel,shellHeader,shellFooter,toolRail])layoutObserver.observe(el)
window.addEventListener('resize',refreshMobileFrame)
window.visualViewport?.addEventListener('resize',refreshMobileFrame)
function setSheet(expanded){
  const toggle=$('#sheetToggle')
  if(!toggle)return
  if(!expanded&&article.dataset.sheet==='expanded')sheetScroll=article.scrollTop
  article.dataset.sheet=expanded?'expanded':'compact'
  toggle.setAttribute('aria-expanded',String(expanded))
  toggle.setAttribute('aria-label',expanded?tr('Свернуть карточку','Collapse details'):
    tr('Развернуть карточку','Expand details')+' · '+article.getAttribute('aria-label'))
  if(mobileSheet.matches)article.scrollTop=expanded?sheetScroll:0
  refreshMobileFrame()
}
article.addEventListener('click',event=>{
  if(event.target.closest('#sheetToggle'))setSheet(article.dataset.sheet!=='expanded')
})
mobileSheet.addEventListener('change',()=>{
  if(article.open&&article.classList.contains('inspection')&&mobileSheet.matches&&article.scrollTop>0){
    sheetScroll=article.scrollTop
    setSheet(true)
  }
  refreshMobileFrame()
})
const shortChapters={13:tr('Византия','Byzantium'),15:tr('Азия','Asia'),16:tr('Африка','Africa'),17:tr('Америка','Americas'),7:tr('Модернизм','Modernism')}
eraBar.innerHTML=chapters.map(({id,key,name})=>'<button data-era="'+key+'" data-section="'+id+'" title="'+name+'">'+(shortChapters[id]||name)+'</button>').join('')
const cursor=$('#timeCursor')
cursor.setAttribute('aria-label',tr('Положение на оси времени','Timeline position'))
let lastTime
function syncTimeline(x){
 if(lastTime===x)return
 lastTime=x
 cursor.value=x
 const year=yearAtX(Number(cursor.value))
 cursor.setAttribute('aria-valuetext',shortDate(year))
 cursor.title=shortDate(year)
}
cursor.oninput=()=>graph.seek(Number(cursor.value))
function timeline(){
  $('#earlier').disabled=eraBar.scrollLeft<2
  $('#later').disabled=eraBar.scrollLeft+eraBar.clientWidth>=eraBar.scrollWidth-2
}
$('#earlier').onclick=()=>eraBar.scrollBy({left:-eraBar.children[0].offsetWidth*2})
$('#later').onclick=()=>eraBar.scrollBy({left:eraBar.children[0].offsetWidth*2})
eraBar.addEventListener('scroll',timeline)
new ResizeObserver(timeline).observe(eraBar)
let returnView
function leaveObject(){
 if(!returnView)return
 const saved=returnView
 select(index.get(saved.id),false,saved)
 history.replaceState(null,'','#'+saved.id)
 canvas.focus({preventScroll:true})
}
function select(x,write=true,restore=null){
  if(!x.overview&&!returnView){
    const id=active?.overview?active.id:x.group
    returnView={id,camera:active?graph.snapshot():null,scroll:active?eraBar.scrollLeft:null,wide:document.body.classList.contains('wide')}
  }
  if(x.overview)returnView=null
  for(const d of document.querySelectorAll('dialog[open]'))if(d!==article||x.overview||d.matches(':modal'))d.close()
  if(write&&location.hash!=='#'+x.id)history.pushState({returnView},'','#'+x.id)
  cursor.disabled=!x.overview
  active=x
  document.body.classList.toggle('inspecting',!x.overview)
  article.classList.toggle('inspection',!x.overview)
  document.title=x.name+' · '+atlasName
  document.body.classList.remove('wide')
  sheetScroll=0
  delete article.dataset.sheet
  $('#wide').innerHTML=icon('wide')
  $('#wide').title=tr('Скрыть описание','Hide description')
  $('#wide').setAttribute('aria-label',$('#wide').title)
  graph.focus(x,restore?.camera)
  lastTime=undefined
  if(!x.overview)syncTimeline(timeX(x.year))
  $('#all').setAttribute('aria-pressed',x.id==='atlas')
  if(x.overview){
    const text=x.id==='atlas'?tr('Открыть каталог','Open catalogue'):x.id==='rome'?tr('Все темы Рима','Explore Rome')+' · '+romanIds.length:tr('Все объекты','All objects')+' · '+x.parts.reduce((count,p)=>count+p[1].length,0)
    panel.innerHTML='<div class="summary"><div class="period">'+esc(dateOf(x))+'</div><h1>'+esc(x.name)+'</h1><div class="actions"><button class="read" data-action="read">'+text+' '+icon('arrow')+'</button>'+button('left',tr('Предыдущая тема','Previous topic'))+button('right',tr('Следующая тема','Next topic'))+'</div></div>'
    if(restore?.wide)$('#wide').click()
  }else{
    panel.replaceChildren()
    read()
  }
  $('#legend').innerHTML=x.id==='atlas'?'<span>'+tr('Развитие','Development')+'</span><span>'+tr('Контакт','Contact')+'</span><span>'+tr('Сравнение','Comparison')+'</span>':''
  panel.scrollTop=0
  refreshMobileFrame()
  Array.from(eraBar.children).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.section===x.era))
  const b=eraBar.querySelector('[aria-pressed=true]')
  if(restore?.scroll!=null){eraBar.scrollTo({left:restore.scroll,behavior:'instant'});return}
  eraBar.scrollLeft=b?b.offsetLeft+(b.offsetWidth-eraBar.clientWidth)/2:0
}

const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X']
const bookMatches=(b,q)=>norm([b.title,b.summary,...b.chapters.flatMap(c=>[c.title,c.text])].join(' ')).includes(q)
function bookList(){
  return '<h3>'+tr('Изобретения и авторство','Inventions and attribution')+'</h3><p>'+tr('В предисловии к книге I Витрувий вспоминает, что изготовлял и чинил метательные машины. В главе IX.8 он прямо отказывается приписывать себе изобретения других мастеров. Как читать его описания, показывают четыре примера.','In his preface to Book I, Vitruvius recalls making and repairing artillery. In IX.8 he explicitly declines to claim the inventions of others. These four examples illustrate the distinction.')+'</p>'+
  [[5,5,tr('Греческая практика','Greek practice')],[8,5,tr('Выбор Витрувия','Vitruvius’s preference')],[10,7,tr('Автор механизма — Ктесибий','Mechanism by Ctesibius')],[10,9,tr('Изобретение предшественников','An earlier invention')]].map(([k,j,what])=>{
    const ch=books[k-1].chapters[j]
    return '<div class="example"><h4>'+esc(ch.title)+' · '+roman[k-1]+'.'+j+'</h4><p>'+esc(ch.text)+'</p><em>'+what+'</em></div>'
  }).join('')+'<section id="books"><h3>'+tr('Десять книг об архитектуре','Ten Books on Architecture')+'</h3><p>'+tr('Краткий разбор каждой главы по изданию 1914 года в переводе Морриса Моргана. Ссылки ведут к полному английскому тексту.','Chapter guides based on Morris Morgan’s 1914 translation. Links lead to the full English text.')+'</p><label>'+icon('search')+'<input id="bookSearch" type="search" placeholder="'+tr('Найти в трактате','Find in the treatise')+'" aria-label="'+tr('Поиск в десяти книгах','Search all ten books')+'"></label><p id="noBook" hidden>'+tr('Совпадений нет. Попробуйте «вода» или «колонн».','No matches. Try “water” or “columns”.')+'</p>'+
  books.map(b=>'<details id="book-'+b.num+'"><summary><b>'+roman[b.num-1]+'</b><span>'+esc(b.title)+'</span>'+icon('right')+'</summary><p>'+esc(b.summary)+'</p>'+b.chapters.map(c=>'<section class="chapter"><h4>'+(c.num?roman[b.num-1]+'.'+c.num+' · ':'')+esc(c.title)+'</h4><p>'+esc(c.text)+'</p></section>').join('')+link(b.source,''+tr('Книга ','Book ')+''+roman[b.num-1]+''+tr(' целиком',' in full')+'')+'</details>').join('')+'</section>'
}
function setupBooks(){
  const input=$('#bookSearch')
  input.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();leaveObject()}}
  input.oninput=()=>{
    const q=norm(input.value.trim())
    let found=false
    document.querySelectorAll('#books details').forEach((d,i)=>{
      d.hidden=!bookMatches(books[i],q)
      if(!d.hidden)found=true
      d.open=!!q&&!d.hidden
      d.querySelectorAll('.chapter').forEach(c=>c.hidden=!!q&&!norm(c.textContent).includes(q))
    })
    $('#noBook').hidden=found
  }
}
function read(){
  const x=active
  if(x.id==='atlas')return browse(false)
  const row=(y,note)=>'<button class="related" data-id="'+y.id+'">'+photo(y,true)+'<span><strong>'+esc(y.name)+'</strong>'+esc(note)+'</span>'+icon('right')+'</button>'
  const labels={contact:tr('Контакт','Contact'),continuity:tr('Развитие','Development'),compare:tr('Сравнение','Comparison')}
  const rows=Array.from(x.near,([y,l])=>row(y,(labels[l.type]?labels[l.type]+' · ':'')+l.note)+(l.source?'<div class="citation">'+link(l.source,tr('Источник связи','Evidence for this link'))+'</div>':'')).join('')
  if(!x.overview){
    inspectObject(x,rows)
  }else{
    const contents=x.parts.map(([label,ids])=>'<h3>'+esc(label)+'</h3>'+ids.map(k=>row(index.get(k),dateOf(index.get(k)))).join('')).join('')
    article.innerHTML='<div class="pin">'+closeBtn+'</div>'+hero(x)+'<div class="story">'+topic(x)+'<p>'+esc(x.description)+'</p>'+contents+credits(x)+'</div>'
  }
  if(x.id==='vitruvius'){
    setupBooks()
    document.querySelectorAll('#books details').forEach((d,i)=>{
      d.ontoggle=()=>{if(d.open&&article.open&&!$('#bookSearch').value)history.replaceState({returnView},'','#vitruvius/'+(i+1))}
    })
  }
  if(x.overview){
    article.showModal()
    if(!location.hash.includes('/'))history.replaceState(null,'','#'+x.id+'/read')
  }else{
    if(!article.open)article.show()
    article.focus({preventScroll:true})
  }
  article.scrollTop=0
  if(!x.overview)setSheet(false)
}
function step(n){
  if(active.id==='atlas')return select(index.get(n<0?'contemporary':'origins'))
  if(active.overview)return select(index.get(active.parts[n<0?active.parts.length-1:0][1].at(n<0?-1:0)))
  select(items[(active.i+n+items.length)%items.length])
}
function zoomPhoto(detail=false){
  const x=detail?detailPhoto(active):active
  light.innerHTML=closeBtn+photo(x)+'<p>'+esc(x.example)+' · '+esc(x.place)+'</p>'+credits(x)
  light.showModal()
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll(/[-–—]/g,' ')
function results(){
  const q=norm($('#library input').value).trim().split(/\s+/)
  const list=items.filter(x=>(filter<0||filter===x.era) && q.every(w=>[x,otherLanguage.items[x.i]].some(v=>norm([v.name,v.example,v.region,v.place,v.wiki,v.year,v.date?.ru,v.date?.en,...archive.groups[v.culture],v.description,v.innovation,v.period,v.history,v.structure,v.legacy,JSON.stringify(archive.studies[x.id]||{}),archive.pairs[v.id].slice(0,2).join(" ")].join(' ')).includes(w))||(x.id==='vitruvius'&&[...books,...otherLanguage.books].some(b=>bookMatches(b,w)))))
  $('#results').innerHTML=list.map(x=>'<button class="entry" data-id="'+x.id+'">'+photo(x,true)+'<span><strong>'+esc(x.name)+'</strong>'+esc(x.example)+' · '+esc(x.place)+'</span><time>'+esc(dateOf(x))+'</time>'+icon('right')+'</button>').join('')||'<p>'+tr('Тем не найдено. Попробуйте другое слово или выберите все эпохи.','No results. Try another word or select all periods.')+'</p>'
  $('#results').scrollTop=0
  $('#filters').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',+b.dataset.filter===filter))
}
$('#filters').innerHTML=[{id:-1,name:tr('Все разделы','All chapters')},...chapters].map(c=>'<button data-filter="'+c.id+'">'+c.name+'</button>').join('')
function browse(search){
  filter=-1
  $('#library input').value=''
  results()
  library.showModal()
  $('#filters').scrollLeft=0
  if(search)$('#library input').focus()
}
$('#library input').oninput=results
$('#library input').onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();library.close()}if(e.key==='Enter'){e.preventDefault();$('.entry')?.click()}}
$('#count').textContent=items.length+tr(' тем, ',' topics, ')+edges+tr(' связи. Стили, региональные традиции, инженерные приёмы и архитектурные движения.',' links. Styles, regional traditions, construction techniques and movements.')
$('#search').onclick=()=>browse(true)
$('#list').onclick=()=>browse(false)
$('#help').onclick=()=>$('#about').showModal()
$('#home').onclick=()=>{select(index.get('origins'));graph.reset()}
$('#plus').onclick=()=>graph.zoom(1.23)
$('#minus').onclick=()=>graph.zoom(1/1.23)
$('#reset').onclick=graph.reset
// Во время инерционного скролла карточки браузер может поглотить click.
const wideButton=$('#wide')
let wideTouch=null
wideButton.addEventListener('touchstart',e=>{
  wideTouch=e.touches.length===1?e.touches[0]:null
},{passive:true})
wideButton.addEventListener('touchcancel',()=>{wideTouch=null})
wideButton.addEventListener('touchend',e=>{
  const start=wideTouch,end=e.changedTouches[0]
  wideTouch=null
  if(!start||!end||start.identifier!==end.identifier||e.touches.length||!e.cancelable)return
  e.preventDefault()
  if(Math.hypot(start.clientX-end.clientX,start.clientY-end.clientY)<10)wideButton.click()
},{passive:false})
wideButton.onclick=e=>{
  const flag=document.body.classList.toggle('wide')
  refreshMobileFrame()
  graph.request()
  const b=e.currentTarget
  b.innerHTML=icon(flag?'narrow':'wide')
  b.title=flag?tr('Показать описание','Show description'):tr('Скрыть описание','Hide description')
  b.setAttribute('aria-label',b.title)
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b){
    if(e.target.tagName==='DIALOG'&&e.target.matches(':modal')){
      const r=e.target.getBoundingClientRect()
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()
    }
    return
  }
  const d=b.dataset
  if('close' in d){const dialog=b.closest('dialog');if(dialog===article&&!active.overview)leaveObject();else dialog.close()}
  if(d.id||d.era)select(index.get(d.id||chapterView(+d.section)))
  if(d.filter){filter=Number(d.filter);results()}
  if(d.action)({read,zoom:zoomPhoto,detail:()=>zoomPhoto(true),left:()=>step(-1),right:()=>step(1)})[d.action]()
})
window.addEventListener('keydown',e=>{
  if($('dialog:modal')||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.key==='Escape'&&returnView){if(document.body.classList.contains('wide'))$('#wide').click();else leaveObject();return}
  if(e.target.matches('input,select,textarea'))return
  if(e.key==='/'){e.preventDefault();browse(true)}
  if(e.key==='Escape'&&document.body.classList.contains('wide'))$('#wide').click()
  if(e.target===canvas)return
  if(e.key==='ArrowLeft')step(-1)
  if(e.key==='ArrowRight')step(1)
})
function rememberInspection(destination){
  graph.remember(active.id)
  if(!returnView)return
  const relative=article.scrollTop/Math.max(1,article.scrollHeight-article.clientHeight)
  try{sessionStorage.setItem('atlas-inspection',JSON.stringify({destination,returnView,relative,camera:graph.snapshot(),wide:document.body.classList.contains('wide'),sheet:article.dataset.sheet}))}catch{}
}
function load(){
  const [id,section]=location.hash.slice(1).split('/')
  const next=index.get(id)||index.get('origins')
  const saved=returnView
  let resume
  try{
    const state=JSON.parse(sessionStorage.getItem('atlas-inspection'))
    sessionStorage.removeItem('atlas-inspection')
    if(state?.destination===location.href&&!next.overview){resume=state;returnView=state.returnView}
  }catch{}
  if(!next.overview&&!returnView&&history.state?.returnView)returnView=history.state.returnView
  select(next,false,resume|| (next.id===saved?.id?saved:null))
  if(resume){
    if(resume.sheet==='expanded')setSheet(true)
    if(resume.wide)$('#wide').click()
    document.fonts.ready.then(()=>{if(active===next)article.scrollTop=resume.relative*(article.scrollHeight-article.clientHeight)})
  }
  if(section==='read'||id==='vitruvius'&&section){
    if(active.overview)read()
    else setSheet(true)
    if(section==='read')return
    const book=Number(section)
    const el=Number.isInteger(book)&&book>0&&book<=10?$('#book-'+book):$('#books')
    if(el.tagName==='DETAILS')el.open=true
    requestAnimationFrame(()=>el.scrollIntoView({block:'start'}))
  }
}
article.addEventListener('close',()=>{
  if(!article.open&&returnView){leaveObject();return}
  if(!article.open&&location.hash.startsWith('#'+active.id+'/'))history.replaceState(null,'','#'+active.id)
})
window.addEventListener('hashchange',load)
load()
