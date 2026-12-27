// Чистая компиляция документов в формат автономного клиента. Доступ к сети не нужен.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const base=fileURLToPath(new URL('.',import.meta.url))
const slug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/
const reserved=new Set(['atlas','origins','rome','constructor','prototype'])
const builtins=new Set(('gobekli djoser pyramid karnak ziggurat knossos assyria gate corinth temple '+
 'appian-way fabricius aqueduct caracalla book marcellus colosseum pantheon trajan maxentius '+
 'constantine byzantine dome arch gothic pagoda tower villa').split(' '))
const isText=s=>typeof s==='string'&&s.trim().length>0
const pair=a=>Array.isArray(a)&&a.length===2&&a.every(isText)
const http=s=>isText(s)&&/^https?:\/\//.test(s)&&URL.canParse(s)
function read(file){
 try{return JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))}
 catch(e){throw new Error('Невозможно прочитать '+file+': '+e.message,{cause:e})}
}

function checkGeometry(geometry,id){
 if(geometry===null||geometry==='bob:'+id||builtins.has(geometry))return
 assert(geometry&&typeof geometry==='object'&&Object.keys(geometry).every(k=>['vertices','faces','edges'].includes(k)),
   id+' — ожидается имя готовой модели, сетка без оформления или null')
 const {vertices,faces=[],edges=[]}=geometry
 assert(Array.isArray(vertices)&&vertices.length>=2&&vertices.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)),id+' — вершины')
 assert(Array.isArray(faces)&&Array.isArray(edges)&&faces.length+edges.length>0,id+' — пустая сетка')
 const validIndex=i=>Number.isInteger(i)&&i>=0&&i<vertices.length
 for(const [list,n] of [[faces,3],[edges,2]])for(const row of list){
  assert(Array.isArray(row)&&row.length===n&&new Set(row).size===n&&row.every(validIndex),id+' — неверные индексы сетки')
 }
}

const chapters=read(path.join(base,'chapters.json'))
const chapterIds=new Set(chapters.map(c=>c[0]))
const assigned=new Map(chapters.flatMap(([i,,,,cultures])=>cultures.map(c=>[c,i])))
assert.equal(chapterIds.size,chapters.length,'Повтор раздела')
assert.equal(new Set(chapters.map(c=>c[1])).size,chapters.length,'Повтор адреса раздела')
assert.equal(assigned.size,chapters.reduce((n,c)=>n+c[4].length,0),'Культура закреплена за двумя разделами')
for(const [id,key,ru,en] of chapters)assert(Number.isInteger(id)&&slug.test(key)&&pair([ru,en]),'Проверьте описание раздела')
function checkDocument(d,groups){
 const {id,year,era,culture,geometry,links,wikipedia,photo,plates=[],date}=d
 assert.equal(d.version,1,id+' — неизвестная версия документа')
 assert(slug.test(id)&&!reserved.has(id),id+' — недопустимый идентификатор')
 assert(Number.isSafeInteger(year)&&year!==0,id+' — год без нулевого года')
 if(date)assert(isText(date.ru)&&isText(date.en)&&http(date.source),id+' — датировка без подписи или источника')
 assert(chapterIds.has(era),id+' — неизвестная эпоха')
 assert(Object.hasOwn(groups,culture),id+' — неизвестная группа '+culture)
 if(assigned.has(culture))assert.equal(era,assigned.get(culture),id+' — культура не соответствует разделу')
 checkGeometry(geometry,id)
 assert(http(d.source)&&(!d.secondary||http(d.secondary)),id+' — неверный URL источника')
 assert(Array.isArray(wikipedia)&&isText(wikipedia[0])&&isText(wikipedia[1]),id+' — нужны статьи EN и RU')
 if(photo!=null)assert(photo&&isText(photo.author)&&isText(photo.license)&&http(photo.url)&&/^assets\/photos\/[\w-]+\.(webp|jpe?g)$/.test(photo.file),id+' — проверьте иллюстрацию')
 if(d.shortName!==undefined)assert(pair(d.shortName),id+' — shortName требует подписи RU и EN')
 if(d.detail!==undefined){
  const image=d.detail
  assert(image&&/^assets\/photos\/[\w-]+\.(webp|jpe?g)$/.test(image.file)&&isText(image.author)&&isText(image.license)&&http(image.url),id+' — проверьте detail')
  assert(pair(image.caption),id+' — detail.caption требует подписи RU и EN')
 }
 assert(Array.isArray(plates),id+' — plates должен быть массивом')
 for(const plate of plates)assert(/^assets\/plates\/[a-z0-9_-]+\.(png|webp|jpe?g)$/i.test(plate?.file),id+' — недопустимый путь plates')
 for(const lang of ['ru','en']){
  const article=d[lang]
  for(const field of ['name','example','place','period','region','description','innovation']){
   assert(isText(article?.[field]),id+' — не заполнено '+lang+'.'+field)
  }
  assert(Object.keys(article).every(k=>['name','example','place','period','region','description','innovation','history','structure','legacy'].includes(k)),id+' — неизвестное поле перевода')
 }
 assert(Array.isArray(links),id+' — ожидается массив связей')
 const seen=new Set()
 for(const link of links){
  assert(!seen.has(link.id)&&link.id!==id&&slug.test(link.id),id+' — повтор или некорректная связь '+link.id)
  assert(pair(link.note)&&(!link.source||http(link.source))&&[undefined,'continuity','compare','contact'].includes(link.type),id+' — проверьте связь '+link.id)
  seen.add(link.id)
 }
 if(d.modelScope)assert(pair(d.modelScope),id+' — нужны границы модели RU и EN')
 if(d.architect)assert(pair(d.architect),id+' — нужны подписи автора RU и EN')
 if(d.study){
  const s=d.study
  for(const key of ['garden','decor'])if(s[key])assert(pair(s[key]),id+' — study.'+key)
  for(const [url,label] of Object.entries(s.sourceTitles||{}))assert(http(url)&&pair(label),id+' — подпись источника')
  for(const key of ['architect','date','era','style','type','intro','history','composition','materials','features','impact','fact'])
   assert(pair(s[key]),id+' — study.'+key)
  assert(isText(s.original)&&Array.isArray(s.sources)&&s.sources.length&&s.sources.every(http),id+' — неполный паспорт или источники')
  assert(Array.isArray(s.key)&&s.key.length===2&&s.key.every(k=>Array.isArray(k)&&k.length>=5&&k.length<=7&&k.every(isText)),id+' — требуется 5–7 тезисов')
 }
}

