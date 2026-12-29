// Pont du Gard, современная сохранность. Длины ярусов 142,35 / 242,55 / 275 м.
// Общие оси устоев нижних ярусов. Ритм пролётов и береговые участки по фото.
module.exports=(_,{box:B,poly:P,loft:L})=>{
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

// Educational terrain only: rocky base of Gardon gorge, narrow minor channel under the 24.52 m arch.
// Source: UNESCO 344; Grangent/Durand 1819 upstream elevation; Serratrice et al. DOI 10.1201/9781003308867-32.
// Longitudinal profile constrained by existing support datum, not a surveyed terrain or bathymetry. The bridge is unchanged.
// The outer rock slope joins second-tier and upper-tier abutments; the main arch stays clear.
 const z0=-3.6
 const left=[[-137.5,41.44],[-129.3,41.43],[-126.1,32.4],[-121.275,21.91],[-116,22.15],[-106,21.95],[-101.235,21.92],[-96,16.8],[-89,8.5],[-82,0.18],[-79,0.12],[-58,.12],[-36.1,.08],[-33.1,.04],[-32.1,-.55],[-32.0,z0],[-137.5,z0]]
 const right=[[-7.60,z0],[-7.54,-.55],[-6.8,.10],[-4,.08],[19,.10],[43,.18],[59.2,.12],[61.15,.12],[68,4.5],[75,13.8],[81.195,21.92],[87,22.20],[96,21.95],[101.235,21.92],[112,22.28],[121.275,21.91],[126.4,32.2],[129.3,41.43],[137.5,41.44],[137.5,z0]]
 // Loft a shallow cut sample, keeping the profile under the whole 6.36 m wide pier (and the Pitot roadway).
 const samples=[[-26,.4],[-8,0],[8,0],[24,-.5]]
 for(const profile of [left,right]){
  const rows=samples.map(([y,edge])=>profile.map(([x,z],j)=>{
   // slight natural relief variation beyond the footprint, without changing the support coordinates near y=0.
   const ripple=edge*Math.sin(j*1.4+.7)
   return [x,y,z>0.3?z+ripple:z]
  }))
  L(rows)
 }
 // Restrained schematic river surface, no vegetation, no fake flood depth: flat water under largest arch only.
 // The bed is a shallow illustration; documented submerged limestone incision is much deeper.
 P([[-32,-26],[-7.6,-26],[-7.6,24],[-32,24]],z0-.20,.20)
 P([[-32.03,-26],[-7.57,-26],[-7.57,24],[-32.03,24]],-.84,.07)
}
