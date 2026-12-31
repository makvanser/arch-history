// Общая ось измеряет порядок во времени. Масштаб внутри каждого интервала постоянен.
// Узлы не меняют мировую координату при изменении размера окна, состава или масштаба.
const timeKnots=[[-10000,0],[-4000,240],[-2700,490],[-2500,620],[-1500,930],[-700,1260],[-300,1600],[1,1990],[350,2520],[1000,2950],[1400,3260],[1800,3670],[1900,3960],[1950,4290],[2000,4680],[2030,4900]]
function timeX(year){
 const i=Math.max(1,Math.min(timeKnots.length-1,timeKnots.findLastIndex(v=>year>=v[0])+1))
 const [a,x]=timeKnots[i-1],[b,y]=timeKnots[i]
 return x+(year-a)*(y-x)/(b-a)
}
function yearAtX(value){
 const i=Math.max(1,Math.min(timeKnots.length-1,timeKnots.findLastIndex(v=>value>=v[1])+1))
 const [a,x]=timeKnots[i-1],[b,y]=timeKnots[i]
 return Math.round(a+(value-x)*(b-a)/(y-x))||1
}
function shortDate(year){
 return year<0?(-year)+tr(' до н. э.',' BCE'):year<500?year+tr(' н. э.',' CE'):String(year)
}
function chronologyLayout(nodes,mode,groups){
 const all=mode==='atlas',entries=nodes.filter(n=>all||n.group===mode||mode==='culture:'+n.culture)
 const first=Math.min(...entries.map(n=>n.anchor[0])),last=Math.max(...entries.map(n=>n.anchor[0]))
 const span=Math.max(100,last-first),min=(first+last-span)/2
 const at=x=>(x-min)/span
 const clusters=new Map()
 for(const n of entries){
  const id=n.culture
  if(!clusters.has(id))clusters.set(id,{id,cluster:true,label:groups[id][+english],members:[],lo:1,hi:0})
  const g=clusters.get(id),u=at(n.anchor[0])
  g.lo=Math.min(u,g.lo);g.hi=Math.max(u,g.hi)
  g.members.push(n)
 }
 // Дорожки заняты лишь на интервале представленных памятников. Одинаковые даты
 // разделяются строго по поперечным координатам, без разброса по оси времени.
 const lanes=[],list=[...clusters.values()].sort((a,b)=>a.lo-b.lo||a.id.localeCompare(b.id))
 for(const g of list){
  const mid=(g.hi+g.lo)/2
  g.u=mid
  const clearance=all?.137:.145
  let k=lanes.findIndex(end=>end<g.lo&&end<mid-clearance)
  if(k<0)k=lanes.length
  lanes[k]=Math.max(mid+clearance*.32,g.hi+.012)
  g.lane=k
 }
 const members=new Map()
 const stable=s=>[...s].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261)/4294967296
 for(const g of list){
  const count=lanes.length
  g.v=(g.lane+.5)/count
  const rigid=all&&count>1
  const width=rigid?.82/count:count===1?.82:.56
  const pos=rigid?g.v:count===1?.5:.27+g.v*.46
  const grid=[]
  for(const n of [...g.members].sort((a,b)=>Number(Boolean(b.landmark))-Number(Boolean(a.landmark))||a.year-b.year||a.id.localeCompare(b.id))){
   const u=at(n.anchor[0])
   let best=-Infinity,p
   for(let j=0;j<39;j++){
    const v=pos+(j/38-.5)*width
    let score=grid.length?Math.min(...grid.map(t=>Math.hypot((u-t.u)*1.8,v-t.v))):.24
    if(!rigid&&members.size){
      for(const t of members.values())if(t.n.landmark&&Math.abs(u-t.u)<.22)score=Math.min(score,Math.hypot((u-t.u)*1.6,v-t.v))
    }
    score=Math.min(.29,score)-.025*Math.abs(v-pos)-.012*Math.abs(j/38-stable(n.id))
    if(score>best){best=score;p={n,u,v,z:stable(n.id+'z')-.5,g}}
   }
   members.set(n,p);grid.push(p)
  }
 }
 // Только общий обзор. Размещаем целые группы один раз при построении
 // раскладки. Соседство проверяется спереди, сбоку и по диагонали.
 if(all&&list.length>1){
  const placed=[]
  for(const g of [...list].sort((a,b)=>b.members.length-a.members.length)){
   const start=g.v,phase=stable(g.id),weight=Math.min(1,Math.sqrt(g.members.length)/6)
   // Ограничиваем глубину у краёв хронологии, чтобы крайние
   // даты не выходили из кадра при повороте.
   const range=Math.min(.29,Math.sqrt(Math.max(0,.52**2-Math.max(.5-g.lo,g.hi-.5)**2)))
   let best=-Infinity
   // 64 воспроизводимых варианта смещения центра. Внутри группы
   // у всех памятников одинаковый сдвиг, X и локальная глубина сохранены.
   for(let i=0;i<64;i++){
    const v=Math.max(.04,Math.min(.96,start+((phase+i*.618034)%1-.5)*.44))
    const z=((phase+i*.414214)%1*2-1)*range
    let score=.045
    for(const other of placed){
     const dx=g.u-other.u,dz=z-other.depth,dy=(v-other.v)*1.22
     // Для близких по времени центров важен именно зазор по Y.
     const across=Math.abs(dx)<.12?0:Math.min(dx*dx,dz*dz,(dx-dz)**2*.53,(dx+dz)**2*.53)
     const distance=(dy*dy+across)/(1+weight+other.weight)
     score=Math.min(score,distance)
     if(score<best)break
    }
    score-=.01*(v-start)**2
    if(score>best){best=score;g.v=v;g.depth=z}
   }
   g.weight=weight
   placed.push(g)
   for(const n of g.members)members.get(n).v+=g.v-start
  }
 }
 const paths=[]
 for(const n of entries)for(const [m,l] of n.near)if(m.i>n.i&&members.has(m))paths.push({a:n,b:m,type:l.type})
 return {groups:list,members,entries,paths,min,span,at}
}
