// Координаты хранятся в долях общей габаритной длины. Загрузка только видимых макетов.
function unpackBob(kind,registry=bobMeshes){
  const raw=atob(registry[kind])
  const read=i=>raw.charCodeAt(i*2)|(raw.charCodeAt(i*2+1)<<8)
  const count=read(0),points=[],edges=[],faces=[]
  let i=2
  for(let j=0;j<count;j++){
    const x=read(i++),y=read(i++),z=read(i++)
    points.push([(x/65535-.5)*1.75,y/65535*1.75,(z/65535-.5)*1.75])
  }
  for(let j=0;j<read(1);j++){
    const indices=[read(i++),read(i++),read(i++)]
    const face=indices.map(k=>points[k&32767])
    faces.push(face)
    for(let k=0;k<3;k++)if(indices[k]&32768)edges.push([face[k],face[(k+1)%3]])
  }
  return {points,faces,edges}
}
// Рендерер использует один буфер на тип здания. Геометрия остаётся на GPU
// при поворотах камеры, смене фокуса и изменении масштаба.
function makeProjector(surface,glow){
  const gl=surface.getContext('webgl',{alpha:true,antialias:true,depth:true})
  if(!gl)return null
  const bloom=glow.getContext('2d')
  function shader(type,code){
    const s=gl.createShader(type)
    gl.shaderSource(s,code);gl.compileShader(s)
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
    return s
  }
  const program=gl.createProgram()
  gl.attachShader(program,shader(gl.VERTEX_SHADER,`
    attribute vec4 point;
    attribute vec3 normal;
    uniform vec4 lens,rotation,obj;
    uniform vec3 origin;
    uniform float bearing,mode,pixel,shift;
    varying float intensity,elevation,depth,rim;
    void main(){
      float c=cos(bearing),s=sin(bearing);
      mat3 turn=mat3(c,0.,s, 0.,1.,0., -s,0.,c);
      vec3 p=turn*point.xyz*obj.w+obj.xyz-origin;
      vec3 across=vec3(rotation.x,0.,-rotation.y);
      vec3 front=vec3(rotation.y*rotation.z,rotation.w,rotation.x*rotation.z);
      vec3 up=cross(front,across);
      float d=1250.-dot(p,front);
      float offset=mode==1.?0.:min(1.25,obj.w*.007);
      gl_Position=vec4(lens.x*dot(p,across)+shift*d,lens.y*dot(p,up)+lens.z*d,
        (1.007*d-32.112)-offset*.022,d);
      gl_PointSize=clamp(lens.w*pixel/d,1.,3.);
      vec3 n=turn*normal;
      rim=1.-abs(dot(n,front));
      intensity=point.w;
      elevation=point.y;
      depth=d;
    }`))
  gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`
    precision highp float;
    uniform float mode,light,time;
    uniform vec3 tint;
    varying float intensity,elevation,depth,rim;
    float hash(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
    void main(){
      float band=fract(elevation*.42-time*.083);
      float scan=exp(-100.*abs(band-.54));
      float lum=intensity*light;
      vec3 col=tint;
      if(mode==1.){
        float l=sin(elevation*478.)*.5+.5;
        float v=lum*(.20+.34*pow(rim,2.)+.24*l*l+.20*hash(gl_FragCoord.xy)+scan*.5);
        col=vec3(.018,.038,.043)+tint*v;
      }else if(mode==2.){
        col=(tint*.85+vec3(.26,.19,.12))*lum*(.61+scan);
      }else if(mode==3.){
        col=(tint+vec3(.21,.08,.05))*lum*(.24+scan*.6);
      }else{
        col=tint*lum*.078;
      }
      gl_FragColor=vec4(col,1.);
    }`))
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const u=Object.fromEntries('shift lens rotation obj origin bearing mode pixel light time tint'.split(' ').map(n=>[n,gl.getUniformLocation(program,n)]))
  const coord=gl.getAttribLocation(program,'point'),normal=gl.getAttribLocation(program,'normal')
  gl.enableVertexAttribArray(coord);gl.enableVertexAttribArray(normal)
  const cache=new Map()
  let cacheBytes=0
  const budget=matchMedia('(pointer:coarse)').matches?48*1024*1024:96*1024*1024
  function shape(kind){
    if(cache.has(kind)){
      const data=cache.get(kind)
      cache.delete(kind);cache.set(kind,data)
      return data
    }
    const triangles=[],wire=[],grain=[]
    let seed=531
    function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
    const g={
      face(points,b=1){
        for(let i=2;i<points.length;i++){
          const a=points[0],v=points[i-1],w=points[i]
          const lx=v[0]-a[0],ly=v[1]-a[1],lz=v[2]-a[2]
          const rx=w[0]-a[0],ry=w[1]-a[1],rz=w[2]-a[2]
          let nx=ly*rz-lz*ry,ny=lz*rx-lx*rz,nz=lx*ry-ly*rx
          const size=Math.hypot(nx,ny,nz)
          if(size<1e-9)continue
          nx/=size;ny/=size;nz/=size
          triangles.push(a[0],a[1],a[2],b,nx,ny,nz,v[0],v[1],v[2],b,nx,ny,nz,w[0],w[1],w[2],b,nx,ny,nz)
          const count=Math.floor(size*(kind==='pantheon'?1550:380)+rnd())
          for(let j=0;j<count;j++){
            const s=Math.sqrt(rnd()),t=rnd()
            grain.push(a[0]+s*(t*lx+(1-t)*rx),a[1]+s*(t*ly+(1-t)*ry),
              a[2]+s*(t*lz+(1-t)*rz),b*(.3+1.8*rnd()),nx,ny,nz)
          }
        }
      },
      line(points,b=1){
        for(let i=1;i<points.length;i++)for(const p of [points[i-1],points[i]])wire.push(p[0],p[1],p[2],b,0,0,0)
      }
    }
    if(typeof kind==='string'&&kind.startsWith('bob:')){
      const {faces,edges}=unpackBob(kind)
      for(const face of faces)g.face(face,.75)
      for(const edge of edges)g.line(edge,.78)
    }else if(Object.hasOwn(namedMeshes,kind)&&kind!=='pyramid'){
      const {faces,edges}=unpackBob(kind,namedMeshes)
      for(const f of faces)g.face(f,.75)
      for(const e of edges)g.line(e,.78)
    }else if(kind && typeof kind==='object'){
      const {vertices,faces=[],edges=[]}=kind
      const lo=[Infinity,Infinity,Infinity],hi=lo.map(v=>-v)
      for(const p of vertices)p.forEach((v,i)=>{lo[i]=Math.min(lo[i],v);hi[i]=Math.max(hi[i],v)})
      const scale=1.75/(Math.max(...hi.map((v,i)=>v-lo[i]))||1)
      const origin=lo.map((v,i)=>i===1?v:(v+hi[i])/2)
      const points=vertices.map(p=>p.map((v,i)=>(v-origin[i])*scale))
      for(const face of faces){
        const polygon=face.map(i=>points[i])
        g.face(polygon,.6)
        if(!edges.length)g.line([...polygon,polygon[0]],.8)
      }
      for(const edge of edges)g.line(edge.map(i=>points[i]))
    }else if(kind==='pantheon')makePantheon(g)
    else if(kind==='colosseum')makeColosseum(g)
    else if(kind==='assyria'||kind==='corinth')makeAncient(g,kind)
    else if(['appian-way','fabricius','trajan','caracalla','maxentius','marcellus','constantine'].includes(kind))makeRoman(g,kind)
    else makeMonument(g,kind)
    const buffer=gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
    const upload=new Float32Array(triangles.length+wire.length+grain.length)
    upload.set(triangles);upload.set(wire,triangles.length);upload.set(grain,triangles.length+wire.length)
    gl.bufferData(gl.ARRAY_BUFFER,upload,gl.STATIC_DRAW)
    // Выборка вершин для кадрирования и привязки выносной линии к силуэту.
    const samples=[]
    for(const array of [triangles,wire]){
      const step=7*Math.max(1,Math.floor(array.length/7/950))
      for(let i=0;i<array.length;i+=step)samples.push(array[i],array[i+1],array[i+2])
    }
    const data={samples,buffer,bytes:upload.byteLength,faces:triangles.length/7,lines:wire.length/7,dots:grain.length/7}
    // Выгружаем давно не использованные буферы. Текущий набор нужен и для линий.
    while(cache.size>=64||cacheBytes+data.bytes>budget&&cache.size>1){
      const oldest=cache.keys().next().value
      if(visible.has(oldest))break
      cacheBytes-=cache.get(oldest).bytes
      gl.deleteBuffer(cache.get(oldest).buffer)
      cache.delete(oldest)
    }
    cache.set(kind,data);cacheBytes+=data.bytes
    return data
  }
  const visible=new Set()
  function render(cam,models,t,quick=false){
    visible.clear();for(const m of models)visible.add(m.kind)
    const {w,h,cy,f,ca,sa,cp,sp,center,dpr}=cam
    gl.viewport(0,0,surface.width,surface.height)
    gl.clearColor(0,0,0,0)
    gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)
    gl.uniform1f(u.shift,2*cam.cx/w-1)
    gl.uniform4f(u.lens,2*f/w,2*f/h,1-2*cy/h,f)
    gl.uniform4f(u.rotation,ca,sa,cp,sp)
    gl.uniform3fv(u.origin,center)
    gl.uniform1f(u.time,t)
    gl.uniform1f(u.pixel,dpr*1.28)
    gl.blendFunc(gl.ONE,gl.ONE)
    function bind(m){
      const mesh=shape(m.kind)
      gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buffer)
      gl.vertexAttribPointer(coord,4,gl.FLOAT,false,28,0)
      gl.vertexAttribPointer(normal,3,gl.FLOAT,false,28,16)
      gl.uniform4f(u.obj,...m.at,m.size)
      gl.uniform1f(u.bearing,m.angle)
      gl.uniform3fv(u.tint,m.tint)
      gl.uniform1f(u.light,m.light)
      return mesh
    }
    gl.disable(gl.BLEND)
    gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1)
    gl.uniform1f(u.mode,1)
    for(const m of models)gl.drawArrays(gl.TRIANGLES,0,bind(m).faces)
    gl.disable(gl.POLYGON_OFFSET_FILL)
    gl.depthMask(false);gl.enable(gl.BLEND)
    for(const m of models){
      const b=bind(m)
      gl.uniform1f(u.mode,2);gl.drawArrays(gl.LINES,b.faces,b.lines)
      if(quick)continue
      gl.uniform1f(u.mode,3);gl.drawArrays(gl.POINTS,b.faces+b.lines,b.dots)
      gl.depthFunc(gl.GREATER);gl.uniform1f(u.mode,0)
      gl.drawArrays(gl.LINES,b.faces,b.lines);gl.depthFunc(gl.LEQUAL)
    }
    bloom.clearRect(0,0,glow.width,glow.height)
    if(!quick&&models.length)bloom.drawImage(surface,0,0,glow.width,glow.height)
  }
  function outline(kind,bearing,size,cam){
    const v=shape(kind).samples,c=Math.cos(bearing)*size,s=Math.sin(bearing)*size
    let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity,score=-Infinity,tip
    for(let i=0;i<v.length;i+=3){
      const x=c*v[i]-s*v[i+2],y=v[i+1]*size,z=s*v[i]+c*v[i+2]
      const depth=cam.sa*x+cam.ca*z
      const k=cam.f/(1250-depth*cam.cp-y*cam.sp)
      const u=(x*cam.ca-z*cam.sa)*k,b=(depth*cam.sp-y*cam.cp)*k
      left=Math.min(left,u);right=Math.max(right,u);top=Math.min(top,b);bottom=Math.max(bottom,b)
      if(u-b>score){score=u-b;tip=[u,b]}
    }
    return {left,right,top,bottom,tip}
  }
  function release(kind){
    visible.delete(kind)
    const data=cache.get(kind)
    if(!data)return
    cacheBytes-=data.bytes
    gl.deleteBuffer(data.buffer)
    cache.delete(kind)
  }
  return {render,outline,release}
}