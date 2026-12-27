// Обход графа в браузере. Запуск после сборки, URL можно передать первым аргументом.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
const fs=require('node:fs')
;(async()=>{
 const docs=fs.readdirSync(resolve(__dirname,'../src/objects')).filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync(resolve(__dirname,'../src/objects',f),'utf8')))
 const edges=new Set(docs.flatMap(d=>d.links.map(link=>[d.id,link.id].sort().join('/'))))
 const expected={topics:docs.length,decoded:new Set(docs.map(d=>d.photo.file)).size,edges:edges.size,books:10,chapters:95}
 assert(expected.topics>=184&&expected.decoded>=184&&expected.edges>=282)
 const browser=await chromium.launch({channel:process.env.ATLAS_BROWSER_CHANNEL || undefined})
 const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())})
 const base=process.argv[2]||pathToFileURL(resolve('exports/site/index.html')).href
 try{
  for(const lang of ['ru','en']){
  await page.goto(base+'?lang='+lang+'#vitruvius/10',{waitUntil:'domcontentloaded'})
  await page.waitForSelector('#book-10[open]',{timeout:12000})
  await page.keyboard.press('Escape')
  const stats=await page.evaluate(async()=>{
   const decoded=new Set()
   const step=()=>new Promise(requestAnimationFrame)
   for(const x of items){
    select(x)
    if(!document.querySelector('#article.inspection[open]'))throw Error('inspection '+x.id)
    const photo=document.querySelector('#article .hero img')
    await photo.decode()
    decoded.add(photo.src)
    await step()
    if(!document.querySelector('#article h1').textContent.trim())throw Error(x.id)
    if(document.querySelectorAll('#article .wikiLinks a').length!==2)throw Error('wiki '+x.id)
    if(english&&/[а-яё]/i.test(document.querySelector('#article .story').innerText.split('Image ·')[0]))throw Error('Language leak '+x.id)
    if(document.querySelectorAll('.related').length!==x.near.size)throw Error('links '+x.id)
    if(!document.querySelector('#article .credits a'))throw Error('credit '+x.id)
    if(archive.studies[x.id]&&document.querySelectorAll('#article .chapterBlock').length!==7)throw Error(x.id)
   }
   return {topics:archive.items.length,decoded:decoded.size,edges:archive.edges,books:archive.books.length,chapters:archive.books.reduce((a,b)=>a+b.chapters.length-1,0)}
  })
  console.log(base,lang,stats,errors)
  assert.deepEqual(stats,expected)
  assert.deepEqual(await page.evaluate(()=>items.map(x=>[x.id,x.year,x.culture,x.anchor[0]]).sort()),
   await page.evaluate(rows=>rows.map(([id,year,culture])=>[id,year,culture,timeX(year)]).sort(),docs.map(d=>[d.id,d.year,d.culture])))
  assert.deepEqual(errors,[])
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
