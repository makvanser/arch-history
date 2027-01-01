// Сверка исходников с последней проверенной версией руководства. Без Git-хуков.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
const base=new URL('../',import.meta.url)
export function checkInspection(accept=false){
 const record=new URL('docs/inspection.review.json',base)
 const files=['docs/inspection.md','src/index.html','src/inspection.js','src/inspection.css','src/comparison.js','src/comparison-data.json','src/comparison.css','src/compare-view.js','docs/comparison.md','docs/atlas-ux.md','src/style.css','src/app.js','src/catalog.js','src/graph.js','src/chronology.js','src/chapters.json','src/hologram.js','src/payload.js','src/i18n.js','src/corpus.mjs','qa/inspect.cjs']
 const hash=f=>createHash('sha256').update(fs.readFileSync(new URL(f,base),'utf8').replace(/\r\n/g,'\n')).digest('hex')
 const snapshot=Object.fromEntries(files.map(f=>[f,hash(f)]))
 if(accept)fs.writeFileSync(record,JSON.stringify(snapshot,null,2)+'\n')
 const checked=fs.existsSync(record)?JSON.parse(fs.readFileSync(record,'utf8')):{}
 const changed=files.filter(f=>snapshot[f]!==checked[f])
 if(changed.length)console.warn('Сверьте docs/inspection.md с изменениями и повторите проверку панели. Файлы — '+changed.join(', '))
 return changed
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const changed=checkInspection(process.argv.includes('--accept'))
 if(changed.length)process.exitCode=1
 else console.log('Панель совпадает с версией, отмеченной при сверке.')
}