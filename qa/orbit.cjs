const {chromium}=require('playwright'),assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(require('node:path').resolve('exports/site/index.html')).href
;(async()=>{
 const b=await chromium.launch({channel:process.env.ATLAS_BROWSER_CHANNEL || undefined})
 try{
 for(const lang of ['ru','en']){
  const p=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
  p.setDefaultTimeout(3500)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>{
   window.labels={}
   const draw=CanvasRenderingContext2D.prototype.fillText
   CanvasRenderingContext2D.prototype.fillText=function(s,x,y,...args){
    if(this.canvas.id==='map')labels[s]=[x,y]
    return draw.call(this,s,x,y,...args)
   }
  })
  await p.goto(url+'?lang='+lang+'#rome')
  const frame=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
  const state=()=>p.evaluate(()=>({...graph.snapshot(),marker:cursor.value,era:document.querySelector('#eras [aria-pressed=true]')?.dataset.era}))
  async function drag(shift){
   if(shift)await p.keyboard.down('Shift')
   await p.mouse.move(670,420);await p.mouse.down()
   await p.mouse.move(810,465,{steps:6});await p.mouse.up()
   if(shift)await p.keyboard.up('Shift')
   await frame()
  }
  for(const id of ['rome','atlas','culture:egypt','pantheon']){
   await p.goto(url+'?lang='+lang+'#'+id)
   await p.waitForFunction(id=>active.id===id,id)
   for(const scale of [1,2]){
    await p.click('#reset')
    if(scale===2)for(let i=0;i<4;i++)await p.click('#plus')
    await frame()
    const a=await state()
    await drag(false)
    const c=await state()
    assert.notEqual(a.angle,c.angle);assert.deepEqual(a.pan,c.pan)
    await drag(true)
    const d=await state()
    assert.equal(c.angle,d.angle);assert.equal(c.tilt,d.tilt)
    assert.notEqual(c.pan.x,d.pan.x);assert.notEqual(c.pan.y,d.pan.y)
    if(id!=='pantheon')assert(c.marker!==d.marker||c.era!==d.era)
   }
  }
  for(const id of ['rome','egypt','greece']){
   await p.goto(url+'?lang='+lang+'#rome')
   await p.waitForFunction(()=>active.id==='rome')
   await p.evaluate(()=>window.labels={})
   await p.mouse.move(700,400);await p.mouse.wheel(0,650)
   await p.waitForFunction(()=>active.id==='atlas')
   await frame()
   const point=await p.evaluate(id=>labels[archive.groups[id][+english]],id)
   assert(point,id)
   await p.mouse.click(...point)
   await p.waitForFunction(id=>active.id===id,id==='rome'?id:'culture:'+id)
   await frame()
   assert.equal(await p.getAttribute('#map','data-level'),'models')
  }
  const ticks=await p.locator('#timeCursor').boundingBox()
  await p.mouse.click(ticks.x+ticks.width*.72,ticks.y+8);await frame()
  assert(Math.abs(Number((await state()).marker)-4900*.72)<15)
  assert.deepEqual(errors,[])
  console.log(lang,'orbit, pan, global zoom, group names and time cursor OK')
  await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
