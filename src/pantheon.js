// Схема экстерьера. Размеры в метрах приближённые, ось ротонды проходит через z = 0.
// Разрез и пропорции https://www.edatlas.it/Scarica/arte/clil/pantheon/assets/pantheon.pdf
// Фасад и разгрузочные арки https://smarthistory.org/the-pantheon/
function makePantheon(g) {
  const scale = 0.85 / 28.5
  const project = ([x,y,z]) => [x*scale,y*scale,(z-10.75)*scale]
  const line = (p,b=1) => g.line(p.map(project),b)
  const face = (p,b=.55) => g.face(p.map(project),b)
  const loop = (p,b) => line([...p,p[0]],b)
  const samples = (n,fn) => Array.from({length:n},(_,i)=>fn(i))
  const tau = 2*Math.PI
  const polar = (a,r,y,x=0,z=0) => [x+r*Math.sin(a),y,z+r*Math.cos(a)]
  function join(lower,upper,light,edge) {
    lower.forEach((p,i)=>{
      const next = (i+1)%lower.length
      face([p,lower[next],upper[next],upper[i]],light)
      if (edge) line([p,upper[i]],edge)
    })
  }
  function turn(profile,n,x=0,z=0) {
    let last
    for(const [r,h,b,light,edge] of profile) {
      const row = samples(n,i=>polar(tau*i/n,r,h,x,z))
      if(last) join(last,row,light,edge)
      if(b) loop(row,b)
      last = row
    }
  }
  function slab(w,back,front,bottom,top,b,x=0) {
    const rect = y => [[x-w,y,back],[x-w,y,front],[x+w,y,front],[x+w,y,back]]
    const base = rect(bottom), crown = rect(top)
    join(base,crown,.47,b*.6)
    face(crown,.76)
    loop(crown,b)
    loop(base,b*.55)
  }

  // Три яруса барабана, наружные кольца контрфорса, свинцовая кровля и открытый окулюс.
  const section = [
    [28.5,0,1.1],[28.5,1.25,.9,.45],[27.9,1.6,.6,.82],
    [27.9,11.9,.42,.38,.23],[28.25,12.15,.85,.4],[28.25,12.55,.8,.55],
    [27.65,12.8,.4,.9],[27.65,22.9,.55,.42,.21],[28.12,23.1,.9,.32],
    [28.12,23.6,.9,.56],[27.4,23.85,.43,.9],[27.4,30.5,.6,.38,.26],
    [28,30.9,.84,.34],[28,31.55,1.25,.65]
  ]
  for(let i=0;i<7;i++){
    const r = 25.8-i*1.1, h = 31.55+i*1.02
    section.push([r,h,.36,.84],[r,h+1.02,.94,.42,.14])
  }
  const radius = Math.hypot(19.2,38.69-22.7)
  for(let i=1;i<=8;i++){
    const r = 19.2-i*1.8
    section.push([r,22.7+Math.sqrt(radius*radius-r*r),.5,.75,.61])
  }
  section.push([4.8,47.7,1.35,.51],[4.35,47.7,1.6,1],[4.35,45.1,.75,.22,.24])
  turn(section,40)

  // Арки на криволинейной стене. Два радиуса задают толщину кладки.
  function arch(point,r,y,b){
    line(samples(13,i=>point(r*Math.cos(i*Math.PI/12),y+r*Math.sin(i*Math.PI/12))),b)
  }
  for(let j=2;j<=14;j++) {
    const wall = (u,y) => polar(j*tau/16+u/27.7,y<12?27.97:y<23?27.72:27.48,y)
    arch(wall,4.45,16.9,.74)
    arch(wall,3.95,16.9,.48)
    arch(wall,3.45,25.45,.6)
    for(const sign of [-1,1]){
      line([wall(sign*3.95,16.9),wall(sign*3.95,13)],.55)
      arch((u,y)=>wall(u+sign*2.28,y),1.78,8.15,.55)
    }
    line([wall(-1.18,25.45),wall(-1.18,27.42),wall(1.18,27.42),wall(1.18,25.45)],.72)
  }

  // Подиум и семь ступеней, переход между круглым залом и портиком.
  slab(17,21.8,47.3,0,1.4,.85)
  for(let i=0;i<7;i++) slab(17.9-i*.15,47.3-i*.45,50-i*.45,i*.2,(i+1)*.2,.94)
  slab(16.8,21.5,32.5,1.4,26.7,.86)
  slab(17.1,21.5,32.8,26.7,27.2,.9)
  for(const s of [-1,1]){
    for(const z of [24,28,31.7]) slab(.27,z-.67,z+.67,1.4,18.15,.72,s*16.86)
    const niche = (u,y)=>[s*10.2+u,y,32.55]
    arch(niche,4.4,10.2,.84)
    arch(niche,3.8,10.2,.63)
    line([niche(-3.8,10.2),niche(-3.8,1.5),niche(3.8,1.5),niche(3.8,10.2)],.82)
    slab(.47,32.5,33,1.4,14,.95,s*4.15)
  }
  slab(5,32.5,33.4,13.8,14.55,1)
  line([[0,1.4,32.6],[0,13.8,32.6]],.84)
  for(let i=0;i<4;i++) for(const s of [-1,1]) {
    const h=2+i*2.9
    loop([[.32*s,h,32.6],[3.3*s,h,32.6],[3.3*s,h+2.4,32.6],[.32*s,h+2.4,32.6]],.56)
  }

  // Гладкие сужающиеся стволы, венцы листьев и квадратные абаки.
  function column(x,z) {
    turn([[1.03,1.4,.82],[1.03,1.86,.93,.58],[.76,2.18,.92,.86],
      [.65,14.04,.82,.54,.86],[.8,14.24,.72,.4],[1.02,15.52,.92,.6]],8,x,z)
    for(let i=0;i<8;i++){
      const a=i*tau/8
      line([polar(a-.31,.8,14.24,x,z),polar(a,1.06,15.12,x,z),
        polar(a+.31,.8,14.24,x,z)],.82)
    }
    slab(1.09,z-1.09,z+1.09,15.52,15.88,.95,x)
  }
  for(const s of [-1,1]) {
    for(const x of [2.48,6.68,10.88,15.08]) column(x*s,45.6)
    for(const z of [41.3,37]) for(const x of [6.68,15.08]) column(x*s,z)
  }

  // Антаблемент, два фронтона и фальцы скатов.
  slab(16.32,32.5,46.85,15.88,16.83,1)
  slab(16.19,32.5,46.73,16.83,18.34,.93)
  slab(16.98,32.5,47.38,18.34,18.91,1.24)
  const gable = (w,y,h,z)=>[[-w,y,z],[0,y+h,z],[w,y,z]]
  face(gable(16.92,18.91,5.82,46.85),.46)
  for(const [w,y,h,z,b] of [[16.95,18.98,5.82,47.44,1.4],[16.15,18.96,5.46,47.45,1],
    [14.1,19.36,4.55,46.9,.96],[16.65,20.05,6.12,32.88,1],[16.65,19.32,6.12,32.88,.73]]) {
    loop(gable(w,y,h,z),b)
  }
  for(const s of [-1,1]){
    const roof = (t,z)=>[s*16.95*t,24.8-5.82*t,z]
    face([roof(0,32.5),roof(0,47.44),roof(1,47.44),roof(1,32.5)],.76)
    for(let i=(s<0?1:0);i<=16;i++) line([roof(i/16,32.5),roof(i/16,47.44)],i%16?.42:1.15)
    for(let i=1;i<15;i++) line([roof(0,32.5+i),roof(1,32.5+i)],.48)
  }
}

