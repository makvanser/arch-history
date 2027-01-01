// Каталог использует те же ID и даты, что и хронологическая сцена.
// Индекс строится по первому запросу, а не при загрузке сцены.
function mountCatalogue(){
  const input=$('#library input'),root=$('#results'),filters=$('#filters')
  input.placeholder=tr('Здание, стиль или город','Building, style or city')
  const states=new Map(),all=tr('Все эпохи','All eras')
  const periods=[{id:-1,name:all},...chapters]
  const aliases={byzantine:['Собор Святой Софии','Айя София','Софийский собор в Константинополе','Hagia Sophia'],organic:['Дом над водопадом','Fallingwater','Falling Water'],bauhaus:['Баухауз','Bauhaus Dessau'],colosseum:['Колизей','Coliseum']}
  const flat=s=>norm(String(s??'')).replace(/[^\p{L}\p{N}]+/gu,' ').trim()
  const terms=a=>[...new Set(a.flat().map(flat).filter(Boolean))]
  const lang=+english
  const fields=[tr('Название','Name'),tr('Оригинал','Original name'),tr('Здание','Building'),tr('Место','Location'),tr('Архитектор','Architect'),tr('Стиль или период','Style or period'),tr('В тексте','In the text'),tr('Возможно, вы искали','Did you mean')]
  function build(x){
    const other=otherLanguage.items[x.i],s=archive.studies[x.id]||{},d=comparisonData[x.id]||{}
    const names=terms([x.name,other.name,x.shortName||[],s.title||[]])
    const original=terms([s.original])
    const examples=terms([x.example,other.example,aliases[x.id]||[],archive.pairs[x.id].slice(0,2),x.wiki])
    const meta=[terms([x.place,other.place]),terms([s.architect||[],x.architect||[]]),terms([s.style||[],d.style||[],x.region,other.region,x.period,other.period,archive.groups[x.culture]])]
    const text=flat([...[x,other].flatMap(v=>[v.description,v.innovation,v.history,v.structure,v.legacy,v.year,v.date?.ru,v.date?.en]),JSON.stringify(s),JSON.stringify(d),x.id==='vitruvius'?JSON.stringify([books,otherLanguage.books]):''].join(' '))
    const full=[names,original,examples,...meta,text].flat().join(' ')
    return {x,names,original,examples,meta,full}
  }
  // Только одна вставка, удаление, замена или перестановка соседних букв.
  function near(a,b){
    if(Math.abs(a.length-b.length)>1)return false
    let i=0
    while(i<a.length&&a[i]===b[i])i++
    if(a.length!==b.length)return a.length>b.length?a.slice(i+1)===b.slice(i):b.slice(i+1)===a.slice(i)
    return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
  }
  let db,context
  const pool=(x)=>filter<0||x.era===filter
  function ranked(q){
    if(!q)return items.filter(pool).map(x=>({x}))
    db??=items.map(build)
    const words=q.split(' '),hits=[]
    for(const {x,names,original,examples,meta,full} of db){
      if(!pool(x)||!words.every(w=>full.includes(w)))continue
      const ids=[names,original,examples]
      let field=-1,score=99
      for(let tier=0;tier<3&&field<0;tier++){
        field=ids.findIndex(a=>a.some(t=>tier===0?t===q:tier===1?t.startsWith(q):t.includes(q)))
        if(field>=0)score=tier*3+field
      }
      if(field<0){
        const idx=meta.findIndex(a=>a.some(t=>words.every(w=>t.includes(w))))
        field=idx<0?6:idx+3
        score=idx<0?20:10+(meta[idx].includes(q)?0:3)+idx
      }
      hits.push({x,field,score})
    }
    if(!hits.length&&q.length>=5&&q.length<=60){
      for(const {x,names,original,examples} of db)
        if(pool(x)&&[...names,...original,...examples].some(t=>near(q,t)))hits.push({x,score:30,field:7})
    }
    return hits.sort((a,b)=>a.score-b.score||a.x.i-b.x.i)
  }
  function row({x,field}){
    const building=field===2||field===1||field===7
    const first=building?(x.shortName?.[lang]||archive.studies[x.id]?.title?.[lang]||(!x.area&&x.group!=='rome'?x.example:x.name)):x.name
    const secondary=first===x.name?x.example:x.name
    const why=field==null?'':'<small>'+fields[field]+'</small>'
    const sub=[secondary!==first&&secondary,x.place].filter(Boolean).join(' · ')
    return '<button class="entry" data-id="'+x.id+'">'+photo(x,true)+'<span><strong>'+esc(first)+'</strong>'+esc(sub)+why+'</span><time>'+esc(dateOf(x))+'</time>'+icon('right')+'</button>'
  }
  filters.innerHTML=periods.map(c=>'<button data-filter="'+c.id+'">'+esc(c.name)+'</button>').join('')
  filters.insertAdjacentHTML('afterend','<div class="catalogTools"><select id="catalogEra" aria-label="'+tr('Эпоха','Era')+'">'+periods.map(c=>'<option value="'+c.id+'">'+esc(c.name)+'</option>').join('')+'</select><output id="matches" aria-live="polite"></output><button id="catalogClear">'+tr('Сбросить','Reset')+'</button></div>')
  const selectEra=$('#catalogEra')
  function render(){
    const list=ranked(flat(input.value))
    root.innerHTML=list.map(row).join('')||'<p>'+tr('Ничего не найдено. Проверьте запрос или выберите все эпохи.','No results. Check the spelling or select all eras.')+'</p>'
    root.scrollTop=0
    $('#matches').textContent=list.length+' / '+items.length
    selectEra.value=String(filter)
    for(const b of filters.children)b.setAttribute('aria-pressed',+b.dataset.filter===filter)
  }
  function open(search){
    const era=search?-1:active.era??-1
    context=search?'search':'catalog:'+era
    const last=states.get(context)
    filter=last?.filter??era
    input.value=last?.q||''
    const title=search?tr('Поиск','Search'):tr('Каталог','Catalogue')
    library.querySelector('h2').textContent=title
    library.setAttribute('aria-label',title)
    render()
    library.showModal()
    if(search)input.focus({preventScroll:true})
    root.scrollTop=last?.scroll||0
  }
  function remember(){
    if(context)states.set(context,{q:input.value,filter,scroll:root.scrollTop})
  }
  // После close() скрытый диалог сообщает scrollTop=0. Снимаем состояние до закрытия.
  library.addEventListener('beforetoggle',e=>{if(e.newState==='closed')remember()})
  library.addEventListener('keydown',e=>{if(e.key==='Escape')remember()},true)
  library.addEventListener('cancel',remember)
  root.addEventListener('scroll',()=>{if(library.open)remember()},{passive:true})
  library.addEventListener('click',e=>{if(e.target.closest('.entry,[data-close]'))remember()},true)
  selectEra.onchange=()=>{filter=Number(selectEra.value);render()}
  $('#catalogClear').onclick=()=>{filter=-1;input.value='';render();input.focus()}
  input.oninput=render
  input.onkeydown=e=>{
    if(e.isComposing)return
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();library.close()}
    if(e.key==='Enter'){e.preventDefault();root.querySelector('.entry')?.click()}
    if(e.key==='ArrowDown'){e.preventDefault();root.querySelector('.entry')?.focus()}
  }
  root.onkeydown=e=>{
    if(!['ArrowDown','ArrowUp'].includes(e.key))return
    e.preventDefault()
    if(e.key==='ArrowDown')e.target.nextElementSibling?.focus()
    else (e.target.previousElementSibling||input).focus()
  }
  return {open,render}
}
