// Схематические виды по archaic.webp и assyria.webp. Размеры относительные.
function makeAncient(g,kind) {
  const centered=p=>kind==='assyria'?p.map(([x,y,z])=>[x,y,z-.0155]):p
  const line=(p,b=1)=>g.line(centered(p),b)
  const face=(p,b=.56)=>g.face(centered(p),b)
  const loop=(p,b)=>line([...p,p[0]],b)
  const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
  function bridge(a,c,b,light=.55) {
    a.forEach((v,i)=>{
      const j=(i+1)%a.length
      face([v,a[j],c[j],c[i]],light)
      if(b) line([v,c[i]],b)
    })
  }
  function box(x,y,z,w,h,d,b=1){
    const rect=t=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([i,j])=>[x+i*w/2,t,z+j*d/2])
    const a=rect(y),c=rect(y+h)
    bridge(a,c,b)
    face(c,.85)
    loop(a,b*.68)
    loop(c,b)
  }
  if(kind==='corinth'){
    // Фрагмент крепиды и два перпендикулярных ряда перистиля.
    for(let i=0;i<3;i++){
      box(0,i*.044,0,2-i*.09,.044,1.19-i*.08,.85)
      for(let j=-4;j<=4;j++){
        const x=j*.203+(i%2)*.082,z=.595-i*.04
        line([[x,i*.044,z],[x,i*.044+.044,z],[x,i*.044+.044,z-.04]],.48)
      }
    }
    for(let i=0;i<7;i++){
      const x=(Math.min(i,4)-2)*.366,z=.34-Math.max(0,i-4)*.34
      const ring=(r,h,n=16,cut=0)=>range(n,j=>{
        const a=j*Math.PI*2/n, radius=r-(j%2)*cut
        return [x+Math.sin(a)*radius,h,z+Math.cos(a)*radius]
      })
      const base=ring(.093,.132,32,.006),neck=ring(.070,.934,32,.0045)
      bridge(base,neck,0)
      base.forEach((p,j)=>{if(j%2===0)line([p,neck[j]],.86)})
      loop(base,.7)
      loop(neck,.85)
      if(i===1){
        for(let j=0;j<32;j++) face([neck[j],neck[(j+1)%32],[x,.934,z]],.76)
        continue
      }
      const collar=ring(.074,.948),belly=ring(.108,.985),rim=ring(.113,1.012)
      bridge(ring(.07,.934),collar,0)
      bridge(collar,belly,.52)
      bridge(belly,rim,0)
      loop(collar,.85)
      loop(rim,.8)
      box(x,1.012,z,.232,.043,.232,1.1)
    }
    box(.366,1.055,.34,.916,.127,.184,1.24)
    box(.732,1.055,-.046,.184,.127,.588,1.16)
    for(const x of [.182,.55]) line([[x,1.055,.432],[x,1.182,.432],[x,1.182,.248]],.65)
    line([[.824,1.055,.17],[.824,1.182,.17],[.64,1.182,.17]],.68)
    return
  }
  if(kind!=='assyria') return

  // Условная композиция ворот Хорсабада. Арка сквозная, с радиальной разбивкой кладки.
  const arc=(r,z)=>range(25,i=>[r*Math.cos(i*Math.PI/24),.59+r*Math.sin(i*Math.PI/24),z])
  const front=arc(.235,.25),back=arc(.235,-.25)
  for(let i=0;i<24;i++){
    face([front[i],front[i+1],back[i+1],back[i]],.28)
    for(const row of [front,back]){
      const a=row[i],b=row[i+1]
      face([a,b,[b[0],.97,b[2]],[a[0],.97,a[2]]],.58)
    }
  }
  line(front,1.5)
  line(back,.92)
  const outer=arc(.315,.251)
  line(outer,1.18)
  line(arc(.282,.251),.74)
  front.forEach((p,i)=>line([p,outer[i]],.78))
  box(0,.97,0,.98,.06,.54,1.2)
  for(const s of [-1,1]){
    box(s*.36,0,0,.25,.97,.5)
    box(s*.735,0,0,.53,1.18,.72,1.17)
    box(s*.735,1.18,0,.53,.065,.76,1.3)
    for(const h of [.075,.48,.535,1.054,1.13]){
      line([[s*.47,h,.361],[s, h,.361],[s,h,-.36]],.92)
    }
    // Пальмовидные полуколонны и фриз розеток.
    for(let j=0;j<4;j++){
      const x=s*(.543+j*.128)
      box(x,.55,.381,.055,.435,.045,.71)
      for(let k=0;k<3;k++){
        const h=.91+k*.039
        line([[x-.051,h+.039,.411],[x,h,.411],[x+.051,h+.039,.411]],.94)
      }
      loop(range(8,k=>[x+.03*Math.sin(k*Math.PI/4),1.092+.03*Math.cos(k*Math.PI/4),.362]),.84)
      box(x,1.245,0,.088,.082,.71,.87)
    }
    // Контур крылатого стража на цоколе.
    const relief=p=>line(p.map(([x,y])=>[s*x,y,.364]),1.16)
    relief([[.506,.092],[.54,.265],[.512,.341],[.566,.42],[.62,.382],[.61,.306],
      [.815,.295],[.945,.25],[.926,.091],[.87,.091],[.864,.203],[.628,.198],[.59,.092],[.506,.092]])
    relief([[.602,.289],[.736,.428],[.948,.434],[.855,.343],[.646,.244],[.602,.289]])
    for(let i=0;i<5;i++) relief([[.65+i*.039,.31+i*.016],[.73+i*.04,.413]])
    relief([[.52,.369],[.52,.445],[.604,.445],[.604,.383]])
    for(const r of [.268,.315,.422]) line([[s*r,0,.252],[s*r,.59,.252]],.94)
    box(s*.36,.56,.26,.24,.032,.052,.9)
    box(s*.36,0,.26,.24,.052,.052,.9)
  }
  for(let i=-4;i<=4;i++) box(i*.104,1.03,0,.064,.065,.49,.9)
}

