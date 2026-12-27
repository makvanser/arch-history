function makeMonument(g, kind) {
  const line = (points, light = 1) => g.line(points, light);
  const face = (points, light = 0.5) => g.face(points, light);
  const loop = (points, light = 1) => line([...points, points[0]], light);
  const rect = (x, y, z, w, d) => [
    [x-w/2,y,z-d/2], [x+w/2,y,z-d/2], [x+w/2,y,z+d/2], [x-w/2,y,z+d/2]
  ];
  function shell(rows, ribs = 1, light = 0.5, triangulate = false) {
    rows.forEach((row, j) => {
      loop(row, j === 0 || j === rows.length-1 ? 1.15 : 0.7);
      if (!j) return;
      const previous = rows[j-1];
      row.forEach((point, i) => {
        const next = (i+1)%row.length;
        if (triangulate) {
          face([previous[i], previous[next], row[next]], light);
          face([previous[i], row[next], point], light);
        } else {
          face([previous[i], previous[next], row[next], point], light);
        }
        if (i%ribs === 0) line([previous[i],point], 0.85);
      });
    });
  }
  function box(x,y,z,w,h,d) {
    shell([rect(x,y,z,w,d),rect(x,y+h,z,w,d)]);
  }
  function round(x,z,profile,n=12,ribs=2) {
    shell(profile.map(([y,r]) => Array.from({length:n}, (_,i) => {
      const a = (i+0.5)*Math.PI*2/n;
      return [x+r*Math.cos(a), y, z+r*Math.sin(a)];
    })), ribs);
  }
  function dome(x,y,z,r,h,n=16) {
    round(x,z,Array.from({length:6},(_,i) => {
      const a = i*Math.PI/10;
      return [y+h*Math.sin(a), Math.max(0.002,r*Math.cos(a))];
    }), n, 2);
  }
  function roof(x,y,z,w,d,h,hip=0) {
    const base = rect(x,y,z,w,d);
    const left = [x-w/2+hip,y+h,z], right = [x+w/2-hip,y+h,z];
    const panels = [[base[0],base[1],right,left],[base[2],base[3],left,right],
      [base[0],left,base[3]],[base[1],base[2],right]];
    panels.forEach(panel => { face(panel,0.8); loop(panel,1.25); });
    for(let i=1;i<9;i++) {
      const t=i/9;
      const xx=x+w*(t-0.5);
      const crest=[xx+hip*(1-2*t),y+h,z];
      line([[xx,y,z-d/2],crest,[xx,y,z+d/2]],0.32);
    }
  }
  function arch(x,y,z,r,h,d,wall,steps=10,bridge=false) {
    const profile = radius => Array.from({length:steps+1},(_,i) => {
      const a=i*Math.PI/steps;
      return [x+radius*Math.cos(a), y+h+radius*Math.sin(a)];
    });
    const inner=profile(r), outer=profile(r+wall);
    for(const offset of [-d/2,d/2]) {
      const at = ([u,v]) => [u,v,z+offset];
      line([[x+r,y,z+offset],...inner.map(at),[x-r,y,z+offset]],1.35);
      if (!bridge) line(outer.map(at),0.75);
      for(let i=0;i<steps;i++) {
        face([at(inner[i]),at(inner[i+1]),at(outer[i+1]),at(outer[i])]);
        if(i%2===0 && (!bridge || offset>0)) line([at(inner[i]),at(outer[i])],0.38);
      }
    }
    for(let i=0;i<steps;i++) {
      const edge = ([u,v]) => [[u,v,z-d/2],[u,v,z+d/2]];
      const [a,b]=edge(inner[i]), [c,e]=edge(inner[i+1]);
      face([a,b,e,c],0.68);
      if(i%2===0 && !bridge) line([a,b],0.43);
    }
  }
  function window(x,y,z,w,h,pointed=false) {
    loop([[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h*0.7,z],
      [x+(pointed?0:w/2),y+h,z],[x-(pointed?0:w/2),y+h,z],
      [x-w/2,y+h*0.7,z]],0.9);
    line([[x,y,z],[x,y+h,z]],0.43);
  }
  function rose(x,y,z,r) {
    const circle = k => Array.from({length:16},(_,i) =>
      [x+r*k*Math.cos(i*Math.PI/8),y+r*k*Math.sin(i*Math.PI/8),z]);
    const outer=circle(1), inner=circle(0.42);
    loop(outer,1.45);
    loop(inner,0.75);
    outer.forEach((p,i) => line([p,inner[i]],0.53));
  }
  function pyramid(x,y,z,w,h,d=w) {
    const corners=rect(x,y,z,w,d), peak=[x,y+h,z];
    loop(corners,1.25);
    corners.forEach((p,i) => {
      const next=corners[(i+1)%4];
      face([p,next,peak],0.66);
      line([p,peak],1.35);
      for(let j=1;j<(w<0.3?4:10);j++) {
        const t=j/(w<0.3?4:10);
        const at = ([a,b,c]) => [a+(x-a)*t,b+h*t,c+(z-c)*t];
        line([at(p),at(next)],j%3===0?0.52:0.28);
      }
    });
  }
  function minaret(x,z,h) {
    round(x,z,[[0,0.069],[0.10,0.065],[0.20,0.041],[h*0.68,0.033],[h*0.75,0.054],
      [h*0.79,0.053],[h*0.80,0.029],[h*0.92,0.028],[h,0.002]],6,3);
    line([[x,h,z],[x,h+0.058,z]],0.9);
  }
  if (kind === 'temple') {
    for(let i=0;i<3;i++) box(0,i*0.05,0,1.38-i*0.07,0.05,2.02-i*0.08);
    box(0,0.15,0,0.87,0.48,1.43);
    function column(x,z) {
      round(x,z,[[0.15,0.041],[0.55,0.031],[0.60,0.047]],6,2);
    }
    for(const z of [-0.858,0.858]) for(let i=0;i<8;i++) column((i-3.5)*0.158,z);
    for(const x of [-0.553,0.553]) for(let i=-3;i<=3;i++) column(x,i*0.206);
    box(0,0.60,0,1.22,0.09,1.85);
    box(0,0.69,0,1.29,0.026,1.91);
    const ridge = [[0,0.908,-0.955],[0,0.908,0.955]];
    for(const x of [-0.645,0.645]) {
      const panel=[[x,0.716,-0.955],[x,0.716,0.955],ridge[1],ridge[0]];
      face(panel,0.8);
      loop(panel,1.31);
      for(let i=1;i<12;i++) {
        const z=(i-6)*0.157;
        line([[x,0.716,z],[0,0.908,z]],0.37);
        line([[x*0.95,0.623,z],[x*0.95,0.677,z]],0.45);
      }
    }
    for(const z of [-0.955,0.955]) {
      const panel=[[-0.645,0.716,z],[0,0.908,z],[0.645,0.716,z]];
      loop(panel,1.45);
      face(panel,0.8);
      loop([[-0.502,0.744,z],[0,0.877,z],[0.502,0.744,z]],0.78);
    }
  } else if (kind==='aqueduct') {
    const tiers = [[0,5,0.37,0.34,0.165,0.052],[0.582,7,0.266,0.177,0.109,0.047],
      [0.932,14,0.134,0.081,0.051,0.032]];
    for(const [y,n,pitch,spring,r,cap] of tiers) {
      const depth=0.38-y*0.22, border=pitch/2-r, top=y+spring+r;
      for(let i=0;i<n;i++) {
        const x=(i-(n-1)/2)*pitch;
        const steps = n > 10 ? 4 : 6;
        arch(x,y,0,r,spring,depth,border,steps,true);
        // Bridge the curved voussoirs to the straight deck without closing the openings.
        for(const z of [-depth/2,depth/2]) {
          for(let j=0;j<steps;j++) {
            const edge=k=> {
              const a=k*Math.PI/steps;
              return [x+(r+border)*Math.cos(a),y+spring+(r+border)*Math.sin(a),z];
            };
            const a=edge(j),b=edge(j+1);
            face([a,b,[b[0],top+border,z],[a[0],top+border,z]],0.55);
          }
        }
      }
      for(let i=0;i<=n;i++) box((i-n/2)*pitch,y,0,border*2,spring,depth);
      box(0,top+border,0,n*pitch+border*2+0.024,cap,depth+0.045);
    }
  } else if (kind==='byzantine') {
    box(0,0,0,1.42,0.042,1.16);
    box(0,0.042,0,0.86,0.5,0.77);
    box(0,0.21,0,1.39,0.22,0.65);
    box(0,0.042,0.42,0.97,0.25,0.31);
    round(0,0,[[0.52,0.41],[0.62,0.41],[0.64,0.424]],16,2);
    dome(0,0.64,0,0.425,0.30);
    dome(-0.45,0.43,0,0.31,0.21,10);
    dome(0.45,0.43,0,0.31,0.21,10);
    dome(0,0.29,0.43,0.24,0.16,10);
    for(const x of [-0.84,0.84]) for(const z of [-0.48,0.48]) minaret(x,z,z<0?1.29:1.19);
    for(let i=-2;i<=2;i++) {
      window(i*0.13,0.34,0.387,0.068,0.135,true);
      window(i*0.14,0.084,0.577,0.065,0.094,true);
    }
  } else if (kind==='gothic') {
    box(0,0,0,1.10,0.053,1.28);
    box(0,0.05,-0.14,0.67,0.67,1.05);
    const base = rect(0,0.72,-0.14,0.70,1.06);
    const a=[0,0.99,-0.67], b=[0,0.99,0.39];
    for(const p of [[base[0],base[3],b,a],[base[1],base[2],b,a],[base[2],base[3],b]]) {
      face(p,0.65); loop(p,1.18);
    }
    box(0,0.053,0.46,1.01,0.62,0.30);
    for(const x of [-0.36,0.36]) {
      box(x,0.65,0.455,0.28,0.54,0.30);
      box(x,1.17,0.455,0.31,0.045,0.327);
      pyramid(x,1.215,0.455,0.28,0.483,0.286);
      line([[x,1.69,0.455],[x,1.785,0.455]],1.28);
      for(const dx of [-0.077,0.077]) window(x+dx,0.84,0.607,0.075,0.27,true);
      for(const dx of [-0.125,0.125]) pyramid(x+dx,1.2,0.584,0.056,0.17);
    }
    rose(0,0.53,0.612,0.116);
    for(const x of [-0.345,0,0.345]) {
      window(x,0.073,0.613,x===0?0.20:0.16,0.245,true);
      window(x,0.073,0.615,x===0?0.25:0.21,0.307,true);
    }
    for(const x of [-0.38,0.38]) for(let j=0;j<4;j++) {
      const z=-0.58+j*0.215, sign=Math.sign(x);
      box(x+sign*0.107,0.05,z,0.096,0.42,0.076);
      pyramid(x+sign*0.107,0.47,z,0.095,0.16,0.077);
      line([[x+sign*0.11,0.45,z],[x+sign*0.053,0.56,z],[x-sign*0.045,0.635,z]],0.95);
      for(const dz of [-0.04,0.04]) loop([[x-sign*0.043,0.33,z+dz-0.025],
        [x-sign*0.043,0.62,z+dz-0.025],[x-sign*0.043,0.68,z+dz],
        [x-sign*0.043,0.62,z+dz+0.025],[x-sign*0.043,0.33,z+dz+0.025]],0.76);
    }
  } else if (kind==='pyramid') {
    pyramid(-0.38,0,-0.18,1.16,0.74);
    pyramid(0.57,0,0.245,0.73,0.51);
    pyramid(0.64,0,-0.49,0.45,0.31);
    for(let i=0;i<3;i++) pyramid(0.31+i*0.17,0,0.76,0.139,0.09);
  } else if (kind==='dome') {
    box(0,0,0,1.55,0.044,0.95);
    box(-0.33,0.044,0,0.9,0.49,0.64);
    roof(-0.33,0.535,0,0.92,0.69,0.16);
    box(-0.58,0.04,0.38,0.26,1.06,0.255);
    for(const y of [0.29,0.55,0.79,0.98,1.1]) box(-0.58,y,0.38,0.284,0.032,0.279);
    for(const y of [0.32,0.58,0.82]) window(-0.58,y,0.51,0.083,0.14,true);
    for(const x of [-0.39,-0.23,-0.07]) window(x,0.22,0.322,0.076,0.208,true);
    round(0.37,0,[[0.044,0.39],[0.51,0.39],[0.55,0.40],[0.72,0.37]],8,1);
    round(0.37,0,[[0.72,0.39],[0.83,0.365],[0.97,0.306],[1.08,0.226],
      [1.18,0.128],[1.235,0.071]],8,1);
    round(0.37,0,[[1.235,0.077],[1.27,0.073],[1.36,0.052],[1.389,0.071],
      [1.47,0.006]],8,1);
    line([[0.37,1.47,0],[0.37,1.56,0]],1.28);
    for(let i=0;i<8;i++) {
      const a=i*Math.PI/4, points=[];
      for(let j=0;j<17;j++) {
        const t=j*Math.PI/8;
        const offset=Math.cos(t)*0.052, y=0.635+Math.sin(t)*0.047, r=0.356;
        points.push([0.37+r*Math.cos(a)-offset*Math.sin(a),y,r*Math.sin(a)+offset*Math.cos(a)]);
      }
      line(points,1.05);
    }
  } else if (kind==='pagoda') {
    for(let i=0;i<3;i++) box(0,i*0.045,0,1.13-i*0.11,0.045,0.95-i*0.09);
    for(let i=0;i<5;i++) {
      const y=0.135+i*0.265, w=0.82-i*0.108, d=w*0.88;
      box(0,y,0,w,0.188,d);
      for(let j=-2;j<=2;j++) line([[j*w/6,y+0.013,d/2],[j*w/6,y+0.165,d/2]],0.63);
      function eaves(level, width, depth, lift) {
        return rect(0,level,0,width,depth).flatMap((p,j,ends) => {
          const q=ends[(j+1)%4];
          return [[p[0],p[1]+lift,p[2]],[(p[0]+q[0])/2,level,(p[2]+q[2])/2]];
        });
      }
      shell([eaves(y+0.166,w+0.34,d+0.34,0.05),eaves(y+0.207,w+0.21,d+0.21,0.024),
        eaves(y+0.27,w*0.84,d*0.84,0)],1,0.75,true);
    }
    for(let i=0;i<6;i++) round(0,0,[[1.49+i*0.035,0.044-i*0.004],[1.50+i*0.035,0.031-i*0.004]],8,4);
    line([[0,1.46,0],[0,1.75,0]],1.24);
  } else if (kind==='ziggurat') {
    for(let i=0;i<5;i++) box(0,i*0.16,-0.12,1.90-i*0.31,0.16,1.30-i*0.23);
    box(0,0.8,-0.12,0.57,0.183,0.31);
    box(0,0.98,-0.12,0.64,0.052,0.37);
    for(let i=0;i<16;i++) {
      const z=0.77-i*0.048, y=i*0.032;
      box(0,y,z,0.29,0.032,0.055);
    }
    for(const sign of [-1,1]) {
      const x=sign*0.162;
      const panel=[[x,0,0.82],[x,0.07,0.82],[x,0.55,0.055],[x,0,0.055]];
      loop(panel,1.15); face(panel,0.75);
    }
    for(let i=0;i<4;i++) {
      const w=1.90-i*0.31, d=1.30-i*0.23, y=i*0.16;
      for(let j=-5;j<=5;j++) {
        if(j===0) continue;
        const x=j*w/12;
        line([[x,y+0.015,d/2-0.12],[x,y+0.141,d/2-0.12]],0.44);
      }
    }
  } else if (kind==='tower') {
    box(0,0,0,1.16,0.05,0.88);
    box(0,0.05,0,0.84,0.15,0.61);
    box(0,0.2,0,0.73,1.58,0.52);
    box(0,1.78,0,0.75,0.046,0.535);
    box(0,1.826,-0.08,0.37,0.095,0.29);
    for(let i=0;i<=15;i++) {
      const y=0.25+i*0.10;
      loop(rect(0,y,0,0.733,0.523), i%3===0?1.03:0.48);
    }
    for(let i=-5;i<=5;i++) for(const z of [-0.262,0.262]) {
      line([[i*0.06,0.2,z],[i*0.06,1.78,z]],i%3===0?0.95:0.49);
    }
    for(let i=-3;i<=3;i++) for(const x of [-0.367,0.367]) {
      line([[x,0.2,i*0.067],[x,1.78,i*0.067]],0.61);
    }
    for(let i=-3;i<=3;i++) window(i*0.108,0.065,0.307,0.087,0.126);
  } else if (kind==='villa') {
    box(0,0,0,1.87,0.043,1.13);
    box(-0.22,0.043,-0.14,0.99,0.30,0.51);
    for(const x of [-0.73,-0.3,0.2,0.72]) for(const z of [-0.39,0.39]) {
      round(x,z,[[0.043,0.039],[0.35,0.039]],8,2);
    }
    box(0,0.35,0,1.74,0.45,0.95);
    box(0,0.8,0,1.78,0.044,0.99);
    for(const z of [-0.477,0.477]) {
      loop([[-0.804,0.52,z],[0.803,0.52,z],[0.803,0.703,z],[-0.804,0.703,z]],1.29);
      for(let i=-7;i<=7;i++) line([[i*0.10,0.52,z],[i*0.10,0.703,z]],0.54);
    }
    for(const x of [-0.873,0.873]) {
      loop([[x,0.53,-0.39],[x,0.53,0.39],[x,0.698,0.39],[x,0.698,-0.39]],1.11);
      for(let i=-3;i<=3;i++) line([[x,0.53,i*0.10],[x,0.698,i*0.10]],0.56);
    }
    round(0.34,-0.105,[[0.844,0.29],[1.03,0.29],[1.063,0.299]],14,3);
    box(-0.42,0.844,0.125,0.39,0.219,0.17);
    line([[-0.77,0.95,0.427],[0.77,0.95,0.427],[0.77,0.95,-0.427]],1.04);
    for(let i=-5;i<=5;i++) line([[i*0.144,0.845,0.427],[i*0.144,0.95,0.427]],0.52);
  } else if (kind==='book') {
    const page=(x,z,h=0) => [x,0.14+0.28*(1-Math.exp(-3*Math.abs(x)))+z*0.12+h,z];
    const edges=[-0.87,0.87];
    for(const x of edges) {
      const sign=Math.sign(x);
      for(let i=0;i<10;i++) {
        const a=x*i/10,b=x*(i+1)/10;
        face([page(a,-0.57),page(a,0.57),page(b,0.57),page(b,-0.57)],0.85);
        line([page(a,-0.57),page(b,-0.57)],0.85);
        line([page(a,0.57),page(b,0.57)],0.9);
      }
      for(let j=0;j<6;j++) {
        const h=-j*0.016;
        for(const z of [-0.57,0.57]) line(Array.from({length:11},(_,i)=>page(x*i/10,z,h)),j===5?1.2:0.44);
        line([page(x,-0.57,h),page(x,0.57,h)],j===5?1.2:0.48);
      }
      for(let j=0;j<10;j++) {
        const z=j*0.08-0.34, a=0.14+0.045*(j%3), b=0.78-0.078*(j%4);
        line(Array.from({length:7},(_,i)=>page(sign*(a+(b-a)*i/6),z,0.009)),0.55);
      }
    }
    line([page(0,-0.58),page(0,0.58)],1.45);
  } else if (kind==='gobekli') {
    const polar = (r,y,a) => [r*Math.cos(a),y,r*Math.sin(a)];
    const sections=28;
    const ground=Array.from({length:sections},(_,i)=>polar(1.008,0,i*Math.PI*2/sections));
    face(ground,0.23);
    loop(ground,0.64);
    for(let row=0;row<3;row++) {
      for(let i=0;i<sections;i++) {
        const a=(i+row*0.48)*Math.PI*2/sections;
        const b=a+Math.PI*2/sections*0.94;
        const forward=Math.sin((a+b)/2);
        if(row===2 && forward>0.5) continue;
        const y=row*0.067, h=0.058+(i%3)*0.003, outer=0.995-row*0.019, inner=outer-0.182;
        const bottom=[polar(outer,y,a),polar(outer,y,b),polar(inner,y,b),polar(inner,y,a)];
        const top=[polar(outer,y+h,a),polar(outer,y+h,b),polar(inner,y+h,b),polar(inner,y+h,a)];
        face(top,0.59);
        face([bottom[0],bottom[1],top[1],top[0]],0.46);
        face([bottom[2],bottom[3],top[3],top[2]],0.35);
        loop(top,row===2?0.76:0.41);
        line([bottom[0],top[0]],0.48);
      }
    }
    function stele(x,z,h,w,a) {
      const dx=Math.cos(a), dz=Math.sin(a);
      const frame = (y,span,depth) => [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[
        x+u*span/2*dx-v*depth/2*dz,y,z+u*span/2*dz+v*depth/2*dx
      ]);
      shell([frame(0.013,w*0.47,w*0.52),frame(h*0.82,w*0.46,w*0.46)]);
      const cap=frame(h,w,w*0.54);
      shell([frame(h*0.82,w,w*0.54),cap],1,0.69);
      face(cap,0.74);
      if(h>0.55) {
        const mark = (u,v) => [x+u*dx-0.25*w*dz, v*h,z+u*dz+0.25*w*dx];
        line([mark(-0.064,0.65),mark(-0.073,0.38),mark(-0.019,0.31)],0.7);
        line([mark(0.064,0.65),mark(0.073,0.38),mark(0.019,0.31)],0.7);
      }
    }
    for(let i=0;i<10;i++) {
      const a=(i+0.22)*Math.PI/5;
      stele(0.715*Math.cos(a),0.715*Math.sin(a),0.365+(i%3)*0.058,0.225,a+Math.PI/2);
    }
    stele(-0.228,-0.135,0.735,0.355,0.18);
    stele(0.221,-0.11,0.782,0.367,0.18);
  } else if (kind==='djoser') {
    for(let i=0;i<6;i++) {
      const y=i*0.15, w=1.99-i*0.277, d=1.56-i*0.216;
      const bottom=rect(0,y,0,w,d), top=rect(0,y+0.15,0,w-0.115,d-0.098);
      shell([bottom,top],1,0.64);
      face(top,0.72);
      for(let j=0;j<4;j++) {
        const k=(j+1)%4;
        const at=(u,v) => bottom[j].map((c,m)=>{
          const low=c+u*(bottom[k][m]-c), high=top[j][m]+u*(top[k][m]-top[j][m]);
          return low+(high-low)*v;
        });
        for(const v of [0.33,0.66]) line([at(0,v),at(1,v)],0.41);
        const blocks=Math.ceil((j%2===0?w:d)*7);
        for(let course=0;course<3;course++) for(let block=1;block<blocks;block++) {
          const u=(block+(course%2)*0.5)/blocks;
          line([at(u,course/3),at(u,(course+1)/3)],0.29);
        }
      }
    }
  } else if (kind==='karnak') {
    box(0,0,0,1.9,0.046,1.48);
    face(rect(0,0.046,0,1.9,1.48),0.28);
    for(let row=0;row<3;row++) {
      const z=(row-1)*0.486, central=row===1;
      const h=central?1.36:0.94, r=central?0.106:0.081;
      for(let i=0;i<5;i++) {
        const x=(i-2)*0.346;
        round(x,z,[[0.046,r*1.28],[0.105,r*1.28],[0.13,r],[h*0.80,r*0.81],
          [h*0.90,r*(central?1.13:0.94)],[h*0.96,r*(central?1.48:0.62)]],6,3);
        const cap=rect(x,h,z,r*(central?2.08:1.51),r*(central?2.08:1.51));
        face(cap,0.72);
        loop(cap,1.05);
        if(central || row===2) for(const y of [0.29,h*0.54]) {
          line([[x-r*0.45,y,z+r*0.73],[x,y+0.026,z+r*0.82],[x+r*0.45,y,z+r*0.73]],0.36);
        }
      }
      if(central || row===0) {
        const w=central?1.01:0.65, x=central?-0.346:0.346;
        box(x,h,z,w,0.133,0.205);
        face(rect(x,h+0.133,z,w,0.205),0.73);
        for(let i=1;i<3;i++) line([[x+w*(i/3-0.5),h,z+0.103],[x+w*(i/3-0.5),h+0.133,z+0.103]],0.54);
      }
    }
  } else if (kind==='knossos') {
    const terrace = (x,y,z,w,h,d) => {
      box(x,y,z,w,h,d);
      face(rect(x,y+h,z,w,d),0.68);
      for(let i=1;i<Math.floor(w*7);i++) {
        const u=x-w/2+i*w/Math.floor(w*7);
        line([[u,y,z+d/2],[u,y+h,z+d/2]],0.41);
      }
    };
    terrace(0,0,-0.05,1.95,0.084,1.39);
    terrace(-0.26,0.084,-0.14,1.39,0.107,1.16);
    terrace(-0.27,0.191,-0.16,1.25,0.087,1.03);
    terrace(0.59,0.084,-0.32,0.65,0.25,0.71);
    terrace(0.66,0.334,-0.39,0.52,0.14,0.55);
    for(let i=0;i<6;i++) terrace(0.53,0.084+i*0.033,0.46-i*0.105,0.48,0.033,0.115);
    box(-0.295,0.278,-0.464,1.19,0.67,0.243);
    box(-0.827,0.278,-0.11,0.153,0.64,0.68);
    for(const x of [-0.665,-0.282,0.1]) {
      const z=0.262;
      box(x,0.278,z,0.17,0.047,0.16);
      round(x,z,[[0.325,0.047],[0.711,0.071],[0.75,0.091],[0.778,0.095],[0.802,0.073]],10,2);
      box(x,0.802,z,0.222,0.058,0.204);
    }
    box(-0.278,0.86,-0.1,1.254,0.11,0.946);
    box(-0.278,0.97,-0.1,1.318,0.063,1.008);
    face(rect(-0.278,1.033,-0.1,1.318,1.008),0.82);
    for(const x of [-0.68,-0.48,-0.28,-0.08,0.12]) {
      line([[x,0.885,0.375],[x,0.948,0.375]],0.48);
      window(x,0.423,-0.341,0.095,0.179);
    }
  } else if (kind==='gate') {
    const stone = (x,y,z,w,h,d,shift=0) => {
      const taper=0.045;
      const low=rect(x,y,z,w,d), high=rect(x+shift,y+h,z,w-taper,d-0.027);
      shell([low,high],1,0.52);
      face(high,0.65);
    };
    for(const side of [-1,1]) {
      stone(side*0.468,0,0,0.357,0.688,0.488,-side*0.051);
      for(let row=0;row<4;row++) {
        const y=row*0.211;
        stone(side*(0.804-(row%2)*0.045),y,-0.04,0.345,0.203,0.539,(row%2?-1:1)*0.021);
      }
      stone(side*0.648,0.844,-0.066,0.305,0.139,0.46);
      stone(side*0.487,0.983,-0.079,0.29,0.161,0.412);
      stone(side*0.304,1.134,-0.093,0.29,0.15,0.368);
    }
    stone(0,0.688,0,1.173,0.171,0.51);
    const tri=[[-0.496,0.859,0.215],[0.496,0.859,0.215],[0,1.365,0.192]];
    const backTri=tri.map(([x,y,z])=>[x,y,z-0.2]);
    face(tri,0.64);
    for(let i=0;i<3;i++) face([tri[i],backTri[i],backTri[(i+1)%3],tri[(i+1)%3]],0.39);
    loop(tri,1.45);
    const relief = (x,y,bias=0) => [x,y,0.22-(y-0.859)*0.045+bias];
    loop([relief(-0.059,0.897),relief(0.059,0.897),relief(0.035,1.181),relief(-0.035,1.181)],1.01);
    line([relief(-0.091,1.187),relief(0.091,1.187),relief(0.074,1.215),relief(-0.074,1.215),relief(-0.091,1.187)],0.84);
    for(const s of [-1,1]) {
      const pts=[[0.059,0.927],[0.158,0.927],[0.23,0.955],[0.299,0.935],[0.321,0.962],
        [0.23,0.995],[0.173,0.989],[0.134,1.039],[0.169,1.105],[0.135,1.138],
        [0.103,1.106],[0.071,1.026],[0.059,1.002]].map(([x,y])=>relief(s*x,y));
      loop(pts,0.88);
    }
  } else if (kind==='arch') {
    box(0,0,0,1.47,0.08,0.67);
    for(const x of [-0.525,0.525]) {
      box(x,0.08,0,0.39,0.68,0.56);
      for(const z of [-0.278,0.278]) {
        box(x,0.115,z,0.23,0.064,0.10);
        round(x,z,[[0.179,0.071],[0.219,0.067],[0.68,0.055],[0.718,0.081]],10,2);
        box(x,0.718,z,0.189,0.062,0.13);
      }
    }
    arch(0,0.08,0,0.327,0.49,0.555,0.225);
    for(const z of [-0.278,0.278]) for(let i=0;i<12;i++) {
      const a=i*Math.PI/12,b=(i+1)*Math.PI/12;
      const at = t => [0.552*Math.cos(t),0.57+0.552*Math.sin(t),z];
      const p=at(a),q=at(b);
      face([p,q,[q[0],1.128,z],[p[0],1.128,z]],0.62);
    }
    box(0,1.125,0,1.47,0.06,0.65);
    box(0,1.185,0,1.29,0.22,0.51);
    box(0,1.405,0,1.45,0.052,0.64);
    for(const z of [-0.257,0.257]) {
      loop([[-0.46,1.227,z],[0.46,1.227,z],[0.46,1.354,z],[-0.46,1.354,z]],0.84);
      for(let i=-5;i<=5;i++) line([[i*0.077,1.256,z],[i*0.077,1.321,z]],0.43);
    }
  }
}
