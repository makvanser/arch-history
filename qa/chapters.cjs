const {chromium}=require('playwright'),assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(require('node:path').resolve('exports/site/index.html')).href
;(async()=>{
 const b=await chromium.launch({channel:process.env.ATLAS_BROWSER_CHANNEL || undefined})
 try{
  for(const [lang,width,height] of [['ru',1440,900],['en',390,844]]){
   const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'})
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   await p.goto(url+'?lang='+lang+'#atlas')
   p.setDefaultTimeout(4500)
   const result=await p.evaluate(()=>{
    const seen=[],failures=[]
    for(const c of chapters){
     const page=index.get(chapterView(c.id))
     const ids=page.parts.flatMap(([,part])=>part)
     const layout=chronologyLayout(items,page.id,archive.groups)
     const expected=items.filter(n=>n.era===c.id).map(n=>n.id)
     if(!expected.length||ids.length!==expected.length||expected.some(id=>!ids.includes(id)))failures.push(c.key)
     filter=c.id;results()
     const filtered=Array.from(document.querySelectorAll('#results .entry'),e=>e.dataset.id)
     if(filtered.join()!==expected.join()||layout.entries.map(n=>n.id).join()!==expected.join())failures.push(c.name)
     seen.push(...ids)
    }
    const cultures={}
    for(const id of [0,1,2,9,11])cultures[id]=[...new Set(items.filter(n=>n.era===id).map(n=>n.culture))]
    return {seen:new Set(seen).size,total:items.length,failures,cultures,ordered:items.every((x,i)=>!i||items[i-1].year<=x.year)}
   })
   assert.equal(result.seen,result.total);assert(result.ordered)
   assert.deepEqual(result.failures,[])
   assert.deepEqual(result.cultures,{0:['prehistoric'],1:['greece'],2:['rome'],9:['egypt'],11:['aegean']})
   for(const key of ['egypt','aegean','greece','rome']){
    await p.click('[data-era="'+key+'"]')
    await p.waitForFunction(k=>active.id===(k==='rome'?k:'chapter:'+k),key)
    await p.waitForTimeout(180)
    if(key==='greece')await p.screenshot({path:'qa/chronology/'+width+'-greece.png'})
    await p.click('.read')
    const ids=await p.locator('#article .related').evaluateAll(rows=>rows.map(row=>row.dataset.id))
    assert.deepEqual(ids,await p.evaluate(k=>items.filter(n=>n.culture===k).map(n=>n.id),key))
    await p.keyboard.press('Escape')
   }
   assert.deepEqual(errors,[])
   console.log(lang,result.total,'objects in chronological order, chapters and navigation OK')
   await p.close()
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
