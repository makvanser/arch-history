const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
;(async()=>{
 const url=process.argv[2]||pathToFileURL(resolve('exports/site/index.html')).href
 for (const fallback of [false,true]){
  const browser=await chromium.launch({channel:process.env.ATLAS_BROWSER_CHANNEL || undefined,args:fallback?['--disable-webgl']:[]})
  try{
   const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'no-preference'})
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   await p.goto(url)
   await p.waitForSelector('#map[data-engine]')
   const engine=await p.locator('#map').getAttribute('data-engine')
   if(fallback)assert.equal(engine,'canvas')
   await p.waitForTimeout(900)
   await p.tap('#later')
   await p.waitForTimeout(700)
   assert((await p.locator('#eras').evaluate(e=>e.scrollLeft))>0)
   await p.tap('#earlier');await p.waitForTimeout(700)
   assert((await p.locator('#eras').evaluate(e=>e.scrollLeft))<2)
   await p.tap('#reset')
   await p.waitForTimeout(300)
   const tapNode=async id=>{
    const xy=await p.evaluate(id=>{const {x,y}=index.get(id).v;return [x,y]},id)
    await p.touchscreen.tap(...xy)
   }
   await tapNode('neolithic')
   await p.waitForURL(/#neolithic$/,{timeout:4000})
   await p.tap('[data-era=rome]')
   await p.waitForTimeout(500)
   await tapNode('vitruvius')
   await p.waitForURL(/#vitruvius$/,{timeout:4000})
   await p.waitForTimeout(1000)
   await p.waitForSelector('#books')
   await p.tap('#article .close')
   await p.goto(url+'#concrete')
   await p.waitForTimeout(1200)
   assert.equal(await p.locator('#article h1').textContent(),'Римский бетон')
   assert.deepEqual(errors,[])
   console.log(engine,'touch timeline, graph navigation, articles OK')
  }finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1})
