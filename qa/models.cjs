// Проверка настоящего канала WebGL и атлас миниатюр, без текста и фотографий из статей.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
const url=process.argv[2]||require('node:url').pathToFileURL(require('node:path').resolve('exports/site/index.html')).href
const ids=require('../src/bob/ids.json')
;(async()=>{
 const browser=await chromium.launch({channel:process.env.ATLAS_BROWSER_CHANNEL || undefined})
 try{
 const p=await browser.newPage({viewport:{width:1240,height:760},reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 await p.addInitScript(()=>{
  const get=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(k,opts){return get.call(this,k,k==='webgl'?{...opts,preserveDrawingBuffer:true}:opts)}
 })
 await p.goto(url+'?lang=ru#etruscan',{waitUntil:'load'})
 await p.waitForSelector('#map[data-engine="webgl"]',{timeout:10000})
 const stats=await p.evaluate(()=>({items:items.length,models:items.filter(x=>x.kind).length,bob:Object.keys(bobMeshes).length}))
 console.log(stats)
 const checks=process.env.PARTIAL?ids.filter(id=>fs.existsSync('assets/models/'+id+'.mesh')):ids
 if(!process.env.PARTIAL){assert.equal(stats.items,stats.models);assert.equal(stats.bob,ids.length)}
 const hashes=new Set(),bad=[]
 for(let i=0;i<checks.length;i+=30){
  const rows=await p.evaluate(async subset=>{
    const src=document.querySelector('#objects'),gl=src.getContext('webgl')
    const c=document.createElement('canvas');c.width=1200;c.height=800
    const ctx=c.getContext('2d',{willReadFrequently:true})
    ctx.fillStyle='#071314';ctx.fillRect(0,0,c.width,c.height)
    const invalid=[],signatures=[]
    for(const [j,id] of subset.entries()){
      const n=index.get(id)
      select(n,false)
      await new Promise(requestAnimationFrame)
      const x=j%6*200,y=Math.floor(j/6)*160
      ctx.drawImage(src,0,0,src.width*.55,src.height,x,y,200,155)
      const bytes=ctx.getImageData(x,y,200,155).data
      let hash=0,pixels=0
      for(let k=1;k<bytes.length;k+=4){
       if(bytes[k]>50)pixels++
       hash=(Math.imul(hash,31)+bytes[k])>>>0
      }
      signatures.push(hash)
      if(pixels<50||gl.getError()!==gl.NO_ERROR||!document.querySelector('#article img')||!document.querySelector('#article').textContent.includes('Схематическая реконструкция'))invalid.push([id,pixels])
      ctx.fillStyle='#fff';ctx.font='12px monospace';ctx.fillText(id,x+10,y+153)
    }
    return {invalid,signatures,preview:c.toDataURL('image/jpeg',.88)}
  },checks.slice(i,i+30))
  rows.signatures.forEach(h=>hashes.add(h));bad.push(...rows.invalid)
  fs.writeFileSync('qa/bob/contact-'+i+'.jpg',Buffer.from(rows.preview.split(',')[1],'base64'))
  console.log(i,rows.invalid)
 }
 assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);assert.equal(hashes.size,checks.length)
 console.log(hashes.size,'distinct visible models')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
