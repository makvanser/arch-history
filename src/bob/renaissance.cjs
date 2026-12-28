// Santa Maria del Fiore. Запад слева, центр средокрестия в начале координат.
// Опера собора — 153 × 90 м, 90 м до фонаря, колокольня 15 × 84,7 м.
// Промежуточные отметки и профили — пропорциональное чтение южного фасада.
module.exports=(_, {box:B,cone:K,beam:L,ball:S,crossRoof:T})=>{
 const oct=(x,y,z,r,s,h)=>K(x,y,z,r,s,h,8,22.5)
 const pair=f=>{for(const sign of [-1,1])f(sign)}
 B(-65,0,0,86,38,22)
 B(-65,0,22,86,20,12)
 T(-65,0,34,86,21,4)
 for(const h of [19,22,24,33])B(-65,0,h,86,h<=22?38.7:20.7,.55)
 const eye=(x,y,z,r,ang)=>{
  let last
  for(let k=0;k<=16;k++){
   const a=k*Math.PI/8,p=[x-r*Math.cos(a)*Math.sin(ang),y+r*Math.cos(a)*Math.cos(ang),z+r*Math.sin(a)]
   if(last)L(...last,...p,.32,5)
   last=p
  }
 }
 pair(s=>{
  for(let k=0;k<4;k++){
   const x=-97.5+21*k
   eye(x,s*10.12,28.5,2.9,Math.PI/2)
   B(x-9.5,19*s,0,1.6,1.6,23)
   for(const j of [-1,1])B(x+j*1.3,19*s,5,.42,.75,11)
   for(const j of [-1,1])L(x+j*1.3,19*s,16,x,19*s,18,.32)
  }
 })
 eye(-108.15,0,27,4.6,0)
 for(const y of [-13,0,13])pair(s=>L(-108,y+s*4,10,-108,y,16,.45))
 for(const y of [-18.6,-10,10,18.6]){
  const h=Math.abs(y)<15?35:23
  B(-108,y,0,1.5,1.5,h)
  K(-108,y,h,1.2,0,3,4)
 }
 // Три трибуны, у каждой пояс из пяти капелл.
 for(const a of [-Math.PI/2,0,Math.PI/2]){
  const x=24*Math.cos(a),y=24*Math.sin(a)
  oct(x,y,0,16,16,24)
  oct(x,y,24,16.5,11,6)
  oct(x,y,30,11,4,4)
  for(let j=-2;j<=2;j++){
   const t=a+j*Math.PI/4
   B(x+17*Math.cos(t),y+17*Math.sin(t),0,8,12,15,t*180/Math.PI)
   B(x+17*Math.cos(t),y+17*Math.sin(t),15,8.3,12.2,.7,t*180/Math.PI)
  }
 }
 oct(0,0,0,27.5,27.5,55)
 for(const h of [36,39,52,54])oct(0,0,h,28,28,.8)
 for(let k=0;k<8;k++){
  const a=k*Math.PI/4
  eye(25.5*Math.cos(a),25.5*Math.sin(a),46,4,a)
 }
 const profile=[[55,27.5],[62,26.35],[69,23.8],[76,19.7],[83,13.8],[90,5.6]]
 for(let i=1;i<profile.length;i++){
  const [z,r]=profile[i-1],[h,s]=profile[i]
  oct(0,0,z,r,s,h-z)
  for(let k=0;k<8;k++){
   const a=(k+.5)*Math.PI/4,c=Math.cos(a),d=Math.sin(a)
   L(c*r,d*r,z,c*s,d*s,h,.64)
  }
 }
 oct(0,0,90,5.9,5.9,1.4)
 oct(0,0,91.4,4.3,4.3,10)
 oct(0,0,101.4,4.7,.8,9.6)
 S(0,0,112,1.3,1.3,1.3)
 L(0,0,113,0,0,116,.22)
 L(0,-1,114.7,0,1,114.7,.2)
 // Отдельная кампанила. Верхние ярусы с проёмами между стойками.
 const x=-99,y=-30
 B(x,y,0,14,14,40)
 for(const a of [-6.5,6.5])for(const b of [-6.5,6.5])oct(x+a,y+b,0,1.1,1.1,83)
 for(const z of [1,14,27,39,52,65,80,82,83.5])B(x,y,z,z>81?17:15,z>81?17:15,1.2)
 for(const z of [40,53,66]){
  const h=z===66?14:12
  pair(s=>{
   for(const j of [-5.5,0,5.5]){
    if(j===0&&z===66)continue
    B(x+j,y+s*6,z,1.6,1.6,h)
    B(x+s*6,y+j,z,1.6,1.6,h)
   }
   for(const j of z===66?[-3,-1,1,3]:[-2.75,2.75]){
    B(x+j,y+s*6,z,.38,.38,h-2)
    B(x+s*6,y+j,z,.38,.38,h-2)
   }
  })
  B(x,y,z+h-2,14,14,2)
 }
}