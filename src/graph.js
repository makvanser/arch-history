// Все темы принадлежат одной сцене. Координаты назначаются один раз,
// затем при выборе перемещается точка наблюдения, а не соседи узла.
export function mountGraph(canvas,nodes,choose){
  const $=q=>document.querySelector(q)
  const field=$('#field'),surface=$('#objects'),glow=$('#glow')
  const ctx=canvas.getContext('2d'),bg=field.getContext('2d')
  const still=matchMedia('(prefers-reduced-motion:reduce)')
  let gpu
  function init(){
    try{gpu=makeProjector(surface,glow)}catch(e){console.warn(e);gpu=null}
    canvas.dataset.engine=gpu?'webgl':'canvas'
  }
  init()
  surface.onwebglcontextlost=e=>{e.preventDefault();gpu=null;request()}
  surface.onwebglcontextrestored=()=>{init();request()}
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),tau=2*Math.PI
  let seed=583
  function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  const pi=.31
  // Дата и принадлежность приходят из документа. Ракурс и графика — общие для клиента.
  const bearings={gobekli:.35,djoser:-.37,pyramid:.32,karnak:-.45,ziggurat:-.39,knossos:.27,assyria:-.32,gate:.4,corinth:-.32,temple:-.12,
    'appian-way':-.5,fabricius:-.27,aqueduct:.46,caracalla:-.38,book:-.49,marcellus:.47,colosseum:.48,pantheon:.56,trajan:-.18,maxentius:.37,constantine:.19,
    byzantine:-.3,dome:-.59,arch:.54,gothic:-.38,pagoda:.3,tower:-.65,villa:.42}
  // В углублённых памятниках и ансамблях композицию лучше видно сверху.
  const planViews=new Set('minoan ramesseum malta caral indus deir-el-medina hatshepsut luxor-temple mortuary-temple-seti-i ramesseum roman-forum persia apadana susa pnyx olympia-stadium olynthus euryalus epidaurus merida philae pompeii macellum piscina vettii hadrian-villa housesteads diocletian umayyad cave-temple andalusian maghreb chimu nasrid zimbabwe ming inca mannerism sukiya'.split(' '))
  const pitch=n=>n.id==='stalinist'?.16:n.id==='modular'?.23:n.id==='soviet-modernism'?.18:n.id==='brutalism'?.24:n.id==='empire'?.17:n.id==='contemporary'?.12:n.id==='modernism'?.21:n.id==='classicism'?.51:n.id==='mannerism'?.22:n.id==='ethiopia'?1.09:planViews.has(n.id)?.68:pi
  const views={stalinist:.13,regionalism:.71,'soviet-modernism':.51,modular:-.77,metabolism:.58,brutalism:-.57,structuralism:.53,armenia:.64,georgia:2.48,empire:-.29,minoan:2.89,gothic:.37,bauhaus:-.68,organic:-.67,modernism:.32,contemporary:.14,classicism:.04,mannerism:.23,sphinx:1.06,merida:2.79,'olympia-stadium':.2,piscina:.94,'deir-el-medina':.66}
  for(const n of nodes){
    n.kind=modelManifest[n.id]?null:n.geometry
    n.landmark=!!n.geometry&&n.geometry!=='bob:'+n.id
    n.angle=views[n.id]??bearings[n.geometry]??.42
    n.anchor=[timeX(n.year),0,0]
  }
  const haze=Array.from({length:590},()=>[(rand()-.5)*3300,(rand()-.5)*1530,(rand()-.64)*2160,rand()])
  let w,h,dpr,small,selected,hover,frame,last=0,fly,drag=0,zoom=1,goal=1,auto=false,angle=0,tilt=pi,velocity=0,center=[0,0,0]
  let lightMotion=false,gestureHintDismissed=false,wheelUntil=0,settleTimer,heavy=false
  const cam={},pointers=new Map()
  const fades=new Map()
  let hitAreas=[],blockers=[],photos=new Map(),entrance=0
  const sheet=matchMedia('(max-width:960px) and (orientation:portrait)')
  function camera(){
    const f=1250*(small?Math.min(w/825,(h-310)/1010):Math.min(w/1440,h/855))*zoom
    let cx=w/2,cy=small?(h-154)*.5:h*.516,lens=f
    if(selected?.overview){lens=1250;cy=h*.5}
    if(selected&&!selected.overview){
      const wide=document.body.classList.contains('wide')
      const mobile=window.atlasMobileFrame?.()
      const stack=sheet.matches&&!wide
      const aw=mobile?.width??(wide||stack?w:w*(h<=620?.51:.55))
      const top=mobile?.top??(h<=350&&w>h?96:h<620?48:sheet.matches?61:86)
      const bottom=mobile?.bottom??(stack?h*.415:h-(h<620?60:85))
      const room=Math.max(100,bottom-top)
      cam.aw=aw;cam.room=room
      const tall=.96
      const span=Math.min(aw*(stack?.67:.68),room*.73/tall)
      cx=aw*(stack?.47:.51)
      cy=top+room*.5+span*.34
      lens=1250*span/(selected.kind==='pantheon'?330:280)*zoom
      if(gpu&&selected.kind){
        const size=selected.kind==='pantheon'?165:140
        const box=selected.bounds??=gpu.outline(selected.kind,selected.angle,size,{ca:1,sa:0,cp:Math.cos(pitch(selected)),sp:Math.sin(pitch(selected)),f:1250})
        // В полном портретном виде рамка уже исключает шапку, инструменты и подвал.
        // Базовый силуэт фиксирован, чтобы при вращении не менялся масштаб.
        const full=wide&&sheet.matches&&mobile
        const bw=Math.max(1,box.right-box.left),bh=Math.max(1,box.bottom-box.top)
        const scale=full?Math.min(aw*.89/bw,room*.82/bh):Math.min(aw*.70/bw,room*.70/bh,aw*.78/(size*2))
        cx=aw*(full?.5:stack?.46:.52)-(box.right+box.left)*scale*.5
        cy=top+room*.49-(box.top+box.bottom)*scale*.5
        lens=1250*scale*zoom
      }
      cx+=(mobile?.left||0)+(.5-pan.x)*aw;cy+=(.5-pan.y)*room
      if(fly){
        const a=fly.progress
        cx=fly.x+(cx-fly.x)*a;cy=fly.y+(cy-fly.y)*a
        lens=fly.scale+(lens-fly.scale)*a
      }
    }
    Object.assign(cam,{w,h,f:lens,cx,center,dpr,cy,ca:Math.cos(angle),sa:Math.sin(angle),cp:Math.cos(tilt),sp:Math.sin(tilt)})
  }
  function view(p){
    const x=p[0]-center[0],y=p[1]-center[1],z=p[2]-center[2]
    const r=cam.sa*x+cam.ca*z,d=1250-r*cam.cp-y*cam.sp,k=cam.f/Math.max(30,d)
    return {x:cam.cx+(x*cam.ca-z*cam.sa)*k,y:cam.cy-(y*cam.cp-r*cam.sp)*k,k,d}
  }
  function request(){if(!document.hidden&&!frame)frame=requestAnimationFrame(draw)}
  function resize(){
    w=canvas.clientWidth;h=canvas.clientHeight;small=(w<750||w<=960&&w<h)&&h>620
    if(selected){center=selected.anchor.slice();fly=null}
    dpr=Math.min(window.devicePixelRatio||1,2)
    for(const c of [canvas,field,surface,glow]){
      const s=c===glow?.35:c===surface?Math.max(1.25,dpr):dpr
      c.width=Math.round(w*s);c.height=Math.round(h*s)
    }
    for(const c of [ctx,bg])c.setTransform(dpr,0,0,dpr,0,0)
    request()
  }
  new ResizeObserver(resize).observe(canvas)
  // При первом кадре и отключённой анимации замеряем текст после загрузки обеих гарнитур.
  Promise.all([document.fonts.load('530 14px Geist','Микены Mycenae'),document.fonts.load('500 11px GeistMono','X век')]).then(request,request)
  resize()
  function light(c,x,y,size,color,gain,stretch=1){
    if(!Number.isFinite(size)||size<.2)return
    if(!fades.has(color)){
      const f=document.createElement('canvas');f.width=f.height=160
      const d=f.getContext('2d'),a=d.createRadialGradient(80,80,0,80,80,80)
      for(const [k,l] of [[0,'ff'],[.075,'a8'],[.2,'58'],[.48,'19'],[1,'00']])a.addColorStop(k,color+l)
      d.fillStyle=a;d.fillRect(0,0,160,160);fades.set(color,f)
    }
    c.globalAlpha=clamp(gain,0,1)
    c.drawImage(fades.get(color),x-size,y-size*stretch,size*2,size*2*stretch)
    c.globalAlpha=1
  }
  function background(){
    bg.clearRect(0,0,w,h)
    bg.globalCompositeOperation='lighter'
    const s=Math.max(w*.2,cam.f*.42)
    light(bg,w*.51,cam.cy-50,s*2,'#345755',.34,.73)
    bg.fillStyle='#b9cfc4'
    for(let x=w/2%96;x<w;x+=96)for(let y=h/2%96;y<h;y+=96){
      bg.globalAlpha=.16
      bg.fillRect(x-3,y,7,.8);bg.fillRect(x,y-3,.8,7)
    }
    bg.globalAlpha=1
    bg.fillStyle='#82dbfc'
    for(let i=0;i<haze.length;i+=lightMotion?4:1){
      const star=haze[i]
      const {x,y,d,k}=view([star[0]+center[0],star[1],star[2]])
      if(d<90||x<0||x>w||y<0||y>h)continue
      const r=clamp(k*star[3]*1.8,.48,2)
      bg.globalAlpha=.065+star[3]*.22
      bg.fillRect(x,y,r,r)
    }
    bg.globalAlpha=1
    // Рассеянные отсчёты в плоскости под макетами.
    const base=center[1]-158
    bg.fillStyle='#67ddff'
    const step=lightMotion?3:1
    for(let i=-24;i<=24;i+=step)for(let j=-22;j<=22;j+=step){
      const {x,y,d,k}=view([Math.round(center[0]/46)*46+46*i,base,Math.round(center[2]/46)*46+46*j])
      if(d<220||x<0||x>w||y<0||y>h)continue
      bg.globalAlpha=.14*Math.max(0,1-Math.hypot(i,j)/24)
      bg.fillRect(x,y,1.55*k,1.55*k)
    }
    bg.globalAlpha=1
  }
  function disk(n,extent,c,t){
    const {x,y,k}=n.v,main=n===selected
    const r=extent*k*.59
    light(bg,x,y,r*1.58,'#498e84',main?.7:.39,.28)
    // Эллипсы являются проекциями горизонтальных окружностей в мире.
    for(const [j,m] of [1,1.04,1.125].entries()){
      const radius=extent*.565*m
      bg.beginPath()
      for(let i=0;i<=92;i++){
        const a=i/92*tau
        const p=view([n.anchor[0]+Math.cos(a)*radius,n.anchor[1]-j*1.5,n.anchor[2]+Math.sin(a)*radius])
        if(i===0)bg.moveTo(p.x,p.y);else bg.lineTo(p.x,p.y)
      }
      bg.globalAlpha=[.55,.16,.45][j]*(main?1:.75)
      bg.lineWidth=main&&j===0?1.3:.8;bg.strokeStyle=c
      if(j===2){bg.setLineDash([1.3,main?5:3]);bg.lineDashOffset=-t*3}
      bg.stroke()
    }
    bg.setLineDash([]);bg.globalAlpha=1
    if(main&&gpu&&!lightMotion){
      light(bg,x,y,r*2,'#167299',.33,1.2)
      for(let i=0;i<136;i++){
        const a=i*2.399,rr=extent*.56*Math.sqrt((i*37%136)/136)
        const p=view([n.anchor[0]+Math.cos(a)*rr,n.anchor[1]-4,n.anchor[2]+Math.sin(a)*rr])
        const len=r*(.07+Math.sin(a*13)**4*.38)
        const g=bg.createLinearGradient(0,p.y,0,p.y+len)
        g.addColorStop(0,'#41defc27');g.addColorStop(1,'#3489ef00')
        bg.fillStyle=g;bg.fillRect(p.x,p.y,.75,len)
      }
    }
  }
  function intersects(a,b,p=0){return a[0]<b[2]+p&&b[0]<a[2]+p&&a[1]<b[3]+p&&b[1]<a[3]+p}
  function plate(n,extent){
    if(n.kind==='bob:'+n.id){
      // Без WebGL проецируем тот же каркас, а не плоский снимок.
      const mesh=n.wireModel??=unpackBob(n.kind)
      const c=Math.cos(n.angle+angle),s=Math.sin(n.angle+angle)
      const {x,y,k}=n.v,r=extent*k*.5
      const project=([a,b,d])=>[x+(a*c-d*s)*r,y+((a*s+d*c)*cam.sp-b*cam.cp)*r]
      bg.save()
      bg.strokeStyle='#94f8e8';bg.globalAlpha=.68;bg.lineWidth=.8
      bg.beginPath()
      for(const [a,b] of mesh.edges){bg.moveTo(...project(a));bg.lineTo(...project(b))}
      bg.stroke();bg.restore()
      return
    }
    if(!n.photo){light(bg,n.v.x,n.v.y,25,'#6ae8dc',.85);return}
    if(!photos.has(n)){
      const image=new Image();image.onload=request;image.src='./'+n.photo.file;photos.set(n,image)
    }
    const image=photos.get(n)
    if(!image.naturalWidth)return
    const {x,y,k}=n.v,r=extent*k
    bg.save()
    bg.globalCompositeOperation='source-over'
    const height=r*.73
    const crop=Math.min(image.naturalWidth,image.naturalHeight/.73),cropH=crop*.73
    bg.translate(x,y);bg.transform(1,.042*Math.sin(angle),0,1,0,0)
    bg.drawImage(image,(image.naturalWidth-crop)/2,(image.naturalHeight-cropH)/2,crop,cropH,-r/2,-height,r,height)
    bg.globalCompositeOperation='color';bg.fillStyle='#2491ab';bg.fillRect(-r/2,-height,r,height)
    bg.fillStyle='#042337';bg.globalCompositeOperation='source-over';bg.globalAlpha=.38
    for(let a=0;a<height;a+=3)bg.fillRect(-r/2,-height+a,r,1)
    bg.globalAlpha=1;bg.strokeStyle='#78dbfa';bg.lineWidth=1;bg.strokeRect(-r/2,-height,r,height)
    bg.restore()
  }
  function scene(t){
    ctx.clearRect(0,0,w,h);background()
    if(selected.overview)return renderTimeline(t)
    const n=selected
    hitAreas=[]
    n.v=view(n.anchor)
    const extent=n.kind==='pantheon'?330:280
    const full=sheet.matches&&document.body.classList.contains('wide')
    disk(n,full?Math.min(extent,cam.aw*.73*1250*zoom/cam.f):extent,'#ffac63',t)
    const models=[]
    if(n.kind&&gpu)models.push({kind:n.kind,at:n.anchor,size:extent/2,tint:[.52,.97,.94],light:n.id==='structuralism'?.56:n.id==='modular'?.49:1.03,angle:n.angle})
    else if(canvas.dataset.payload!=='loading')plate(n,extent)
    if(gpu)gpu.render(cam,models,t,lightMotion)
    bg.globalCompositeOperation='source-over'
  }
  function draw(now){
    frame=0
    if(!selected||!w||!h||document.hidden)return
    const started=performance.now()
    const dt=clamp((now-last)/1000,0,.06)
    const moving=(pointers.size>0&&drag>3)||now<wheelUntil
    const dense=selected.overview&&(mode==='models'||selected.id==='rome')&&selected.id!=='atlas'&&layout().entries.length>10
    lightMotion=moving&&(dense||heavy||sheet.matches&&dpr>1.4)
    const pixelScale=lightMotion?Math.min(1.2,dpr):Math.max(1.25,dpr)
    if(surface.width!==Math.round(w*pixelScale)){
      surface.width=Math.round(w*pixelScale);surface.height=Math.round(h*pixelScale)
    }
    last=now
    if(fly){
      const p=clamp((now-fly.time)/610,0,1),q=p*p*(3-2*p)
      fly.progress=q

      if(p===1)fly=null
    }
    if(entrance){
      const p=clamp((now-entrance)/3250,0,1)
      angle=.09*(1-p)**3
      tilt=pi+.06*(1-p)**3
      if(p===1)entrance=0
    }
    if(!pointers.size){
      angle+=dt*((auto?.17:0)+velocity)
      velocity*=Math.exp(-11*dt)
      if(Math.abs(velocity)<.009)velocity=0
    }
    const ease=still.matches||pointers.size?1:1-Math.exp(-20*dt)
    zoom+=(goal-zoom)*ease
    for(const k of ['x','y'])pan[k]+=(destination[k]-pan[k])*ease
    camera()
    scene(still.matches?0:now/1000)
    const cost=performance.now()-started
    if(moving&&cost>17)heavy=true
    if(!moving)heavy=false
    const easing=Math.max(Math.abs(goal-zoom),Math.abs(pan.x-destination.x),Math.abs(pan.y-destination.y))>.00005
    if((entrance||auto||fly||velocity&&!pointers.size||easing)&&!document.querySelector('dialog:modal'))request()
  }
  document.addEventListener('close',request,true)
  function toggleSpin(value){
    auto=value
    entrance=0
    $('#spin').setAttribute('aria-pressed',String(auto))
    $('#spin').title=auto?tr('Остановить вращение','Stop rotation'):tr('Вращать автоматически','Auto rotate')
    $('#spin').setAttribute('aria-label',$('#spin').title)
    request()
  }
  function reset(){
    clearPointers();wheelUntil=0
    pan.x=pan.y=destination.x=destination.y=.5
    tilt=pitch(selected);angle=0;velocity=0;goal=zoom=1
    fly=null;center=selected.anchor.slice();toggleSpin(false)
  }
  function snapshot(){return {angle,tilt,zoom,goal,auto,pan:{...pan},destination:{...destination}}}
  function dissolve(){
    if(!selected||still.matches||!cam.f)return
    scene(performance.now()/1000)
    const ghost=document.createElement('canvas')
    ghost.width=w*dpr;ghost.height=h*dpr
    ghost.style.pointerEvents='none'
    const paint=ghost.getContext('2d')
    for(const layer of [field,surface,canvas])paint.drawImage(layer,0,0,ghost.width,ghost.height)
    canvas.after(ghost)
    const a=ghost.animate([{opacity:1},{opacity:0}],{duration:355,easing:'ease-out'})
    a.onfinish=()=>ghost.remove()
  }
  const store=modelStore(kind=>gpu?.release(kind))
  const retry=document.createElement('button')
  retry.id='retryModel'
  retry.textContent=tr('Повторить загрузку 3D','Retry 3D model')
  retry.hidden=true
  document.body.append(retry)
  let pending
  function load(n){
    pending=store.select(n,status=>{
      canvas.dataset.payload=status
      retry.hidden=status!=='error'
      request()
    })
  }
  retry.onclick=()=>load(selected)
  function focus(n,restore){
    clearPointers();wheelUntil=0
    const previous=selected
    const start=previous?.overview&&n.v&&n.v.d>120&&n.v.x>0&&n.v.x<w&&n.v.y>0&&n.v.y<h?n.v:null
    if(previous&&previous!==n&&(previous.overview||n.overview))dissolve()
    hover=null;velocity=0;toggleSpin(false)
    entrance=!previous&&n.overview&&!still.matches?performance.now():0
    const startSpan=n.drawSize||12
    pan.x=pan.y=destination.x=destination.y=.5
    selected=n;load(n);goal=zoom=1;angle=0;tilt=pitch(n)
    if(restore){
      ;({angle,tilt,zoom,goal}=restore)
      Object.assign(pan,restore.pan);Object.assign(destination,restore.destination)
      toggleSpin(restore.auto)
    }
    center=n.anchor.slice()
    fly=previous&&!n.overview&&previous!==n&&!still.matches?{
       x:start?.x??w*.45,y:start?.y??h*.51,scale:start?1250*startSpan/280:240,
       progress:0,time:performance.now()}:null
    request()
  }
  function hit(e){
    const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
    return hitAreas.find(([[l,t,r,b]])=>x>=l&&x<=r&&y>=t&&y<=b)?.[1]
  }
  // Проекция обзора и осмотр используют один и тот же буфер геометрии.
  const layouts=new Map()
  const pointRows=[]
  // Плотность считаем в плоскости экрана, а не по числу объектов в эпохе.
  // Билинейное распределение по четырём соседним ячейкам сглаживает переходы
  // при орбите и приближении. Координаты и области выбора не меняются.
  let density=new Float32Array(0)
  function measureDensity(entries){
    const cell=16,cols=Math.ceil(w/cell)+4,rows=Math.ceil(h/cell)+4
    if(density.length<cols*rows)density=new Float32Array(cols*rows)
    else density.fill(0,0,cols*rows)
    for(const n of entries){
      const p=n.v,u=p.x/cell+1,v=p.y/cell+1
      if(u<0||v<0||u>=cols-1||v>=rows-1)continue
      const i=Math.floor(u),j=Math.floor(v),x=u-i,y=v-j,k=i+j*cols
      p.bin=k;p.dx=x;p.dy=y
      density[k]+=(1-x)*(1-y);density[k+1]+=x*(1-y)
      density[k+cols]+=(1-x)*y;density[k+cols+1]+=x*y
    }
    for(const n of entries){
      const p=n.v,{bin:k,dx:x,dy:y}=p
      if(k===undefined){p.gain=1;continue}
      const total=(density[k]*(1-x)+density[k+1]*x)*(1-y)+(density[k+cols]*(1-x)+density[k+cols+1]*x)*y
      const self=(1-2*x*(1-x))*(1-2*y*(1-y))
      p.gain=1/Math.sqrt(1+1.45*Math.max(0,total-self))
    }
  }
  const frontHint={front:true},textWidths=new Map(),captionAnchors=new WeakMap()
  document.fonts?.ready.then(()=>{textWidths.clear();request()})
  function textWidth(font,text){
    const key=font+'|'+text
    if(!textWidths.has(key)){
      ctx.font=font
      textWidths.set(key,ctx.measureText(text).width)
    }
    return textWidths.get(key)
  }
  const pan={x:.5,y:.5},destination={x:.5,y:.5}
  let bounds,mode
  const layout=()=>{
    const key=selected.id
    if(!layouts.has(key))layouts.set(key,chronologyLayout(nodes,key,archive.groups))
    return layouts.get(key)
  }
  function renderTimeline(t){
    const map=layout(),isWorld=selected.id==='atlas'
    const compact=sheet.matches,landscape=isWorld&&h<=460&&w>h,mini=compact&&w<550||landscape
    const bar=$('header').getBoundingClientRect(),tools=$('#tools').getBoundingClientRect()
    const hud=$('#panel').getBoundingClientRect()
    const top=bar.bottom+(compact?16:20),bottom=compact&&tools.width>tools.height?tools.top-26:Math.min(h-80,hud.height?hud.top+50:h-92)
    const margin=compact?w*.085:w*.086
    const legend=$('#legend').getBoundingClientRect()
    // Не прячем крайние группы за панелью и легендой при повороте.
    const limit=isWorld&&hud.height?Math.min(bottom,hud.top-16,legend.height?legend.top-8:bottom):bottom
    const W=w-margin*2,H=Math.max(130,limit-top-36),Y=top+34
    bounds={x:margin,y:Y,W,H}
    const orbit=angle,tiltDelta=tilt-pi
    const c=Math.cos(orbit),s=Math.sin(orbit),cp=Math.cos(tiltDelta),sp=Math.sin(tiltDelta)
    // Отступ центра и локальный рельеф разделены. Ось времени
    // проецируется в нулевой плоскости, без смещений групп.
    const project=(u,v,z=0,offset=0)=>{
      const a=u-.5
      const across=.5+a*c-(z*.18+offset)*s,depth=(z+offset)*c+.35*a*s
      const rise=.5+(v-.5)*cp+depth*.3*sp
      return {x:margin+W*(.5+(across-pan.x)*zoom),y:Y+H*(.5+(rise-pan.y)*zoom),k:1+depth*.23,d:1250-depth*120}
    }
    const axis=c,side=Math.abs(axis)<.15
    const far=isWorld&&zoom<(mini?2.15:1.48)
    const medium=!far&&zoom<(isWorld?(mini?3.8:2.32):.92)
    mode=far?'cultures':medium?'objects':'models'
    canvas.dataset.level=mode
    const hint=$('#guide').lastChild
    const text=tr('ЛКМ · орбита   Shift + ЛКМ · сдвиг','Drag · orbit   Shift + drag · pan')
    const first=Math.min(...map.entries.map(n=>n.year)),last=Math.max(...map.entries.map(n=>n.year))
    // Обратная проекция центра на ось с нулевой глубиной. В профиль она вырождается.
    const middle=side?.5:.5+(pan.x-.5)/axis
    syncTimeline(clamp(map.min+map.span*middle,timeX(first),timeX(last)))
    if(hint?.nodeType===3&&hint.nodeValue!==text)hint.nodeValue=text
    const activeGroup=hover?.cluster?hover:map.members.get(hover)?.g
    const frames=[],occupied=[],labels=[],models=[]
    hitAreas=[]
    for(const p of map.members.values()){p.n.v=project(p.u,p.v,p.z,p.g.depth);p.n.drawSize=12}
    measureDensity(map.entries)
    const available=(x,y,extra=0)=>x>=4-extra&&x<w-4+extra&&y>top+13-extra&&y<bottom+extra
    function blocked(b){
      for(let i=occupied.length-1;i>=0;i--)if(intersects(b,occupied[i],4))return true
      return false
    }
    if(hud.height)occupied.push([hud.left-12,hud.top-14,hud.right+8,hud.bottom])
    occupied.push([tools.left-5,tools.top-5,tools.right+5,tools.bottom+5])
    // После первого жеста подсказка исчезает и полоса снова доступна для подписей.
    for(const r of [$('#touchGuide').getBoundingClientRect(),legend]){
      if(r.width&&r.height)occupied.push([r.left,r.top,r.right,r.bottom])
    }
    const uiCount=occupied.length
    const badge=(s,x,y,style,colour,max=190)=>{
      ctx.font=style;ctx.textAlign='center';ctx.textBaseline='middle'
      ctx.lineWidth=4;ctx.strokeStyle='#071211ed';ctx.lineJoin='round';ctx.strokeText(s,x,y,max)
      ctx.fillStyle=colour;ctx.fillText(s,x,y,max)
    }
    // Масштабная линейка не занимает дополнительную панель.
    ctx.save()
    const tickFont='500 '+(mini?10:11)+'px GeistMono'
    // На низких экранах горизонтальная панель инструментов делит строку со шкалой.
    // Укорачиваем только линейку. Координаты дат остаются в проекции всей сцены.
    const axisWidth=tools.width>tools.height&&tools.top<top+13&&tools.bottom>top-15
      ?Math.max(24,tools.left-4):w
    if(side){
      const note=tr('Ось времени направлена в глубину · К фронту','Time axis points into depth · Front view')
      const half=Math.min(textWidth(tickFont,note),axisWidth-24)/2+8
      badge(note,axisWidth/2,top-3,tickFont,hover===frontHint?'#ffba81':'#b7dcd3',axisWidth-24)
      hitAreas.push([[axisWidth/2-half,top-15,axisWidth/2+half,top+9],frontHint])
    }else{
      const edge=margin*.65
      ctx.strokeStyle='#9bccbe44';ctx.lineWidth=.7;ctx.beginPath()
      ctx.moveTo(edge,top+9);ctx.lineTo(Math.min(w-edge,axisWidth),top+9);ctx.stroke()
      ctx.font=tickFont
      let right=axisWidth-6
      if(axis<0){
        const note=tr('← Обратный вид','← Reverse view')
        const width=ctx.measureText(note).width
        badge(note,right-width/2,top-5,tickFont,'#ffba81')
        right-=width+12
      }
      const radius=(w/2-edge)/(W*zoom*Math.abs(axis))
      const lo=Math.max(0,middle-radius),hi=Math.min(1,middle+radius)
      const steps=new Set([first,last,-9600,-8000,-6000,-4000,-3000,-2600,-2000,-1500,-1000,-700,-500,-300,-200,-100,1,100,200,300,500,800,1000,1200,1400,1500,1600,1700,1800,1850,1900,1925,1950,1975,2000,2025])
      const ticks=[]
      const addTick=year=>{
        if(!year||year<first||year>last)return
        const u=map.at(timeX(year))
        if(u<lo||u>hi)return
        const x=project(u,.5).x
        if(x>axisWidth)return
        ticks.push({year,x})
      }
      steps.forEach(addTick)
      // В узких фрагментах заполняем пробелы датами самих памятников и делениями внутри диапазона.
      if(ticks.length<6&&lo<=hi){
        const more=new Set(map.entries.map(n=>n.year))
        for(let i=0;i<=8;i++)more.add(yearAtX(map.min+map.span*(lo+(hi-lo)*i/8)))
        for(const year of more)if(!steps.has(year))addTick(year)
      }
      let prev=6
      for(const {year,x} of ticks.sort((a,b)=>a.x-b.x)){
        const label=map.entries.length===1?dateOf(map.entries[0]):shortDate(year)
        const half=Math.min(ctx.measureText(label).width,190)/2
        ctx.beginPath();ctx.moveTo(x,top+6);ctx.lineTo(x,top+13);ctx.stroke()
        if(x-half<prev||x+half>right)continue
        badge(label,x,top-5,tickFont,'#9bbcb6')
        prev=x+half+(mini?12:30)
      }
    }
    ctx.restore()
    // Суммирование света сотен рёбер засвечивало центры плотных созвездий.
    if(isWorld)bg.globalCompositeOperation='source-over'
    bg.save()
    bg.beginPath();bg.rect(0,top+13,w,Math.max(10,bottom-top+23));bg.clip()
    for(const {a,b,type} of map.paths){
      const A=a.v,B=b.v,hot=a===hover||b===hover||!!activeGroup&&a.culture===activeGroup.id&&b.culture===activeGroup.id
      const same=a.culture===b.culture
      if((A.x<0&&B.x<0)||(A.x>w&&B.x>w)||(A.y>bottom&&B.y>bottom)||(A.y<top&&B.y<top))continue
      bg.strokeStyle=hot?'#ffab65':type==='contact'?'#efa95d':same?'#91e6d7':'#8bbdb9'
      const attenuation=Math.min(A.gain,B.gain)
      bg.globalAlpha=hot?(a===hover||b===hover?.98:.28+.5*attenuation):
        (far?(same?.49:.05):hover?.115:same?.47:.25)*attenuation
      bg.lineWidth=hot?1.6:far?.72:.93
      if(type==='compare')bg.setLineDash([3,4])
      const dx=(B.x-A.x)*.49,dy=(A.y-B.y)*.16
      bg.beginPath();bg.moveTo(A.x,A.y);bg.bezierCurveTo(A.x+dx,A.y-dy,B.x-dx,B.y+dy,B.x,B.y);bg.stroke()
      if(type==='compare')bg.setLineDash([])
    }
    bg.globalAlpha=1
    for(const g of map.groups){
      g.vp=project(g.u,g.v,0,g.depth)
      if(!far)continue
      const a=project(g.lo,g.v,0,g.depth),b=project(g.hi,g.v,0,g.depth),hot=g===activeGroup
      const x=g.vp.x,y=g.vp.y
      bg.strokeStyle=hot?'#ffb475':'#72e3d878'
      bg.lineWidth=hot?1.6:.87;bg.beginPath();bg.moveTo(a.x,y);bg.lineTo(b.x,y);bg.stroke()
      for(const n of g.members){
        const p=n.v
        bg.globalAlpha=(hot?.28:.075)*p.gain;bg.beginPath();bg.moveTo(p.x,p.y);bg.lineTo(x,y);bg.stroke()
        bg.globalAlpha=1
      }
      if(!available(x,y))continue
      light(bg,x,y,hot?30:20,hot?'#ffac64':'#6ae8dc',hot?.75:.38)
    }
    bg.restore()
    const list=map.entries.filter(n=>available(n.v.x,n.v.y))
    const rank=n=>(n===hover?500:0)+(n.landmark?100:0)+n.near.size+Math.min(20,Math.abs(n.v.x-w/2)/w)
    list.sort((a,b)=>rank(b)-rank(a))
    const modelScale=clamp((isWorld?zoom*.46:zoom)**.52,.76,1.5)
    if(!far&&!medium)for(const n of list){
      if(lightMotion&&models.length>=5)break
      if(!n.kind||modelManifest[n.id])continue
      const {x,y,k}=n.v
      const base=mini?Math.min(76,w*.175):Math.min(142,H*.26,W*.112)
      const span=base*modelScale*k*(n.landmark||n===hover?1:.78)
      const r=span*.54
      const box=[x-r,y-span*.80,x+r,y+r*.37]
      // Не перекрываем точки прежних ориентиров, если их модели не поместились.
      if(!n.landmark&&list.some(other=>other.landmark&&intersects(box,[other.v.x-9,other.v.y-9,other.v.x+9,other.v.y+9])))continue
      if(box[1]<top+10||box[3]>bottom+10||blocked(box))continue
      occupied.push(box)
      n.drawSize=span;frames.push({n,box,span})
      const hot=n===hover
      const size=span*.5
      // Обратная проекция в плоскость голограмм. Собственная перспектива моделей остаётся объёмной.
      const u=x-cam.cx,v=cam.cy-y
      const at=[center[0]+u*cam.ca-v*cam.sp*cam.sa,center[1]+v*cam.cp,center[2]-u*cam.sa-v*cam.sp*cam.ca]
      if(gpu)models.push({kind:n.kind,at,size,tint:hot?[1,.62,.28]:[.48,.9,.86],light:hot?1:.85,angle:n.angle})
      else plate(n,span/k)
      bg.beginPath();bg.ellipse(x,y,r,r*.26,0,0,tau)
      bg.strokeStyle=hot?'#ffb16a':'#7decd8ad';bg.lineWidth=.72;bg.stroke()
      light(bg,x,y,r*1.45,'#407e79',.47,.37)
      hitAreas.push([box,n])
    }
    if(gpu)gpu.render(cam,models,t,lightMotion)
    canvas.dataset.models=String(models.length)
    const modelSet=new Set(frames.map(f=>f.n))
    for(const n of list){
      if(modelSet.has(n))continue
      const {x,y,k}=n.v,r=[x-7,y-7,x+7,y+7]
      if(blocked(r))continue
      const hot=hover===n,lit=activeGroup===map.members.get(n).g
      const col=hot?'#ffae6c':lit?'#b0fff5':n.kind?'#a7f9ea':'#65bbbd'
      const gain=n.v.gain
      const size=(hot?4.6:(n.landmark?3.1:1.9)*(.43+.57*gain))*k
      if(hot||gain>.25)light(bg,x,y,size*6,col,hot?.98:.52*gain*gain)
      bg.globalAlpha=hot?1:(lit?.65:.32)+(lit?.35:.68)*gain
      bg.fillStyle=col;bg.beginPath();bg.arc(x,y,size,0,tau);bg.fill()
      if(hot||n.landmark&&!far&&gain>.5){bg.strokeStyle=col;bg.lineWidth=.8;bg.beginPath();bg.arc(x,y,size+3,0,tau);bg.stroke()}
      bg.globalAlpha=1
      if(!far)hitAreas.push([r,n])
      if(!far||hot)labels.push({n,box:r})
    }
    // На узком экране оставляем свободными ядра скоплений.
    const crowded=mini&&far
    // Проверяем только точки из полос по высоте будущей надписи.
    if(far){
      for(const row of pointRows)if(row)row.length=0
      for(const n of list){
        const p=n.v
        const row=pointRows[p.y>>4]??=[]
        row.push(p)
      }
    }
    // Ядра групп и соседние подписи всегда защищены occupied.
    // На малом экране крупная группа может заслонить до трёх фоновых точек.
    function coversPoint([l,t,r,b],budget){
      for(let i=(t-3)>>4;i<=(b+3)>>4;i++){
        const row=pointRows[i]
        if(!row)continue
        for(const p of row)if(p.x>=l-3&&p.x<=r+3&&p.y>=t-3&&p.y<=b+3&&--budget<0)return true
      }
      return false
    }
    const labelBudget=landscape?Math.max(10,Math.floor(w/56)):Math.max(10,Math.floor(H/32))
    const groupList=far?map.groups.filter(g=>available(g.vp.x,g.vp.y)).sort((a,b)=>
      Number(b===activeGroup)-Number(a===activeGroup)||b.members.length-a.members.length):[]
    for(const g of groupList){
      const {x,y}=g.vp
      const hot=g===activeGroup
      bg.beginPath();bg.arc(x,y,hot?7:5,0,tau)
      bg.fillStyle='#0b191c';bg.fill()
      bg.strokeStyle=hot?'#ffb475':'#75d5c7';bg.lineWidth=hot?1.6:.9;bg.stroke()
      bg.fillStyle=hot?'#ffae6b':'#cef8eb';bg.fillRect(x-2,y-2,4,4)
      occupied.push([x-6,y-6,x+6,y+6])
      hitAreas.push([[x-12,y-12,x+12,y+12],g])
    }
    for(const {box} of labels)occupied.push(box)
    let captionCount=0
    const caption=(item,x,y,box)=>{
      const group=item.cluster,hot=item===hover
      if(crowded&&!hot&&captionCount>=labelBudget)return
      const size=mini?(group?11:10):group?clamp(w/95,13,17):item.kind?clamp(w/105,12,15):12
      const font=(group?'600 ':'530 ')+size+'px Geist'
      const name=group?item.label+' · '+item.members.length:item.shortName?.[+english]||(item.area||item.group==='rome'?item.name:item.example)
      const showDate=!group&&(hot||(!mini&&(item.landmark||zoom>2.4)))
      const sub=showDate?(dateOf(item).length<23?dateOf(item):tr('ок. ','c. ')+shortDate(item.year)):''
      const max=group?Math.min(w*.4,230):Math.min(w*(mini?.41:.215),265)
      const smallFont='500 10px GeistMono'
      const tw=Math.max(Math.min(textWidth(font,name),max),sub?Math.min(textWidth(smallFont,sub),190):0)
      const [left,topY,right,bottomY]=box
      const below=bottomY+size*.67+7,above=topY-size*.67-7-(sub?15:0)
      const mid=(topY+bottomY)/2-(sub?7:0)
      const spots=[[x,below],[x,above],[right+tw/2+11,mid],[left-tw/2-11,mid]]
      const moreSpots=()=>{
        if(!group&&!hot&&!modelSet.has(item))return
        const step=size*1.4+7+(sub?15:0)
        for(let j=0;j<=(crowded&&!hot?3:hot||group&&!side?6:group?3:1);j++){
          for(const yy of [below+j*step,above-j*step]){
            if(j)spots.push([x,yy])
            spots.push([x+tw*.52,yy],[x-tw*.52,yy])
          }
        }
        // При наложении маркеров в профиль выносим названия в свободные боковые полосы.
        if(group||hot){
          for(const offset of crowded&&!hot?[30,48]:[36,82,144,214]){
            for(const dy of [0,-1,1,-2,2,-3,3]){
              if(Math.abs(dy)*step>offset+48)continue
              spots.push([right+tw/2+offset,mid+dy*step],[left-tw/2-offset,mid+dy*step])
            }
          }
        }
      }
      // Подсветка меняет приоритет. Сохраняем точку под курсором до клика.
      const previous=hot&&captionAnchors.get(item)
      if(previous&&previous.x===x&&previous.y===y)spots.unshift([previous.tx,previous.yy])
      const initial=spots.length
      let extended=false
      for(let i=0;i<=spots.length;i++){
        if(i===initial)moreSpots()
        if(i===spots.length&&group&&!crowded&&!extended){
          // При тесном соседстве ищем резервное место в боковых полях.
          extended=true
          for(const dx of [100,190,280,370])for(const dy of [0,-1,1,-2,2,-3,3,-4,4]){
            spots.push([x-dx,mid+dy*29],[x+dx,mid+dy*29])
          }
        }
        if(i===spots.length)break
        const [cx,yy]=spots[i]
        const tx=clamp(cx,tw/2+8,w-tw/2-8)
        const r=[tx-tw/2-3,yy-size*.67,tx+tw/2+3,yy+size*.67+(sub?15:0)]
        if((crowded&&hud.height&&r[3]>hud.top-6)||r[1]<top+13||r[3]>bottom+24||blocked(r))continue
        if(group&&!hot){
          if(crowded&&(Math.abs(tx-x)>tw/2+58||Math.abs(yy-y)>72))continue
          if(coversPoint(r,crowded&&item.members.length>=12?(w<360?3:1):0))continue
        }
        const ex=clamp(x,r[0]+4,r[2]-4),ey=clamp(y,r[1],r[3])
        if(!group||Math.abs(tx-x)>5||Math.abs(ey-y)>15){
          bg.beginPath();bg.moveTo(x,y);bg.lineTo(ex,ey)
          bg.strokeStyle=hot?'#ffba81':'#93dacba8';bg.lineWidth=.85;bg.stroke()
        }
        badge(name,tx,yy,font,hot?'#ffae6c':group?'#ccf6ec':item.kind?'#f2f6ee':'#aed2cc',max)
        if(sub)badge(sub,tx,yy+size*.64+9,smallFont,hot?'#ffba81':'#a3bbb6')
        captionAnchors.set(item,{x,y,tx,yy})
        occupied.push(r);hitAreas.unshift([r,item]);captionCount++;return
      }
      if(hot){
        const tx=clamp(x,tw/2+8,w-tw/2-8),yy=clamp(y-18,top+26,bottom-7)
        const box=[tx-tw/2,yy-size*.67,tx+tw/2,yy+size*.67]
        for(let i=0;i<uiCount;i++)if(intersects(box,occupied[i],4))return
        badge(name,tx,yy,font,'#ffba81',max)
        occupied.push(box)
        captionCount++
      }
    }
    for(const g of groupList){
      const {x,y}=g.vp
      caption(g,x,y,[x-6,y-6,x+6,y+6])
    }
    for(const {n,box} of frames.concat(labels).sort((a,b)=>Number(b.n===hover)-Number(a.n===hover))){
      caption(n,n.v.x,n.v.y,box)
    }
    canvas.dataset.labels=String(captionCount)
    bg.globalCompositeOperation='source-over'
  }
  function zoomCluster(g){
    if(!g.members.length)return
    choose(index.get(g.id==='rome'?'rome':'culture:'+g.id))
  }
  function confine(){
    const margin=Math.min(.5,.24+.35*Math.max(0,goal-1))
    destination.x=clamp(destination.x,.5-margin,.5+margin)
    destination.y=clamp(destination.y,.5-margin,.5+margin)
  }
  function seek(x){
    if(!selected.overview)return
    if(selected.id!=='atlas'&&(layout().at(x)<0||layout().at(x)>1))choose(index.get('atlas'))
    angle=0;tilt=pi;velocity=0;toggleSpin(false)
    pan.x=destination.x=clamp(layout().at(x),0,1)
    pan.y=destination.y=.5
    request()
  }
  function magnify(f,x,y){
    entrance=0;velocity=0;fly=null
    wheelUntil=performance.now()+135
    clearTimeout(settleTimer);settleTimer=setTimeout(request,155)
    if(!selected.overview){
      const next=clamp(goal*f,.33,2.7)
      if(x!==undefined&&cam.aw){
        const factor=next/goal-1
        destination.x+=((x-cam.cx)/cam.aw+destination.x-pan.x)*factor
        destination.y+=((y-cam.cy)/cam.room+destination.y-pan.y)*factor
      }
      goal=next;if(cam.aw)limitDetail()
      request();return
    }
    if(selected.id!=='atlas'&&goal*f<.71){
      choose(index.get('atlas'))
      return
    }
    const next=clamp(goal*f,selected.id==='atlas'?.84:.71,24)
    if(next===goal)return
    if(selected.id==='atlas'&&next<=1&&f<1){destination.x=destination.y=.5;goal=next;request();return}
    if(bounds&&x!==undefined){
      destination.x+=((x-bounds.x)/bounds.W-.5)*(1/goal-1/next)
      destination.y+=((y-bounds.y)/bounds.H-.5)*(1/goal-1/next)
    }
    goal=next;confine();request()
  }
  // Жест отсчитывается от общей базы, а не от очередности pointermove двух пальцев.
  let basis=null,beforeTap=false,panning=false,multi=false,lastMotion=0
  function rotate(dx,dy){
    entrance=0;angle-=dx;tilt=clamp(tilt+dy,-.74,1.3);request()
  }
  function positions(){
    const [a,b]=pointers.values()
    if(!a)return null
    return b?{x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,
              gap:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))}:
             {x:a.clientX,y:a.clientY,gap:0}
  }
  function rebase(){
    velocity=0
    if(!pointers.size){basis=null;return}
    camera()
    basis={...positions(),zoom,pan:{...pan},cx:cam.cx,cy:cam.cy,angle,tilt}
  }
  function translate(point){
    const {x,y,gap}=point
    const next=basis.zoom*(basis.gap?gap/basis.gap:1)
    goal=zoom=selected.overview?clamp(next,selected.id==='atlas'?.84:.71,24):clamp(next,.33,2.7)
    if(selected.overview&&bounds){
      for(const [key,span] of [['x',bounds.W],['y',bounds.H]]){
        destination[key]=basis.pan[key]+((basis[key]-bounds[key])/span-.5)/basis.zoom
          -((point[key]-bounds[key])/span-.5)/zoom
      }
      confine()
    }else if(!selected.overview){
      // В детали масштабируется луч от оптического центра, панорама задана в долях окна.
      const k=zoom/basis.zoom
      destination.x=basis.pan.x+(basis.cx-x+(basis.x-basis.cx)*k)/cam.aw
      destination.y=basis.pan.y+(basis.cy-y+(basis.y-basis.cy)*k)/cam.room
      limitDetail()
    }
    Object.assign(pan,destination)
    request()
  }
  function limitDetail(){
    for(const [key,length] of [['x',cam.aw],['y',cam.room]]){
      const margin=Math.max(74/length,.4+.49*Math.max(0,goal-1))
      destination[key]=clamp(destination[key],.5-margin,.5+margin)
    }
  }
  function clearPointers(){
    const ids=[...pointers.keys()]
    pointers.clear();basis=null;drag=0;multi=false;velocity=0;beforeTap=false
    for(const id of ids)if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id)
    canvas.style.cursor='grab'
  }
  canvas.onpointerdown=e=>{
    if(!selected||![0,1].includes(e.button))return
    if(e.button===1)e.preventDefault()
    if(!pointers.size){
      beforeTap=auto;multi=false;drag=0
      panning=e.pointerType!=='touch'&&(e.shiftKey||e.button===1)
      goal=zoom;Object.assign(destination,pan)
      fly=null;toggleSpin(false)
    }else{multi=true;drag=10}
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId,e);rebase()
    hover=null;canvas.style.cursor='grabbing'
  }
  canvas.onpointermove=e=>{
    const prev=pointers.get(e.pointerId)
    if(prev){
      pointers.set(e.pointerId,e)
      if(pointers.size>2)return
      const point=positions(),dx=point.x-basis.x,dy=point.y-basis.y
      if(drag<=3&&Math.hypot(dx,dy)<=3)return
      drag=10
      if(e.pointerType==='touch'&&!gestureHintDismissed){
        gestureHintDismissed=true;window.dispatchEvent(new Event('atlasgesture'))
      }
      if(pointers.size===2||panning)translate(point)
      else{
        const touch=e.pointerType==='touch'
        const speed=touch?clamp(2.75/w,.006,.009):.005
        angle=basis.angle-dx*speed
        tilt=clamp(basis.tilt+dy*(touch?speed*.8:.004),-.74,1.30)
        const dt=e.timeStamp-prev.timeStamp
        velocity=still.matches||multi||dt<=0||dt>100?0:
          clamp((prev.clientX-e.clientX)*speed*1000/dt,-1.25,1.25)
        lastMotion=e.timeStamp
        request()
      }
    }else if(e.pointerType==='mouse'){
      const n=hit(e)
      if(n!==hover){hover=n;canvas.style.cursor=n?'pointer':'grab';request()}
    }
  }
  function end(e,cancelled){
    if(!pointers.has(e.pointerId))return
    pointers.delete(e.pointerId)
    if(cancelled||multi||e.timeStamp-lastMotion>65)velocity=0
    if(pointers.size){multi=true;drag=10;rebase();request();return}
    canvas.style.cursor='grab';basis=null
    const tap=!cancelled&&!multi&&!panning&&drag<=3&&selected.overview
    const n=tap&&hit(e)
    if(n){if(beforeTap)auto=true;n.front?reset():n.cluster?zoomCluster(n):choose(n)}
    beforeTap=false;multi=false;drag=0;request()
  }
  canvas.onpointerup=e=>end(e,false)
  canvas.onpointercancel=canvas.onlostpointercapture=e=>end(e,true)
  canvas.onpointerleave=()=>{hover=null;request()}
  canvas.onauxclick=e=>{if(e.button===1)e.preventDefault()}
  window.addEventListener('blur',()=>{clearPointers();request()})
  window.addEventListener('atlaslayout',()=>{fly=null;request()})
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){clearPointers();cancelAnimationFrame(frame);frame=0}
    else{last=0;request()}
  })
  canvas.addEventListener('wheel',e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0012),e.clientX,e.clientY)},{passive:false})
  canvas.onkeydown=e=>{
    const delta={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]}[e.key]
    if(delta){e.preventDefault();rotate(...delta)}
    if(['+','='].includes(e.key))magnify(1.2)
    if(e.key==='-')magnify(1/1.2)
    if(e.key==='0'||e.key==='Home'){e.preventDefault();reset()}
    if(e.key==='Enter'&&selected.overview)choose(selected)
  }
  $('#spin').onclick=()=>toggleSpin(!auto)
  return {remember:id=>store.remember(id),ready:n=>n===selected?pending:null,focus,reset,seek,zoom:magnify,snapshot,request}
}
