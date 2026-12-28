// Pont du Gard, современная сохранность. Длины ярусов 142,35 / 242,55 / 275 м.
// Общие оси устоев нижних ярусов. Ритм пролётов и береговые участки по фото.
module.exports=(_,{box:B,poly:P})=>{
 const spans=[15.5,15.5,19.5,19.5,24.52,19.5,19.5,15.5,15.5,15.5,15.5]
 const widths=spans.map((v,i)=>v+((i>=2&&i<=7)?(142.35-118.02)/6:(100.2-77.5)/5))
 let x=-121.275
 function bay(x,z,w,h,d,span){
  const r=span/2,top=z+h,spring=top-r-(span<6?2.3:1.9)
  const arch=Array.from({length:17},(_,j)=>[x+r*Math.cos(j*Math.PI/16),spring+r*Math.sin(j*Math.PI/16)])
  P([[x-w/2,z],[x-w/2,top],[x+w/2,top],[x+w/2,z],[x+r,z],...arch,[x-r,z]],-d/2,d,true)
 }
 widths.forEach((w,i)=>{
  if(i>=2&&i<=7)bay(x+w/2,0,w,21.87,6.36,spans[i])
  bay(x+w/2,21.87,w,19.5,4.56,spans[i])
  const count=i===4?4:i===0?2:3
  for(let j=0;j<count;j++)bay(x+(j+.5)*w/count,41.37,w/count,7.40,3.06,4.8)
  x+=w
 })
 for(const s of [-1,1]){
  bay(s*(121.275+4),41.37,8,7.4,3.06,4.8)
  B(s*133.3875,0,41.37,8.225,3.06,7.4)
  B(0,s*1.39,48.25,275,.27,.52)
 }
 // Мост Пито вдоль первого яруса.
 const origin=-121.275+widths[0]+widths[1]
 B(origin+142.35/2,-5.2,20.8,142.35,4.1,1.07)
}