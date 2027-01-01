// Модальное сравнение сохраняет исходную сцену, статью и её прокрутку.
function mountComparison(){
  const dialog=document.createElement('dialog')
  dialog.id='comparison'
  dialog.setAttribute('aria-label',tr('Сравнение','Compare'))
  document.body.append(dialog)
  const find=s=>dialog.querySelector(s)
  const labels=['A','B'],lang=+english
  const empty=tr('Нет данных','No data')
  const study=x=>archive.studies[x.id]||{}
  const value=(x,k)=>study(x)[k]?.[lang]||comparisonData[x.id]?.[k]?.[lang]
  const name=x=>x.shortName?.[lang]||value(x,'title')||(x.area||x.group==='rome'?x.name:x.example)||x.name
  const date=x=>value(x,'date')||dateOf(x)
  const chapter=x=>chapterById.get(x.era).name
  const country=x=>norm(x.place.split(',').pop().trim())
  const button=(id,title,shape,text='')=>'<button type="button" '+id+' aria-label="'+esc(title)+'" title="'+esc(title)+'">'+(shape?icon(shape):'')+(text?'<span>'+esc(text)+'</span>':'')+'</button>'
  const closeTitle=tr('Закрыть сравнение','Close comparison')
  const linkTitle=tr('Связать камеры','Link views')
  const swapTitle=tr('Поменять местами','Swap buildings')
  const tabs=[tr('Паспорт','Record'),tr('Архитектура','Architecture'),tr('Источники','Sources')]
  const tip=tr('Потяните для вращения. Shift и перетаскивание — сдвиг, колесо — масштаб. На сенсорном экране используйте два пальца для сдвига и масштаба.','Drag to orbit. Shift-drag to pan, scroll to zoom. Use two fingers to pan and zoom on touchscreens.')
  const langButton=()=>button('data-cmp-lang',tr('Switch to English','На русский'),null,tr('EN','RU'))
  let pair=[],jobs=[],views,linked=true,side=0,tab=0,editing=null,all=false,choices=[],originHash
  const compact=matchMedia('(max-height:620px) and (orientation:landscape)')
  let single=false,pane='',help=false
  const modes=()=>'<div class="cmp-modes" role="group" aria-label="'+tr('Вид сравнения','Comparison layout')+'">'+
    button('data-single="0"',tr('Две модели','Two models'),null,tr('Две модели','Two models'))+
    button('data-single="1"',tr('Одна модель','One model'),null,tr('Одна модель','One model'))+
    button('data-pane="scene"',tr('Развернуть 3D','Expand 3D'),null,'3D')+
    button('data-pane="data"',tr('Развернуть данные','Expand details'),null,tr('Данные','Data'))+'</div>'
  const helpTitle=tr('Управление','Controls')
  function instructions(){
    const rows=[
      ['chain',tr('Связанные камеры вращаются и приближаются вместе. Нажмите на цепочку для независимого управления.','Linked cameras rotate and zoom together. Tap the chain to control them separately.')],
      ['swap',tr('Поменяйте A и B местами. В режиме одной модели нажмите заголовок A или B для переключения.','Swap A and B. In single view, select a heading to switch between A and B.')],
      ['replace',tr('Замените объект рядом с этим значком. В поиске можно выбрать любую эпоху.','Replace the building next to this icon. Search across all eras if needed.')],
      ['focus',tr('Сбросьте ракурс, сдвиг и масштаб. При связанных камерах сбросятся оба вида.','Reset rotation, position and zoom. When linked, both views reset.')]
    ]
    return '<section class="cmp-help" id="cmp-help" tabindex="0" hidden><h3>'+helpTitle+'</h3><p>'+
      tr('Один палец вращает модель. Два пальца сдвигают её и меняют масштаб.','Use one finger to rotate. Use two fingers to move and zoom.')+
      '</p><p>'+tr('Мышь вращает модель, Shift с перетаскиванием сдвигает её, колесо меняет масштаб.','Drag to rotate, Shift-drag to move and scroll to zoom.')+
      '</p><p>'+tr('Стрелки вращают модель, Shift со стрелками сдвигает её, + и − меняют масштаб, Home сбрасывает вид.','Use arrow keys to rotate, Shift and arrows to pan, + and − to zoom, Home to reset.')+
      '</p>'+rows.map(([symbol,text])=>'<div>'+icon(symbol)+'<p>'+text+'</p></div>').join('')+
      button('data-guide',tr('Назад к сравнению','Back to comparison'),null,tr('Назад к сравнению','Back to comparison'))+'</section>'
  }
  function toggleHelp(){
    help=!help
    layout()
    find(help?'.cmp-help':'#cmp-guide').focus({preventScroll:true})
  }
  function snapshot(){
    if(!dialog.open)return null
    return {single,pane,origin:active.id,picker:editing!==null,editing,all,query:find('.cmp-query')?.value,side,linked,tab,cameras:views?.snapshot(),scroll:find('.cmp-scroll')?.scrollTop}
  }
  function dismiss(){
    if(!dialog.open)return
    for(const job of jobs)job.controller.abort()
    views?.destroy()
    views=null;jobs=[];pair=[];choices=[];editing=null
    dialog.close()
    dialog.replaceChildren()
    $('#compare-open')?.focus({preventScroll:true})
    graph.request()
  }
  function close(){
    if(help){toggleHelp();return}
    if(editing!==null&&views){
      const i=editing
      find('.cmp-picker').remove()
      find('.cmp-main').inert=false
      editing=null;choices=[]
      find('[data-change="'+i+'"]').focus()
      return
    }
    const back=views&&history.state?.compareFrom
    if(back){history.back();return}
    dismiss()
    if(location.hash.startsWith('#compare/'))history.replaceState({returnView},'',originHash)
  }
  function writePair(push){
    const hash='#compare/'+pair.map(n=>n.id).join('/')
    const state={returnView,compareFrom:push?active.id:history.state?.compareFrom}
    history[push?'pushState':'replaceState'](state,'',hash)
  }
  function start(x,state){
    pair=[x,null]
    openPicker(1,state)
  }
  function openPicker(i,restore){
    editing=i
    const base=pair[1-i],title=tr('Выберите объект ','Choose building ')+labels[i]
    all=restore?.all??!items.some(n=>n!==base&&n.era===base.era)
    if(views)find('.cmp-main').inert=true
    dialog.insertAdjacentHTML('beforeend','<section class="cmp-picker"><div class="cmp-bar"><h2>'+title+'</h2>'+langButton()+
      button('data-exit',tr('Отмена','Cancel'),'close')+'</div><div class="cmp-base"><b>'+labels[1-i]+'</b><strong>'+esc(name(base))+'</strong><small>'+esc(base.place)+'</small></div>'+
      '<label class="cmp-search">'+icon('search')+'<input class="cmp-query" type="search" autocomplete="off" aria-label="'+tr('Поиск объекта','Find a building')+'" placeholder="'+tr('Название, город, страна или стиль','Name, city, country or style')+'"></label>'+
      '<div class="cmp-filters"><button data-scope="era">'+esc(chapter(base))+'</button><button data-scope="all">'+tr('Все эпохи','All eras')+'</button></div>'+
      '<div class="cmp-count" role="status"></div><div class="cmp-list"></div></section>')
    const input=find('.cmp-query')
    input.value=restore?.query||''
    input.oninput=results
    input.onkeydown=e=>{
      if(e.key==='Enter'||e.key==='ArrowDown'){
        e.preventDefault()
        const first=find('[data-choice]:not(:disabled)')
        if(e.key==='Enter')first?.click()
        else first?.focus()
      }
    }
    const rank=x=>(country(x)!==country(base)?0:2)+(x.place===base.place?1:0)
    choices=items.filter(n=>n!==base).map(n=>({
      n,rank:rank(n),search:norm([n,otherLanguage.items[n.i]].flatMap(y=>[y.name,y.example,y.region,y.place,y.wiki,y.year,...(y.shortName||[])]).concat(study(n).title||[],study(n).style||[],study(n).original||'',chapter(n)).join(' '))
    })).sort((a,b)=>a.rank-b.rank||Math.abs(a.n.year-base.year)-Math.abs(b.n.year-base.year))
    results()
    if(!dialog.open)dialog.showModal()
    input.focus({preventScroll:true})
  }
  function results(){
    const query=norm(find('.cmp-query').value).trim().split(/\s+/)
    const base=pair[1-editing]
    const list=choices.filter(({n,search})=>(all||n.era===base.era)&&query.every(w=>search.includes(w)))
    for(const b of dialog.querySelectorAll('[data-scope]'))b.setAttribute('aria-pressed',all===(b.dataset.scope==='all'))
    find('.cmp-count').textContent=list.length?list.length+tr(' · Сначала другие регионы',' · Other regions first'):tr('Ничего не найдено. Попробуйте все эпохи.','No results. Try all eras.')
    const root=find('.cmp-list')
    root.innerHTML=list.map(({n})=>'<button data-choice="'+n.id+'"'+(n===pair[editing]?' disabled':'')+'><span><strong>'+esc(name(n))+'</strong><small>'+esc(n.place)+' · '+esc(date(n))+'</small></span>'+(n===pair[editing]?labels[editing]:icon('plus'))+'</button>').join('')
    root.scrollTop=0
  }
  function choose(n){
    if(!n||n===pair[1-editing]||n===pair[editing])return
    const i=editing
    pair[i]=n
    if(!views){writePair(true);show(pair);return}
    close()
    side=i
    writePair(false)
    headings();facts();loadModel(i)
  }

  // Число метров на единицу сетки не задано. Геометрия не служит источником габаритов.
  const citation=([url,...label])=>link(url,label[lang])
  function dimensions(x){
    const entry=comparisonData[x.id]
    if(!entry?.dimensions?.length)return tr('Нет подтверждённых размеров','No verified measurements')
    const values=entry.dimensions.map(([label,v,unit,ref,op])=>{
      const number=v.toLocaleString(english?'en':'ru')
      const suffix=english?unit:unit.replace('m','м')
      return '<div class="cmp-measure">'+esc(label[lang])+' <strong>'+(op?'&gt; ':'')+number+'&nbsp;'+suffix+'</strong> <sup>['+(ref+1)+']</sup></div>'
    }).join('')
    return values+(entry.note?'<p class="cmp-note">'+esc(entry.note[lang])+'</p>':'')+entry.sources.map(([url,...name],i)=>link(url,'['+(i+1)+'] '+name[lang])).join('')
  }
  function materials(x){
    const entry=comparisonData[x.id]
    const full=study(x).materials?.[lang]
    if(!entry?.materials)return esc(full||empty)
    return esc(entry.materials[lang])+entry.sources.map(citation).join('')+
      (full?'<details><summary>'+tr('Подробнее из паспорта','More from the record')+'</summary>'+esc(full)+'</details>':'')
  }
  function facts(){
    const scroll=find('.cmp-scroll')
    dialog.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tab===tab))
    const record=[
      [tr('Раздел','Chapter'),chapter],
      [tr('Датировка','Date'),date],
      [tr('Местоположение','Location'),x=>x.place],
      [tr('Эпоха','Period'),x=>value(x,'era')||x.period],
      [tr('Стиль','Style'),x=>value(x,'style')||(!x.shortName&&!x.area&&x.name!==name(x)?x.name:'')],
      [tr('Типология','Building type'),x=>value(x,'type')||typeNames[x.type]?.[lang]],
      [tr('Архитектор','Architect'),x=>value(x,'architect')||x.architect?.[lang]],
    ]
    if(pair.some(x=>comparisonData[x.id]?.dimensions?.length))record.push([tr('Размеры','Dimensions'),dimensions,true])
    const architecture=[
      [tr('Композиция','Composition'),x=>value(x,'composition')||x.structure],
      [tr('Конструкции и материалы','Construction and materials'),materials,true],
      [tr('Особенности','Features'),x=>value(x,'features')||x.innovation],
      [tr('Что показано','Model scope'),x=>x.modelScope?.[lang]]
    ]
    if(pair.some(x=>value(x,'scale')))architecture.push([tr('Точность модели','Model accuracy'),x=>value(x,'scale')])
    const sources=x=>{
      const extra=comparisonData[x.id]?.sources||[]
      const refs=[...new Set([x.source,x.secondary,x.date?.source,...(study(x).sources||[])].filter(Boolean))]
      return extra.map(citation).join('')+refs.filter(url=>!extra.some(([href])=>href===url)).map(url=>link(url,study(x).sourceTitles?.[url]?.[lang]||new URL(url).hostname.replace(/^www\./,''))).join('')||empty
    }
    scroll.dataset.section=tab
    const fields=tab===0?record:tab===1?architecture:[[tabs[2],sources,true]]
    const content=fields.map(([label,get,html])=>{
      const v=pair.map(get),same=!html&&v[0]&&v[0]===v[1]
      const title=i=>'<dt data-col="'+labels[i]+'">'+label+(same?'<em>'+tr('Совпадает','Same')+'</em>':'')+'</dt>'
      return '<div class="cmp-row'+(get===dimensions?' cmp-dimensions':'')+'">'+v.map((s,i)=>'<div data-col="'+labels[i]+'">'+title(i)+'<dd aria-label="'+labels[i]+' · '+label+'">'+(html?s:esc(s||empty))+'</dd></div>').join('')+'</div>'
    }).join('')
    const passports=pair.map(x=>'<a class="cmp-record" target="_blank" rel="noopener" href="?lang='+tr('ru','en')+'#'+x.id+'/read">'+tr('Полный паспорт','Full record')+icon('external')+'</a>').join('')
    scroll.innerHTML='<dl>'+content+'</dl><div class="cmp-row cmp-records">'+passports+'</div>'
    scroll.scrollTop=0
  }
  function headings(){
    pair.forEach((x,i)=>{
      const el=find('[data-side="'+i+'"]')
      el.innerHTML='<b>'+labels[i]+'</b><span><strong>'+esc(name(x))+'</strong><small>'+esc(x.place)+' · '+esc(date(x))+'</small></span>'
      const region=find('[data-stage="'+i+'"]')
      region.setAttribute('aria-label',name(x)+' · '+tip)
      const action=tr('Заменить ','Replace ')+labels[i]+' · '+name(x)
      find('[data-change="'+i+'"]').setAttribute('aria-label',action)
    })
    layout()
  }
  function layout(){
    if(!find('.cmp-main'))return
    const panel=pane||(compact.matches?'scene':'both')
    dialog.dataset.side=side
    dialog.dataset.single=single
    dialog.dataset.pane=panel
    dialog.dataset.help=help
    find('#cmp-guide').setAttribute('aria-expanded',help)
    find('.cmp-help').hidden=!help
    for(const el of dialog.querySelectorAll('[data-single]'))el.setAttribute('aria-pressed',single===Boolean(+el.dataset.single))
    for(const el of dialog.querySelectorAll('[data-pane]'))el.setAttribute('aria-pressed',panel===el.dataset.pane)
    find('.cmp-views').hidden=panel==='data'
    find('.cmp-meta').hidden=panel==='data'
    find('.cmp-scroll').hidden=panel==='scene'
    find('.cmp-tabs').hidden=panel==='scene'
    dialog.querySelectorAll('.cmp-side').forEach((el,i)=>{
      el.setAttribute('aria-pressed',i===side)
      el.tabIndex=0
      find('[data-viewport="'+i+'"]').hidden=single&&i!==side
    })
  }
  compact.addEventListener('change',layout)
  function status(i,state){
    const el=find('[data-stage="'+i+'"]')
    el.dataset.state=state
    const feedback=find('[data-feedback="'+i+'"]')
    feedback.innerHTML=state==='ready'?'':state==='loading'?tr('Загрузка 3D…','Loading 3D…'):
     (state==='missing'?tr('Нет данных 3D','No 3D data'):tr('Модель недоступна','Model unavailable')+' <button data-retry="'+i+'">'+tr('Повторить','Retry')+'</button>')
  }
  async function loadModel(i){
    jobs[i]?.controller.abort()
    views.clear(i)
    const n=pair[i],controller=new AbortController(),meta=modelManifest[n.id]
    const job=jobs[i]={controller}
    if(!n.geometry){status(i,'missing');return}
    status(i,'loading')
    const timer=setTimeout(()=>controller.abort(),15000)
    try{
      // Открытая карточка уже загружает свою сетку. Для второй стороны
      // не записываем ничего в кэш и глобальные реестры основной сцены.
      if(n===active&&!n.kind)await graph.ready(n)
      if(!jobs.includes(job))return
      let kind=n.kind
      if(!kind){
        if(!meta||controller.signal.aborted)throw Error(n.id)
        const [id,data]=await readPayload(meta,controller.signal)
        if(id!==n.id)throw Error('Wrong model')
        if(meta.type==='mesh'&&data?.vertices?.length&&data.faces?.length)kind=data
        else if(typeof data==='string'&&data)kind={packed:data}
        else throw Error('Invalid payload')
      }
      const at=jobs.indexOf(job)
      if(at<0)return
      if(controller.signal.aborted)throw Error('Timeout')
      views.set(at,n,kind)
      status(at,'ready')
    }catch{
      const at=jobs.indexOf(job)
      if(at>=0)status(at,'error')
    }finally{clearTimeout(timer)}
  }
  function linkState(){
    const control=find('#cmp-link')
    control.setAttribute('aria-pressed',linked)
    const label=linked?tr('Камеры связаны','Views linked'):tr('Камеры раздельно','Views independent')
    control.querySelector('span').textContent=label
    control.dataset.short=linked?tr('Связаны','Linked'):tr('Раздельно','Separate')
    control.setAttribute('aria-label',label+'. '+(linked?tr('Разъединить','Unlink'):linkTitle))
    control.title=linked?tr('Разъединить камеры','Unlink views'):linkTitle
  }
  function show(objects,state){
    pair=objects.slice()
    single=state?.single??false;pane=state?.pane||'';help=false
    linked=state?.linked??true;side=state?.side||0;tab=state?.tab||0
    originHash='#'+active.id
    editing=null;choices=[]
    dialog.innerHTML='<div class="cmp-main"><div class="cmp-bar"><h2 tabindex="-1">'+icon('compare')+tr('Сравнение','Compare')+'</h2>'+
      button('id="cmp-link"',linkTitle,'chain',linkTitle)+button('id="cmp-swap"',swapTitle,'swap',swapTitle)+
      button('id="cmp-guide" data-guide aria-controls="cmp-help"',helpTitle,null,'?')+langButton()+button('data-exit',closeTitle,'close')+'</div>'+
      instructions()+modes()+
      '<div class="cmp-heads">'+labels.map((label,i)=>'<div class="cmp-head"><button class="cmp-side" data-side="'+i+'"></button>'+button('data-change="'+i+'"',tr('Заменить ','Replace ')+label,'replace',tr('Заменить','Replace'))+'</div>').join('')+'</div>'+
      '<div class="cmp-views">'+labels.map((l,i)=>'<div class="cmp-viewport" data-viewport="'+i+'"><div class="cmp-stage" data-stage="'+i+'" tabindex="0" role="application"></div><div role="status" data-feedback="'+i+'"></div>'+button('class="cmp-reset" data-reset="'+i+'"',tr('Вернуть ракурс ','Reset view ')+l,'focus')+'</div>').join('')+'</div>'+
      '<div class="cmp-meta">'+tr('Масштаб разный · модели вписаны в окна','Models fitted independently')+'</div>'+
      '<div class="cmp-tabs">'+tabs.map((t,i)=>'<button data-tab="'+i+'">'+t+'</button>').join('')+'</div>'+
      '<div class="cmp-scroll" tabindex="0" role="region" aria-label="'+tr('Сопоставление данных','Comparison details')+'"></div></div>'
    linkState()
    headings();facts()
    if(!dialog.open)dialog.showModal()
    const slots=[...dialog.querySelectorAll('.cmp-stage')]
    views=comparisonViews(slots,linked)
    slots.forEach((slot,i)=>slot.addEventListener('focus',()=>{if(side!==i){side=i;layout()}}))
    slots.forEach((el,i)=>{el.addEventListener('cmp-render-error',()=>status(i,'error'));loadModel(i)})
    if(state?.cameras)views.restore(state.cameras)
    find('.cmp-scroll').scrollTop=state?.scroll||0
    find('.cmp-main h2').focus({preventScroll:true})
    if(state?.picker)openPicker(state.editing,state)
  }
  // После прерванного pinch WebView может подавить следующий нативный click.
  // Обрабатываем только короткое касание неподвижных кнопок, не списков.
  let tap
  dialog.addEventListener('touchstart',e=>{
    const b=e.target.closest('.cmp-reset,.cmp-modes button,.cmp-head button,.cmp-bar button,.cmp-tabs button,.cmp-filters button')
    tap=b&&e.touches.length===1?{b,start:e.touches[0]}:null
  },{passive:true})
  dialog.addEventListener('touchcancel',()=>{tap=null})
  dialog.addEventListener('touchend',e=>{
    const end=e.changedTouches[0],hit=tap
    tap=null
    if(!hit||!end||e.touches.length||!e.cancelable)return
    const {b,start}=hit
    if(start.identifier!==end.identifier||Math.hypot(start.clientX-end.clientX,start.clientY-end.clientY)>=10)return
    e.preventDefault()
    b.click()
  },{passive:false})
  dialog.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return
    e.preventDefault()
    e.stopPropagation()
    if(!e.repeat)close()
  })
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()})
  dialog.addEventListener('click',e=>{
    e.stopPropagation()
    const b=e.target.closest('button')
    if(!b)return
    const d=b.dataset
    if('guide' in d){toggleHelp();return}
    if('single' in d){single=Boolean(+d.single);if(dialog.dataset.pane==='data')pane='';layout()}
    if('pane' in d){
      pane=dialog.dataset.pane!==d.pane?d.pane:compact.matches?(d.pane==='scene'?'data':'scene'):''
      layout()
    }
    if('exit' in d)close()
    if('cmpLang' in d)$('#language').click()
    if('scope' in d){all=d.scope==='all';results()}
    if('choice' in d)choose(index.get(d.choice))
    if('change' in d)openPicker(+d.change)
    if('side' in d){side=+d.side;layout();if(dialog.dataset.pane!=='data')find('[data-stage="'+side+'"]').focus()}
    if('retry' in d)loadModel(+d.retry)
    if('reset' in d)views.reset(+d.reset)
    if('tab' in d){tab=+d.tab;facts()}
    if(b.id==='cmp-link'){linked=!linked;views.link(linked);linkState()}
    if(b.id==='cmp-swap'){
      pair.reverse();jobs.reverse();views.swap()
      const states=labels.map((_,i)=>find('[data-stage="'+i+'"]').dataset.state)
      states.reverse().forEach((v,i)=>status(i,v))
      headings();facts();writePair(false)
    }
  })
  return {start,show,snapshot,dismiss,get open(){return dialog.open}}
}
