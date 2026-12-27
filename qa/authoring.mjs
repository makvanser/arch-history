import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {compileCorpus} from '../src/corpus.mjs'

// Проверяем копию шаблона в отдельном каталоге, не изменяя документы редакторов.
const template=JSON.parse(fs.readFileSync(new URL('../docs/object-template.json',import.meta.url),'utf8'))
const directory=fs.mkdtempSync(path.join(os.tmpdir(),'arch-author-'))
const compile=()=>compileCorpus({directory})
const write=d=>fs.writeFileSync(path.join(directory,d.id+'.json'),JSON.stringify(d))
try{
 const source=JSON.parse(fs.readFileSync(new URL('../src/objects/colosseum.json',import.meta.url),'utf8'))
 source.links=[]
 delete source.detail
 write(source)
 const sample={...template,id:'test-record',detail:{...template.photo,caption:template.shortName}}
 write(sample)
 const result=compile()
 assert.equal(result.items.length,2)
 assert.equal(result.items.find(x=>x.id===sample.id).links[0].note,sample.links[0].note[0])
 assert.equal(result.en.items.find(x=>x.id===sample.id).links[0].note,sample.links[0].note[1])
 assert.deepEqual(result.details['test-record-detail'],sample.detail)
 write({...sample,era:1})
 assert.throws(compile,/культура не соответствует разделу/)
 for(const photo of [undefined,null]){
  write({...sample,detail:undefined,photo})
  assert(!Object.hasOwn(compile().photos,sample.id))
 }
 for(const [change,expected] of [
  [{shortName:['Текст']},/shortName/],
  [{detail:template.photo},/detail.caption/],
  [{detail:{...sample.detail,file:'../image.jpg'}},/detail/],
  [{plates:[{file:'assets/plates/../file.jpg'}]},/plates/],
  [{culture:'missing'},/группа/],
  [{year:0},/год/],
  [{geometry:'missing'},/модели/],
  [{en:{}},/en.name/],
  [{links:[{...template.links[0],id:'missing'}]},/отсутствует объект/]
 ]){
  write({...sample,...change})
  assert.throws(compile,expected)
 }
 console.log('Шаблон и два языка проверены. Проверены ограничения документа и соответствие культуры учебному разделу.')
}finally{
 for(const name of ['colosseum.json','test-record.json'])fs.rmSync(path.join(directory,name),{force:true})
 fs.rmdirSync(directory)
}
