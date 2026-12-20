// Перспективная камера. Координаты узлов и вращение вычисляются в 3D,
// а портреты сооружений всегда повёрнуты лицом к читателю.
function mountGraph(canvas,nodes,choose){
  const ctx=canvas.getContext('2d')
  const tau=2*Math.PI, clamp=(x,l,h)=>Math.min(h,Math.max(l,x))
  const still=matchMedia('(prefers-reduced-motion: reduce)')
  let w,h,dpr,small,selected,yaw=0,pitch=0,scale=1,frame,hover,transition=0
  let visible=[],positions=[],start=[],target=[],began=0
  const pointers=new Map()
  let drag=0
  const edges=nodes.flatMap(x=>Array.from(x.near.keys()).filter(y=>x.i<y.i).map(y=>[x,y]))
  let seed=42
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const dust=Array.from({length:1850},()=>[rand()*3.6-1.8,rand()*3-1.5,rand()*1.6-.8,rand()])
  const sprites=new Map()
  function request(){if(!frame)frame=requestAnimationFrame(draw)}
  function sprite(n){
    if(!sprites.has(n)){
      const img=new Image()
      img.onload=request
      img.src='./'+n.photo.file
      sprites.set(n,img)
    }
    return sprites.get(n)
  }
  function resize(){
    const r=canvas.getBoundingClientRect()
    w=r.width;h=r.height;small=w<600
    dpr=Math.min(devicePixelRatio||1,2)
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
    ctx.setTransform(dpr,0,0,dpr,0,0)
    request()
  }
  new ResizeObserver(resize).observe(canvas)
  document.fonts.ready.then(request)
  resize()
  function layout(center){
    // Ближайшие темы занимают первый ярус. Дальние ответвления сохраняют
    // сектор ближайшего предка, в том числе при нескольких путях к вершине.
    const order=[center], seen=new Set(order)
    center.depth=0
    for(const n of order){
      const next=Array.from(n.near.keys()).filter(o=>!seen.has(o)).sort((a,b)=>a.year-b.year)
      for(const x of next){
        seen.add(x);order.push(x);x.depth=n.depth+1;x.parent=n
      }
    }
    const count=clamp([...center.near].length,5,8)
    if(center.id==='rome'){
      const priorities=['rome','greece','vitruvius','concrete','aqueduct','byzantine','renaissance','roman-forum','etruscan']
      const priority=n=>priorities.includes(n.id)?priorities.indexOf(n.id):99
      order.sort((a,b)=>priority(a)-priority(b))
    }
    const cluster=order.slice(1,count+1)
    const ranks=new Map()
    const points=[]
    points[center.i]=[0,0,0]
    cluster.forEach((n,i)=>{
      const a=-Math.PI*.86+i*tau/count
      n.angle=a
      const z=Math.sin(i*4.6+.25)*.22
      points[n.i]=[Math.cos(a)*.59*(1-z*.36),Math.sin(a)*.59*(1-z*.36),z]
    })
    const outer=order.slice(count+1)
    const used=[]
    for(const [i,n] of outer.entries()){
      let sector=n.parent
      while(sector!==center&&!cluster.includes(sector))sector=sector.parent
      const k=ranks.get(sector)||0
      ranks.set(sector,k+1)
      let a=sector===center?i*2.4:sector.angle+(k%2?1:-1)*(.22+.17*Math.floor(k/2))
      const r=.88+Math.sqrt(i/outer.length)*.86
      for(let j=0;j<32;j++){
        if(!used.some(([b,t])=>Math.cos(a-b)>.985&&Math.abs(t-r)<.22))break
        a+=.16
      }
      used.push([a,r])
      const z=.51*Math.sin(n.i*2.75)-.12
      n.angle=a
      points[n.i]=[r*Math.cos(a)*(1-z*.34),r*Math.sin(a)*(1-z*.34),z]
    }
    order.forEach((n,i)=>n.rank=i===0?0:i<=count?1:i<=count+19?2:3)
    return points
  }
  function reset(){yaw=pitch=0;scale=1;request()}
  function focus(n){
    hover=null;canvas.style.cursor='grab'
    start=positions
    target=layout(n)
    began=performance.now()
    transition=selected&&selected!==n&&!still.matches?640:0
    selected=n
    if(!transition)positions=target
    reset()
  }
  function project([x,y,z]){
    const a=x*Math.cos(yaw)+z*Math.sin(yaw), b=z*Math.cos(yaw)-x*Math.sin(yaw)
    const v=y*Math.cos(pitch)-b*Math.sin(pitch), depth=b*Math.cos(pitch)+y*Math.sin(pitch)
    const p=2.9/(2.9-depth)
    return {x:w*.5+a*p*w*.48*scale,y:h*.47+v*p*h*.47*scale,z:depth,p}
  }
  function circle(x,y,r,fill,stroke,width=1){
    ctx.beginPath();ctx.arc(x,y,r,0,tau)
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    if(stroke){ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke()}
  }
  function strand(n,o,lit){
    const a=n.view,b=o.view
    const dx=b.x-a.x,dy=b.y-a.y
    const bend=.13*Math.sin((n.i+o.i)*7)+.07
    const mx=(a.x+b.x)/2-dy*bend,my=(a.y+b.y)/2+dx*bend
    const color=lit?'#ffd79a':n.color
    ctx.strokeStyle=color
    ctx.globalAlpha=lit?.78:n.depth<3&&o.depth<3?.25:.085
    ctx.lineWidth=lit?1.35:.82
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(mx,my,b.x,b.y);ctx.stroke()
    if(lit){
      const t=.32+.34*((n.i+o.i)%7)/6,s=1-t
      const x=s*s*a.x+2*s*t*mx+t*t*b.x,y=s*s*a.y+2*s*t*my+t*t*b.y
      circle(x,y,2.2,color)
      circle(x,y,5,null,'#edbd7855')
    }
  }
  function drawNode(n){
    const {x,y,r}=n.view
    const main=n===selected,hot=n===hover
    const c=main?'#ffce81':n.color
    ctx.globalAlpha=1
    if(!n.view.big){
      circle(x,y,r*2.5,c+'15')
      circle(x,y,r,c)
      return
    }
    if(main||hot){
      circle(x,y,r+10,null,c+'96')
      if(main){
        circle(x,y,r+17,null,c+'35')
        for(let i=0;i<72;i++){
          const a=i*tau/72,u=Math.cos(a),v=Math.sin(a),d=r+14
          ctx.strokeStyle=i%6?c+'65':c;ctx.lineWidth=1
          ctx.beginPath();ctx.moveTo(x+d*u,y+d*v);ctx.lineTo(x+(d+(i%6?2:5))*u,y+(d+(i%6?2:5))*v);ctx.stroke()
        }
      }
    }
    circle(x,y,r+3,'#0d151f',c,main||hot?2:1.15)
    const img=n.photo&&sprite(n)
    if(img?.naturalWidth){
      const side=Math.min(img.naturalHeight,img.naturalWidth)
      ctx.save()
      circle(x,y,r)
      ctx.clip()
      ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,x-r,y-r,r*2,r*2)
      ctx.restore()
    }else circle(x,y,r*.6,c)
  }
  function labels(large){
    const occupied=large.map(n=>{const {x,y,r}=n.view;return [x-r-6,y-r-6,x+r+6,y+r+6]})
    if(!small)occupied.push([0,h-62,460,h],[0,h-260,100,h])
    ctx.textAlign='center';ctx.textBaseline='middle'
    for(const n of large.sort((a,b)=>(a===hover?-2:a.rank)-(b===hover?-2:b.rank))){
      const {x,y,r}=n.view, main=n===selected
      const fs=main?(small?20:clamp(w*.028,24,32)):(small?11:n.rank===1?15:12)
      const txt=n.name
      ctx.font=main?fs+'px OldStandard':('600 '+fs+'px Manrope')
      const limit=Math.min(w*.5,main?350:small?70:176)
      const lines=['']
      for(const word of txt.split(' ')){
        let s=(lines.at(-1)+' '+word).trim()
        if(lines.at(-1)&&ctx.measureText(s).width>limit)lines.push(word)
        else lines[lines.length-1]=s
      }
      const tw=Math.min(limit,Math.max(...lines.map(t=>ctx.measureText(t).width)))
      const tx=clamp(x,tw/2+10,w-tw/2-10)
      const bottom=y+r+(main?28:10)+fs/2
      const top=y-r-11-fs/2-(lines.length-1)*fs*1.17
      let ty,box
      for(const pos of [bottom,top]){
        const test=[tx-tw/2-2,pos-fs*.6,tx+tw/2+2,pos+fs*(lines.length-.38)*1.17]
        if(main||n===hover||(test[1]>10&&test[3]<h-8&&!occupied.some(([l,t,r,b])=>l<test[2]&&t<test[3]&&r>test[0]&&b>test[1]))){
          ty=pos;box=test;break
        }
      }
      if(!box)continue
      occupied.push(box)
      n.view.label=box
      ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='#0b121df5'
      ctx.fillStyle=main?'#ffdb9c':n.rank===1||n===hover?'#f8f5ed':'#c1cbd4'
      lines.forEach((s,i)=>{
        ctx.strokeText(s,tx,ty+i*fs*1.17,limit)
        ctx.fillText(s,tx,ty+i*fs*1.17,limit)
      })
    }
  }
  function draw(time){
    frame=0
    if(!selected||!w||!h)return
    if(transition){
      const t=clamp((time-began)/transition,0,1),f=1-(1-t)**4
      positions=target.map((p,i)=>p.map((v,j)=>start[i][j]*(1-f)+v*f))
      if(t<1)request()
      else transition=0
    }
    ctx.clearRect(0,0,w,h)
    ctx.fillStyle='#d7e0ea'
    for(const star of dust){
      const {x,y,p}=project(star)
      if(x<0||x>w||y<0||y>h)continue
      const sz=(.6+star[3]*.85)*p
      ctx.globalAlpha=.09+star[3]*.37;ctx.fillRect(x,y,sz,sz)
    }
    const unit=clamp(Math.min(w/960,h/660),.67,1.32)
    for(const n of nodes)n.view=project(positions[n.i])
    for(const lit of [false,true])for(const [n,o] of edges)
      if((n===selected||o===selected||n===hover||o===hover)===lit)strand(n,o,lit)
    ctx.globalAlpha=1
    visible=nodes.filter(n=>n.view.x>-25&&n.view.x<w+25&&n.view.y>-25&&n.view.y<h+25)
      .sort((a,b)=>(a===hover?-1:a.rank)-(b===hover?-1:b.rank)||b.view.z-a.view.z)
    const large=[]
    for(const n of visible){
      const a=n.view
      const r=(small?[40,21,14,14]:[65,37,21,18])[n.rank]*(small?1:unit)*clamp(a.p*Math.sqrt(scale),.78,1.42)
      a.big=n===hover||n===selected||((n.rank<2||(!small&&n.rank<3)||scale>1.32)
        && !(a.x<103&&a.y>h-274&&!small)&&a.x>r+4&&a.x<w-r-4&&a.y>r+5&&a.y<h-r-(small?25:52)
        &&!large.some(({view:b})=>Math.hypot(a.x-b.x,a.y-b.y)<r+b.r+(small?16:30)))
      a.r=a.big?r:clamp((3.3+a.z)*scale,1.6,6)
      if(a.big)large.push(n)
    }
    for(const n of visible.slice().reverse())drawNode(n)
    labels(large)
  }
  function hit(e){
    const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
    return visible.find(n=>{
      const b=n.view.label
      return b&&x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]
    })||visible.find(n=>Math.hypot(n.view.x-x,n.view.y-y)<Math.max(n.view.r+5,small?14:9))
  }
  function zoom(f){scale=clamp(scale*f,.44,2.8);request()}
  function distance(){const [a,b]=pointers.values();return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId)
    drag=pointers.size?10:0
    pointers.set(e.pointerId,e)
    hover=null;canvas.style.cursor='grabbing'
  }
  canvas.onpointermove=e=>{
    const old=pointers.get(e.pointerId)
    if(old){
      const dx=e.clientX-old.clientX,dy=e.clientY-old.clientY
      drag+=Math.abs(dx)+Math.abs(dy)
      if(pointers.size===2){
        const prev=distance();pointers.set(e.pointerId,e);zoom(distance()/Math.max(prev,1))
      }else{
        yaw+=dx*.006;pitch-=dy*.006
        pointers.set(e.pointerId,e)
      }
      request()
    }else if(e.pointerType==='mouse'){
      const n=hit(e)
      if(n!==hover){hover=n;canvas.style.cursor=n?'pointer':'grab';canvas.title=n?.name||'';request()}
    }
  }
  canvas.onpointerup=e=>{
    pointers.delete(e.pointerId);canvas.style.cursor='grab'
    const n=hit(e)
    if(drag<7&&n)choose(n)
  }
  canvas.onpointercancel=e=>pointers.delete(e.pointerId)
  canvas.onpointerleave=()=>{hover=null;request()}
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0012))},{passive:false})
  canvas.onkeydown=e=>{
    const delta={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]}[e.key]
    if(delta){e.preventDefault();yaw+=delta[0];pitch+=delta[1];request()}
    if(['+','='].includes(e.key))zoom(1.2)
    if(e.key==='-')zoom(1/1.2)
    if(e.key==='0')reset()
  }
  return {zoom,focus,reset}
}


