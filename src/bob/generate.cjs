// Перевод параметрических описаний в Bob Pipe. Только Bob создаёт полигональные поверхности.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const ids=require('./ids.json'),landmarks=require('./landmarks.json')
process.chdir(path.resolve(__dirname,'../..'))
const bob=process.env.BOB_BIN||path.resolve('qa/bob/bob-windows-x86_64.exe')
const work='qa/bob/work'
for(const dir of [work,'assets/models'])fs.mkdirSync(dir,{recursive:true})
const num=n=>{assert(Number.isFinite(n),'invalid number '+n);return +n.toFixed(6)}
const point=(...a)=>'('+a.map(num).join(',')+')'
function compile(i,recipe){
 const lines=[]
 const add=s=>lines.push('p'+lines.length+' = '+s)
 const pos=(x,y,z)=>'at='+point(x,y,z)
 function box(x,y,z,w,d,h,rz=0){
  assert(w>0&&d>0&&h>0,'box '+[x,y,z,w,d,h])
  add('box('+[w,d,h].map(num)+','+pos(x,y,z+h/2)+',rot='+point(0,0,rz)+')')
 }
 function cone(x,y,z,r,t,h,n=12,angle=n===4?45:0){
  assert(h>0&&r>=0&&t>=0&&r+t>0,'cone '+[x,y,z,r,t,h])
  add('cone('+[r,t,h].map(num)+',segs='+n+','+pos(x,y,z+h/2)+(angle?',rot=(0,0,'+num(angle)+')':'')+')')
 }
 const cyl=(x,y,z,r,h,n=12)=>cone(x,y,z,r,r,h,n)
 function beam(x,y,z,u,v,w,r,n=6){
  assert(r>0&&Math.hypot(x-u,y-v,z-w)>0,'beam '+[x,y,z,u,v,w,r])
  add('tube(['+point(x,y,z)+','+point(u,v,w)+'],r='+num(r)+',segs='+n+')')
 }
 function ball(x,y,z,a,b,c,n=10){
  assert(a>0&&b>0&&c>0)
  add('sphere(1,segs='+n+') | scale'+point(a,b,c)+' | move'+point(x,y,z))
 }
 function ring(x,y,z,r,t,h,n=16){
  assert(r>t&&t>0&&h>0,'ring '+[x,y,z,r,t,h])
  add('pipe('+[r,t,h].map(num)+',segs='+n+','+pos(x,y,z+h/2)+')')
 }
 function poly(pts,z,h,vertical=false){
  assert(h>0&&pts.length>=3)
  add('extrude2d(['+pts.map(p=>point(...p)).join(',')+'],'+num(h)+')'+
   (vertical?' | rot(90,0,0,origin=(0,0,0)) | move'+point(0,z+h,0):' | move'+point(0,0,z)))
 }
 const roof=(x,y,z,w,d,h)=>poly([[x-w/2,z],[x+w/2,z],[x,z+h]],y-d/2,d,true)
 const crossRoof=(x,y,z,w,d,h)=>add('extrude2d(['+[point(y-d/2,z),point(y+d/2,z),point(y,z+h)].join(',')+'],'+num(w)+') | rot(90,0,0,origin=(0,0,0)) | rot(0,0,90,origin=(0,0,0)) | move'+point(x-w/2,0,0))
 function arch(x,y,z,w,d,h,t){
  const r=w/2,b=Math.min(r,h*.85),spring=z+h-b
  assert(t>0&&r>t&&b>t,'arch '+[x,y,z,w,d,h,t])
  const arc=(j,inset)=>[x+(r-inset)*Math.cos(Math.PI*j/12),spring+(b-inset)*Math.sin(Math.PI*j/12)]
  for(let j=0;j<12;j++)poly([arc(j,0),arc(j+1,0),arc(j+1,t),arc(j,t)],y-d/2,d,true)
  for(const sign of [-1,1])box(x+sign*(r-t/2),y,z,t,d,spring-z)
 }
 // Наклонное остекление. Координаты контура в локальной плоскости.
 function pane(pts,x,y,tilt,azimuth){
  add('extrude2d(['+pts.map(p=>point(...p)).join(',')+'],0.028) | rot('+num(tilt)+',0,0,origin=(0,0,0)) | rot(0,0,'+num(azimuth)+',origin=(0,0,0)) | move'+point(x,y,0))
 }
 function crossPoly(pts,x,w){
  add('extrude2d(['+pts.map(p=>point(...p)).join(',')+'],'+num(w)+') | rot(90,0,0,origin=(0,0,0)) | rot(0,0,90,origin=(0,0,0)) | move'+point(x,0,0))
 }
 function cutWell(x,y,z,r,h){
  lines[lines.length-1]+=' | cut(cyl('+num(r)+','+num(h)+',segs=14,'+pos(x,y,z+h/2)+'))'
 }
 function loft(sections){
  add('loft(['+sections.map(row=>'['+row.map(p=>point(...p)).join(',')+']').join(',')+'])')
 }
 recipe(i,{loft,cutWell,crossPoly,pane,box,cyl,cone,beam,ball,roof,crossRoof,arch,ring,poly})
 assert(lines.length,'empty '+ids[i])
 return lines.join('\n')+'\n'
}
// Формат little-endian. Первая пара чисел — количество вершин и треугольников.
// Старший бит индекса отмечает видимое ребро до следующей вершины.
function pack(stl){
 const count=stl.readUInt32LE(80)
 assert(count>0&&stl.length===84+count*50)
 const xyz=[],faces=[],keys=new Map(),edges=new Map()
 const lo=[Infinity,Infinity,Infinity],hi=lo.map(x=>-x)
 for(let j=0;j<count;j++){
  const off=84+j*50,read=i=>stl.readFloatLE(off+i*4)
  const norm=[read(0),read(2),-read(1)]
  const face=[]
  for(let k=3;k<12;k+=3){
   const p=[read(k),read(k+2),-read(k+1)],key=p.join(',')
   assert(p.every(Number.isFinite))
   p.forEach((x,i)=>{lo[i]=Math.min(lo[i],x);hi[i]=Math.max(hi[i],x)})
   if(!keys.has(key)){keys.set(key,xyz.length);xyz.push(p)}
   face.push(keys.get(key))
  }
  if(new Set(face).size<3)continue
  for(let k=0;k<3;k++){
   const a=face[k],b=face[(k+1)%3],id=Math.min(a,b)*65536+Math.max(a,b)
   const old=edges.get(id)
   if(!old)edges.set(id,{norm,pos:faces.length,show:true})
   else old.show=old.norm.reduce((sum,x,i)=>sum+x*norm[i],0)<.92
   faces.push(a)
  }
 }
 assert(xyz.length<32768&&faces.length/3<65536&&faces.length>0)
 for(const {show,pos} of edges.values())if(show)faces[pos]|=32768
 const span=Math.max(...hi.map((x,i)=>x-lo[i]))
 assert(hi.every((v,i)=>v>lo[i]))
 const out=Buffer.alloc(4+6*xyz.length+2*faces.length)
 let offset=0
 const push=x=>{out.writeUInt16LE(x,offset);offset+=2}
 push(xyz.length);push(faces.length/3)
 for(const p of xyz)p.forEach((v,i)=>push(Math.round(65535*((v-lo[i])/span+(i===1?0:(1-(hi[i]-lo[i])/span)/2)))))
 faces.forEach(push)
 return out
}
function build(i,recipe){
 const id=ids[i]||i,stem=work+'/'+id
 const script=compile(i,recipe)
 fs.writeFileSync(stem+'.pipe',script)
 execFileSync(bob,['eval',stem+'.pipe','--scene','-q','--out',stem+'.stl'],{timeout:20000,windowsHide:true})
 const data=pack(fs.readFileSync(stem+'.stl'))
 fs.writeFileSync('assets/models/'+id+'.mesh',data)
 if(landmarks[id])return
 const file='src/objects/'+id+'.json',d=JSON.parse(fs.readFileSync(file))
 assert(d.id===id&&(d.geometry===null||d.geometry==='bob:'+id))
 d.geometry='bob:'+id
 fs.writeFileSync(file,JSON.stringify(d,null,2)+'\n')
 console.log(id,script.trim().split('\n').length,data.readUInt16LE(2),data.length)
}
function recipeFor(i){
 if(i===132)return require('./bear-run.cjs')
 if(i===153)return require('./vienna.cjs')
 if(i===88||i===95)return require('./americas.cjs')
 if(['mesopotamia','assyria',23,24].includes(i))return require('./near-east.cjs')
 if(i==='aqueduct'||i==='byzantine'||i==='giza'||i==='renaissance')return require('./'+i+'.cjs')
 if(i==='egyptian-temple'||i<55||i===160||i===63)return require('./ancient.cjs')
 if(i==='japan'||i<107||i===108)return require('./middle.cjs')
 if([112,113,114,119,120,123].includes(i))return require('./nineteenth.cjs')
 return require('./modern.cjs')
}
if(require.main===module){
 for(const i of [...Object.keys(landmarks),...ids.keys()]){
  if(process.argv.length>2&&!process.argv.slice(2).includes(ids[i]||i))continue
  try{build(i,recipeFor(i))}
  catch(e){console.error(ids[i]||i,e.stack);process.exitCode=1}
 }
}
module.exports={compile,pack,recipeFor}