// Аргумент каталога предусмотрен для проверки новых документов до добавления в основной набор.
export function compileCorpus({directory=path.join(base,'objects'),groupsFile=path.join(base,'groups.json')}={}){
 const groups=read(groupsFile)
 for(const [id,names] of Object.entries(groups))assert(slug.test(id)&&pair(names),'Недопустимая группа '+id)
 const docs=new Map()
 for(const file of fs.readdirSync(directory).filter(f=>f.endsWith('.json')).sort()){
  const d=read(path.join(directory,file))
  assert(!docs.has(d.id),'Повтор идентификатора '+d.id)
  assert(file===d.id+'.json',file+' — имя файла должно совпадать с id')
  checkDocument(d,groups)
  docs.set(d.id,d)
 }
 assert(docs.size,'Нет документов объектов')
 const rows=[...docs.values()].sort((a,b)=>a.year-b.year||a.id.localeCompare(b.id,'en'))
 const pairs={},studies={},photos={},details={},plates={},romanIds=[]
 let books
 for(const d of rows){
  for(const link of d.links)assert(docs.has(link.id),d.id+' — отсутствует объект '+link.id)
  pairs[d.id]=d.wikipedia
  if(d.photo)photos[d.id]=d.photo
  if(d.study)studies[d.id]=d.study
  if(d.detail)details[d.id+'-detail']=d.detail
  if(d.plates?.length)plates[d.id]=d.plates
  if(d.era===2)romanIds.push(d.id)
  if(d.books){
   assert(d.id==='vitruvius'&&Array.isArray(d.books.ru)&&Array.isArray(d.books.en),'Книги должны находиться в документе Витрувия')
   books=d.books
  }
 }
 const language=(lang,i)=>rows.map(d=>{
  const {ru,en,photo,detail,wikipedia,study,books,plates,links,version,legacyYear,...common}=d
  return {...common,wiki:d.wiki??wikipedia[0],...d[lang],links:links.map(l=>({...l,note:l.note[i]}))}
 })
 return {chapters,items:language('ru',0),en:{items:language('en',1),books:books?.en??[]},books:books?.ru??[],romanIds,pairs,studies,photos,details,plates,groups}
}
