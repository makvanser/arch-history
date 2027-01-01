import {createHash} from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const read = f=>fs.readFileSync('src/'+f,'utf8').replace(/^\uFEFF/,'')
import {compileCorpus} from './corpus.mjs'
import {checkInspection} from './review.mjs'
checkInspection()
const {chapters,items,en,romanIds,pairs,studies,photos,details,groups,plates,books}=compileCorpus()
assert.equal(books.length,10)
assert.equal(en.books.length,books.length)
assert.equal(items.length,en.items.length)
for(const [i,x] of items.entries()){
  const y=en.items[i]
  for(const key of ['id','year','wiki','source'])assert.equal(y[key],x[key],x.id+' '+key)
  for(const key of ['name','period','description','region','innovation','place','example'])assert(y[key]?.trim()&&!/[а-яё]/i.test(y[key]),x.id+' '+key)
  assert.equal(x.links.length,y.links.length)
  for(const [j,link] of x.links.entries()){
    const dest=y.links[j]
    assert(dest.note?.trim()&&!/[а-яё]/i.test(dest.note),y.id)
    for(const key of ['id','source','type'])assert.equal(dest[key],link[key],y.id+' '+link.id+' '+key)
  }
}
for(const [i,b] of en.books.entries()){
  assert(b.num===books[i].num&&b.title&&b.summary&&b.source===books[i].source)
  assert.equal(b.chapters.length,books[i].chapters.length)
  assert(!/[а-яё]/i.test(JSON.stringify(b)))
  for(const [j,c] of b.chapters.entries())assert(c.title&&c.text&&c.num===j)
}
for(const [i,b] of books.entries()){
  assert.equal(b.num,i+1);assert(b.source.startsWith('https://')&&b.title&&b.summary)
  for(const [j,ch] of b.chapters.entries())assert(ch.num===j&&ch.title&&ch.text,'Проверить книгу '+b.num+' главу '+j)
}
const ids=new Set(items.map(x=>x.id))
assert.equal(ids.size,items.length)
const graph=new Map(items.map(x=>[x.id,new Set()]))
let edges=0
for(const x of items){
  assert(/^[a-z0-9-]+$/.test(x.id) && Number.isFinite(x.year))
  for(const k of ['name','period','description','region','innovation','place','example','source','wiki'])
    assert(typeof x[k]==='string' && x[k].trim(), x.id+' '+k)
  assert(/^https?:\/\//.test(x.source), x.id)
  for(const l of x.links){
    assert(ids.has(l.id)&&l.id!==x.id&&l.note,x.id+' -> '+l.id)
    if(!graph.get(l.id).has(x.id)) edges++
    graph.get(l.id).add(x.id)
    graph.get(x.id).add(l.id)
  }
  const p=photos[x.id]
  if(p)assert(p.url && p.author && p.license && /^assets\/photos\/[\w-]+\.(webp|jpe?g)$/.test(p.file),x.id)
}
const seen=new Set(['neolithic'])
for(const id of seen) for(const dest of graph.get(id))seen.add(dest)
if(seen.size!==items.length)console.warn('Отдельные ветви вне сети Гёбекли-Тепе', [...ids].filter(i=>!seen.has(i)))
const out='exports/site/'
fs.mkdirSync(out+'assets/photos',{recursive:true})
fs.mkdirSync(out+'assets/fonts',{recursive:true})
const copy=file=>{
  const dest=out+file
  assert(fs.statSync(file).size>0,file)
  if(fs.existsSync(dest) && fs.statSync(file).ino===fs.statSync(dest).ino)return
  if(fs.existsSync(dest))fs.unlinkSync(dest)
  try{fs.linkSync(file,dest)}catch{fs.copyFileSync(file,dest)}
}
for(const file of fs.readdirSync('assets/fonts'))copy('assets/fonts/'+file)
for(const p of Object.values(photos).filter(Boolean)) copy(p.file)
for(const name of ['style.css','column.svg','support.html'])fs.copyFileSync('src/'+name,out+name)
const save=(name,text)=>fs.writeFileSync(path.join(out,name),text)
save('style.css',read('style.css')+'\n'+read('inspection.css')+'\n'+read('comparison.css'))
save('index.html',read('index.html').replace('type="module" ',''))
for(const plate of Object.values(plates).flat()){
  assert(/^assets\/plates\/[a-z0-9_-]+\.(png|webp|jpg|jpeg)$/i.test(plate.file))
  fs.mkdirSync(out+'assets/plates',{recursive:true})
  copy(plate.file)
}
for(const image of Object.values(details))copy(image.file)
for(const [id,s] of Object.entries(studies)){
 assert(ids.has(id)&&s.original&&s.sources.length>=1,id)
 for(const i of [0,1]){
  for(const k of ['architect','date','era','style','type','intro','history','composition','materials','features','impact','fact'])
   assert(s[k]?.[i]?.trim(),id+' '+k)
  assert(s.key[i].length>=5&&s.key[i].length<=7,id)
  const count=['intro','history','composition','materials','features','impact'].map(k=>s[k][i]).join(' ').split(/\s+/).length
  console.log(id,i?'EN':'RU',count)
  assert(count>=290&&count<=510,id)
 }
}
// Общая для обоих языков упакованная геометрия работает и с file://.
const manifest={}
const hash=data=>createHash('sha256').update(data).digest('hex')
fs.mkdirSync(out+'payload',{recursive:true})
function payload(id,type,value){
 const body='atlasPayload('+JSON.stringify([id,value])+');'
 const sha256=hash(body),file='payload/'+id+'.'+sha256.slice(0,16)+'.js'
 assert(!Object.hasOwn(manifest,id)&&Buffer.byteLength(body)<100*1024**2,id)
 save(file,body)
 assert.equal(hash(fs.readFileSync(out+file)),sha256,id)
 manifest[id]={type,file,sha256,bytes:Buffer.byteLength(body)}
}
const landmarks=JSON.parse(fs.readFileSync('src/bob/landmarks.json','utf8'))
for(const [i,item] of items.entries()){
 const {id,geometry}=item
 const translation=en.items[i]
 assert.equal(JSON.stringify(translation.geometry),JSON.stringify(geometry),id)
 if(geometry&&typeof geometry==='object'){
   assert(geometry.vertices.length&&geometry.faces.length,id)
   payload(id,'mesh',geometry)
   item.geometry=translation.geometry='mesh:'+id
   continue
 }
 if(geometry!=='bob:'+id && landmarks[id]!==geometry)continue
 const bytes=fs.readFileSync('assets/models/'+id+'.mesh')
 const vertices=bytes.readUInt16LE(0),faces=bytes.readUInt16LE(2)
 assert(vertices>=4&&vertices<32768&&faces>=4&&bytes.length===4+6*(vertices+faces),id+' — неверный размер модели')
 for(let i=4+6*vertices;i<bytes.length;i+=2)assert((bytes.readUInt16LE(i)&32767)<vertices,id+' — индекс вершины')
 payload(id,landmarks[id]?'named':'bob',bytes.toString('base64'))
}
for(const {geometry,id} of items){
 if(geometry?.startsWith('mesh:')||geometry?.startsWith('bob:')||landmarks[id]===geometry)assert(manifest[id],id)
}
save('models.js','const modelManifest='+JSON.stringify(manifest)+';')
console.log('Payloads',Object.keys(manifest).length)
save('data.js','const archive='+JSON.stringify({chapters,items,photos,edges,books,romanIds,en,pairs,studies,details,groups,plates})+';')
// Данные сравнения не заменяют карточки корпуса и не задают масштаб сеток.
const comparisonData=JSON.parse(read('comparison-data.json'))
for(const [id,entry] of Object.entries(comparisonData)){
  assert(items.some(n=>n.id===id),id)
  const bilingual=v=>assert(Array.isArray(v)&&v.length===2&&v.every(s=>typeof s==='string'&&s.trim())&&/[а-яё]/i.test(v[0])&&!/[а-яё]/i.test(v[1]),id)
  for(const [url,...names] of entry.sources){
    assert(new URL(url).protocol==='https:',id)
    bilingual(names)
  }
  for(const [name,value,unit,source,op] of entry.dimensions||[]){
    bilingual(name)
    assert(Number.isFinite(value)&&value>0&&['m','m²'].includes(unit),id)
    assert(Number.isInteger(source)&&entry.sources[source]&&[undefined,'>'].includes(op),id)
  }
  for(const [key,val] of Object.entries(entry))if(!['sources','dimensions'].includes(key))bilingual(val)
}
save('app.js','const comparisonData='+JSON.stringify(comparisonData)+';\n'+['i18n.js','pantheon.js','monuments.js','ancient.js','colosseum.js','roman-models.js','hologram.js','payload.js','chronology.js','graph.js','inspection.js','compare-view.js','comparison.js','catalog.js'].map(f=>read(f).replace('export function','function')).join('\n')+'\n'+read('app.js').replace(/^import .*$/m,''))
save('.nojekyll','')
console.log({topics:items.length,edges,photos:Object.values(photos).filter(Boolean).length,missing:items.filter(x=>!photos[x.id]).map(x=>x.id)})