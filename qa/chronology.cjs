// Независимая сборка с дополнительным документом. Ничего не пишем в рабочий каталог статей.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {chromium}=require('playwright'),{pathToFileURL}=require('node:url'),{execFileSync}=require('node:child_process')
;(async()=>{
 const root=fs.mkdtempSync(path.resolve('qa/chronology/run-'))
 const to=f=>path.join(root,f)
 let b
 try{
  for(const f of ['src','docs/inspection.md','docs/inspection.review.json','qa/inspect.cjs'])fs.cpSync(f,to(f),{recursive:true})
  for(const dir of ['assets/fonts','assets/photos','assets/plates','assets/models']){
   if(!fs.existsSync(dir))continue
   fs.mkdirSync(to(dir),{recursive:true})
   for(const e of fs.readdirSync(dir,{withFileTypes:true}))if(e.isFile())fs.linkSync(dir+'/'+e.name,to(dir+'/'+e.name))
  }
  const d=require('../src/objects/constantine.json')
  d.id='insertion-check';d.ru.name='Проверка добавления';d.en.name='Insertion check'
  delete d.detail;delete d.study;delete d.shortName
  const size=fs.readdirSync('src/objects').filter(f=>f.endsWith('.json')).length
  fs.writeFileSync(to('src/objects/'+d.id+'.json'),JSON.stringify(d))
  execFileSync(process.execPath,['src/build.mjs'],{cwd:root})
  b=await chromium.launch({channel:process.env.ATLAS_BROWSER_CHANNEL || undefined})
  const p=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
  p.setDefaultTimeout(5000)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const level=l=>p.waitForSelector('#map[data-level="'+l+'"]')
  for(const lang of ['ru','en']){
   await p.goto(pathToFileURL(to('exports/site/index.html')).href+'?lang='+lang+'#atlas')
   await level('cultures')
   assert.deepEqual(await p.evaluate(id=>{
    const o=index.get(id),a=index.get('constantine')
    return [items.length,o.anchor[0]===a.anchor[0],o.v.x===a.v.x,o.v.y!==a.v.y,o.kind,o.group,index.get('colosseum').near.has(o)]
   },d.id),[size+1,true,true,true,d.geometry,'rome',true])
   for(let i=0;i<2;i++)await p.click('#minus')
   await level('cultures')
   for(let i=0;i<3;i++)await p.click('#plus')
   await level('objects')
   for(let i=0;i<3;i++)await p.click('#plus')
   await level('models')
   await p.keyboard.down("Shift");await p.mouse.move(720,410);await p.mouse.down();await p.mouse.move(810,440,{steps:5});await p.mouse.up();await p.keyboard.up("Shift")
   await p.waitForTimeout(100)
   const before=await p.evaluate(()=>graph.snapshot())
   assert.notEqual(before.pan.x,.5)
   await p.click('#search')
   await p.locator('#library input').first().fill(d[lang].name)
   await p.click('#results [data-id="'+d.id+'"]')
   await p.waitForSelector('#article[open]')
   assert((await p.innerText('#article')).toLowerCase().includes(d[lang].name.toLowerCase()))
   assert(await p.locator('#article [data-id="colosseum"]').count())
   await p.waitForFunction(()=>document.querySelector('#article img')?.naturalWidth>0)
   await p.keyboard.press('Escape')
   await level('models')
   assert.deepEqual(await p.evaluate(()=>graph.snapshot()),before)
   console.log(lang,size+1,'OK')
  }
  assert.deepEqual(errors,[])
 }finally{
  if(b)await b.close()
  if(path.dirname(root)===path.resolve('qa/chronology')&&path.basename(root).startsWith('run-'))fs.rmSync(root,{recursive:true})
 }
})().catch(e=>{console.error(e);process.exitCode=1})
