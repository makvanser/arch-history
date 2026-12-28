// Айя-София, османская фаза. X на восток. План по Hagia-Sophia-Grundriss.
// Основные размеры в метрах, участки контрфорсов и профили экседр по фото.
module.exports=(_, {loft,box:B,cone:K,cyl:C,beam:L,arch:A,poly:P,crossPoly:V})=>{
 const both=[-1,1],pi=Math.PI
 function cap(x,y,z,r,h,n){
  for(let i=0;i<5;i++){
   const a=i*pi/10,b=(i+1)*pi/10
   K(x,y,z+h*Math.sin(a),r*Math.cos(a),i===4?0:r*Math.cos(b),h*(Math.sin(b)-Math.sin(a)),n)
  }
 }
 B(0,0,0,73.5,69.5,1)
 B(-42,0,0,11,67,17)
 B(-49,0,0,4,62,11)
 C(36,0,0,6.5,18,12);cap(36,0,18,6.7,5,12)
 for(const s of both){
  B(0,s*25,1,73,17,17)
  B(0,s*18,18,36,4,17)
  A(0,s*20,16,31,1.3,35-13,1.5)
  for(const k of [-2,-1,0,1,2])A(k*4,s*20.1,21,2.5,1,5.5,.45)
  for(const t of both){
   const x=17*s,y=17*t
   B(x,y,0,6,7,39)
   B(x,26*t,0,5.5,12,32)
   B(x,33*t,0,6,4,23)
   B(x,36*t,0,7,3,13)
   // Квадрат подпружных арок, четыре переходных паруса, показанных поясами.
   for(let j=0;j<6;j++){
    const a=14-10*Math.sqrt(j/6)
    P([[16*s,16*t],[a*s,16*t],[16*s,a*t]],27+j*2,2)
   }
   C(24*s,13*t,1,7.2,18,12)
   cap(24*s,13*t,19,7.4,6.2,12)
  }
  // Профиль полукупола, отсечённый у подпружной арки.
  const semi=(r,z)=>Array.from({length:17},(_,j)=>{
   const a=pi*(j/16-.5)
   return [s*(16+r*Math.cos(a)),s*r*Math.sin(a),z]
  })
  loft([semi(15.5,1),semi(15.5,25),semi(14.32,30),semi(10.96,34.19),semi(5.93,37),semi(.12,38)])
  B(s*15,0,26,3.5,30,11.99)
  B(33*s,0,1,6,13,20)
 }
 C(0,0,37.8,16.4,4.5,40)
 for(let j=0;j<40;j++){
  const a=j*pi/20
  B(16.55*Math.cos(a),16.55*Math.sin(a),38,.92,.72,4.7,j*9)
 }
 cap(0,0,42.5,16.6,13.1,40)
 L(0,0,55.6,0,0,58,.3)
 for(const s of both)for(const t of both){
  const west=s<0,x=west?-43:38,y=36*t,r=west?2.6:t<0?2.1:1.85
  const n=west?14:t<0?20:10
  B(x,y,0,r*2.7,r*2.7,12)
  K(x,y,12,r*1.35,r,6,n)
  K(x,y,18,r,r*.85,24,n)
  K(x,y,42,r*.85,r*1.3,2,n)
  C(x,y,44,r*1.3,1,n)
  C(x,y,45,r*.77,6,n)
  K(x,y,51,r*.88,0,9,n)
 }
}