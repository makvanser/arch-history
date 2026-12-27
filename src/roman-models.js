// Схематические виды. Локальные оси фасадов позволяют собирать прямые и дуговые галереи.
function makeRoman(g,kind) {
  const {sin,cos,PI}=Math
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
  const line=(p,b=1)=>g.line(p,b)
  const face=(p,b=.55)=>g.face(p,b)
  const loop=(p,b)=>line([...p,p[0]],b)
  const frame=(x,z,a=0)=>(u,h,v=0)=>[x+u*cos(a)+v*sin(a),h,z-u*sin(a)+v*cos(a)]
  function strip(a,b,light=.53,edge=0){
    for(let j=1;j<a.length;j++){
      face([a[j-1],a[j],b[j],b[j-1]],light)
      if(edge) line([a[j],b[j]],edge)
    }
  }
  function block(p,w,y,h,d,b=.86){
    const rim=t=>[p(-w/2,t,d/2),p(w/2,t,d/2),p(w/2,t,-d/2),p(-w/2,t,-d/2)]
    const a=rim(y),c=rim(y+h)
    strip([...a,a[0]],[...c,c[0]],.54,b)
    face(c,.81)
    loop(c,b)
    loop(a,b*.64)
  }
  const box=(x,z,w,d,y,h,b)=>block(frame(x,z),w,y,h,d,b)
  function lathe(x,z,profile,n=12){
    let prev
    for(const [r,h,b,edge] of profile){
      const row=seq(n+1,j=>[x+r*sin(j*2*PI/n),h,z+r*cos(j*2*PI/n)])
      if(prev) strip(prev,row,.59,edge)
      if(b) line(row,b)
      prev=row
    }
    face(prev.slice(0,-1),.8)
  }
  function panel(p,x,y,w,h,z,b=.84,light=.3){
    const pts=[[0,0],[1,0],[1,1],[0,1]].map(([i,j])=>p(x+w*(i-.5),y+h*j,z))
    face(pts,light)
    loop(pts,b)
  }
  function arc(p,r,h,z,n=12){
    return seq(n+1,i=>p(-r*cos(PI*i/n),h+r*sin(PI*i/n),z))
  }
  // Сквозной свод и две стены с общим проёмом.
  function vault(p,w,y,top,d,r,spring,n=10,both=true){
    const rim=z=>[p(-r,y,z),...arc(p,r,spring,z,n),p(r,y,z)]
    const a=rim(0),c=rim(-d)
    strip(a,c,.3,.38)
    line(a,1.28)
    line(c,.76)
    for(const z of both?[0,-d]:[0]){
      const cap=arc(p,r,spring,z,n)
      strip(cap,seq(n+1,i=>p(-r*cos(PI*i/n),top,z)),.64)
      for(const s of [-1,1]){
        face([p(s*r,y,z),p(s*w/2,y,z),p(s*w/2,top,z),p(s*r,top,z)])
        line([p(s*w/2,y,z),p(s*w/2,top,z)],.68)
      }
      line([p(-w/2,top,z),p(w/2,top,z)],1)
    }
    if(both) for(const s of [-1,1]){
      const x=s*w/2
      face([p(x,y,0),p(x,y,-d),p(x,top,-d),p(x,top,0)],.43)
    }
    face([p(-w/2,top,0),p(w/2,top,0),p(w/2,top,-d),p(-w/2,top,-d)],.78)
  }
  function archivolt(p,r,h,t,n=16){
    const a=arc(p,r,h,.001,n),b=arc(p,r+t,h,.001,n)
    line(b,1.04)
    for(let i=0;i<=n;i++) line([a[i],b[i]],.62)
  }

  if(kind==='appian-way'){
    // Поперечные швы смещены, у камней скошены углы.
    box(0,0,2,2,0,.038,.56)
    for(let j=0;j<14;j++){
      const z=-1+j/7
      const seams=[-.455,...seq(4,i=>-.272+i*.182+.064*sin(j*14+i*2)),.455]
      for(let i=0;i<5;i++){
        const x=seams[i],w=seams[i+1]-x
        const p=[[.1,0],[.82,0],[1,.19],[1,.81],[.85,1],[.13,1],[0,.77],[0,.15]]
          .map(([u,v])=>[x+u*w,.044,z+v/7])
        face(p,.46+.19*sin(i+j*7))
        loop(p,.61)
      }
    }
    for(const s of [-1,1]){
      box(s*.489,0,.068,2,.038,.06,1)
      for(let i=1;i<9;i++) line([[s*.455,.098,i/4.5-1],[s*.523,.098,i/4.5-1]],.7)
    }
    box(.675,.57,.17,.17,.038,.084)
    lathe(.675,.57,[[.071,.122,1],[.067,.49,.85,.6],[.073,.51,1],[.071,.535,1]])
    for(let j=0;j<4;j++) line(seq(6,i=>[.675+.07*sin((i-2.5)*.26),.412-.031*j,.57+.07*cos((i-2.5)*.26)]),.85)
    box(-.76,-.37,.48,.49,.038,.25)
    lathe(-.76,-.37,[[.239,.288,.96],[.22,.324,.9,.55],[.22,.78,.86,.36],
      [.24,.813,1.1],[.235,.875,.91,.53],[.202,.894,1]],24)
    for(let i=0;i<12;i++){
      const a=i*PI/6
      block(frame(-.76+.18*sin(a),-.37+.18*cos(a),a),.058,.894,.072,.068)
    }
    for(const [x,z,h] of [[.83,-.81,1.44],[.72,-.48,1.19],[.88,-.16,1.34],[-.82,.37,1.23],[-.64,.67,1.03]]){
      lathe(x,z,[[.025,.04,.55],[.018,.3*h,0,.54]],6)
      lathe(x,z,[[.055,.22*h,.45],[.11,.38*h,.38,.76],[.097,.68*h,.4,.72],
        [.053,.88*h,.36,.7],[.009,h,0,.89]],8)
    }
    return
  }

  if(kind==='fabricius'){
    // Два больших речных пролёта, разгрузочная арка и клиновидные ледорезы.
    for(const s of [-1,1]){
      const p=frame(.54*s,.126)
      vault(p,.92,0,.514,.252,.395,.042,22)
      archivolt(p,.395,.042,.055,22)
      for(const t of [-1,1]){
        const q=frame(.54*s,.127*t)
        line([q(-.447,.042),q(-.447,0)],.85)
        for(let j=0;j<4;j++){
          const x=.17+j*.066
          line([q(-x,.507-j*.013),q(x,.507-j*.013)],.51)
        }
      }
      const cut=h=>[[-.078,h,s*.126],[0,h,s*.236],[.078,h,s*.126]]
      strip(cut(0),cut(.186),.57,1)
      line(cut(.186),1)
      for(let i=0;i<2;i++) face([cut(.186)[i],cut(.186)[i+1],[0,.245,s*.126]],.76)
      for(const x of [-.962,.962]) box(x,s*.11,.046,.052,.58,.091)
    }
    vault(frame(0,.126),.16,.216,.514,.252,.051,.379,9)
    archivolt(frame(0,.126),.051,.379,.019,9)
    box(0,0,.16,.252,0,.216)
    box(0,0,2,.282,.514,.022,1.06)
    for(const s of [-1,1]){
      box(0,s*.125,2,.03,.536,.06,.9)
      for(let j=1;j<23;j++) line([[j/11.5-1,.536,s*.14],[j/11.5-1,.596,s*.14]],.43)
    }
    return
  }

  if(kind==='constantine'){
    for(const [x,w,r,h] of [[-.649,.642,.145,.39],[0,.656,.254,.56],[.649,.642,.145,.39]]){
      const p=frame(x,.246)
      vault(p,w,0,.908,.492,r,h,16)
      archivolt(p,r,h,.031)
      if(x) for(const s of [-1,1]){
        const a=x+s*.089
        for(const radius of [.077,.061]) loop(seq(18,i=>[a+radius*cos(i*PI/9),.76+radius*sin(i*PI/9),.248]),.96)
        panel(p,s*.089,.594,.175,.062,.002,.8,.46)
      }
    }
    box(0,0,1.98,.54,.908,.082,1.17)
    box(0,0,1.932,.49,.99,.339)
    box(0,0,2,.537,1.329,.035,1.16)
    for(const s of [-1,1]){
      const p=frame(0,.247*s)
      panel(p,0,1.023,.721,.268,0,.96,.56)
      for(let j=0;j<6;j++) line([p(-.315,1.067+j*.034,.002*s),p(.315,1.067+j*.034,.002*s)],.48)
      for(const t of [-1,1]){
        for(const a of [.568,.735]) panel(p,a*t,1.035,.147,.225,0,.93,.42)
        for(const x of [.415*t,.878*t]){
          const z=.32*s
          box(x,z,.142,.153,0,.216)
          box(x,z,.158,.165,.216,.038,1)
          lathe(x,z,[[.061,.254,.81],[.045,.291,.86,.56],[.038,.831,.88,.58],[.067,.891,.91,.74]],10)
          box(x,z,.15,.165,.891,.102)
          box(x,z,.158,.172,.993,.036)
          lathe(x,z,[[.055,1.029,.86],[.038,1.143,0,.65],[.059,1.21,.65,.62],
            [.025,1.227,0],[.036,1.264,.51,.65],[.022,1.303,.72,.63]],7)
        }
      }
    }
    return
  }
  if(kind==='trajan'){
    // Вогнутый фасад Большого полукружия. Внизу 11 лавок, над ними галерея.
    box(0,-.081,2,1.384,0,.024,.52)
    const delta=PI/11
    for(let j=-5;j<=5;j++){
      const a=-j*delta
      const radial=r=>frame(-r*sin(a),.427-r*cos(a),a)
      const p=radial(.765),w=1.54*Math.tan(delta/2)
      block(radial(.86),w+.029,.024,.25,.18)
      panel(p,0,.025,.137,.19,.001,1,.21)
      panel(p,0,.163,.137,.052,.003,.73,.39)
      block(radial(.865),w+.037,.274,.027,.207)
      for(const t of [-1,1]){
        const x=t*w/4
        panel(p,x,.324,.064,.128,0,.92,.26)
        line([p(x-.049,.46),p(x,.494),p(x+.049,.46)],1.03)
        line([p(x-.049,.46),p(x+.049,.46)],.73)
      }
      block(radial(.856),w+.028,.301,.211,.18)
      block(radial(.859),w+.038,.512,.026,.205)
      if(j<4) block(radial(.906),w+.044,.538,.126,.127)
      if(j<4) panel(radial(.84),0,.538,.11,.102,0,.92,.23)
    }
    for(const s of [-1,1]){
      box(.865*s,.484,.25,.243,.024,.338)
      vault(frame(.865*s,.607),.244,.362,.59,.196,.078,.477,8)
    }
    for(let i=-2;i<=2;i++){
      const h=.81+.057*(i+2),z=-.66+.049*i*i
      box(i*.245,z,.246,.229,.39,h-.39)
      for(const s of [-1,1]) panel(frame(i*.245,z+.116),s*.055,h-.153,.058,.103,0,.86,.26)
    }
    return
  }

  if(kind==='marcellus'){
    // Полукружие наружной галереи с двумя ярусами и поздней жилой надстройкой.
    const n=27
    for(let j=0;j<n;j++){
      const a=((j+.5)/n-.5)*PI
      const radial=r=>frame(r*sin(a),r*cos(a)-.5,a)
      const p=radial(.996),w=1.992*Math.tan(PI/n/2)
      for(const y of [0,.187]){
        vault(p,w,y,y+.175,.122,.039,y+.108,6,false)
        const cornice=[p(-w/2,y+.187,.004),p(w/2,y+.187,.004)]
        line(cornice,1.12)
        face([...cornice,p(w/2,y+.175),p(-w/2,y+.175)],.76)
        line([p(-.05,y,.002),p(-.05,y+.157,.002),p(-.056,y+.17,.002)],.94)
      }
      if(j>2 && j<24){
        const h=.17+(j<11?.089:j<17?.036:0)
        block(radial(.825),w*.94,.374,h,.253,.61)
        const q=radial(.953)
        panel(q,0,.407,.042,.088,0,.92,.25)
        if(j<11) panel(q,0,.532,.036,.046,0,.8,.31)
      }
    }
    for(let j=0;j<7;j++){
      const r=.847-.086*j,h=.365-.046*j
      const row=t=>seq(28,i=>[-r*cos(i*PI/n),t,r*sin(i*PI/n)-.5])
      const top=row(h)
      strip(top,row(h-.046),.46)
      strip(top,seq(28,i=>[-(r+.086)*cos(i*PI/n),h,(r+.086)*sin(i*PI/n)-.5]),.74)
      line(top,.78)
    }
    return
  }

  if(kind==='maxentius'){
    // Уцелевший боковой неф. Кессоны повторяют кривизну цилиндрических сводов.
    box(0,0,2,1.21,0,.034)
    for(let i=-1;i<=1;i++){
      const x=i*.65,p=frame(x,.09)
      vault(p,.65,.034,.91,.635,.268,.574,24)
      archivolt(p,.268,.574,.044,24)
      for(let j=0;j<8;j++) for(let k=0;k<5;k++){
        const coffer=seq(8,m=>{
          const a=(j+.5+.411*cos((m+.5)*PI/4))*PI/8
          return p(.266*cos(a),.574+.266*sin(a),-(k+.5+.407*sin((m+.5)*PI/4))*.126)
        })
        loop(coffer,.81)
      }
      for(const t of [-1,0,1]){
        const q=frame(x+t*.178,-.519)
        vault(q,.178,.034,.351,.055,.058,.228,7)
        vault(q,.178,.351,.59,.055,.058,.488,7)
      }
      for(const s of [-1,1]) line([p(s*.268,.566),p(s*.325,.566)],1.07)
    }
    for(const x of [-.942,-.325,.325,.942]){
      box(x,.146,.112,.119,.034,.56)
      box(x,.146,.116,.145,.594,.037)
      box(x,.508,.127,.126,.034,.055)
    }
    return
  }

  if(kind==='caracalla'){
    // Схема руин терм. Высокий центральный зал, боковые палестры, остатки кальдария.
    box(0,0,2,1.36,0,.028)
    for(const s of [-1,1]){
      box(s*.91,0,.06,1.26,.028,.17)
      for(const z of [-.56,.44]){
        for(let i=0;i<4;i++){
          const x=s*(.365+i*.142)
          vault(frame(x,z),.142,.028,.26,.082,.049,.17,7,false)
        }
      }
      for(let i=0;i<3;i++){
        const z=.32-i*.301
        vault(frame(.361*s,z,s*PI/2),.301,.028,.454,.113,.103,.285,10)
      }
      for(const z of [.28,-.215]){
        box(.259*s,z,.132,.155,.028,.663)
        box(.259*s,z,.144,.169,.691,.029)
        box(.259*s,z,.116,.112,.72,.071)
      }
      for(let j=0;j<3;j++){
        const a=s*(.58+j*.706)
        const p=frame(.254*sin(a),.4+.254*cos(a),a)
        block(p,.093,.028,.296+.074*j,.085)
        block(p,.112,.324+.074*j,.099,.111)
      }
    }
    vault(frame(0,-.171),.421,.028,.686,.105,.161,.432,14)
    archivolt(frame(0,-.171),.161,.432,.036,14)
    for(let i=-2;i<=2;i++) vault(frame(i*.117,-.471),.117,.028,.383,.106,.041,.281,7)
    for(const r of [.208,.299]) loop(seq(32,j=>[r*sin(j*PI/16),.035,.37+r*cos(j*PI/16)]),.94)
  }
}


