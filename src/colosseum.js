// Колизей. Размеры заданы в метрах. Утраченные участки и края кладки показаны условно.
// https://the-colosseum.net/wp/en/description/
function makeColosseum(g) {
  const step = Math.PI/40
  const normalize = ([x,y,z])=>[x/94,y/94,z/94]
  const line = (p,b=1)=>g.line(p.map(normalize),b)
  const face = (p,b=.55)=>g.face(p.map(normalize),b)
  const loop = (p,b)=>line([...p,p[0]],b)
  const samples = (n,f)=>Array.from({length:n},(_,i)=>f(i))
  const point = (i,r,h)=>[(94-r)*Math.sin(step*i),h,(78-r)*Math.cos(step*i)]
  // Профиль кольцевого участка. Радиус отсчитывается от внешней стены внутрь.
  function belt(start,n,profile,stride=1) {
    let prev
    for(const [r,h,b,light,edge] of profile){
      const row=samples(n+1,i=>point(start+i*stride,r,h))
      if(prev) for(let j=0;j<n;j++){
        if(prev[j][1]!==h && (prev[j][0]!==row[j][0] || prev[j][2]!==row[j][2])){
          face([prev[j],prev[j+1],row[j+1]],light)
          face([prev[j],row[j+1],row[j]],light)
        } else face([prev[j],prev[j+1],row[j+1],row[j]],light)
        if(edge) line([prev[j],row[j]],edge)
      }
      if(b) line(row,b)
      prev=row
    }
  }
  belt(0,80,[[0,0,.75],[0,1.2,1.07,.5],[14,1.2,.5,.73,.25]])
  // Плоская грань пролёта между соседними опорами. Координата u меняется от 0 до 1.
  function bay(i,r){
    return (u,y,d=0)=>{
      const a=point(i,r,y),b=point(i+1,r,y)
      return [a[0]+(b[0]-a[0])*u-d*Math.sin(step*(i+.5)),y,a[2]+(b[2]-a[2])*u-d*Math.cos(step*(i+.5))]
    }
  }
  function arcade(i,r,y,h){
    const p=bay(i,r), spring=y+h*.53, top=y+h
    const opening=d=>[p(.184,y,d),...samples(6,j=>{
      const a=Math.PI*j/5
      return p(.5-.316*Math.cos(a),spring+2.46*Math.sin(a),d)
    }),p(.816,y,d)]
    const rim=opening(0),soffit=opening(3.1)
    line(rim,1.12)
    line(soffit,.47)
    for(let j=0;j<7;j++){
      face([rim[j],rim[j+1],soffit[j+1],soffit[j]],.26)
      if(j>0 && j<6){
        const u=k=>.5-.316*Math.cos(Math.PI*k/5)
        face([rim[j],rim[j+1],p(u(j),top),p(u(j-1),top)],.65)
      }
    }
    for(const [a,b] of [[0,.184],[.816,1]]) face([p(a,y),p(b,y),p(b,top),p(a,top)],.5)
    face([p(0,top),p(1,top),p(1,top,3.1),p(0,top,3.1)],.78)
    line([p(0,y),p(0,top)],.72)
    if(r===.65){
      line([p(.068,y),p(.068,top-1.36),p(.115,top-.95),p(.115,top-.57),p(0,top-.57)],.76)
      line([p(0,top-1.36),p(.08,top-1.36)],.61)
    }
  }

  // 31 сохранившийся пролёт наружного фасада, три ордера и аттик.
  const first=-28, last=3
  for(const [y,h] of [[1.2,11.8],[13,10.6],[23.6,10.5]]){
    for(let i=first;i<last;i++) arcade(i,.65,y,h)
    belt(first,31,[[0,y+h-.83,.58],[0,y+h-.5,.84,.35],[0,y+h,1.18,.71]])
  }
  belt(first,31,[[.65,34.1,.65],[.65,46.1,.87,.53,.82],[0,46.6,1.08,.35],
    [0,47.9,1.3,.65],[4,47.9,1.08,.84],[4,34.1,.69,.36,.45]])
  for(let i=first;i<last;i++){
    const p=bay(i,.62)
    if(i%2===0){
      const window=[p(.29,37),p(.71,37),p(.71,41),p(.29,41)]
      face(window,.2)
      loop(window,1)
    }
    for(const u of [.17,.5,.83]) line([p(u,43.7),p(u,44.55,-.56),p(u,45.3)],.78)
    line([p(0,34.1),p(.09,35),p(.09,45.85)],.66)
  }
  // Контрфорсы у обрывов наружной стены.
  for(const [i,s] of [[first,-1],[last,1]]){
    const side=r=>[point(i,r,1.2),point(i+2.5*s,r,1.2),point(i+2.5*s,r,12),
      point(i+1.65*s,r,23.6),point(i+.88*s,r,34.1),point(i,r,47.9)]
    const a=side(.65),b=side(4)
    loop(a,1.08)
    loop(b,.83)
    for(let j=1;j<5;j++){
      face([a[0],a[j],a[j+1]],.57)
      face([b[0],b[j],b[j+1]],.38)
      face([a[j],a[j+1],b[j+1]],.74)
      face([a[j],b[j+1],b[j]],.74)
      line([a[0].map((v,k)=>k===1?a[j][1]:v),a[j]],.52)
    }
    face([a[0],a[5],b[5],b[0]],.44)
  }

  // Обнажённый внутренний обход и разновысокие фрагменты верхнего ряда.
  const end=first+80
  for(let i=last;i<end;i++){
    arcade(i,12,1.2,11.8)
    arcade(i,12,13,10.6)
    const ridge=24.3+Math.max(0,6-Math.min(i-last,end-1-i))*.87+((i*7)%5)*.49
    const p=bay(i,12)
    const corner=[p(0,ridge),p(1,ridge),p(1,ridge,3.1),p(0,ridge,3.1)]
    face([p(0,23.6),p(1,23.6),corner[1],corner[0]],.43)
    face(corner,.74)
    loop(corner,.91)
    line([p(0,23.6),corner[0],corner[3],p(0,23.6,3.1)],.66)
  }
  for(const y of [13,23.6]) belt(last,49,[[12,y-.64,.6],[12,y,1.04,.58]])
  belt(first,31,[[4,34.1,.72],[12,34.1,.88,.72,.6],[12,23.6,.69,.43,.57]])
  // Чаша, радиальные проходы и подиум арены.
  const tiers=[[15.1,23.6,.86]]
  for(let j=1;j<=7;j++){
    const r=15.1+j*(32.8/7), h=23.6-(16.2/7)*j
    tiers.push([r,h+(16.2/7),.66,.74],[r,h,.38,.37])
  }
  tiers.push([51,7.4,.94,.75],[51,2,.91,.41])
  belt(0,40,tiers,2)
  for(let i=0;i<80;i+=4) line(tiers.slice(0,-1).map(([r,h])=>point(i,r,h)),.82)
  const floor=samples(40,i=>point(i*2,51,2))
  face(floor,.28)
  for(let j=-4;j<=4;j++){
    const z=j*5.4,x=42*Math.sqrt(1-z*z/(27*27))
    const top=[[-x,4,z-.64],[x,4,z-.64],[x,4,z+.64],[-x,4,z+.64]]
    face(top,.74)
    face([top[2],top[3],[-x,2,z+.64],[x,2,z+.64]],.48)
    loop(top,.77)
    for(let k=-2;k<=2;k++) line([[k*x/3,4,z-.64],[k*x/3,2,z-2.4]],.54)
  }
}



