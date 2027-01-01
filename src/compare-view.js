// Обе камеры работают в долях окна. Масштаб 1 означает вписанный силуэт,
// а не одинаковое число метров на пиксель.
function comparisonViews(slots,linked){
  const stages=Array.from(slots)
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
  const home=()=>({angle:0,tilt:.31,zoom:1,x:0,y:0})
  const views=stages.map(()=>({camera:home(),model:null,gpu:null,surface:null,glow:null}))
  const gestures=stages.map(()=>({points:new Map(),start:null}))
  const events=new AbortController()
  const origin=[0,0,0]
  let frame=0,closed=false,last=0

  function fit(view){
    const {model,camera}=view
    const {angle,tilt}=camera
    const projection={ca:Math.cos(angle),sa:Math.sin(angle),cp:Math.cos(tilt),sp:Math.sin(tilt),f:1250}
    const box=view.gpu.outline(model.kind,model.angle,model.size,projection)
    const width=box.right-box.left,height=box.bottom-box.top
    if(!Number.isFinite(width+height)||Math.max(width,height)<=0)throw Error('Invalid model bounds')
    return {projection,box,width,height}
  }

  function paint(view){
    if(!view.model||!view.gpu)return
    const stage=stages[views.indexOf(view)]
    const w=stage.clientWidth,h=stage.clientHeight
    if(!w||!h)return
    const dpr=clamp(window.devicePixelRatio||1,1,2)
    for(const [canvas,ratio] of [[view.surface,dpr],[view.glow,.35]]){
      const width=Math.max(1,Math.round(w*ratio)),height=Math.max(1,Math.round(h*ratio))
      if(canvas.width!==width)canvas.width=width
      if(canvas.height!==height)canvas.height=height
    }
    const {projection,box,width,height}=fit(view)
    const {x,y,zoom}=view.camera
    const scale=.80*zoom*Math.min(w/width,h/height)
    const cx=w*(.5+x)-(box.left+box.right)*scale*.5
    const cy=h*(.5+y)-(box.top+box.bottom)*scale*.5
    view.gpu.render({...projection,w,h,dpr,cx,cy,center:origin,f:1250*scale},[view.model],0)
  }

  function request(){
    if(closed||frame)return
    frame=requestAnimationFrame(()=>{
      frame=0
      for(const view of views){
        try{paint(view)}
        catch(error){
          const i=views.indexOf(view)
          clear(i)
          stages[i].dispatchEvent(new CustomEvent('cmp-render-error',{detail:error}))
        }
      }
    })
  }

  function init(i){
    const view=views[i]
    if(view.gpu)return
    const surface=document.createElement('canvas'),glow=document.createElement('canvas')
    surface.className='cmp-surface'
    glow.className='cmp-glow'
    for(const c of [surface,glow])c.setAttribute('aria-hidden','true')
    view.surface=surface;view.glow=glow
    view.gpu=makeProjector(surface,glow)
    if(!view.gpu||surface.getContext('webgl').isContextLost())throw Error('WebGL unavailable')
    surface.addEventListener('webglcontextlost',()=>{
      if(closed||view.surface!==surface)return
      const index=views.indexOf(view)
      clear(index)
      dispose(view)
      stages[index].dispatchEvent(new CustomEvent('cmp-render-error',{detail:Error('WebGL context lost')}))
    },{signal:events.signal})
    stages[i].append(surface,glow)
  }

  function dispose(view){
    const surface=view.surface
    if(!surface)return
    view.surface=null
    view.gpu=null
    surface.getContext('webgl')?.getExtension('WEBGL_lose_context')?.loseContext()
    surface.remove();view.glow.remove()
    view.glow=null
  }

  function cancel(i){
    const {points}=gestures[i],stage=stages[i]
    const ids=[...points.keys()]
    points.clear()
    gestures[i].start=null
    for(const id of ids)if(stage.hasPointerCapture(id))stage.releasePointerCapture(id)
  }

  function clear(i){
    cancel(i)
    const view=views[i]
    if(view.model)view.gpu?.release(view.model.kind)
    view.model=null
    if(!linked)view.camera=home()
    if(view.surface){
      view.surface.width=1
      view.glow.width=1
    }
  }

  function set(i,node,kind){
    if(closed)throw Error('Comparison closed')
    if(!kind)throw Error('Missing geometry')
    const view=views[i]
    if(view.model)clear(i)
    try{
      init(i)
      view.model={kind,angle:node.angle??0,size:kind==='pantheon'?165:140,at:origin,
        tint:[.52,.97,.94],light:node.id==='structuralism'?.56:node.id==='modular'?.49:1.03}
      // Загружаем буфер синхронно даже при пока скрытом окне.
      if(stages[i].clientWidth&&stages[i].clientHeight)paint(view)
      else fit(view)
    }catch(error){
      clear(i);dispose(view)
      throw error
    }
  }

  function update(i,camera){
    last=i
    views[i].camera=camera
    if(linked)views[1-i].camera={...camera}
    request()
  }

  function reset(i){
    if(i==null||linked){
      cancel(0);cancel(1)
      views[0].camera=home();views[1].camera=home()
      request()
    }else{
      cancel(i);update(i,home())
    }
  }

  function link(flag){
    cancel(0);cancel(1)
    linked=!!flag
    if(linked)update(last,views[last].camera)
  }

  function swap(){
    cancel(0);cancel(1)
    views.reverse()
    last=1-last
    // Перенос контекста вместе с его canvas сохраняет буфер уже загруженной сетки.
    views.forEach((view,i)=>{if(view.surface)stages[i].append(view.surface,view.glow)})
    request()
  }

  function snapshot(){return views.map(v=>({...v.camera}))}
  function restore(pair){
    if(!Array.isArray(pair)||pair.length!==2)return
    views.forEach((v,i)=>{
      cancel(i)
      const c=home()
      for(const key in c)if(Number.isFinite(pair[i]?.[key]))c[key]=pair[i][key]
      c.tilt=clamp(c.tilt,-1.4,1.5)
      c.zoom=clamp(c.zoom,.35,5)
      c.x=clamp(c.x,-c.zoom*.5,c.zoom*.5)
      c.y=clamp(c.y,-c.zoom*.5,c.zoom*.5)
      v.camera=c
    })
    if(linked)views[1].camera={...views[0].camera}
    request()
  }

  function point(i){
    const [a,b]=gestures[i].points.values()
    if(!a)return null
    return b?{x:(a.x+b.x)*.5,y:(a.y+b.y)*.5,gap:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y))}:a
  }
  function rebase(i){
    const p=point(i)
    gestures[i].start=p&&{...p,camera:views[i].camera}
  }
  function orbit(i,c,angle,tilt){
    update(i,{...c,angle:c.angle+angle,tilt:clamp(c.tilt+tilt,-1.4,1.5)})
  }
  function transform(i,c,from,to,factor){
    const {width,height}=stages[i].getBoundingClientRect()
    if(!width||!height)return
    const zoom=clamp(c.zoom*factor,.35,5),k=zoom/c.zoom
    const x=to.x/width-.5-(from.x/width-.5-c.x)*k
    const y=to.y/height-.5-(from.y/height-.5-c.y)*k
    update(i,{...c,zoom,x:clamp(x,-zoom*.5,zoom*.5),y:clamp(y,-zoom*.5,zoom*.5)})
  }

  const resize=new ResizeObserver(request)
  stages.forEach((stage,i)=>{
    resize.observe(stage)
    const listen=(name,handler)=>stage.addEventListener(name,handler,{signal:events.signal,passive:false})
    const {points}=gestures[i]
    const local=e=>{
      const r=stage.getBoundingClientRect()
      return {x:e.clientX-r.left,y:e.clientY-r.top}
    }
    listen('pointerdown',e=>{
      if(!views[i].model||![0,1].includes(e.button)||points.size>=2)return
      e.preventDefault()
      if(linked)cancel(1-i)
      stage.focus({preventScroll:true})
      stage.setPointerCapture(e.pointerId)
      points.set(e.pointerId,{...local(e),pan:e.pointerType!=='touch'&&(e.shiftKey||e.button===1)})
      rebase(i)
    })
    listen('pointermove',e=>{
      if(!points.has(e.pointerId))return
      Object.assign(points.get(e.pointerId),local(e))
      const base=gestures[i].start,p=point(i)
      if(base.gap||base.pan)transform(i,base.camera,base,p,base.gap?p.gap/base.gap:1)
      else{
        const speed=e.pointerType==='touch'?.009:.006
        orbit(i,base.camera,(base.x-p.x)*speed,(p.y-base.y)*speed)
      }
    })
    const end=e=>{if(points.delete(e.pointerId))rebase(i)}
    for(const name of ['pointerup','pointercancel','lostpointercapture'])listen(name,end)
    listen('wheel',e=>{
      if(!views[i].model)return
      e.preventDefault()
      const p=local(e),unit=e.deltaMode===1?16:e.deltaMode===2?stage.clientHeight:1
      transform(i,views[i].camera,p,p,Math.exp(-clamp(e.deltaY*unit,-300,300)*.0017))
      rebase(i)
    })
    listen('keydown',e=>{
      if(!views[i].model||e.ctrlKey||e.metaKey||e.altKey)return
      const c=views[i].camera
      const dx=Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft')
      const dy=Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp')
      const center={x:stage.clientWidth/2,y:stage.clientHeight/2}
      if(dx||dy){
        if(e.shiftKey)transform(i,c,center,{x:center.x+dx*20,y:center.y+dy*20},1)
        else orbit(i,c,dx*.12,dy*.1)
      }else if(['+','=','-','_'].includes(e.key)){
        transform(i,c,center,center,'+='.includes(e.key)?1.16:1/1.16)
      }else if(e.key==='0'||e.key==='Home')reset(i)
      else return
      e.preventDefault()
      e.stopPropagation()
      rebase(i)
    })
  })
  window.addEventListener('blur',()=>{cancel(0);cancel(1)},{signal:events.signal})
  function destroy(){
    if(closed)return
    closed=true
    resize.disconnect();events.abort()
    if(frame)cancelAnimationFrame(frame)
    views.forEach((view,i)=>{clear(i);dispose(view)})
  }
  return {set,clear,link,reset,swap,snapshot,restore,destroy}
}
