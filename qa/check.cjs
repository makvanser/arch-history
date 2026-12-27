const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const dir=process.env.ATLAS_QA||__dirname
fs.mkdirSync(dir,{recursive:true})
;(async()=>{
const browser=await chromium.launch({channel:process.env.ATLAS_BROWSER_CHANNEL || undefined,headless:true})
try{
const url=process.argv[2]||require('node:url').pathToFileURL(path.resolve('exports/site/index.html')).href
for(const [key,width,height] of [['desktop',1440,900],['mobile',390,844],['compact',1366,768]]){
 const page=await browser.newPage({viewport:{width,height},hasTouch:key==='mobile',reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>{errors.push(String(e));console.log(e.message)})
 page.on('requestfailed',r=>{if(!/ABORTED/.test(r.failure().errorText))errors.push(r.url())})
 page.setDefaultTimeout(4000)
 await page.goto(url)
 const shot=async name=>{await page.waitForTimeout(400);await page.screenshot({path:path.join(dir,key+name+'.png')})}
 await page.waitForSelector('h1')
 await page.evaluate(()=>document.fonts.ready)
 await shot('')
 const dimensions=await page.evaluate(()=>({topics:archive.items.length,links:archive.edges,engine:document.querySelector('#map').dataset.engine,overflow:document.body.scrollWidth-innerWidth}))
 console.log(key,dimensions)
 assert.equal(dimensions.overflow,0)
 await page.click('.read');await shot('-article')
 await page.click('#article .hero');await page.keyboard.press('Escape')
 await page.click('#article .related')
 await page.click('#search');await page.fill('#library input','готика');await page.keyboard.press('Enter')
 assert(page.url().endsWith('#gothic'))
 await page.click('#list');await page.fill('#library input','___');await page.getByText(/Тем не найдено/).waitFor()
 await page.keyboard.press('Escape')
 await page.click('#wide');await page.click('#plus');await page.click('#minus');await page.click('#reset');await page.click('#wide')
 await page.click('[data-era=contemporary]')
 await page.goBack()
 await page.click('#home')
 const box=await page.locator('#map').boundingBox()
 const x=box.x+box.width/2,y=box.y+box.height*.47
 const state=async()=>require('node:crypto').createHash('sha256').update(await page.locator('#map').screenshot()).digest('hex')
 const first=await state()
 await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+110,y+60,{steps:8});await page.mouse.up()
 await page.waitForTimeout(180)
 assert.notEqual(await state(),first)
 await shot('-turned')
 await page.click('#reset')
 await page.click('#spin');await page.waitForTimeout(340);await page.click('#spin');await page.click('#reset')
 if(await page.evaluate(()=>archive.items.some(x=>x.id==='vitruvius'))){
  await page.click('#search');await page.fill('#library input','Витрувий');await page.click('.entry[data-id=vitruvius]')
  await page.waitForSelector('#books')
  await page.locator('#books').evaluate(el=>el.scrollIntoView())
  await shot('-books')
  await page.fill('#bookSearch','одометр')
  assert.equal(await page.locator('#books .chapter:visible').count(),1)
  await page.fill('#bookSearch','')
  assert.equal(await page.locator('#books details').count(),10)
  await page.locator('#books details:last-of-type summary').click()
 }
 console.log(key,errors)
 assert.deepEqual(errors,[])
 await page.close()
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})