const $=s=>document.querySelector(s)
const shapes={
 search:'M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v6M12 7v.6',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M5 5l14 14M19 5 5 19',
 focus:'M12 2v5M12 17v5M2 12h5M17 12h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 wide:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',narrow:'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6',
 rotate:'M5 8c-6 2-5 7 6 8 13 1 16-6 7-8M9 12l4 4-4 4M12 3v5',
 wheel:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 6v4',
 arrow:'M3 12h18m-7-7 7 7-7 7',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 external:'M5 19 19 5M6 5h13v13',expand:'M14 4h6v6M4 14v6h6M4 20l6-6m4-4 6-6'
}
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[n]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const eras=[
 ['Древний мир',-1e5,'egypt','#e1a480'],['Античность',-800,'rome','#f2c67f'],
 ['Средневековье',400,'gothic','#78c5bc'],['Возрождение',1400,'renaissance','#a2b4ea'],
 ['Новое время',1580,'baroque','#d6a1cc'],['Долгий XIX век',1770,'industrial','#e8a181'],
 ['XX век',1900,'modernism','#85bbdc'],['Современность',1980,'contemporary','#b4ce89']
]
const {items,photos,edges}=archive
const index=new Map(items.map((x,i)=>{
  x.i=i
  x.era=eras.findLastIndex(e=>x.year>=e[1])
  if(x.id==='byzantine')x.era=2
  x.color=eras[x.era][3]
  x.near=new Map()
  x.photo=photos[x.id]
  return [x.id,x]
}))
for(const node of items)for(const l of node.links){
  const dest=index.get(l.id)
  node.near.set(dest,l.note)
  dest.near.set(node,l.note)
}
const photo=(x,small=false)=>x.photo?'<img '+(small?'loading="lazy" ':'')+'src="./'+esc(x.photo.file)+'" alt="'+esc(x.example)+'">':''
const link=(url,title)=>/^https?:\/\//.test(url)?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+icon('external')+'</a>':esc(title)
const credits=x=>x.photo?'<div class="credits">Иллюстрация · '+link(x.photo.url,x.photo.author)+' · '+link(x.photo.licenseUrl||'',x.photo.license)+' · Изображение уменьшено и сохранено в WebP. В превью показан фрагмент. Лицензия сохранена.</div>':''
const closeBtn='<button class="close" data-close aria-label="Закрыть">'+icon('close')+'</button>'
const hero=x=>x.photo?'<button class="hero" data-action="zoom" aria-label="Открыть фотографию">'+photo(x)+'<span>'+icon('expand')+'</span><small>'+esc(x.example)+' · '+esc(x.place)+'</small></button>':'<p>'+esc(x.example)+' · '+esc(x.place)+'</p>'
const eraTag=x=>'<div class="eraTag" style="--hue:'+x.color+'">'+eras[x.era][0]+'</div>'
const topic=x=>'<h1>'+esc(x.name)+'</h1><div class="period">'+eraTag(x)+'<span>'+esc(x.period)+'</span></div>'
const button=(dir,txt)=>'<button data-action="'+dir+'" aria-label="'+txt+'" title="'+txt+'">'+icon(dir)+'</button>'
function romanLinks(x){
  if(x.id!=='rome')return ''
  return '<div class="romanLinks"><button data-id="vitruvius">Марк Витрувий</button><button data-id="concrete">Римский бетон</button></div>'
}
let active,filter=-1
const canvas=$('#map')
const graph=mountGraph(canvas,items,n=>n===active&&!document.body.classList.contains('wide')?read():select(n))
const panel=$('#panel')
const library=$('#library'),article=$('#article'),light=$('#light')
const eraBar=$('#eras')
eraBar.innerHTML=eras.map(([name,,id,col])=>'<button style="--hue:'+col+'" data-era="'+id+'"><b></b>'+name+'</button>').join('')
function select(x,write=true){
  document.querySelectorAll('dialog[open]').forEach(d=>d.close())
  if(write && location.hash!=='#'+x.id)history.pushState(null,'','#'+x.id)
  active=x
  document.title=x.name+' · История архитектуры'
  document.body.classList.remove('wide')
  $('#wide').innerHTML=icon('wide')
  $('#wide').title='Развернуть граф'
  $('#wide').setAttribute('aria-label',$('#wide').title)
  graph.focus(x)
  panel.innerHTML=hero(x)+'<div class="summary">'+topic(x)+'<p>'+esc(x.description)+'</p>'+romanLinks(x)+'<div class="actions"><button class="read" data-action="read">'+(x.id==='vitruvius'?'Книги I–X':'Подробнее')+' '+icon('arrow')+'</button>'+button('left','Предыдущая тема')+button('right','Следующая тема')+'</div></div>'
  panel.scrollTop=0
  Array.from(eraBar.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===x.era))
  const b=eraBar.children[x.era]
  eraBar.scrollLeft=b.offsetLeft+(b.offsetWidth-eraBar.clientWidth)/2
}
const books=archive.books
const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X']
const bookMatches=(b,q)=>norm([b.title,b.summary,...b.chapters.flatMap(c=>[c.title,c.text])].join(' ')).includes(q)
function bookList(){
  return '<h3>Изобретения и авторство</h3><p>В предисловии к книге I Витрувий вспоминает, что изготовлял и чинил метательные машины. В главе IX.8 он прямо отказывается приписывать себе изобретения других мастеров. Как читать его описания, показывают четыре примера.</p>'+
  [[5,5,'Греческая практика'],[8,5,'Выбор Витрувия'],[10,7,'Автор механизма — Ктесибий'],[10,9,'Изобретение предшественников']].map(([k,j,what])=>{
    const ch=books[k-1].chapters[j]
    return '<div class="example"><h4>'+esc(ch.title)+' · '+roman[k-1]+'.'+j+'</h4><p>'+esc(ch.text)+'</p><em>'+what+'</em></div>'
  }).join('')+'<section id="books"><h3>Десять книг об архитектуре</h3><p>Краткий разбор каждой главы по изданию 1914 года в переводе Морриса Моргана. Ссылки ведут к полному английскому тексту.</p><label>'+icon('search')+'<input id="bookSearch" type="search" placeholder="Найти в трактате" aria-label="Поиск в десяти книгах"></label><p id="noBook" hidden>Совпадений нет. Попробуйте «вода» или «колонн».</p>'+
  books.map(b=>'<details id="book-'+b.num+'"><summary><b>'+roman[b.num-1]+'</b><span>'+esc(b.title)+'</span>'+icon('right')+'</summary><p>'+esc(b.summary)+'</p>'+b.chapters.map(c=>'<section class="chapter"><h4>'+(c.num?roman[b.num-1]+'.'+c.num+' · ':'')+esc(c.title)+'</h4><p>'+esc(c.text)+'</p></section>').join('')+link(b.source,'Книга '+roman[b.num-1]+' целиком')+'</details>').join('')+'</section>'
}
function setupBooks(){
  const input=$('#bookSearch')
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
  const rows=Array.from(x.near,([y,note])=>'<button class="related" data-id="'+y.id+'">'+photo(y,true)+'<span><strong>'+esc(y.name)+'</strong>'+esc(note)+'</span>'+icon('right')+'</button>').join('')
  article.innerHTML='<div class="pin">'+closeBtn+'</div>'+hero(x)+'<div class="story">'+topic(x)+'<p>'+esc(x.description)+'</p><h3>'+(x.id==='vitruvius'?'Вклад Витрувия':'Как это устроено')+'</h3><p>'+esc(x.innovation)+'</p>'+(x.id==='vitruvius'?bookList():'')+'<h3>Связи и сравнения</h3>'+rows+'<h3>Источники</h3>'+link(x.source,'Материал об архитектуре')+'<br>'+link('https://en.wikipedia.org/wiki/'+encodeURIComponent(x.wiki.replaceAll(' ','_')),'Подробнее в Википедии')+credits(x)+'</div>'
  if(x.id==='vitruvius'){
    setupBooks()
    document.querySelectorAll('#books details').forEach((d,i)=>{
      d.ontoggle=()=>{if(d.open&&article.open&&!$('#bookSearch').value)history.replaceState(null,'','#vitruvius/'+(i+1))}
    })
  }
  article.showModal()
  article.scrollTop=0
  if(x.id==='vitruvius'&&!location.hash.includes('/'))history.replaceState(null,'','#vitruvius/read')
}
function step(n){
  select(items[(active.i+n+items.length)%items.length])
}
function zoomPhoto(){
  light.innerHTML=closeBtn+photo(active)+'<p>'+esc(active.example)+' · '+esc(active.place)+'</p>'+credits(active)
  light.showModal()
}
const norm=s=>s.toLowerCase().replaceAll('ё','е').replaceAll(/[-–—]/g,' ')
function results(){
  const q=norm($('input').value).trim().split(/\s+/)
  const list=items.filter(x=>(filter<0||filter===x.era) && q.every(w=>norm([x.name,x.example,x.region,x.place,x.wiki,x.description,x.innovation,x.period].join(' ')).includes(w)||(x.id==='vitruvius'&&books.some(b=>bookMatches(b,w)))))
  $('#results').innerHTML=list.map(x=>'<button class="entry" data-id="'+x.id+'">'+photo(x,true)+'<span><strong>'+esc(x.name)+'</strong>'+esc(x.example)+' · '+esc(x.place)+'</span><time>'+esc(x.period)+'</time>'+icon('right')+'</button>').join('')||'<p>Тем не найдено. Попробуйте другое слово или выберите все эпохи.</p>'
  $('#results').scrollTop=0
  $('#filters').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i-1===filter))
}
$('#filters').innerHTML=['Все эпохи',...eras.map(e=>e[0])].map((s,i)=>'<button data-filter="'+(i-1)+'">'+s+'</button>').join('')
function browse(search){
  filter=-1
  $('input').value=''
  results()
  library.showModal()
  $('#filters').scrollLeft=0
  if(search)$('input').focus()
}
$('input').oninput=results
$('input').onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();library.close()}if(e.key==='Enter'){e.preventDefault();$('.entry')?.click()}}
$('#count').textContent=items.length+' тем, '+edges+' связей. В атласе собраны стили, региональные традиции, инженерные приёмы и архитектурные движения. Подборка открыта для дополнений.'
$('#search').onclick=()=>browse(true)
$('#list').onclick=()=>browse(false)
$('#help').onclick=()=>$('#about').showModal()
$('#home').onclick=()=>select(index.get('rome'))
$('#plus').onclick=()=>graph.zoom(1.23)
$('#minus').onclick=()=>graph.zoom(1/1.23)
$('#reset').onclick=graph.reset
$('#wide').onclick=e=>{
  const flag=document.body.classList.toggle('wide')
  const b=e.currentTarget
  b.innerHTML=icon(flag?'narrow':'wide')
  b.title=flag?'Вернуть карточку':'Развернуть граф'
  b.setAttribute('aria-label',b.title)
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b){
    if(e.target.tagName==='DIALOG'){
      const r=e.target.getBoundingClientRect()
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()
    }
    return
  }
  const d=b.dataset
  if('close' in d)b.closest('dialog').close()
  if(d.id||d.era)select(index.get(d.id||d.era))
  if(d.filter){filter=Number(d.filter);results()}
  if(d.action)({read,zoom:zoomPhoto,left:()=>step(-1),right:()=>step(1)})[d.action]()
})
window.addEventListener('keydown',e=>{
  if($('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.key==='/'){e.preventDefault();browse(true)}
  if(e.key==='Escape'&&document.body.classList.contains('wide'))$('#wide').click()
  if(e.target===canvas)return
  if(e.key==='ArrowLeft')step(-1)
  if(e.key==='ArrowRight')step(1)
})
function load(){
  const [id,section]=location.hash.slice(1).split('/')
  select(index.get(id)||index.get('rome'),false)
  if(id==='vitruvius'&&section){
    read()
    if(section==='read')return
    const book=Number(section)
    const el=Number.isInteger(book)&&book>0&&book<=10?$('#book-'+book):$('#books')
    if(el.tagName==='DETAILS')el.open=true
    requestAnimationFrame(()=>el.scrollIntoView({block:'start'}))
  }
}
article.addEventListener('close',()=>{
  if(location.hash.startsWith('#vitruvius/'))history.replaceState(null,'','#vitruvius')
})
window.addEventListener('hashchange',load)
load()