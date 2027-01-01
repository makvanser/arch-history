const comparisonData={"pantheon":{"sources":[["https://direzionemuseiroma.cultura.gov.it/pantheon/cenni-storici/","Национальные музеи Рима","National Museums of Rome"],["https://direzionemuseiroma.cultura.gov.it/pantheon/","Дирекция музеев Рима","Rome museums directorate"]],"dimensions":[[["Диаметр зала","Hall diameter"],43.3,"m",0],[["Высота зала","Hall height"],43.3,"m",0]],"materials":["В портике стоят гранитные колонны. Купол ротонды выполнен из римского бетона.","Granite columns support the portico. The rotunda is vaulted in Roman concrete."]},"maison-carree":{"sources":[["https://www.nimes.fr/fileadmin/mediatheque/maison-carree/reglementation/charte-protection-utilisation-maison-carree-abords.pdf#page=4","Город Ним · с. 4","City of Nîmes · p. 4"],["https://www.arenes-nimes.com/histoire-de-la-maison-carree/","Арены Нима","Arènes de Nîmes"]],"dimensions":[[["Ширина храма","Temple width"],15,"m",0],[["Высота храма","Temple height"],17,"m",0],[["Длина по данным города","Length reported by the city"],32,"m",0],[["Длина по данным Арен Нима","Length reported by Arènes de Nîmes"],26,"m",1]],"note":["Источники расходятся в длине. Границы обмера не уточнены.","The two sources disagree on length. They do not specify the measurement limits."],"style":["Римская архитектура эпохи Августа, коринфский ордер","Augustan Roman architecture, Corinthian order"],"type":["Храм императорского культа","Temple of the imperial cult"],"composition":["Перед храмом на высоком подиуме расположена фронтальная лестница. С северной стороны она ведёт в портик перед закрытым залом, целлой.","A frontal stair climbs the high podium on the north side. It leads into the portico in front of the enclosed chamber, the cella."],"materials":["Храм построен из известняка. Из 30 колонн 20 частично утоплены в стены.","The temple is built of limestone. Of its 30 columns, 20 are engaged in the walls."],"features":["По фризу проходит растительный орнамент с птицами. Первоначальный интерьер римского храма не сохранился.","A scroll of foliage with birds runs along the frieze. The original Roman interior has not survived."]},"colosseum":{"sources":[["https://marble.nd.edu/item/142b49cb-48a3-4f1e-8de9-38d69e52ce13","Университет Нотр-Дам","University of Notre Dame"],["https://www.turismoroma.it/it/node/1155","Город Рим","City of Rome"]],"dimensions":[[["Большая ось амфитеатра","Major axis of amphitheatre"],188,"m",0],[["Большая ось по данным города","Major axis reported by the city"],189,"m",1],[["Малая ось","Minor axis"],156,"m",0],[["Высота фасада","Façade height"],48.5,"m",0]],"note":["Две публикации расходятся на метр по большой оси. Это размеры здания, без привязки к размерам арены.","The published lengths differ by one metre. These figures describe the building, not the arena floor."],"materials":["Фасад сложен из травертина. Деревянный настил арены закрывал подземные помещения.","The façade is built of travertine. A wooden arena floor covered the underground chambers."]},"library-celsus":{"sources":[["https://www.oeaw.ac.at/en/news/preserving-world-cultural-heritage-austrian-researchers-start-conservation-of-the-celsus-library-in-ephesos","Австрийская академия наук","Austrian Academy of Sciences"]],"dimensions":[[["Ширина фасада","Façade width"],21,"m",0],[["Высота фасада","Façade height"],16,"m",0,">"],[["Площадь зала","Hall area"],178,"m²",0]],"materials":["Двухъярусный фасад сложен из мрамора. При его повторной сборке в 1970–1978 годах к сохранившимся деталям добавили новые материалы.","The two-storey façade is made of marble. Its reassembly in 1970–1978 combined surviving elements with new material."]}};
// URL имеет приоритет над последним выбором. Сайт работает и без localStorage.
const langCode=new URLSearchParams(location.search).get('lang')
let remembered
try{remembered=localStorage.getItem('arch-history-language')}catch{}
const english=(['en','ru'].includes(langCode)?langCode:['en','ru'].includes(remembered)?remembered:'en')==='en'
const tr=(ru,en)=>english?en:ru
const atlasName=tr('История архитектуры','History of Architecture')
const uiEN={
 'История архитектуры':atlasName,'К началу':'Back to the start','Поиск':'Search','Поиск по атласу':'Search the atlas','Каталог':'Catalogue','Об атласе':'About',
 'Весь граф':'Full graph','Трёхмерный граф':'3D graph','Вращайте стрелками. Клавиши плюс и минус меняют масштаб. Для выбора темы откройте каталог.':'Use arrow keys to orbit and plus or minus to zoom. Select a topic in the catalogue.',
 'Вращать автоматически':'Auto rotate','Приблизить':'Zoom in','Отдалить':'Zoom out','Вернуть ракурс':'Reset view','Развернуть граф':'Expand graph',
 'Потяните для вращения':'Drag to orbit','Прокрутить к ранним эпохам':'Earlier eras','Прокрутить к поздним эпохам':'Later eras','Эпохи':'Eras',
 'Закрыть':'Close','Стиль, здание, страна или технология':'Style, building, country or technique','Статья':'Article','Фотография':'Photograph',
 'Трёхмерный атлас мировой архитектуры. Стили, памятники и строительные технологии от неолита до наших дней.':'A 3D atlas of world architecture from the Neolithic to the present.',
 'Для интерактивного атласа включите JavaScript в браузере.':'Enable JavaScript to explore the atlas.'
}
function localiseShell(){
  document.documentElement.lang=tr('ru','en')
  if(english){
    const info=document.querySelectorAll('#about p:not(#count)')
    const paragraphs=[
      'Select a model, point or label to focus on a topic. The article opens alongside the model. Close it with the cross or Escape to return. Models are schematic. Lines indicate relationships explained in the articles. In the initial view, time runs from left to right. The scale varies across historical intervals.',
      'Zoom out to see all cultures. Select a group name to zoom in. Left-drag to orbit, Shift + left-drag to pan. Drag the ticks below to move through time. Zoom with the mouse wheel, pinch gesture or buttons. Choose a chapter below the timeline. Chapters can overlap in time.',
      'Press / to search and Esc to close a panel. Arrow keys rotate the focused graph or step through topics when focus is outside the graph. Press 0 to reset the view.',
      'Periods overlap. The date of an architectural tradition may differ from that of its example. Each article includes sources and image credits.'
    ]
    info.forEach((p,i)=>p.textContent=paragraphs[i])
    for(const el of document.querySelectorAll('*')){
      for(const attr of ['title','aria-label','placeholder','content']){
        const value=el.getAttribute(attr)
        if(Object.hasOwn(uiEN,value))el.setAttribute(attr,uiEN[value])
      }
      for(const node of el.childNodes)if(node.nodeType===3&&Object.hasOwn(uiEN,node.nodeValue))node.nodeValue=uiEN[node.nodeValue]
    }
  }
  const language=document.querySelector('#language')
  language.title=tr('Switch to English','На русский')
  language.setAttribute('aria-label',language.title)
  language.innerHTML='<span lang="ru">RU</span><i></i><span lang="en">EN</span>'
  language.onclick=()=>{
    const next=tr('en','ru')
    try{localStorage.setItem('arch-history-language',next)}catch{}
    const url=new URL(location.href)
    url.searchParams.set('lang',next)
    if(typeof rememberInspection==='function')rememberInspection(url.href)
    location.replace(url)
  }
}
localiseShell()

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
    const {faces,edges}=unpackBob(kind,namedMeshes)
    // Вершина Хуфу северо-восточнее центра общей рамки.
    const main=p=>p[0]>0 && p[2]<-.36 && p[1]>.28
    for(const f of faces) face(f,f.some(main)?1.3:.65)
    for(const e of edges) line(e,e.some(main)?1.55:.73)
  } else if (kind==='dome') {
    const {faces,edges}=unpackBob(kind,namedMeshes)
    for(const f of faces) face(f,.75)
    for(const e of edges) line(e,.78)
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
    if(kind?.packed||typeof kind==='string'&&kind.startsWith('bob:')){
      const {faces,edges}=kind.packed?unpackBob('packed',kind):unpackBob(kind)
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
    let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
    for(let i=0;i<v.length;i+=3){
      const x=c*v[i]-s*v[i+2],y=v[i+1]*size,z=s*v[i]+c*v[i+2]
      const depth=cam.sa*x+cam.ca*z
      const k=cam.f/(1250-depth*cam.cp-y*cam.sp)
      const u=(x*cam.ca-z*cam.sa)*k,b=(depth*cam.sp-y*cam.cp)*k
      left=Math.min(left,u);right=Math.max(right,u);top=Math.min(top,b);bottom=Math.max(bottom,b)
    }
    return {left,right,top,bottom}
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

// Общие для обеих локалей файлы. Для file: браузер разрешает соседние
// классические скрипты, но блокирует fetch. Устаревший скрипт не меняет сцену.
const bobMeshes=Object.create(null),namedMeshes=Object.create(null)
function atlasPayload(pair){
  document.currentScript?.acceptPayload?.(pair)
}
function localPayload(file,signal){
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    let pair
    const finish=()=>{
      signal.removeEventListener('abort',finish)
      script.remove()
      script.acceptPayload=null
      if(pair&&!signal.aborted)resolve(pair)
      else reject(new Error(file))
    }
    script.acceptPayload=value=>{pair=value}
    script.onload=script.onerror=finish
    signal.addEventListener('abort',finish,{once:true})
    script.src='./'+file
    document.head.append(script)
  })
}
async function readPayload(meta,signal){
  if(location.protocol==='file:')return localPayload(meta.file,signal)
  const response=await fetch('./'+meta.file,{signal})
  if(!response.ok)throw new Error(String(response.status))
  const buffer=await response.arrayBuffer()
  if(buffer.byteLength!==meta.bytes)throw new Error(meta.file)
  if(crypto.subtle){
    const hash=await crypto.subtle.digest('SHA-256',buffer)
    const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('')
    if(hex!==meta.sha256)throw new Error(meta.file)
  }
  return JSON.parse(new TextDecoder().decode(buffer).slice('atlasPayload('.length,-2))
}
function modelStore(release){
  const cache=new Map()
  let current,bytes=0
  const key='atlas:language-model'
  let resume
  try{
    resume=JSON.parse(sessionStorage.getItem(key))
    sessionStorage.removeItem(key)
  }catch{}
  function remember(id){
    const hit=cache.get(id)
    if(hit)try{sessionStorage.setItem(key,JSON.stringify([modelManifest[id].sha256,id,hit.value]))}catch{}
  }
  async function select(node,notify){
    current?.abort()
    current=null
    const {id}=node,meta=modelManifest[id]
    if(!meta){notify(node.overview?'overview':'ready');return}
    if(cache.has(id)){
      const entry=cache.get(id)
      cache.delete(id);cache.set(id,entry)
      notify('ready');return
    }
    const controller=current=new AbortController()
    notify('loading')
    const timer=setTimeout(()=>controller.abort(),15000)
    try{
      const pair=resume?.[0]===meta.sha256?resume.slice(1):await readPayload(meta,controller.signal)
      if(current!==controller)return
      resume=null
      const [name,value]=pair
      if(controller.signal.aborted||name!==id||!(meta.type==='mesh'?value?.vertices?.length&&value.faces?.length:typeof value==='string'&&value.length))throw new Error(id)
      if(meta.type==='mesh')node.kind=value
      else{
        const registry=meta.type==='bob'?bobMeshes:namedMeshes
        registry[node.geometry]=value
        node.kind=node.geometry
      }
      bytes+=meta.bytes
      cache.set(id,{node,value})
      while(cache.size>4||bytes>4000000&&cache.size>1){
        const [old,{node:n}]=cache.entries().next().value
        release(n.kind)
        if(typeof n.kind==='string'){delete bobMeshes[n.kind];delete namedMeshes[n.kind]}
        n.kind=n.wireModel=n.bounds=null
        bytes-=modelManifest[old].bytes
        cache.delete(old)
      }
      notify('ready')
    }catch(error){
      if(current===controller)notify('error')
    }finally{
      clearTimeout(timer)
      if(current===controller)current=null
    }
  }
  return {select,remember}
}

// Общая ось измеряет порядок во времени. Масштаб внутри каждого интервала постоянен.
// Узлы не меняют мировую координату при изменении размера окна, состава или масштаба.
const timeKnots=[[-10000,0],[-4000,240],[-2700,490],[-2500,620],[-1500,930],[-700,1260],[-300,1600],[1,1990],[350,2520],[1000,2950],[1400,3260],[1800,3670],[1900,3960],[1950,4290],[2000,4680],[2030,4900]]
function timeX(year){
 const i=Math.max(1,Math.min(timeKnots.length-1,timeKnots.findLastIndex(v=>year>=v[0])+1))
 const [a,x]=timeKnots[i-1],[b,y]=timeKnots[i]
 return x+(year-a)*(y-x)/(b-a)
}
function yearAtX(value){
 const i=Math.max(1,Math.min(timeKnots.length-1,timeKnots.findLastIndex(v=>value>=v[1])+1))
 const [a,x]=timeKnots[i-1],[b,y]=timeKnots[i]
 return Math.round(a+(value-x)*(b-a)/(y-x))||1
}
function shortDate(year){
 return year<0?(-year)+tr(' до н. э.',' BCE'):year<500?year+tr(' н. э.',' CE'):String(year)
}
function chronologyLayout(nodes,mode,groups){
 const all=mode==='atlas',entries=nodes.filter(n=>all||n.group===mode||mode==='culture:'+n.culture)
 const first=Math.min(...entries.map(n=>n.anchor[0])),last=Math.max(...entries.map(n=>n.anchor[0]))
 const span=Math.max(100,last-first),min=(first+last-span)/2
 const at=x=>(x-min)/span
 const clusters=new Map()
 for(const n of entries){
  const id=n.culture
  if(!clusters.has(id))clusters.set(id,{id,cluster:true,label:groups[id][+english],members:[],lo:1,hi:0})
  const g=clusters.get(id),u=at(n.anchor[0])
  g.lo=Math.min(u,g.lo);g.hi=Math.max(u,g.hi)
  g.members.push(n)
 }
 // Дорожки заняты лишь на интервале представленных памятников. Одинаковые даты
 // разделяются строго по поперечным координатам, без разброса по оси времени.
 const lanes=[],list=[...clusters.values()].sort((a,b)=>a.lo-b.lo||a.id.localeCompare(b.id))
 for(const g of list){
  const mid=(g.hi+g.lo)/2
  g.u=mid
  const clearance=all?.137:.145
  let k=lanes.findIndex(end=>end<g.lo&&end<mid-clearance)
  if(k<0)k=lanes.length
  lanes[k]=Math.max(mid+clearance*.32,g.hi+.012)
  g.lane=k
 }
 const members=new Map()
 const stable=s=>[...s].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261)/4294967296
 for(const g of list){
  const count=lanes.length
  g.v=(g.lane+.5)/count
  const rigid=all&&count>1
  const width=rigid?.82/count:count===1?.82:.56
  const pos=rigid?g.v:count===1?.5:.27+g.v*.46
  const grid=[]
  for(const n of [...g.members].sort((a,b)=>Number(Boolean(b.landmark))-Number(Boolean(a.landmark))||a.year-b.year||a.id.localeCompare(b.id))){
   const u=at(n.anchor[0])
   let best=-Infinity,p
   for(let j=0;j<39;j++){
    const v=pos+(j/38-.5)*width
    let score=grid.length?Math.min(...grid.map(t=>Math.hypot((u-t.u)*1.8,v-t.v))):.24
    if(!rigid&&members.size){
      for(const t of members.values())if(t.n.landmark&&Math.abs(u-t.u)<.22)score=Math.min(score,Math.hypot((u-t.u)*1.6,v-t.v))
    }
    score=Math.min(.29,score)-.025*Math.abs(v-pos)-.012*Math.abs(j/38-stable(n.id))
    if(score>best){best=score;p={n,u,v,z:stable(n.id+'z')-.5,g}}
   }
   members.set(n,p);grid.push(p)
  }
 }
 // Только общий обзор. Размещаем целые группы один раз при построении
 // раскладки. Соседство проверяется спереди, сбоку и по диагонали.
 if(all&&list.length>1){
  const placed=[]
  for(const g of [...list].sort((a,b)=>b.members.length-a.members.length)){
   const start=g.v,phase=stable(g.id),weight=Math.min(1,Math.sqrt(g.members.length)/6)
   // Ограничиваем глубину у краёв хронологии, чтобы крайние
   // даты не выходили из кадра при повороте.
   const range=Math.min(.29,Math.sqrt(Math.max(0,.52**2-Math.max(.5-g.lo,g.hi-.5)**2)))
   let best=-Infinity
   // 64 воспроизводимых варианта смещения центра. Внутри группы
   // у всех памятников одинаковый сдвиг, X и локальная глубина сохранены.
   for(let i=0;i<64;i++){
    const v=Math.max(.04,Math.min(.96,start+((phase+i*.618034)%1-.5)*.44))
    const z=((phase+i*.414214)%1*2-1)*range
    let score=.045
    for(const other of placed){
     const dx=g.u-other.u,dz=z-other.depth,dy=(v-other.v)*1.22
     // Для близких по времени центров важен именно зазор по Y.
     const across=Math.abs(dx)<.12?0:Math.min(dx*dx,dz*dz,(dx-dz)**2*.53,(dx+dz)**2*.53)
     const distance=(dy*dy+across)/(1+weight+other.weight)
     score=Math.min(score,distance)
     if(score<best)break
    }
    score-=.01*(v-start)**2
    if(score>best){best=score;g.v=v;g.depth=z}
   }
   g.weight=weight
   placed.push(g)
   for(const n of g.members)members.get(n).v+=g.v-start
  }
 }
 const paths=[]
 for(const n of entries)for(const [m,l] of n.near)if(m.i>n.i&&members.has(m))paths.push({a:n,b:m,type:l.type})
 return {groups:list,members,entries,paths,min,span,at}
}

// Все темы принадлежат одной сцене. Координаты назначаются один раз,
// затем при выборе перемещается точка наблюдения, а не соседи узла.
function mountGraph(canvas,nodes,choose){
  const $=q=>document.querySelector(q)
  const field=$('#field'),surface=$('#objects'),glow=$('#glow')
  const ctx=canvas.getContext('2d'),bg=field.getContext('2d')
  const still=matchMedia('(prefers-reduced-motion:reduce)')
  let gpu
  function init(){
    try{gpu=makeProjector(surface,glow)}catch(e){console.warn(e);gpu=null}
    canvas.dataset.engine=gpu?'webgl':'canvas'
  }
  init()
  surface.onwebglcontextlost=e=>{e.preventDefault();gpu=null;request()}
  surface.onwebglcontextrestored=()=>{init();request()}
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),tau=2*Math.PI
  let seed=583
  function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  const pi=.31
  // Дата и принадлежность приходят из документа. Ракурс и графика — общие для клиента.
  const bearings={gobekli:.35,djoser:-.37,pyramid:.32,karnak:-.45,ziggurat:-.39,knossos:.27,assyria:-.32,gate:.4,corinth:-.32,temple:-.12,
    'appian-way':-.5,fabricius:-.27,aqueduct:.46,caracalla:-.38,book:-.49,marcellus:.47,colosseum:.48,pantheon:.56,trajan:-.18,maxentius:.37,constantine:.19,
    byzantine:-.3,dome:-.59,arch:.54,gothic:-.38,pagoda:.3,tower:-.65,villa:.42}
  // В углублённых памятниках и ансамблях композицию лучше видно сверху.
  const planViews=new Set('minoan ramesseum malta caral indus deir-el-medina hatshepsut luxor-temple mortuary-temple-seti-i ramesseum roman-forum persia apadana susa pnyx olympia-stadium olynthus euryalus epidaurus merida philae pompeii macellum piscina vettii hadrian-villa housesteads diocletian umayyad cave-temple andalusian maghreb chimu nasrid zimbabwe ming inca mannerism sukiya'.split(' '))
  const pitch=n=>n.id==='stalinist'?.16:n.id==='modular'?.23:n.id==='soviet-modernism'?.18:n.id==='brutalism'?.24:n.id==='empire'?.17:n.id==='contemporary'?.12:n.id==='modernism'?.21:n.id==='classicism'?.51:n.id==='mannerism'?.22:n.id==='ethiopia'?1.09:planViews.has(n.id)?.68:pi
  const views={stalinist:.13,regionalism:.71,'soviet-modernism':.51,modular:-.77,metabolism:.58,brutalism:-.57,structuralism:.53,armenia:.64,georgia:2.48,empire:-.29,minoan:2.89,gothic:.37,bauhaus:-.68,organic:-.67,modernism:.32,contemporary:.14,classicism:.04,mannerism:.23,sphinx:1.06,merida:2.79,'olympia-stadium':.2,piscina:.94,'deir-el-medina':.66}
  for(const n of nodes){
    n.kind=modelManifest[n.id]?null:n.geometry
    n.landmark=!!n.geometry&&n.geometry!=='bob:'+n.id
    n.angle=views[n.id]??bearings[n.geometry]??.42
    n.anchor=[timeX(n.year),0,0]
  }
  const haze=Array.from({length:590},()=>[(rand()-.5)*3300,(rand()-.5)*1530,(rand()-.64)*2160,rand()])
  let w,h,dpr,small,selected,hover,frame,last=0,fly,drag=0,zoom=1,goal=1,auto=false,angle=0,tilt=pi,velocity=0,center=[0,0,0]
  let lightMotion=false,gestureHintDismissed=false,wheelUntil=0,settleTimer,heavy=false
  const cam={},pointers=new Map()
  const fades=new Map()
  let hitAreas=[],blockers=[],photos=new Map(),entrance=0
  const sheet=matchMedia('(max-width:960px) and (orientation:portrait)')
  function camera(){
    const f=1250*(small?Math.min(w/825,(h-310)/1010):Math.min(w/1440,h/855))*zoom
    let cx=w/2,cy=small?(h-154)*.5:h*.516,lens=f
    if(selected?.overview){lens=1250;cy=h*.5}
    if(selected&&!selected.overview){
      const wide=document.body.classList.contains('wide')
      const mobile=window.atlasMobileFrame?.()
      const stack=sheet.matches&&!wide
      const aw=mobile?.width??(wide||stack?w:w*(h<=620?.51:.55))
      const top=mobile?.top??(h<=350&&w>h?96:h<620?48:sheet.matches?61:86)
      const bottom=mobile?.bottom??(stack?h*.415:h-(h<620?60:85))
      const room=Math.max(100,bottom-top)
      cam.aw=aw;cam.room=room
      const tall=.96
      const span=Math.min(aw*(stack?.67:.68),room*.73/tall)
      cx=aw*(stack?.47:.51)
      cy=top+room*.5+span*.34
      lens=1250*span/(selected.kind==='pantheon'?330:280)*zoom
      if(gpu&&selected.kind){
        const size=selected.kind==='pantheon'?165:140
        const box=selected.bounds??=gpu.outline(selected.kind,selected.angle,size,{ca:1,sa:0,cp:Math.cos(pitch(selected)),sp:Math.sin(pitch(selected)),f:1250})
        // В полном портретном виде рамка уже исключает шапку, инструменты и подвал.
        // Базовый силуэт фиксирован, чтобы при вращении не менялся масштаб.
        const full=wide&&sheet.matches&&mobile
        const bw=Math.max(1,box.right-box.left),bh=Math.max(1,box.bottom-box.top)
        const scale=full?Math.min(aw*.89/bw,room*.82/bh):Math.min(aw*.70/bw,room*.70/bh,aw*.78/(size*2))
        cx=aw*(full?.5:stack?.46:.52)-(box.right+box.left)*scale*.5
        cy=top+room*.49-(box.top+box.bottom)*scale*.5
        lens=1250*scale*zoom
      }
      cx+=(mobile?.left||0)+(.5-pan.x)*aw;cy+=(.5-pan.y)*room
      if(fly){
        const a=fly.progress
        cx=fly.x+(cx-fly.x)*a;cy=fly.y+(cy-fly.y)*a
        lens=fly.scale+(lens-fly.scale)*a
      }
    }
    Object.assign(cam,{w,h,f:lens,cx,center,dpr,cy,ca:Math.cos(angle),sa:Math.sin(angle),cp:Math.cos(tilt),sp:Math.sin(tilt)})
  }
  function view(p){
    const x=p[0]-center[0],y=p[1]-center[1],z=p[2]-center[2]
    const r=cam.sa*x+cam.ca*z,d=1250-r*cam.cp-y*cam.sp,k=cam.f/Math.max(30,d)
    return {x:cam.cx+(x*cam.ca-z*cam.sa)*k,y:cam.cy-(y*cam.cp-r*cam.sp)*k,k,d}
  }
  function request(){if(!document.hidden&&!frame)frame=requestAnimationFrame(draw)}
  function resize(){
    w=canvas.clientWidth;h=canvas.clientHeight;small=(w<750||w<=960&&w<h)&&h>620
    if(selected){center=selected.anchor.slice();fly=null}
    dpr=Math.min(window.devicePixelRatio||1,2)
    for(const c of [canvas,field,surface,glow]){
      const s=c===glow?.35:c===surface?Math.max(1.25,dpr):dpr
      c.width=Math.round(w*s);c.height=Math.round(h*s)
    }
    for(const c of [ctx,bg])c.setTransform(dpr,0,0,dpr,0,0)
    request()
  }
  new ResizeObserver(resize).observe(canvas)
  // При первом кадре и отключённой анимации замеряем текст после загрузки обеих гарнитур.
  Promise.all([document.fonts.load('530 14px Geist','Микены Mycenae'),document.fonts.load('500 11px GeistMono','X век')]).then(request,request)
  resize()
  function light(c,x,y,size,color,gain,stretch=1){
    if(!Number.isFinite(size)||size<.2)return
    if(!fades.has(color)){
      const f=document.createElement('canvas');f.width=f.height=160
      const d=f.getContext('2d'),a=d.createRadialGradient(80,80,0,80,80,80)
      for(const [k,l] of [[0,'ff'],[.075,'a8'],[.2,'58'],[.48,'19'],[1,'00']])a.addColorStop(k,color+l)
      d.fillStyle=a;d.fillRect(0,0,160,160);fades.set(color,f)
    }
    c.globalAlpha=clamp(gain,0,1)
    c.drawImage(fades.get(color),x-size,y-size*stretch,size*2,size*2*stretch)
    c.globalAlpha=1
  }
  function background(){
    bg.clearRect(0,0,w,h)
    bg.globalCompositeOperation='lighter'
    const s=Math.max(w*.2,cam.f*.42)
    light(bg,w*.51,cam.cy-50,s*2,'#345755',.34,.73)
    bg.fillStyle='#b9cfc4'
    for(let x=w/2%96;x<w;x+=96)for(let y=h/2%96;y<h;y+=96){
      bg.globalAlpha=.16
      bg.fillRect(x-3,y,7,.8);bg.fillRect(x,y-3,.8,7)
    }
    bg.globalAlpha=1
    bg.fillStyle='#82dbfc'
    for(let i=0;i<haze.length;i+=lightMotion?4:1){
      const star=haze[i]
      const {x,y,d,k}=view([star[0]+center[0],star[1],star[2]])
      if(d<90||x<0||x>w||y<0||y>h)continue
      const r=clamp(k*star[3]*1.8,.48,2)
      bg.globalAlpha=.065+star[3]*.22
      bg.fillRect(x,y,r,r)
    }
    bg.globalAlpha=1
    // Рассеянные отсчёты в плоскости под макетами.
    const base=center[1]-158
    bg.fillStyle='#67ddff'
    const step=lightMotion?3:1
    for(let i=-24;i<=24;i+=step)for(let j=-22;j<=22;j+=step){
      const {x,y,d,k}=view([Math.round(center[0]/46)*46+46*i,base,Math.round(center[2]/46)*46+46*j])
      if(d<220||x<0||x>w||y<0||y>h)continue
      bg.globalAlpha=.14*Math.max(0,1-Math.hypot(i,j)/24)
      bg.fillRect(x,y,1.55*k,1.55*k)
    }
    bg.globalAlpha=1
  }
  function disk(n,extent,c,t){
    const {x,y,k}=n.v,main=n===selected
    const r=extent*k*.59
    light(bg,x,y,r*1.58,'#498e84',main?.7:.39,.28)
    // Эллипсы являются проекциями горизонтальных окружностей в мире.
    for(const [j,m] of [1,1.04,1.125].entries()){
      const radius=extent*.565*m
      bg.beginPath()
      for(let i=0;i<=92;i++){
        const a=i/92*tau
        const p=view([n.anchor[0]+Math.cos(a)*radius,n.anchor[1]-j*1.5,n.anchor[2]+Math.sin(a)*radius])
        if(i===0)bg.moveTo(p.x,p.y);else bg.lineTo(p.x,p.y)
      }
      bg.globalAlpha=[.55,.16,.45][j]*(main?1:.75)
      bg.lineWidth=main&&j===0?1.3:.8;bg.strokeStyle=c
      if(j===2){bg.setLineDash([1.3,main?5:3]);bg.lineDashOffset=-t*3}
      bg.stroke()
    }
    bg.setLineDash([]);bg.globalAlpha=1
    if(main&&gpu&&!lightMotion){
      light(bg,x,y,r*2,'#167299',.33,1.2)
      for(let i=0;i<136;i++){
        const a=i*2.399,rr=extent*.56*Math.sqrt((i*37%136)/136)
        const p=view([n.anchor[0]+Math.cos(a)*rr,n.anchor[1]-4,n.anchor[2]+Math.sin(a)*rr])
        const len=r*(.07+Math.sin(a*13)**4*.38)
        const g=bg.createLinearGradient(0,p.y,0,p.y+len)
        g.addColorStop(0,'#41defc27');g.addColorStop(1,'#3489ef00')
        bg.fillStyle=g;bg.fillRect(p.x,p.y,.75,len)
      }
    }
  }
  function intersects(a,b,p=0){return a[0]<b[2]+p&&b[0]<a[2]+p&&a[1]<b[3]+p&&b[1]<a[3]+p}
  function plate(n,extent){
    if(n.kind==='bob:'+n.id){
      // Без WebGL проецируем тот же каркас, а не плоский снимок.
      const mesh=n.wireModel??=unpackBob(n.kind)
      const c=Math.cos(n.angle+angle),s=Math.sin(n.angle+angle)
      const {x,y,k}=n.v,r=extent*k*.5
      const project=([a,b,d])=>[x+(a*c-d*s)*r,y+((a*s+d*c)*cam.sp-b*cam.cp)*r]
      bg.save()
      bg.strokeStyle='#94f8e8';bg.globalAlpha=.68;bg.lineWidth=.8
      bg.beginPath()
      for(const [a,b] of mesh.edges){bg.moveTo(...project(a));bg.lineTo(...project(b))}
      bg.stroke();bg.restore()
      return
    }
    if(!n.photo){light(bg,n.v.x,n.v.y,25,'#6ae8dc',.85);return}
    if(!photos.has(n)){
      const image=new Image();image.onload=request;image.src='./'+n.photo.file;photos.set(n,image)
    }
    const image=photos.get(n)
    if(!image.naturalWidth)return
    const {x,y,k}=n.v,r=extent*k
    bg.save()
    bg.globalCompositeOperation='source-over'
    const height=r*.73
    const crop=Math.min(image.naturalWidth,image.naturalHeight/.73),cropH=crop*.73
    bg.translate(x,y);bg.transform(1,.042*Math.sin(angle),0,1,0,0)
    bg.drawImage(image,(image.naturalWidth-crop)/2,(image.naturalHeight-cropH)/2,crop,cropH,-r/2,-height,r,height)
    bg.globalCompositeOperation='color';bg.fillStyle='#2491ab';bg.fillRect(-r/2,-height,r,height)
    bg.fillStyle='#042337';bg.globalCompositeOperation='source-over';bg.globalAlpha=.38
    for(let a=0;a<height;a+=3)bg.fillRect(-r/2,-height+a,r,1)
    bg.globalAlpha=1;bg.strokeStyle='#78dbfa';bg.lineWidth=1;bg.strokeRect(-r/2,-height,r,height)
    bg.restore()
  }
  function scene(t){
    ctx.clearRect(0,0,w,h);background()
    if(selected.overview)return renderTimeline(t)
    const n=selected
    hitAreas=[]
    n.v=view(n.anchor)
    const extent=n.kind==='pantheon'?330:280
    const full=sheet.matches&&document.body.classList.contains('wide')
    disk(n,full?Math.min(extent,cam.aw*.73*1250*zoom/cam.f):extent,'#ffac63',t)
    const models=[]
    if(n.kind&&gpu)models.push({kind:n.kind,at:n.anchor,size:extent/2,tint:[.52,.97,.94],light:n.id==='structuralism'?.56:n.id==='modular'?.49:1.03,angle:n.angle})
    else if(canvas.dataset.payload!=='loading')plate(n,extent)
    if(gpu)gpu.render(cam,models,t,lightMotion)
    bg.globalCompositeOperation='source-over'
  }
  function draw(now){
    frame=0
    if(!selected||!w||!h||document.hidden)return
    const started=performance.now()
    const dt=clamp((now-last)/1000,0,.06)
    const moving=(pointers.size>0&&drag>3)||now<wheelUntil
    const dense=selected.overview&&(mode==='models'||selected.id==='rome')&&selected.id!=='atlas'&&layout().entries.length>10
    lightMotion=moving&&(dense||heavy||sheet.matches&&dpr>1.4)
    const pixelScale=lightMotion?Math.min(1.2,dpr):Math.max(1.25,dpr)
    if(surface.width!==Math.round(w*pixelScale)){
      surface.width=Math.round(w*pixelScale);surface.height=Math.round(h*pixelScale)
    }
    last=now
    if(fly){
      const p=clamp((now-fly.time)/610,0,1),q=p*p*(3-2*p)
      fly.progress=q

      if(p===1)fly=null
    }
    if(entrance){
      const p=clamp((now-entrance)/3250,0,1)
      angle=.09*(1-p)**3
      tilt=pi+.06*(1-p)**3
      if(p===1)entrance=0
    }
    if(!pointers.size){
      angle+=dt*((auto?.17:0)+velocity)
      velocity*=Math.exp(-11*dt)
      if(Math.abs(velocity)<.009)velocity=0
    }
    const ease=still.matches||pointers.size?1:1-Math.exp(-20*dt)
    zoom+=(goal-zoom)*ease
    for(const k of ['x','y'])pan[k]+=(destination[k]-pan[k])*ease
    camera()
    scene(still.matches?0:now/1000)
    const cost=performance.now()-started
    if(moving&&cost>17)heavy=true
    if(!moving)heavy=false
    const easing=Math.max(Math.abs(goal-zoom),Math.abs(pan.x-destination.x),Math.abs(pan.y-destination.y))>.00005
    if((entrance||auto||fly||velocity&&!pointers.size||easing)&&!document.querySelector('dialog:modal'))request()
  }
  document.addEventListener('close',request,true)
  function toggleSpin(value){
    auto=value
    entrance=0
    $('#spin').setAttribute('aria-pressed',String(auto))
    $('#spin').title=auto?tr('Остановить вращение','Stop rotation'):tr('Вращать автоматически','Auto rotate')
    $('#spin').setAttribute('aria-label',$('#spin').title)
    request()
  }
  function reset(){
    clearPointers();wheelUntil=0
    pan.x=pan.y=destination.x=destination.y=.5
    tilt=pitch(selected);angle=0;velocity=0;goal=zoom=1
    fly=null;center=selected.anchor.slice();toggleSpin(false)
  }
  function snapshot(){return {angle,tilt,zoom,goal,auto,pan:{...pan},destination:{...destination}}}
  function dissolve(){
    if(!selected||still.matches||!cam.f)return
    scene(performance.now()/1000)
    const ghost=document.createElement('canvas')
    ghost.width=w*dpr;ghost.height=h*dpr
    ghost.style.pointerEvents='none'
    const paint=ghost.getContext('2d')
    for(const layer of [field,surface,canvas])paint.drawImage(layer,0,0,ghost.width,ghost.height)
    canvas.after(ghost)
    const a=ghost.animate([{opacity:1},{opacity:0}],{duration:355,easing:'ease-out'})
    a.onfinish=()=>ghost.remove()
  }
  const store=modelStore(kind=>gpu?.release(kind))
  const retry=document.createElement('button')
  retry.id='retryModel'
  retry.textContent=tr('Повторить загрузку 3D','Retry 3D model')
  retry.hidden=true
  document.body.append(retry)
  let pending
  function load(n){
    pending=store.select(n,status=>{
      canvas.dataset.payload=status
      retry.hidden=status!=='error'
      request()
    })
  }
  retry.onclick=()=>load(selected)
  function focus(n,restore){
    clearPointers();wheelUntil=0
    const previous=selected
    const start=previous?.overview&&n.v&&n.v.d>120&&n.v.x>0&&n.v.x<w&&n.v.y>0&&n.v.y<h?n.v:null
    if(previous&&previous!==n&&(previous.overview||n.overview))dissolve()
    hover=null;velocity=0;toggleSpin(false)
    entrance=!previous&&n.overview&&!still.matches?performance.now():0
    const startSpan=n.drawSize||12
    pan.x=pan.y=destination.x=destination.y=.5
    selected=n;load(n);goal=zoom=1;angle=0;tilt=pitch(n)
    if(restore){
      ;({angle,tilt,zoom,goal}=restore)
      Object.assign(pan,restore.pan);Object.assign(destination,restore.destination)
      toggleSpin(restore.auto)
    }
    center=n.anchor.slice()
    fly=previous&&!n.overview&&previous!==n&&!still.matches?{
       x:start?.x??w*.45,y:start?.y??h*.51,scale:start?1250*startSpan/280:240,
       progress:0,time:performance.now()}:null
    request()
  }
  function hit(e){
    const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
    return hitAreas.find(([[l,t,r,b]])=>x>=l&&x<=r&&y>=t&&y<=b)?.[1]
  }
  // Проекция обзора и осмотр используют один и тот же буфер геометрии.
  const layouts=new Map()
  const pointRows=[]
  // Плотность считаем в плоскости экрана, а не по числу объектов в эпохе.
  // Билинейное распределение по четырём соседним ячейкам сглаживает переходы
  // при орбите и приближении. Координаты и области выбора не меняются.
  let density=new Float32Array(0)
  function measureDensity(entries){
    const cell=16,cols=Math.ceil(w/cell)+4,rows=Math.ceil(h/cell)+4
    if(density.length<cols*rows)density=new Float32Array(cols*rows)
    else density.fill(0,0,cols*rows)
    for(const n of entries){
      const p=n.v,u=p.x/cell+1,v=p.y/cell+1
      if(u<0||v<0||u>=cols-1||v>=rows-1)continue
      const i=Math.floor(u),j=Math.floor(v),x=u-i,y=v-j,k=i+j*cols
      p.bin=k;p.dx=x;p.dy=y
      density[k]+=(1-x)*(1-y);density[k+1]+=x*(1-y)
      density[k+cols]+=(1-x)*y;density[k+cols+1]+=x*y
    }
    for(const n of entries){
      const p=n.v,{bin:k,dx:x,dy:y}=p
      if(k===undefined){p.gain=1;continue}
      const total=(density[k]*(1-x)+density[k+1]*x)*(1-y)+(density[k+cols]*(1-x)+density[k+cols+1]*x)*y
      const self=(1-2*x*(1-x))*(1-2*y*(1-y))
      p.gain=1/Math.sqrt(1+1.45*Math.max(0,total-self))
    }
  }
  const frontHint={front:true},textWidths=new Map(),captionAnchors=new WeakMap()
  document.fonts?.ready.then(()=>{textWidths.clear();request()})
  function textWidth(font,text){
    const key=font+'|'+text
    if(!textWidths.has(key)){
      ctx.font=font
      textWidths.set(key,ctx.measureText(text).width)
    }
    return textWidths.get(key)
  }
  const pan={x:.5,y:.5},destination={x:.5,y:.5}
  let bounds,mode
  const layout=()=>{
    const key=selected.id
    if(!layouts.has(key))layouts.set(key,chronologyLayout(nodes,key,archive.groups))
    return layouts.get(key)
  }
  function renderTimeline(t){
    const map=layout(),isWorld=selected.id==='atlas'
    const compact=sheet.matches,landscape=isWorld&&h<=460&&w>h,mini=compact&&w<550||landscape
    const bar=$('header').getBoundingClientRect(),tools=$('#tools').getBoundingClientRect()
    const hud=$('#panel').getBoundingClientRect()
    const top=bar.bottom+(compact?16:20),bottom=compact&&tools.width>tools.height?tools.top-26:Math.min(h-80,hud.height?hud.top+50:h-92)
    const margin=compact?w*.085:w*.086
    const legend=$('#legend').getBoundingClientRect()
    // Не прячем крайние группы за панелью и легендой при повороте.
    const limit=isWorld&&hud.height?Math.min(bottom,hud.top-16,legend.height?legend.top-8:bottom):bottom
    const W=w-margin*2,H=Math.max(130,limit-top-36),Y=top+34
    bounds={x:margin,y:Y,W,H}
    const orbit=angle,tiltDelta=tilt-pi
    const c=Math.cos(orbit),s=Math.sin(orbit),cp=Math.cos(tiltDelta),sp=Math.sin(tiltDelta)
    // Отступ центра и локальный рельеф разделены. Ось времени
    // проецируется в нулевой плоскости, без смещений групп.
    const project=(u,v,z=0,offset=0)=>{
      const a=u-.5
      const across=.5+a*c-(z*.18+offset)*s,depth=(z+offset)*c+.35*a*s
      const rise=.5+(v-.5)*cp+depth*.3*sp
      return {x:margin+W*(.5+(across-pan.x)*zoom),y:Y+H*(.5+(rise-pan.y)*zoom),k:1+depth*.23,d:1250-depth*120}
    }
    const axis=c,side=Math.abs(axis)<.15
    const far=isWorld&&zoom<(mini?2.15:1.48)
    const medium=!far&&zoom<(isWorld?(mini?3.8:2.32):.92)
    mode=far?'cultures':medium?'objects':'models'
    canvas.dataset.level=mode
    const hint=$('#guide').lastChild
    const text=tr('ЛКМ · орбита   Shift + ЛКМ · сдвиг','Drag · orbit   Shift + drag · pan')
    const first=Math.min(...map.entries.map(n=>n.year)),last=Math.max(...map.entries.map(n=>n.year))
    // Обратная проекция центра на ось с нулевой глубиной. В профиль она вырождается.
    const middle=side?.5:.5+(pan.x-.5)/axis
    syncTimeline(clamp(map.min+map.span*middle,timeX(first),timeX(last)))
    if(hint?.nodeType===3&&hint.nodeValue!==text)hint.nodeValue=text
    const activeGroup=hover?.cluster?hover:map.members.get(hover)?.g
    const frames=[],occupied=[],labels=[],models=[]
    hitAreas=[]
    for(const p of map.members.values()){p.n.v=project(p.u,p.v,p.z,p.g.depth);p.n.drawSize=12}
    measureDensity(map.entries)
    const available=(x,y,extra=0)=>x>=4-extra&&x<w-4+extra&&y>top+13-extra&&y<bottom+extra
    function blocked(b){
      for(let i=occupied.length-1;i>=0;i--)if(intersects(b,occupied[i],4))return true
      return false
    }
    if(hud.height)occupied.push([hud.left-12,hud.top-14,hud.right+8,hud.bottom])
    occupied.push([tools.left-5,tools.top-5,tools.right+5,tools.bottom+5])
    // После первого жеста подсказка исчезает и полоса снова доступна для подписей.
    for(const r of [$('#touchGuide').getBoundingClientRect(),legend]){
      if(r.width&&r.height)occupied.push([r.left,r.top,r.right,r.bottom])
    }
    const uiCount=occupied.length
    const badge=(s,x,y,style,colour,max=190)=>{
      ctx.font=style;ctx.textAlign='center';ctx.textBaseline='middle'
      ctx.lineWidth=4;ctx.strokeStyle='#071211ed';ctx.lineJoin='round';ctx.strokeText(s,x,y,max)
      ctx.fillStyle=colour;ctx.fillText(s,x,y,max)
    }
    // Масштабная линейка не занимает дополнительную панель.
    ctx.save()
    const tickFont='500 '+(mini?10:11)+'px GeistMono'
    // На низких экранах горизонтальная панель инструментов делит строку со шкалой.
    // Укорачиваем только линейку. Координаты дат остаются в проекции всей сцены.
    const axisWidth=tools.width>tools.height&&tools.top<top+13&&tools.bottom>top-15
      ?Math.max(24,tools.left-4):w
    if(side){
      const note=tr('Ось времени направлена в глубину · К фронту','Time axis points into depth · Front view')
      const half=Math.min(textWidth(tickFont,note),axisWidth-24)/2+8
      badge(note,axisWidth/2,top-3,tickFont,hover===frontHint?'#ffba81':'#b7dcd3',axisWidth-24)
      hitAreas.push([[axisWidth/2-half,top-15,axisWidth/2+half,top+9],frontHint])
    }else{
      const edge=margin*.65
      ctx.strokeStyle='#9bccbe44';ctx.lineWidth=.7;ctx.beginPath()
      ctx.moveTo(edge,top+9);ctx.lineTo(Math.min(w-edge,axisWidth),top+9);ctx.stroke()
      ctx.font=tickFont
      let right=axisWidth-6
      if(axis<0){
        const note=tr('← Обратный вид','← Reverse view')
        const width=ctx.measureText(note).width
        badge(note,right-width/2,top-5,tickFont,'#ffba81')
        right-=width+12
      }
      const radius=(w/2-edge)/(W*zoom*Math.abs(axis))
      const lo=Math.max(0,middle-radius),hi=Math.min(1,middle+radius)
      const steps=new Set([first,last,-9600,-8000,-6000,-4000,-3000,-2600,-2000,-1500,-1000,-700,-500,-300,-200,-100,1,100,200,300,500,800,1000,1200,1400,1500,1600,1700,1800,1850,1900,1925,1950,1975,2000,2025])
      const ticks=[]
      const addTick=year=>{
        if(!year||year<first||year>last)return
        const u=map.at(timeX(year))
        if(u<lo||u>hi)return
        const x=project(u,.5).x
        if(x>axisWidth)return
        ticks.push({year,x})
      }
      steps.forEach(addTick)
      // В узких фрагментах заполняем пробелы датами самих памятников и делениями внутри диапазона.
      if(ticks.length<6&&lo<=hi){
        const more=new Set(map.entries.map(n=>n.year))
        for(let i=0;i<=8;i++)more.add(yearAtX(map.min+map.span*(lo+(hi-lo)*i/8)))
        for(const year of more)if(!steps.has(year))addTick(year)
      }
      let prev=6
      for(const {year,x} of ticks.sort((a,b)=>a.x-b.x)){
        const label=map.entries.length===1?dateOf(map.entries[0]):shortDate(year)
        const half=Math.min(ctx.measureText(label).width,190)/2
        ctx.beginPath();ctx.moveTo(x,top+6);ctx.lineTo(x,top+13);ctx.stroke()
        if(x-half<prev||x+half>right)continue
        badge(label,x,top-5,tickFont,'#9bbcb6')
        prev=x+half+(mini?12:30)
      }
    }
    ctx.restore()
    // Суммирование света сотен рёбер засвечивало центры плотных созвездий.
    if(isWorld)bg.globalCompositeOperation='source-over'
    bg.save()
    bg.beginPath();bg.rect(0,top+13,w,Math.max(10,bottom-top+23));bg.clip()
    for(const {a,b,type} of map.paths){
      const A=a.v,B=b.v,hot=a===hover||b===hover||!!activeGroup&&a.culture===activeGroup.id&&b.culture===activeGroup.id
      const same=a.culture===b.culture
      if((A.x<0&&B.x<0)||(A.x>w&&B.x>w)||(A.y>bottom&&B.y>bottom)||(A.y<top&&B.y<top))continue
      bg.strokeStyle=hot?'#ffab65':type==='contact'?'#efa95d':same?'#91e6d7':'#8bbdb9'
      const attenuation=Math.min(A.gain,B.gain)
      bg.globalAlpha=hot?(a===hover||b===hover?.98:.28+.5*attenuation):
        (far?(same?.49:.05):hover?.115:same?.47:.25)*attenuation
      bg.lineWidth=hot?1.6:far?.72:.93
      if(type==='compare')bg.setLineDash([3,4])
      const dx=(B.x-A.x)*.49,dy=(A.y-B.y)*.16
      bg.beginPath();bg.moveTo(A.x,A.y);bg.bezierCurveTo(A.x+dx,A.y-dy,B.x-dx,B.y+dy,B.x,B.y);bg.stroke()
      if(type==='compare')bg.setLineDash([])
    }
    bg.globalAlpha=1
    for(const g of map.groups){
      g.vp=project(g.u,g.v,0,g.depth)
      if(!far)continue
      const a=project(g.lo,g.v,0,g.depth),b=project(g.hi,g.v,0,g.depth),hot=g===activeGroup
      const x=g.vp.x,y=g.vp.y
      bg.strokeStyle=hot?'#ffb475':'#72e3d878'
      bg.lineWidth=hot?1.6:.87;bg.beginPath();bg.moveTo(a.x,y);bg.lineTo(b.x,y);bg.stroke()
      for(const n of g.members){
        const p=n.v
        bg.globalAlpha=(hot?.28:.075)*p.gain;bg.beginPath();bg.moveTo(p.x,p.y);bg.lineTo(x,y);bg.stroke()
        bg.globalAlpha=1
      }
      if(!available(x,y))continue
      light(bg,x,y,hot?30:20,hot?'#ffac64':'#6ae8dc',hot?.75:.38)
    }
    bg.restore()
    const list=map.entries.filter(n=>available(n.v.x,n.v.y))
    const rank=n=>(n===hover?500:0)+(n.landmark?100:0)+n.near.size+Math.min(20,Math.abs(n.v.x-w/2)/w)
    list.sort((a,b)=>rank(b)-rank(a))
    const modelScale=clamp((isWorld?zoom*.46:zoom)**.52,.76,1.5)
    if(!far&&!medium)for(const n of list){
      if(lightMotion&&models.length>=5)break
      if(!n.kind||modelManifest[n.id])continue
      const {x,y,k}=n.v
      const base=mini?Math.min(76,w*.175):Math.min(142,H*.26,W*.112)
      const span=base*modelScale*k*(n.landmark||n===hover?1:.78)
      const r=span*.54
      const box=[x-r,y-span*.80,x+r,y+r*.37]
      // Не перекрываем точки прежних ориентиров, если их модели не поместились.
      if(!n.landmark&&list.some(other=>other.landmark&&intersects(box,[other.v.x-9,other.v.y-9,other.v.x+9,other.v.y+9])))continue
      if(box[1]<top+10||box[3]>bottom+10||blocked(box))continue
      occupied.push(box)
      n.drawSize=span;frames.push({n,box,span})
      const hot=n===hover
      const size=span*.5
      // Обратная проекция в плоскость голограмм. Собственная перспектива моделей остаётся объёмной.
      const u=x-cam.cx,v=cam.cy-y
      const at=[center[0]+u*cam.ca-v*cam.sp*cam.sa,center[1]+v*cam.cp,center[2]-u*cam.sa-v*cam.sp*cam.ca]
      if(gpu)models.push({kind:n.kind,at,size,tint:hot?[1,.62,.28]:[.48,.9,.86],light:hot?1:.85,angle:n.angle})
      else plate(n,span/k)
      bg.beginPath();bg.ellipse(x,y,r,r*.26,0,0,tau)
      bg.strokeStyle=hot?'#ffb16a':'#7decd8ad';bg.lineWidth=.72;bg.stroke()
      light(bg,x,y,r*1.45,'#407e79',.47,.37)
      hitAreas.push([box,n])
    }
    if(gpu)gpu.render(cam,models,t,lightMotion)
    canvas.dataset.models=String(models.length)
    const modelSet=new Set(frames.map(f=>f.n))
    for(const n of list){
      if(modelSet.has(n))continue
      const {x,y,k}=n.v,r=[x-7,y-7,x+7,y+7]
      if(blocked(r))continue
      const hot=hover===n,lit=activeGroup===map.members.get(n).g
      const col=hot?'#ffae6c':lit?'#b0fff5':n.kind?'#a7f9ea':'#65bbbd'
      const gain=n.v.gain
      const size=(hot?4.6:(n.landmark?3.1:1.9)*(.43+.57*gain))*k
      if(hot||gain>.25)light(bg,x,y,size*6,col,hot?.98:.52*gain*gain)
      bg.globalAlpha=hot?1:(lit?.65:.32)+(lit?.35:.68)*gain
      bg.fillStyle=col;bg.beginPath();bg.arc(x,y,size,0,tau);bg.fill()
      if(hot||n.landmark&&!far&&gain>.5){bg.strokeStyle=col;bg.lineWidth=.8;bg.beginPath();bg.arc(x,y,size+3,0,tau);bg.stroke()}
      bg.globalAlpha=1
      if(!far)hitAreas.push([r,n])
      if(!far||hot)labels.push({n,box:r})
    }
    // На узком экране оставляем свободными ядра скоплений.
    const crowded=mini&&far
    // Проверяем только точки из полос по высоте будущей надписи.
    if(far){
      for(const row of pointRows)if(row)row.length=0
      for(const n of list){
        const p=n.v
        const row=pointRows[p.y>>4]??=[]
        row.push(p)
      }
    }
    // Ядра групп и соседние подписи всегда защищены occupied.
    // На малом экране крупная группа может заслонить до трёх фоновых точек.
    function coversPoint([l,t,r,b],budget){
      for(let i=(t-3)>>4;i<=(b+3)>>4;i++){
        const row=pointRows[i]
        if(!row)continue
        for(const p of row)if(p.x>=l-3&&p.x<=r+3&&p.y>=t-3&&p.y<=b+3&&--budget<0)return true
      }
      return false
    }
    const labelBudget=landscape?Math.max(10,Math.floor(w/56)):Math.max(10,Math.floor(H/32))
    const groupList=far?map.groups.filter(g=>available(g.vp.x,g.vp.y)).sort((a,b)=>
      Number(b===activeGroup)-Number(a===activeGroup)||b.members.length-a.members.length):[]
    for(const g of groupList){
      const {x,y}=g.vp
      const hot=g===activeGroup
      bg.beginPath();bg.arc(x,y,hot?7:5,0,tau)
      bg.fillStyle='#0b191c';bg.fill()
      bg.strokeStyle=hot?'#ffb475':'#75d5c7';bg.lineWidth=hot?1.6:.9;bg.stroke()
      bg.fillStyle=hot?'#ffae6b':'#cef8eb';bg.fillRect(x-2,y-2,4,4)
      occupied.push([x-6,y-6,x+6,y+6])
      hitAreas.push([[x-12,y-12,x+12,y+12],g])
    }
    for(const {box} of labels)occupied.push(box)
    let captionCount=0
    const caption=(item,x,y,box)=>{
      const group=item.cluster,hot=item===hover
      if(crowded&&!hot&&captionCount>=labelBudget)return
      const size=mini?(group?11:10):group?clamp(w/95,13,17):item.kind?clamp(w/105,12,15):12
      const font=(group?'600 ':'530 ')+size+'px Geist'
      const name=group?item.label+' · '+item.members.length:item.shortName?.[+english]||(item.area||item.group==='rome'?item.name:item.example)
      const showDate=!group&&(hot||(!mini&&(item.landmark||zoom>2.4)))
      const sub=showDate?(dateOf(item).length<23?dateOf(item):tr('ок. ','c. ')+shortDate(item.year)):''
      const max=group?Math.min(w*.4,230):Math.min(w*(mini?.41:.215),265)
      const smallFont='500 10px GeistMono'
      const tw=Math.max(Math.min(textWidth(font,name),max),sub?Math.min(textWidth(smallFont,sub),190):0)
      const [left,topY,right,bottomY]=box
      const below=bottomY+size*.67+7,above=topY-size*.67-7-(sub?15:0)
      const mid=(topY+bottomY)/2-(sub?7:0)
      const spots=[[x,below],[x,above],[right+tw/2+11,mid],[left-tw/2-11,mid]]
      const moreSpots=()=>{
        if(!group&&!hot&&!modelSet.has(item))return
        const step=size*1.4+7+(sub?15:0)
        for(let j=0;j<=(crowded&&!hot?3:hot||group&&!side?6:group?3:1);j++){
          for(const yy of [below+j*step,above-j*step]){
            if(j)spots.push([x,yy])
            spots.push([x+tw*.52,yy],[x-tw*.52,yy])
          }
        }
        // При наложении маркеров в профиль выносим названия в свободные боковые полосы.
        if(group||hot){
          for(const offset of crowded&&!hot?[30,48]:[36,82,144,214]){
            for(const dy of [0,-1,1,-2,2,-3,3]){
              if(Math.abs(dy)*step>offset+48)continue
              spots.push([right+tw/2+offset,mid+dy*step],[left-tw/2-offset,mid+dy*step])
            }
          }
        }
      }
      // Подсветка меняет приоритет. Сохраняем точку под курсором до клика.
      const previous=hot&&captionAnchors.get(item)
      if(previous&&previous.x===x&&previous.y===y)spots.unshift([previous.tx,previous.yy])
      const initial=spots.length
      let extended=false
      for(let i=0;i<=spots.length;i++){
        if(i===initial)moreSpots()
        if(i===spots.length&&group&&!crowded&&!extended){
          // При тесном соседстве ищем резервное место в боковых полях.
          extended=true
          for(const dx of [100,190,280,370])for(const dy of [0,-1,1,-2,2,-3,3,-4,4]){
            spots.push([x-dx,mid+dy*29],[x+dx,mid+dy*29])
          }
        }
        if(i===spots.length)break
        const [cx,yy]=spots[i]
        const tx=clamp(cx,tw/2+8,w-tw/2-8)
        const r=[tx-tw/2-3,yy-size*.67,tx+tw/2+3,yy+size*.67+(sub?15:0)]
        if((crowded&&hud.height&&r[3]>hud.top-6)||r[1]<top+13||r[3]>bottom+24||blocked(r))continue
        if(group&&!hot){
          if(crowded&&(Math.abs(tx-x)>tw/2+58||Math.abs(yy-y)>72))continue
          if(coversPoint(r,crowded&&item.members.length>=12?(w<360?3:1):0))continue
        }
        const ex=clamp(x,r[0]+4,r[2]-4),ey=clamp(y,r[1],r[3])
        if(!group||Math.abs(tx-x)>5||Math.abs(ey-y)>15){
          bg.beginPath();bg.moveTo(x,y);bg.lineTo(ex,ey)
          bg.strokeStyle=hot?'#ffba81':'#93dacba8';bg.lineWidth=.85;bg.stroke()
        }
        badge(name,tx,yy,font,hot?'#ffae6c':group?'#ccf6ec':item.kind?'#f2f6ee':'#aed2cc',max)
        if(sub)badge(sub,tx,yy+size*.64+9,smallFont,hot?'#ffba81':'#a3bbb6')
        captionAnchors.set(item,{x,y,tx,yy})
        occupied.push(r);hitAreas.unshift([r,item]);captionCount++;return
      }
      if(hot){
        const tx=clamp(x,tw/2+8,w-tw/2-8),yy=clamp(y-18,top+26,bottom-7)
        const box=[tx-tw/2,yy-size*.67,tx+tw/2,yy+size*.67]
        for(let i=0;i<uiCount;i++)if(intersects(box,occupied[i],4))return
        badge(name,tx,yy,font,'#ffba81',max)
        occupied.push(box)
        captionCount++
      }
    }
    for(const g of groupList){
      const {x,y}=g.vp
      caption(g,x,y,[x-6,y-6,x+6,y+6])
    }
    for(const {n,box} of frames.concat(labels).sort((a,b)=>Number(b.n===hover)-Number(a.n===hover))){
      caption(n,n.v.x,n.v.y,box)
    }
    canvas.dataset.labels=String(captionCount)
    bg.globalCompositeOperation='source-over'
  }
  function zoomCluster(g){
    if(!g.members.length)return
    choose(index.get(g.id==='rome'?'rome':'culture:'+g.id))
  }
  function confine(){
    const margin=Math.min(.5,.24+.35*Math.max(0,goal-1))
    destination.x=clamp(destination.x,.5-margin,.5+margin)
    destination.y=clamp(destination.y,.5-margin,.5+margin)
  }
  function seek(x){
    if(!selected.overview)return
    if(selected.id!=='atlas'&&(layout().at(x)<0||layout().at(x)>1))choose(index.get('atlas'))
    angle=0;tilt=pi;velocity=0;toggleSpin(false)
    pan.x=destination.x=clamp(layout().at(x),0,1)
    pan.y=destination.y=.5
    request()
  }
  function magnify(f,x,y){
    entrance=0;velocity=0;fly=null
    wheelUntil=performance.now()+135
    clearTimeout(settleTimer);settleTimer=setTimeout(request,155)
    if(!selected.overview){
      const next=clamp(goal*f,.33,2.7)
      if(x!==undefined&&cam.aw){
        const factor=next/goal-1
        destination.x+=((x-cam.cx)/cam.aw+destination.x-pan.x)*factor
        destination.y+=((y-cam.cy)/cam.room+destination.y-pan.y)*factor
      }
      goal=next;if(cam.aw)limitDetail()
      request();return
    }
    if(selected.id!=='atlas'&&goal*f<.71){
      choose(index.get('atlas'))
      return
    }
    const next=clamp(goal*f,selected.id==='atlas'?.84:.71,24)
    if(next===goal)return
    if(selected.id==='atlas'&&next<=1&&f<1){destination.x=destination.y=.5;goal=next;request();return}
    if(bounds&&x!==undefined){
      destination.x+=((x-bounds.x)/bounds.W-.5)*(1/goal-1/next)
      destination.y+=((y-bounds.y)/bounds.H-.5)*(1/goal-1/next)
    }
    goal=next;confine();request()
  }
  // Жест отсчитывается от общей базы, а не от очередности pointermove двух пальцев.
  let basis=null,beforeTap=false,panning=false,multi=false,lastMotion=0
  function rotate(dx,dy){
    entrance=0;angle-=dx;tilt=clamp(tilt+dy,-.74,1.3);request()
  }
  function positions(){
    const [a,b]=pointers.values()
    if(!a)return null
    return b?{x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,
              gap:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))}:
             {x:a.clientX,y:a.clientY,gap:0}
  }
  function rebase(){
    velocity=0
    if(!pointers.size){basis=null;return}
    camera()
    basis={...positions(),zoom,pan:{...pan},cx:cam.cx,cy:cam.cy,angle,tilt}
  }
  function translate(point){
    const {x,y,gap}=point
    const next=basis.zoom*(basis.gap?gap/basis.gap:1)
    goal=zoom=selected.overview?clamp(next,selected.id==='atlas'?.84:.71,24):clamp(next,.33,2.7)
    if(selected.overview&&bounds){
      for(const [key,span] of [['x',bounds.W],['y',bounds.H]]){
        destination[key]=basis.pan[key]+((basis[key]-bounds[key])/span-.5)/basis.zoom
          -((point[key]-bounds[key])/span-.5)/zoom
      }
      confine()
    }else if(!selected.overview){
      // В детали масштабируется луч от оптического центра, панорама задана в долях окна.
      const k=zoom/basis.zoom
      destination.x=basis.pan.x+(basis.cx-x+(basis.x-basis.cx)*k)/cam.aw
      destination.y=basis.pan.y+(basis.cy-y+(basis.y-basis.cy)*k)/cam.room
      limitDetail()
    }
    Object.assign(pan,destination)
    request()
  }
  function limitDetail(){
    for(const [key,length] of [['x',cam.aw],['y',cam.room]]){
      const margin=Math.max(74/length,.4+.49*Math.max(0,goal-1))
      destination[key]=clamp(destination[key],.5-margin,.5+margin)
    }
  }
  function clearPointers(){
    const ids=[...pointers.keys()]
    pointers.clear();basis=null;drag=0;multi=false;velocity=0;beforeTap=false
    for(const id of ids)if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id)
    canvas.style.cursor='grab'
  }
  canvas.onpointerdown=e=>{
    if(!selected||![0,1].includes(e.button))return
    if(e.button===1)e.preventDefault()
    if(!pointers.size){
      beforeTap=auto;multi=false;drag=0
      panning=e.pointerType!=='touch'&&(e.shiftKey||e.button===1)
      goal=zoom;Object.assign(destination,pan)
      fly=null;toggleSpin(false)
    }else{multi=true;drag=10}
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId,e);rebase()
    hover=null;canvas.style.cursor='grabbing'
  }
  canvas.onpointermove=e=>{
    const prev=pointers.get(e.pointerId)
    if(prev){
      pointers.set(e.pointerId,e)
      if(pointers.size>2)return
      const point=positions(),dx=point.x-basis.x,dy=point.y-basis.y
      if(drag<=3&&Math.hypot(dx,dy)<=3)return
      drag=10
      if(e.pointerType==='touch'&&!gestureHintDismissed){
        gestureHintDismissed=true;window.dispatchEvent(new Event('atlasgesture'))
      }
      if(pointers.size===2||panning)translate(point)
      else{
        const touch=e.pointerType==='touch'
        const speed=touch?clamp(2.75/w,.006,.009):.005
        angle=basis.angle-dx*speed
        tilt=clamp(basis.tilt+dy*(touch?speed*.8:.004),-.74,1.30)
        const dt=e.timeStamp-prev.timeStamp
        velocity=still.matches||multi||dt<=0||dt>100?0:
          clamp((prev.clientX-e.clientX)*speed*1000/dt,-1.25,1.25)
        lastMotion=e.timeStamp
        request()
      }
    }else if(e.pointerType==='mouse'){
      const n=hit(e)
      if(n!==hover){hover=n;canvas.style.cursor=n?'pointer':'grab';request()}
    }
  }
  function end(e,cancelled){
    if(!pointers.has(e.pointerId))return
    pointers.delete(e.pointerId)
    if(cancelled||multi||e.timeStamp-lastMotion>65)velocity=0
    if(pointers.size){multi=true;drag=10;rebase();request();return}
    canvas.style.cursor='grab';basis=null
    const tap=!cancelled&&!multi&&!panning&&drag<=3&&selected.overview
    const n=tap&&hit(e)
    if(n){if(beforeTap)auto=true;n.front?reset():n.cluster?zoomCluster(n):choose(n)}
    beforeTap=false;multi=false;drag=0;request()
  }
  canvas.onpointerup=e=>end(e,false)
  canvas.onpointercancel=canvas.onlostpointercapture=e=>end(e,true)
  canvas.onpointerleave=()=>{hover=null;request()}
  canvas.onauxclick=e=>{if(e.button===1)e.preventDefault()}
  window.addEventListener('blur',()=>{clearPointers();request()})
  window.addEventListener('atlaslayout',()=>{fly=null;request()})
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){clearPointers();cancelAnimationFrame(frame);frame=0}
    else{last=0;request()}
  })
  canvas.addEventListener('wheel',e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0012),e.clientX,e.clientY)},{passive:false})
  canvas.onkeydown=e=>{
    const delta={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]}[e.key]
    if(delta){e.preventDefault();rotate(...delta)}
    if(['+','='].includes(e.key))magnify(1.2)
    if(e.key==='-')magnify(1/1.2)
    if(e.key==='0'||e.key==='Home'){e.preventDefault();reset()}
    if(e.key==='Enter'&&selected.overview)choose(selected)
  }
  $('#spin').onclick=()=>toggleSpin(!auto)
  return {remember:id=>store.remember(id),ready:n=>n===selected?pending:null,focus,reset,seek,zoom:magnify,snapshot,request}
}

// Единая панель. Состав статьи определяется проверенными полями записи.
const typeNames={
 temple:['Культовое сооружение','Religious building'],house:['Жильё','Housing'],public:['Общественное здание','Civic building'],
 water:['Гидротехника','Water infrastructure'],funerary:['Погребальное сооружение','Funerary architecture'],
 fort:['Укрепление','Fortification'],transport:['Транспортное сооружение','Transport infrastructure'],
 spectacle:['Зрелищное сооружение','Performance venue'],monument:['Монумент','Monument'],palace:['Дворец','Palace'],
 industry:['Производство','Production'],complex:['Комплекс','Complex']
}
function wikipediaLinks(en,ru,name,context=false){
 const button=(lang,title,label)=>{
  const [page,section]=(title||'').split('#')
  const encode=t=>encodeURIComponent(t.replaceAll(' ','_'))
  const url='https://'+lang+'.wikipedia.org/'+(page?'wiki/'+encode(page)+(section?'#'+encode(section):''):'w/index.php?search='+encodeURIComponent(name))
  const kind=!page?tr('Поиск · ','Search · '):section?tr('Раздел · ','Section · '):(context==='both'||context&&lang==='ru')?tr('См. также · ','Related · '):''
  return '<span title="'+esc(title||name)+'">'+link(url,kind+label)+'</span>'
 }
 return '<div class="wikiLinks">'+button('ru',ru,tr('Википедия RU','Wikipedia RU'))+button('en',en,'Wikipedia EN')+'</div>'
}
function detailPhoto(x){
 const photo=archive.details[x.id+'-detail']
 return photo&&{photo,example:photo.caption?.[+english]||x.example,place:x.place}
}
// Навигация остаётся внутри прокрутки статьи и не меняет маршрут объекта.
function bindInspectionSections(){
 const select=$('#inspectionSections'),bar=select.closest('.inspectBar')
 const targets=[]
 const add=(target,title)=>{
   target.tabIndex=-1
   select.add(new Option(title,String(targets.length)))
   targets.push(target)
 }
 add(article.querySelector('.identity h1'),tr('В начало','Back to top'))
 for(const el of article.querySelectorAll('.story > .chapterBlock h3, .story > h3, #books > h3, .story > .asideFact, .story > figure:not(.detailPhoto)')){
   if(el.matches('figure'))add(el,tr('Иллюстрации','Illustrations'))
   else if(el.matches('aside'))add(el,el.querySelector('strong').textContent)
   else{
     const next=el.nextElementSibling
     if(next?.matches('h3')||next?.matches('.references:empty'))continue
     add(el,el.textContent.slice(el.querySelector('b')?.textContent.length||0))
   }
 }
 select.onchange=()=>{
   const target=targets[Number(select.value)]
   select.selectedIndex=0
   if(!target)return
   const delta=target.getBoundingClientRect().top-bar.getBoundingClientRect().bottom
   article.scrollTop=target===targets[0]?0:article.scrollTop+delta-12
   target.focus({preventScroll:true})
 }
}
function inspectObject(x,rows){
 const lang=+english,other=archive.en.items[x.i]
 const [en,ru,,context]=archive.pairs[x.id]
 const study=archive.studies[x.id]||{}
 const val=k=>study[k]?.[lang]||''
 const person=x.id==='vitruvius',concept=person||x.id==='concrete'
 const name=val('title')||(concept||x.area||x.group==='rome'?x.name:x.example)
 const original=study.original||''
 const style=val('style')||(!x.area&&x.name!==name?x.name:'')
 const type=val('type')||typeNames[x.type]?.[lang]
 const facts=[
  [study.garden?tr('Архитекторы дворца','Palace architects'):tr('Архитектор','Architect'),val('architect')||x.architect?.[lang]||(!concept?tr('Авторство не указано','Attribution unavailable'):'')],
  [tr('Сады и парк','Gardens and park'),val('garden')],
  [tr('Росписи галереи','Gallery paintings'),val('decor')],
  [tr('Датировка','Date'),val('date')||dateOf(x)],
  [tr('Место','Location'),x.place],
  [tr('Раздел','Chapter'),chapterById.get(x.era).name],
  [tr('Эпоха','Period'),val('era')||x.period],
  [tr('Что показано','Model scope'),x.modelScope?.[lang]],
  [tr('Модель','Model'),x.geometry==='bob:'+x.id?tr('Схематическая реконструкция · пропорции приблизительны','Schematic reconstruction · approximate proportions'):''],
  [tr('Стиль','Style'),style],[tr('Типология','Building type'),type]
 ]
 let serial=0
 const part=(num,title,body)=>body?'<section class="chapterBlock"><h3><b>0'+(++serial)+'</b>'+title+'</h3>'+body+'</section>':''
 const p=s=>s?'<p>'+esc(s)+'</p>':''
 const text=(num,title,body)=>part(num,title,p(body))
 const full=!!study.key
 const panelTitle=person?tr('Автор и трактат','Author and treatise'):full?tr('Паспорт объекта','Building record'):tr('Справка','Overview')
 const native=original||(!english&&other.example!==name?other.example:'')
 const intro=val('intro')||x.description
 const history=val('history')||(!x.area?x.history:'')
 const composition=val('composition')||x.structure
 const construction=val('materials')||(!x.area?x.innovation:'')
 const sections=text(1,tr('Общая характеристика','Overview'),intro)
   +text(2,tr('Исторический контекст','Historical context'),history)
   +text(3,tr('Архитектурно-композиционное решение','Spatial composition'),composition)
   +text(4,person?tr('Вклад Витрувия','Vitruvius and his work'):tr('Конструкции и материалы','Construction and materials'),construction)
   +text(5,tr('Стилистические особенности','Stylistic features'),val('features'))
   +text(6,val('impact')?tr('Значение в истории архитектуры','Architectural significance'):tr('Сохранность и исследования','Survival and research'),val('impact')||x.legacy)
   +(full?part(7,tr('Ключевое для запоминания','Key facts to remember'),'<ul>'+val('key').map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>'):'')
 const ref=[...new Set([x.source,x.secondary,x.date?.source,...(study.sources||[])].filter(Boolean))]
 const caption=val('caption')||x.example
 const sheetButton='<button id="sheetToggle" aria-controls="sheetStory" aria-expanded="false">'+
   '<span class="sheetPreview"><strong>'+esc(x.shortName?.[lang]||name)+'</strong><span><small>'+esc(dateOf(x))+'</small><b>'+tr('Описание','Description')+'</b></span></span>'+
   '<span class="sheetFold">3D</span>'+icon('right')+'</button>'
 const sectionsLabel=tr('Разделы','Sections')
 const jump='<div class="inspectJump"><select id="inspectionSections" aria-label="'+sectionsLabel+'" aria-controls="sheetStory"><option value="" disabled selected>'+sectionsLabel+'</option></select>'+icon('right')+'</div>'
 const compareLabel=tr('Сравнить','Compare')
 const compare='<button type="button" id="compare-open" aria-haspopup="dialog" aria-label="'+compareLabel+'" title="'+compareLabel+'">'+icon('compare')+'<span>'+compareLabel+'</span></button>'
 const head='<div class="inspectBar"><span>'+panelTitle+'</span>'+sheetButton+jump+compare+closeBtn+'<i></i></div>'
 const title='<div class="identity"><h1>'+esc(name)+'</h1>'+(native&&native!==name?'<div class="original" dir="auto" lang="'+(study.lang||'en')+'">'+esc(native)+'</div>':'')+'</div>'
 const summary='<dl>'+facts.filter(([,s])=>s).map(([label,value])=>'<dt>'+label+'</dt><dd>'+esc(value)+'</dd>').join('')+'</dl>'
 const wiki=wikipediaLinks(en,ru,name,context)
 const links='<h3>'+tr('Источники','Sources')+'</h3><div class="references">'+ref.map(url=>link(url,study.sourceTitles?.[url]?.[lang]||new URL(url).hostname.replace(/^www\./,''))).join('')+'</div>'
 const more=val('fact')?'<aside class="asideFact"><strong>'+tr('Деталь','Detail')+'</strong>'+p(val('fact'))+'</aside>':''
 const detail=detailPhoto(x)
 const extra=detail?'<figure class="detailPhoto">'+hero(detail).replace('data-action="zoom"','data-action="detail"')+credits(detail)+'</figure>':''
 const visual='<figure>'+hero({...x,example:caption})+credits(x)+'</figure>'
 article.innerHTML=head+'<div class="story" id="sheetStory">'+title+summary+wiki+sections+(person?bookList():'')+more+visual+extra+
   '<h3>'+tr('Связи и сравнения','Connections and comparisons')+'</h3>'+rows+links+'</div>'
 article.setAttribute('aria-label',name)
 bindInspectionSections()
 $('#compare-open').onclick=()=>comparison.start(x)
 article.onscroll=()=>{const meter=article.querySelector('.inspectBar i');if(meter)meter.style.transform='scaleX('+article.scrollTop/Math.max(1,article.scrollHeight-article.clientHeight)+')'}
}

// Обе камеры работают в долях окна. Масштаб 1 означает вписанный силуэт,
// а не одинаковое число метров на пиксель.
function comparisonViews(slots,linked){
  const stages=Array.from(slots)
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
  const home=()=>({angle:0,tilt:.31,zoom:1,x:0,y:0})
  const views=stages.map(()=>({camera:home(),model:null,gpu:null,surface:null,glow:null}))
  const gestures=stages.map(()=>({points:new Map(),start:null}))
  const events=new AbortController()
  const origin=[0,0,0]
  let frame=0,closed=false,last=0

  function fit(view){
    const {model,camera}=view
    const {angle,tilt}=camera
    const projection={ca:Math.cos(angle),sa:Math.sin(angle),cp:Math.cos(tilt),sp:Math.sin(tilt),f:1250}
    const box=view.gpu.outline(model.kind,model.angle,model.size,projection)
    const width=box.right-box.left,height=box.bottom-box.top
    if(!Number.isFinite(width+height)||Math.max(width,height)<=0)throw Error('Invalid model bounds')
    return {projection,box,width,height}
  }

  function paint(view){
    if(!view.model||!view.gpu)return
    const stage=stages[views.indexOf(view)]
    const w=stage.clientWidth,h=stage.clientHeight
    if(!w||!h)return
    const dpr=clamp(window.devicePixelRatio||1,1,2)
    for(const [canvas,ratio] of [[view.surface,dpr],[view.glow,.35]]){
      const width=Math.max(1,Math.round(w*ratio)),height=Math.max(1,Math.round(h*ratio))
      if(canvas.width!==width)canvas.width=width
      if(canvas.height!==height)canvas.height=height
    }
    const {projection,box,width,height}=fit(view)
    const {x,y,zoom}=view.camera
    const scale=.80*zoom*Math.min(w/width,h/height)
    const cx=w*(.5+x)-(box.left+box.right)*scale*.5
    const cy=h*(.5+y)-(box.top+box.bottom)*scale*.5
    view.gpu.render({...projection,w,h,dpr,cx,cy,center:origin,f:1250*scale},[view.model],0)
  }

  function request(){
    if(closed||frame)return
    frame=requestAnimationFrame(()=>{
      frame=0
      for(const view of views){
        try{paint(view)}
        catch(error){
          const i=views.indexOf(view)
          clear(i)
          stages[i].dispatchEvent(new CustomEvent('cmp-render-error',{detail:error}))
        }
      }
    })
  }

  function init(i){
    const view=views[i]
    if(view.gpu)return
    const surface=document.createElement('canvas'),glow=document.createElement('canvas')
    surface.className='cmp-surface'
    glow.className='cmp-glow'
    for(const c of [surface,glow])c.setAttribute('aria-hidden','true')
    view.surface=surface;view.glow=glow
    view.gpu=makeProjector(surface,glow)
    if(!view.gpu||surface.getContext('webgl').isContextLost())throw Error('WebGL unavailable')
    surface.addEventListener('webglcontextlost',()=>{
      if(closed||view.surface!==surface)return
      const index=views.indexOf(view)
      clear(index)
      dispose(view)
      stages[index].dispatchEvent(new CustomEvent('cmp-render-error',{detail:Error('WebGL context lost')}))
    },{signal:events.signal})
    stages[i].append(surface,glow)
  }

  function dispose(view){
    const surface=view.surface
    if(!surface)return
    view.surface=null
    view.gpu=null
    surface.getContext('webgl')?.getExtension('WEBGL_lose_context')?.loseContext()
    surface.remove();view.glow.remove()
    view.glow=null
  }

  function cancel(i){
    const {points}=gestures[i],stage=stages[i]
    const ids=[...points.keys()]
    points.clear()
    gestures[i].start=null
    for(const id of ids)if(stage.hasPointerCapture(id))stage.releasePointerCapture(id)
  }

  function clear(i){
    cancel(i)
    const view=views[i]
    if(view.model)view.gpu?.release(view.model.kind)
    view.model=null
    if(!linked)view.camera=home()
    if(view.surface){
      view.surface.width=1
      view.glow.width=1
    }
  }

  function set(i,node,kind){
    if(closed)throw Error('Comparison closed')
    if(!kind)throw Error('Missing geometry')
    const view=views[i]
    if(view.model)clear(i)
    try{
      init(i)
      view.model={kind,angle:node.angle??0,size:kind==='pantheon'?165:140,at:origin,
        tint:[.52,.97,.94],light:node.id==='structuralism'?.56:node.id==='modular'?.49:1.03}
      // Загружаем буфер синхронно даже при пока скрытом окне.
      if(stages[i].clientWidth&&stages[i].clientHeight)paint(view)
      else fit(view)
    }catch(error){
      clear(i);dispose(view)
      throw error
    }
  }

  function update(i,camera){
    last=i
    views[i].camera=camera
    if(linked)views[1-i].camera={...camera}
    request()
  }

  function reset(i){
    if(i==null||linked){
      cancel(0);cancel(1)
      views[0].camera=home();views[1].camera=home()
      request()
    }else{
      cancel(i);update(i,home())
    }
  }

  function link(flag){
    cancel(0);cancel(1)
    linked=!!flag
    if(linked)update(last,views[last].camera)
  }

  function swap(){
    cancel(0);cancel(1)
    views.reverse()
    last=1-last
    // Перенос контекста вместе с его canvas сохраняет буфер уже загруженной сетки.
    views.forEach((view,i)=>{if(view.surface)stages[i].append(view.surface,view.glow)})
    request()
  }

  function snapshot(){return views.map(v=>({...v.camera}))}
  function restore(pair){
    if(!Array.isArray(pair)||pair.length!==2)return
    views.forEach((v,i)=>{
      cancel(i)
      const c=home()
      for(const key in c)if(Number.isFinite(pair[i]?.[key]))c[key]=pair[i][key]
      c.tilt=clamp(c.tilt,-1.4,1.5)
      c.zoom=clamp(c.zoom,.35,5)
      c.x=clamp(c.x,-c.zoom*.5,c.zoom*.5)
      c.y=clamp(c.y,-c.zoom*.5,c.zoom*.5)
      v.camera=c
    })
    if(linked)views[1].camera={...views[0].camera}
    request()
  }

  function point(i){
    const [a,b]=gestures[i].points.values()
    if(!a)return null
    return b?{x:(a.x+b.x)*.5,y:(a.y+b.y)*.5,gap:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y))}:a
  }
  function rebase(i){
    const p=point(i)
    gestures[i].start=p&&{...p,camera:views[i].camera}
  }
  function orbit(i,c,angle,tilt){
    update(i,{...c,angle:c.angle+angle,tilt:clamp(c.tilt+tilt,-1.4,1.5)})
  }
  function transform(i,c,from,to,factor){
    const {width,height}=stages[i].getBoundingClientRect()
    if(!width||!height)return
    const zoom=clamp(c.zoom*factor,.35,5),k=zoom/c.zoom
    const x=to.x/width-.5-(from.x/width-.5-c.x)*k
    const y=to.y/height-.5-(from.y/height-.5-c.y)*k
    update(i,{...c,zoom,x:clamp(x,-zoom*.5,zoom*.5),y:clamp(y,-zoom*.5,zoom*.5)})
  }

  const resize=new ResizeObserver(request)
  stages.forEach((stage,i)=>{
    resize.observe(stage)
    const listen=(name,handler)=>stage.addEventListener(name,handler,{signal:events.signal,passive:false})
    const {points}=gestures[i]
    const local=e=>{
      const r=stage.getBoundingClientRect()
      return {x:e.clientX-r.left,y:e.clientY-r.top}
    }
    listen('pointerdown',e=>{
      if(!views[i].model||![0,1].includes(e.button)||points.size>=2)return
      e.preventDefault()
      if(linked)cancel(1-i)
      stage.focus({preventScroll:true})
      stage.setPointerCapture(e.pointerId)
      points.set(e.pointerId,{...local(e),pan:e.pointerType!=='touch'&&(e.shiftKey||e.button===1)})
      rebase(i)
    })
    listen('pointermove',e=>{
      if(!points.has(e.pointerId))return
      Object.assign(points.get(e.pointerId),local(e))
      const base=gestures[i].start,p=point(i)
      if(base.gap||base.pan)transform(i,base.camera,base,p,base.gap?p.gap/base.gap:1)
      else{
        const speed=e.pointerType==='touch'?.009:.006
        orbit(i,base.camera,(base.x-p.x)*speed,(p.y-base.y)*speed)
      }
    })
    const end=e=>{if(points.delete(e.pointerId))rebase(i)}
    for(const name of ['pointerup','pointercancel','lostpointercapture'])listen(name,end)
    listen('wheel',e=>{
      if(!views[i].model)return
      e.preventDefault()
      const p=local(e),unit=e.deltaMode===1?16:e.deltaMode===2?stage.clientHeight:1
      transform(i,views[i].camera,p,p,Math.exp(-clamp(e.deltaY*unit,-300,300)*.0017))
      rebase(i)
    })
    listen('keydown',e=>{
      if(!views[i].model||e.ctrlKey||e.metaKey||e.altKey)return
      const c=views[i].camera
      const dx=Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft')
      const dy=Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp')
      const center={x:stage.clientWidth/2,y:stage.clientHeight/2}
      if(dx||dy){
        if(e.shiftKey)transform(i,c,center,{x:center.x+dx*20,y:center.y+dy*20},1)
        else orbit(i,c,dx*.12,dy*.1)
      }else if(['+','=','-','_'].includes(e.key)){
        transform(i,c,center,center,'+='.includes(e.key)?1.16:1/1.16)
      }else if(e.key==='0'||e.key==='Home')reset(i)
      else return
      e.preventDefault()
      e.stopPropagation()
      rebase(i)
    })
  })
  window.addEventListener('blur',()=>{cancel(0);cancel(1)},{signal:events.signal})
  function destroy(){
    if(closed)return
    closed=true
    resize.disconnect();events.abort()
    if(frame)cancelAnimationFrame(frame)
    views.forEach((view,i)=>{clear(i);dispose(view)})
  }
  return {set,clear,link,reset,swap,snapshot,restore,destroy}
}

// Модальное сравнение сохраняет исходную сцену, статью и её прокрутку.
function mountComparison(){
  const dialog=document.createElement('dialog')
  dialog.id='comparison'
  dialog.setAttribute('aria-label',tr('Сравнение','Compare'))
  document.body.append(dialog)
  const find=s=>dialog.querySelector(s)
  const labels=['A','B'],lang=+english
  const empty=tr('Нет данных','No data')
  const study=x=>archive.studies[x.id]||{}
  const value=(x,k)=>study(x)[k]?.[lang]||comparisonData[x.id]?.[k]?.[lang]
  const name=x=>x.shortName?.[lang]||value(x,'title')||(x.area||x.group==='rome'?x.name:x.example)||x.name
  const date=x=>value(x,'date')||dateOf(x)
  const chapter=x=>chapterById.get(x.era).name
  const country=x=>norm(x.place.split(',').pop().trim())
  const button=(id,title,shape,text='')=>'<button type="button" '+id+' aria-label="'+esc(title)+'" title="'+esc(title)+'">'+(shape?icon(shape):'')+(text?'<span>'+esc(text)+'</span>':'')+'</button>'
  const closeTitle=tr('Закрыть сравнение','Close comparison')
  const linkTitle=tr('Связать камеры','Link views')
  const swapTitle=tr('Поменять местами','Swap buildings')
  const tabs=[tr('Паспорт','Record'),tr('Архитектура','Architecture'),tr('Источники','Sources')]
  const tip=tr('Потяните для вращения. Shift и перетаскивание — сдвиг, колесо — масштаб. На сенсорном экране используйте два пальца для сдвига и масштаба.','Drag to orbit. Shift-drag to pan, scroll to zoom. Use two fingers to pan and zoom on touchscreens.')
  const langButton=()=>button('data-cmp-lang',tr('Switch to English','На русский'),null,tr('EN','RU'))
  let pair=[],jobs=[],views,linked=true,side=0,tab=0,editing=null,all=false,choices=[],originHash
  const compact=matchMedia('(max-height:620px) and (orientation:landscape)')
  let single=false,pane='',help=false
  const modes=()=>'<div class="cmp-modes" role="group" aria-label="'+tr('Вид сравнения','Comparison layout')+'">'+
    button('data-single="0"',tr('Две модели','Two models'),null,tr('Две модели','Two models'))+
    button('data-single="1"',tr('Одна модель','One model'),null,tr('Одна модель','One model'))+
    button('data-pane="scene"',tr('Развернуть 3D','Expand 3D'),null,'3D')+
    button('data-pane="data"',tr('Развернуть данные','Expand details'),null,tr('Данные','Data'))+'</div>'
  const helpTitle=tr('Управление','Controls')
  function instructions(){
    const rows=[
      ['chain',tr('Связанные камеры вращаются и приближаются вместе. Нажмите на цепочку для независимого управления.','Linked cameras rotate and zoom together. Tap the chain to control them separately.')],
      ['swap',tr('Поменяйте A и B местами. В режиме одной модели нажмите заголовок A или B для переключения.','Swap A and B. In single view, select a heading to switch between A and B.')],
      ['replace',tr('Замените объект рядом с этим значком. В поиске можно выбрать любую эпоху.','Replace the building next to this icon. Search across all eras if needed.')],
      ['focus',tr('Сбросьте ракурс, сдвиг и масштаб. При связанных камерах сбросятся оба вида.','Reset rotation, position and zoom. When linked, both views reset.')]
    ]
    return '<section class="cmp-help" id="cmp-help" tabindex="0" hidden><h3>'+helpTitle+'</h3><p>'+
      tr('Один палец вращает модель. Два пальца сдвигают её и меняют масштаб.','Use one finger to rotate. Use two fingers to move and zoom.')+
      '</p><p>'+tr('Мышь вращает модель, Shift с перетаскиванием сдвигает её, колесо меняет масштаб.','Drag to rotate, Shift-drag to move and scroll to zoom.')+
      '</p><p>'+tr('Стрелки вращают модель, Shift со стрелками сдвигает её, + и − меняют масштаб, Home сбрасывает вид.','Use arrow keys to rotate, Shift and arrows to pan, + and − to zoom, Home to reset.')+
      '</p>'+rows.map(([symbol,text])=>'<div>'+icon(symbol)+'<p>'+text+'</p></div>').join('')+
      button('data-guide',tr('Назад к сравнению','Back to comparison'),null,tr('Назад к сравнению','Back to comparison'))+'</section>'
  }
  function toggleHelp(){
    help=!help
    layout()
    find(help?'.cmp-help':'#cmp-guide').focus({preventScroll:true})
  }
  function snapshot(){
    if(!dialog.open)return null
    return {single,pane,origin:active.id,picker:editing!==null,editing,all,query:find('.cmp-query')?.value,side,linked,tab,cameras:views?.snapshot(),scroll:find('.cmp-scroll')?.scrollTop}
  }
  function dismiss(){
    if(!dialog.open)return
    for(const job of jobs)job.controller.abort()
    views?.destroy()
    views=null;jobs=[];pair=[];choices=[];editing=null
    dialog.close()
    dialog.replaceChildren()
    $('#compare-open')?.focus({preventScroll:true})
    graph.request()
  }
  function close(){
    if(help){toggleHelp();return}
    if(editing!==null&&views){
      const i=editing
      find('.cmp-picker').remove()
      find('.cmp-main').inert=false
      editing=null;choices=[]
      find('[data-change="'+i+'"]').focus()
      return
    }
    const back=views&&history.state?.compareFrom
    if(back){history.back();return}
    dismiss()
    if(location.hash.startsWith('#compare/'))history.replaceState({returnView},'',originHash)
  }
  function writePair(push){
    const hash='#compare/'+pair.map(n=>n.id).join('/')
    const state={returnView,compareFrom:push?active.id:history.state?.compareFrom}
    history[push?'pushState':'replaceState'](state,'',hash)
  }
  function start(x,state){
    pair=[x,null]
    openPicker(1,state)
  }
  function openPicker(i,restore){
    editing=i
    const base=pair[1-i],title=tr('Выберите объект ','Choose building ')+labels[i]
    all=restore?.all??!items.some(n=>n!==base&&n.era===base.era)
    if(views)find('.cmp-main').inert=true
    dialog.insertAdjacentHTML('beforeend','<section class="cmp-picker"><div class="cmp-bar"><h2>'+title+'</h2>'+langButton()+
      button('data-exit',tr('Отмена','Cancel'),'close')+'</div><div class="cmp-base"><b>'+labels[1-i]+'</b><strong>'+esc(name(base))+'</strong><small>'+esc(base.place)+'</small></div>'+
      '<label class="cmp-search">'+icon('search')+'<input class="cmp-query" type="search" autocomplete="off" aria-label="'+tr('Поиск объекта','Find a building')+'" placeholder="'+tr('Название, город, страна или стиль','Name, city, country or style')+'"></label>'+
      '<div class="cmp-filters"><button data-scope="era">'+esc(chapter(base))+'</button><button data-scope="all">'+tr('Все эпохи','All eras')+'</button></div>'+
      '<div class="cmp-count" role="status"></div><div class="cmp-list"></div></section>')
    const input=find('.cmp-query')
    input.value=restore?.query||''
    input.oninput=results
    input.onkeydown=e=>{
      if(e.key==='Enter'||e.key==='ArrowDown'){
        e.preventDefault()
        const first=find('[data-choice]:not(:disabled)')
        if(e.key==='Enter')first?.click()
        else first?.focus()
      }
    }
    const rank=x=>(country(x)!==country(base)?0:2)+(x.place===base.place?1:0)
    choices=items.filter(n=>n!==base).map(n=>({
      n,rank:rank(n),search:norm([n,otherLanguage.items[n.i]].flatMap(y=>[y.name,y.example,y.region,y.place,y.wiki,y.year,...(y.shortName||[])]).concat(study(n).title||[],study(n).style||[],study(n).original||'',chapter(n)).join(' '))
    })).sort((a,b)=>a.rank-b.rank||Math.abs(a.n.year-base.year)-Math.abs(b.n.year-base.year))
    results()
    if(!dialog.open)dialog.showModal()
    input.focus({preventScroll:true})
  }
  function results(){
    const query=norm(find('.cmp-query').value).trim().split(/\s+/)
    const base=pair[1-editing]
    const list=choices.filter(({n,search})=>(all||n.era===base.era)&&query.every(w=>search.includes(w)))
    for(const b of dialog.querySelectorAll('[data-scope]'))b.setAttribute('aria-pressed',all===(b.dataset.scope==='all'))
    find('.cmp-count').textContent=list.length?list.length+tr(' · Сначала другие регионы',' · Other regions first'):tr('Ничего не найдено. Попробуйте все эпохи.','No results. Try all eras.')
    const root=find('.cmp-list')
    root.innerHTML=list.map(({n})=>'<button data-choice="'+n.id+'"'+(n===pair[editing]?' disabled':'')+'><span><strong>'+esc(name(n))+'</strong><small>'+esc(n.place)+' · '+esc(date(n))+'</small></span>'+(n===pair[editing]?labels[editing]:icon('plus'))+'</button>').join('')
    root.scrollTop=0
  }
  function choose(n){
    if(!n||n===pair[1-editing]||n===pair[editing])return
    const i=editing
    pair[i]=n
    if(!views){writePair(true);show(pair);return}
    close()
    side=i
    writePair(false)
    headings();facts();loadModel(i)
  }

  // Число метров на единицу сетки не задано. Геометрия не служит источником габаритов.
  const citation=([url,...label])=>link(url,label[lang])
  function dimensions(x){
    const entry=comparisonData[x.id]
    if(!entry?.dimensions?.length)return tr('Нет подтверждённых размеров','No verified measurements')
    const values=entry.dimensions.map(([label,v,unit,ref,op])=>{
      const number=v.toLocaleString(english?'en':'ru')
      const suffix=english?unit:unit.replace('m','м')
      return '<div class="cmp-measure">'+esc(label[lang])+' <strong>'+(op?'&gt; ':'')+number+'&nbsp;'+suffix+'</strong> <sup>['+(ref+1)+']</sup></div>'
    }).join('')
    return values+(entry.note?'<p class="cmp-note">'+esc(entry.note[lang])+'</p>':'')+entry.sources.map(([url,...name],i)=>link(url,'['+(i+1)+'] '+name[lang])).join('')
  }
  function materials(x){
    const entry=comparisonData[x.id]
    const full=study(x).materials?.[lang]
    if(!entry?.materials)return esc(full||empty)
    return esc(entry.materials[lang])+entry.sources.map(citation).join('')+
      (full?'<details><summary>'+tr('Подробнее из паспорта','More from the record')+'</summary>'+esc(full)+'</details>':'')
  }
  function facts(){
    const scroll=find('.cmp-scroll')
    dialog.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tab===tab))
    const record=[
      [tr('Раздел','Chapter'),chapter],
      [tr('Датировка','Date'),date],
      [tr('Местоположение','Location'),x=>x.place],
      [tr('Эпоха','Period'),x=>value(x,'era')||x.period],
      [tr('Стиль','Style'),x=>value(x,'style')||(!x.shortName&&!x.area&&x.name!==name(x)?x.name:'')],
      [tr('Типология','Building type'),x=>value(x,'type')||typeNames[x.type]?.[lang]],
      [tr('Архитектор','Architect'),x=>value(x,'architect')||x.architect?.[lang]],
    ]
    if(pair.some(x=>comparisonData[x.id]?.dimensions?.length))record.push([tr('Размеры','Dimensions'),dimensions,true])
    const architecture=[
      [tr('Композиция','Composition'),x=>value(x,'composition')||x.structure],
      [tr('Конструкции и материалы','Construction and materials'),materials,true],
      [tr('Особенности','Features'),x=>value(x,'features')||x.innovation],
      [tr('Что показано','Model scope'),x=>x.modelScope?.[lang]]
    ]
    if(pair.some(x=>value(x,'scale')))architecture.push([tr('Точность модели','Model accuracy'),x=>value(x,'scale')])
    const sources=x=>{
      const extra=comparisonData[x.id]?.sources||[]
      const refs=[...new Set([x.source,x.secondary,x.date?.source,...(study(x).sources||[])].filter(Boolean))]
      return extra.map(citation).join('')+refs.filter(url=>!extra.some(([href])=>href===url)).map(url=>link(url,study(x).sourceTitles?.[url]?.[lang]||new URL(url).hostname.replace(/^www\./,''))).join('')||empty
    }
    scroll.dataset.section=tab
    const fields=tab===0?record:tab===1?architecture:[[tabs[2],sources,true]]
    const content=fields.map(([label,get,html])=>{
      const v=pair.map(get),same=!html&&v[0]&&v[0]===v[1]
      const title=i=>'<dt data-col="'+labels[i]+'">'+label+(same?'<em>'+tr('Совпадает','Same')+'</em>':'')+'</dt>'
      return '<div class="cmp-row'+(get===dimensions?' cmp-dimensions':'')+'">'+v.map((s,i)=>'<div data-col="'+labels[i]+'">'+title(i)+'<dd aria-label="'+labels[i]+' · '+label+'">'+(html?s:esc(s||empty))+'</dd></div>').join('')+'</div>'
    }).join('')
    const passports=pair.map(x=>'<a class="cmp-record" target="_blank" rel="noopener" href="?lang='+tr('ru','en')+'#'+x.id+'/read">'+tr('Полный паспорт','Full record')+icon('external')+'</a>').join('')
    scroll.innerHTML='<dl>'+content+'</dl><div class="cmp-row cmp-records">'+passports+'</div>'
    scroll.scrollTop=0
  }
  function headings(){
    pair.forEach((x,i)=>{
      const el=find('[data-side="'+i+'"]')
      el.innerHTML='<b>'+labels[i]+'</b><span><strong>'+esc(name(x))+'</strong><small>'+esc(x.place)+' · '+esc(date(x))+'</small></span>'
      const region=find('[data-stage="'+i+'"]')
      region.setAttribute('aria-label',name(x)+' · '+tip)
      const action=tr('Заменить ','Replace ')+labels[i]+' · '+name(x)
      find('[data-change="'+i+'"]').setAttribute('aria-label',action)
    })
    layout()
  }
  function layout(){
    if(!find('.cmp-main'))return
    const panel=pane||(compact.matches?'scene':'both')
    dialog.dataset.side=side
    dialog.dataset.single=single
    dialog.dataset.pane=panel
    dialog.dataset.help=help
    find('#cmp-guide').setAttribute('aria-expanded',help)
    find('.cmp-help').hidden=!help
    for(const el of dialog.querySelectorAll('[data-single]'))el.setAttribute('aria-pressed',single===Boolean(+el.dataset.single))
    for(const el of dialog.querySelectorAll('[data-pane]'))el.setAttribute('aria-pressed',panel===el.dataset.pane)
    find('.cmp-views').hidden=panel==='data'
    find('.cmp-meta').hidden=panel==='data'
    find('.cmp-scroll').hidden=panel==='scene'
    find('.cmp-tabs').hidden=panel==='scene'
    dialog.querySelectorAll('.cmp-side').forEach((el,i)=>{
      el.setAttribute('aria-pressed',i===side)
      el.tabIndex=0
      find('[data-viewport="'+i+'"]').hidden=single&&i!==side
    })
  }
  compact.addEventListener('change',layout)
  function status(i,state){
    const el=find('[data-stage="'+i+'"]')
    el.dataset.state=state
    const feedback=find('[data-feedback="'+i+'"]')
    feedback.innerHTML=state==='ready'?'':state==='loading'?tr('Загрузка 3D…','Loading 3D…'):
     (state==='missing'?tr('Нет данных 3D','No 3D data'):tr('Модель недоступна','Model unavailable')+' <button data-retry="'+i+'">'+tr('Повторить','Retry')+'</button>')
  }
  async function loadModel(i){
    jobs[i]?.controller.abort()
    views.clear(i)
    const n=pair[i],controller=new AbortController(),meta=modelManifest[n.id]
    const job=jobs[i]={controller}
    if(!n.geometry){status(i,'missing');return}
    status(i,'loading')
    const timer=setTimeout(()=>controller.abort(),15000)
    try{
      // Открытая карточка уже загружает свою сетку. Для второй стороны
      // не записываем ничего в кэш и глобальные реестры основной сцены.
      if(n===active&&!n.kind)await graph.ready(n)
      if(!jobs.includes(job))return
      let kind=n.kind
      if(!kind){
        if(!meta||controller.signal.aborted)throw Error(n.id)
        const [id,data]=await readPayload(meta,controller.signal)
        if(id!==n.id)throw Error('Wrong model')
        if(meta.type==='mesh'&&data?.vertices?.length&&data.faces?.length)kind=data
        else if(typeof data==='string'&&data)kind={packed:data}
        else throw Error('Invalid payload')
      }
      const at=jobs.indexOf(job)
      if(at<0)return
      if(controller.signal.aborted)throw Error('Timeout')
      views.set(at,n,kind)
      status(at,'ready')
    }catch{
      const at=jobs.indexOf(job)
      if(at>=0)status(at,'error')
    }finally{clearTimeout(timer)}
  }
  function linkState(){
    const control=find('#cmp-link')
    control.setAttribute('aria-pressed',linked)
    const label=linked?tr('Камеры связаны','Views linked'):tr('Камеры раздельно','Views independent')
    control.querySelector('span').textContent=label
    control.dataset.short=linked?tr('Связаны','Linked'):tr('Раздельно','Separate')
    control.setAttribute('aria-label',label+'. '+(linked?tr('Разъединить','Unlink'):linkTitle))
    control.title=linked?tr('Разъединить камеры','Unlink views'):linkTitle
  }
  function show(objects,state){
    pair=objects.slice()
    single=state?.single??false;pane=state?.pane||'';help=false
    linked=state?.linked??true;side=state?.side||0;tab=state?.tab||0
    originHash='#'+active.id
    editing=null;choices=[]
    dialog.innerHTML='<div class="cmp-main"><div class="cmp-bar"><h2 tabindex="-1">'+icon('compare')+tr('Сравнение','Compare')+'</h2>'+
      button('id="cmp-link"',linkTitle,'chain',linkTitle)+button('id="cmp-swap"',swapTitle,'swap',swapTitle)+
      button('id="cmp-guide" data-guide aria-controls="cmp-help"',helpTitle,null,'?')+langButton()+button('data-exit',closeTitle,'close')+'</div>'+
      instructions()+modes()+
      '<div class="cmp-heads">'+labels.map((label,i)=>'<div class="cmp-head"><button class="cmp-side" data-side="'+i+'"></button>'+button('data-change="'+i+'"',tr('Заменить ','Replace ')+label,'replace',tr('Заменить','Replace'))+'</div>').join('')+'</div>'+
      '<div class="cmp-views">'+labels.map((l,i)=>'<div class="cmp-viewport" data-viewport="'+i+'"><div class="cmp-stage" data-stage="'+i+'" tabindex="0" role="application"></div><div role="status" data-feedback="'+i+'"></div>'+button('class="cmp-reset" data-reset="'+i+'"',tr('Вернуть ракурс ','Reset view ')+l,'focus')+'</div>').join('')+'</div>'+
      '<div class="cmp-meta">'+tr('Масштаб разный · модели вписаны в окна','Models fitted independently')+'</div>'+
      '<div class="cmp-tabs">'+tabs.map((t,i)=>'<button data-tab="'+i+'">'+t+'</button>').join('')+'</div>'+
      '<div class="cmp-scroll" tabindex="0" role="region" aria-label="'+tr('Сопоставление данных','Comparison details')+'"></div></div>'
    linkState()
    headings();facts()
    if(!dialog.open)dialog.showModal()
    const slots=[...dialog.querySelectorAll('.cmp-stage')]
    views=comparisonViews(slots,linked)
    slots.forEach((slot,i)=>slot.addEventListener('focus',()=>{if(side!==i){side=i;layout()}}))
    slots.forEach((el,i)=>{el.addEventListener('cmp-render-error',()=>status(i,'error'));loadModel(i)})
    if(state?.cameras)views.restore(state.cameras)
    find('.cmp-scroll').scrollTop=state?.scroll||0
    find('.cmp-main h2').focus({preventScroll:true})
    if(state?.picker)openPicker(state.editing,state)
  }
  // После прерванного pinch WebView может подавить следующий нативный click.
  // Обрабатываем только короткое касание неподвижных кнопок, не списков.
  let tap
  dialog.addEventListener('touchstart',e=>{
    const b=e.target.closest('.cmp-reset,.cmp-modes button,.cmp-head button,.cmp-bar button,.cmp-tabs button,.cmp-filters button')
    tap=b&&e.touches.length===1?{b,start:e.touches[0]}:null
  },{passive:true})
  dialog.addEventListener('touchcancel',()=>{tap=null})
  dialog.addEventListener('touchend',e=>{
    const end=e.changedTouches[0],hit=tap
    tap=null
    if(!hit||!end||e.touches.length||!e.cancelable)return
    const {b,start}=hit
    if(start.identifier!==end.identifier||Math.hypot(start.clientX-end.clientX,start.clientY-end.clientY)>=10)return
    e.preventDefault()
    b.click()
  },{passive:false})
  dialog.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return
    e.preventDefault()
    e.stopPropagation()
    if(!e.repeat)close()
  })
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()})
  dialog.addEventListener('click',e=>{
    e.stopPropagation()
    const b=e.target.closest('button')
    if(!b)return
    const d=b.dataset
    if('guide' in d){toggleHelp();return}
    if('single' in d){single=Boolean(+d.single);if(dialog.dataset.pane==='data')pane='';layout()}
    if('pane' in d){
      pane=dialog.dataset.pane!==d.pane?d.pane:compact.matches?(d.pane==='scene'?'data':'scene'):''
      layout()
    }
    if('exit' in d)close()
    if('cmpLang' in d)$('#language').click()
    if('scope' in d){all=d.scope==='all';results()}
    if('choice' in d)choose(index.get(d.choice))
    if('change' in d)openPicker(+d.change)
    if('side' in d){side=+d.side;layout();if(dialog.dataset.pane!=='data')find('[data-stage="'+side+'"]').focus()}
    if('retry' in d)loadModel(+d.retry)
    if('reset' in d)views.reset(+d.reset)
    if('tab' in d){tab=+d.tab;facts()}
    if(b.id==='cmp-link'){linked=!linked;views.link(linked);linkState()}
    if(b.id==='cmp-swap'){
      pair.reverse();jobs.reverse();views.swap()
      const states=labels.map((_,i)=>find('[data-stage="'+i+'"]').dataset.state)
      states.reverse().forEach((v,i)=>status(i,v))
      headings();facts();writePair(false)
    }
  })
  return {start,show,snapshot,dismiss,get open(){return dialog.open}}
}

// Каталог использует те же ID и даты, что и хронологическая сцена.
// Индекс строится по первому запросу, а не при загрузке сцены.
function mountCatalogue(){
  const input=$('#library input'),root=$('#results'),filters=$('#filters')
  input.placeholder=tr('Здание, стиль или город','Building, style or city')
  const states=new Map(),all=tr('Все эпохи','All eras')
  const periods=[{id:-1,name:all},...chapters]
  const aliases={byzantine:['Собор Святой Софии','Айя София','Софийский собор в Константинополе','Hagia Sophia'],organic:['Дом над водопадом','Fallingwater','Falling Water'],bauhaus:['Баухауз','Bauhaus Dessau'],colosseum:['Колизей','Coliseum']}
  const flat=s=>norm(String(s??'')).replace(/[^\p{L}\p{N}]+/gu,' ').trim()
  const terms=a=>[...new Set(a.flat().map(flat).filter(Boolean))]
  const lang=+english
  const fields=[tr('Название','Name'),tr('Оригинал','Original name'),tr('Здание','Building'),tr('Место','Location'),tr('Архитектор','Architect'),tr('Стиль или период','Style or period'),tr('В тексте','In the text'),tr('Возможно, вы искали','Did you mean')]
  function build(x){
    const other=otherLanguage.items[x.i],s=archive.studies[x.id]||{},d=comparisonData[x.id]||{}
    const names=terms([x.name,other.name,x.shortName||[],s.title||[]])
    const original=terms([s.original])
    const examples=terms([x.example,other.example,aliases[x.id]||[],archive.pairs[x.id].slice(0,2),x.wiki])
    const meta=[terms([x.place,other.place]),terms([s.architect||[],x.architect||[]]),terms([s.style||[],d.style||[],x.region,other.region,x.period,other.period,archive.groups[x.culture]])]
    const text=flat([...[x,other].flatMap(v=>[v.description,v.innovation,v.history,v.structure,v.legacy,v.year,v.date?.ru,v.date?.en]),JSON.stringify(s),JSON.stringify(d),x.id==='vitruvius'?JSON.stringify([books,otherLanguage.books]):''].join(' '))
    const full=[names,original,examples,...meta,text].flat().join(' ')
    return {x,names,original,examples,meta,full}
  }
  // Только одна вставка, удаление, замена или перестановка соседних букв.
  function near(a,b){
    if(Math.abs(a.length-b.length)>1)return false
    let i=0
    while(i<a.length&&a[i]===b[i])i++
    if(a.length!==b.length)return a.length>b.length?a.slice(i+1)===b.slice(i):b.slice(i+1)===a.slice(i)
    return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
  }
  let db,context
  const pool=(x)=>filter<0||x.era===filter
  function ranked(q){
    if(!q)return items.filter(pool).map(x=>({x}))
    db??=items.map(build)
    const words=q.split(' '),hits=[]
    for(const {x,names,original,examples,meta,full} of db){
      if(!pool(x)||!words.every(w=>full.includes(w)))continue
      const ids=[names,original,examples]
      let field=-1,score=99
      for(let tier=0;tier<3&&field<0;tier++){
        field=ids.findIndex(a=>a.some(t=>tier===0?t===q:tier===1?t.startsWith(q):t.includes(q)))
        if(field>=0)score=tier*3+field
      }
      if(field<0){
        const idx=meta.findIndex(a=>a.some(t=>words.every(w=>t.includes(w))))
        field=idx<0?6:idx+3
        score=idx<0?20:10+(meta[idx].includes(q)?0:3)+idx
      }
      hits.push({x,field,score})
    }
    if(!hits.length&&q.length>=5&&q.length<=60){
      for(const {x,names,original,examples} of db)
        if(pool(x)&&[...names,...original,...examples].some(t=>near(q,t)))hits.push({x,score:30,field:7})
    }
    return hits.sort((a,b)=>a.score-b.score||a.x.i-b.x.i)
  }
  function row({x,field}){
    const building=field===2||field===1||field===7
    const first=building?(x.shortName?.[lang]||archive.studies[x.id]?.title?.[lang]||(!x.area&&x.group!=='rome'?x.example:x.name)):x.name
    const secondary=first===x.name?x.example:x.name
    const why=field==null?'':'<small>'+fields[field]+'</small>'
    const sub=[secondary!==first&&secondary,x.place].filter(Boolean).join(' · ')
    return '<button class="entry" data-id="'+x.id+'">'+photo(x,true)+'<span><strong>'+esc(first)+'</strong>'+esc(sub)+why+'</span><time>'+esc(dateOf(x))+'</time>'+icon('right')+'</button>'
  }
  filters.innerHTML=periods.map(c=>'<button data-filter="'+c.id+'">'+esc(c.name)+'</button>').join('')
  filters.insertAdjacentHTML('afterend','<div class="catalogTools"><select id="catalogEra" aria-label="'+tr('Эпоха','Era')+'">'+periods.map(c=>'<option value="'+c.id+'">'+esc(c.name)+'</option>').join('')+'</select><output id="matches" aria-live="polite"></output><button id="catalogClear">'+tr('Сбросить','Reset')+'</button></div>')
  const selectEra=$('#catalogEra')
  function render(){
    const list=ranked(flat(input.value))
    root.innerHTML=list.map(row).join('')||'<p>'+tr('Ничего не найдено. Проверьте запрос или выберите все эпохи.','No results. Check the spelling or select all eras.')+'</p>'
    root.scrollTop=0
    $('#matches').textContent=list.length+' / '+items.length
    selectEra.value=String(filter)
    for(const b of filters.children)b.setAttribute('aria-pressed',+b.dataset.filter===filter)
  }
  function open(search){
    const era=search?-1:active.era??-1
    context=search?'search':'catalog:'+era
    const last=states.get(context)
    filter=last?.filter??era
    input.value=last?.q||''
    const title=search?tr('Поиск','Search'):tr('Каталог','Catalogue')
    library.querySelector('h2').textContent=title
    library.setAttribute('aria-label',title)
    render()
    library.showModal()
    if(search)input.focus({preventScroll:true})
    root.scrollTop=last?.scroll||0
  }
  function remember(){
    if(context)states.set(context,{q:input.value,filter,scroll:root.scrollTop})
  }
  // После close() скрытый диалог сообщает scrollTop=0. Снимаем состояние до закрытия.
  library.addEventListener('beforetoggle',e=>{if(e.newState==='closed')remember()})
  library.addEventListener('keydown',e=>{if(e.key==='Escape')remember()},true)
  library.addEventListener('cancel',remember)
  root.addEventListener('scroll',()=>{if(library.open)remember()},{passive:true})
  library.addEventListener('click',e=>{if(e.target.closest('.entry,[data-close]'))remember()},true)
  selectEra.onchange=()=>{filter=Number(selectEra.value);render()}
  $('#catalogClear').onclick=()=>{filter=-1;input.value='';render();input.focus()}
  input.oninput=render
  input.onkeydown=e=>{
    if(e.isComposing)return
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();library.close()}
    if(e.key==='Enter'){e.preventDefault();root.querySelector('.entry')?.click()}
    if(e.key==='ArrowDown'){e.preventDefault();root.querySelector('.entry')?.focus()}
  }
  root.onkeydown=e=>{
    if(!['ArrowDown','ArrowUp'].includes(e.key))return
    e.preventDefault()
    if(e.key==='ArrowDown')e.target.nextElementSibling?.focus()
    else (e.target.previousElementSibling||input).focus()
  }
  return {open,render}
}



const $=s=>document.querySelector(s)
const shapes={
 compare:'M3 5h7v14H3z M14 5h7v14h-7z',
 swap:'M3 8h17l-4-4 M21 16H4l4 4',
 chain:'M10 13a5 5 0 0 0 7 .2l3-3a5 5 0 0 0-7-7l-1.7 1.7 M14 11a5 5 0 0 0-7-.2l-3 3a5 5 0 0 0 7 7l1.7-1.7',
 replace:'M3 7h16l-3-3m3 3-3 3M21 17H5l3-3m-3 3 3 3',
 network:'M14 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M7 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M22 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M10 7l-4 8M13 7l5 8M7 17h10',
 search:'M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v6M12 7v.6',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M5 5l14 14M19 5 5 19',
 focus:'M12 2v5M12 17v5M2 12h5M17 12h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 wide:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',narrow:'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6',
 rotate:'M8 8c-9 1-9 8 2 9 13 1 16-7 6-9M7 14l4 3-4 3M12 3v9',
 wheel:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 6v4',
 arrow:'M3 12h18m-7-7 7 7-7 7',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 external:'M5 19 19 5M6 5h13v13',expand:'M14 4h6v6M4 14v6h6M4 20l6-6m4-4 6-6'
}
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[n]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const chapters=archive.chapters.map(([id,key,ru,en])=>({id,key,name:tr(ru,en)}))
const reading=document.createElement('p')
reading.append(tr('Учебные разделы составлены по материалам ','The chapter structure draws on '))
for(const [i,url,title] of [
 [0,'https://studfile.net/preview/2990644/',tr('курса Е. Н. Полякова','E. N. Polyakov’s course')],
 [1,'https://totalarch.ru/general_history_architecture/content',tr('«Всеобщей истории архитектуры»','General History of Architecture')]
]){
 const a=document.createElement('a')
 a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=title
 if(i)reading.append(tr(' и ',' and '))
 reading.append(a)
}
$('#about').append(reading)
const chapterById=new Map(chapters.map(c=>[c.id,c]))
const chapterView=id=>id===0?'origins':id===2?'rome':'chapter:'+chapterById.get(id).key
const otherLanguage=english?archive:archive.en
const {items,books}=english?archive.en:archive
const {photos,edges,romanIds}=archive
const dateOf=x=>x.date?.[english?'en':'ru']||x.period
const index=new Map(items.map((x,i)=>{
  x.i=i
  x.group=chapterView(x.era)
  x.near=new Map()
  x.photo=photos[x.id]
  return [x.id,x]
}))
for(const node of items)for(const l of node.links){
  const dest=index.get(l.id)
  node.near.set(dest,l)
  dest.near.set(node,l)
}
function overview(id,name,era,period,exampleId,description,parts){
  const x=index.get(exampleId)
  const page={id,name,period,description,era,parts,overview:true,group:id,near:new Map(),
     anchor:[0,0,0],photo:x.photo,example:x.example,place:x.place}
  index.set(id,page)
}
overview('rome',tr('Древний Рим','Ancient Rome'),2,tr('VII в. до н. э. — IV в. н. э.','7th century BC – 4th century AD'),'colosseum',
 tr('За три столетия до Августа в Риме начали строить Аппиеву дорогу и первый акведук. Витрувий писал о материалах и устройстве театра ещё до появления Колизея. Сравните, как менялась работа камня и бетона от пролёта моста до купола Пантеона и сводов базилики Максенция.',
 'Three centuries before Augustus, Rome began its Appian Way and first aqueduct. Vitruvius wrote about materials and theatres before the Colosseum was built. Follow the changing role of masonry and concrete from a bridge span to the dome of the Pantheon and the vaults of the Basilica of Maxentius.'),[
 [tr('Ранний Рим и Республика','Early Rome and the Republic'),items.filter(x=>x.era===2&&x.year< -30).map(x=>x.id)],
 [tr('Витрувий и ранняя Империя','Vitruvius and the early Empire'),items.filter(x=>x.era===2&&x.year>=-30&&x.year<200).map(x=>x.id)],
 [tr('III век и поздняя Античность','The third century and Late Antiquity'),items.filter(x=>x.era===2&&x.year>=200).map(x=>x.id)]
])
index.set('atlas',{id:'atlas',group:'atlas',overview:true,era:-1,anchor:[0,0,0],near:new Map(),
 name:tr('Все эпохи','All eras'),period:items.length+tr(' тем · ',' topics · ')+edges+tr(' связи',' links')})
// Глава и традиция могут совпадать либо объединять разные наборы памятников.
function collection(id,name,members,era){
 if(!members.length)return
 const example=members.find(n=>n.photo)||members[0]
 const period=members.length===1?dateOf(example):shortDate(members[0].year)+' – '+shortDate(members.at(-1).year)
 const parts=new Map()
 for(const n of members){
   let label=archive.groups[n.culture][+english]
   if(n.culture==='greece')label=n.year< -480?tr('Архаика','Archaic'):n.year< -323?tr('Классика','Classical'):tr('Эллинизм','Hellenistic')
   if(n.culture==='egypt')label=n.year< -2180?tr('Древнее царство','Old Kingdom'):n.year>=-1550&&n.year< -1069?tr('Новое царство','New Kingdom'):n.year>=-332&&n.year< -30?tr('Птолемеевский Египет','Ptolemaic Egypt'):n.period
   if(!parts.has(label))parts.set(label,[])
   parts.get(label).push(n.id)
 }
 overview(id,name,era,period,example.id,example.example+' · '+example.place+'. '+example.description,[...parts])
}
for(const c of chapters)if(c.id!==2)collection(chapterView(c.id),c.name,items.filter(n=>n.era===c.id),c.id)
for(const [id,names] of Object.entries(archive.groups)){
 if(id==='rome')continue
 const members=items.filter(n=>n.culture===id)
 collection('culture:'+id,names[+english],members,members[0]?.era)
}
const photo=(x,small=false)=>x.photo?'<img '+(small?'loading="lazy" ':'')+'src="./'+esc(x.photo.file)+'" alt="'+esc(x.example)+'">':''
const link=(url,title)=>/^https?:\/\//.test(url)?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+icon('external')+'</a>':esc(title)
const credits=x=>x.photo?'<div class="credits">'+tr('Иллюстрация · ','Image · ')+''+link(x.photo.url,x.photo.author)+' · '+link(x.photo.licenseUrl||'',x.photo.license)+' · '+(x.photo.file.endsWith('.webp')?tr('Уменьшено и сохранено в WebP. Лицензия сохранена.','Resized and converted to WebP. Original licence retained.'):tr('Уменьшенная копия JPEG. Лицензия сохранена.','Resized JPEG. Original licence retained.'))+'</div>':''
const closeBtn='<button class="close" data-close aria-label="'+tr('Закрыть','Close')+'">'+icon('close')+'</button>'
const hero=x=>x.photo?'<button class="hero" data-action="zoom" aria-label="'+tr('Открыть фотографию','Open image')+'">'+photo(x)+'<span>'+icon('expand')+'</span><small>'+esc(x.example)+' · '+esc(x.place)+'</small></button>':'<p>'+esc(x.example)+' · '+esc(x.place)+'</p>'
const eraTag=x=>x.overview?'':'<div class="eraTag">'+chapterById.get(x.era).name+'</div>'
const topic=x=>'<h1>'+esc(x.name)+'</h1><div class="period">'+eraTag(x)+'<span>'+esc(dateOf(x))+'</span></div>'
const button=(dir,txt)=>'<button data-action="'+dir+'" aria-label="'+txt+'" title="'+txt+'">'+icon(dir)+'</button>'
let active,filter=-1
const canvas=$('#map')
const graph=mountGraph(canvas,items,n=>n===active&&n.overview?read():select(n))
const panel=$('#panel')
const library=$('#library'),article=$('#article'),light=$('#light')
const eraBar=$('#eras')
// На телефоне граф получает реальный свободный прямоугольник, в CSS-пикселях.
const mobileSheet=matchMedia('(max-width:960px) and (orientation:portrait)')
const touchGuide=$('#touchGuide')
touchGuide.textContent=tr('1 палец — вращение · 2 — масштаб и сдвиг','1 finger to rotate · 2 to zoom and pan')
try{touchGuide.hidden=sessionStorage.getItem('atlas-gesture')==='1'}catch{}
window.addEventListener('atlasgesture',()=>{
  touchGuide.hidden=true
  try{sessionStorage.setItem('atlas-gesture','1')}catch{}
},{once:true})
const shellHeader=$('header'),shellFooter=$('footer'),toolRail=$('#tools')
let mobileFrame=null,layoutQueued=false,sheetScroll=0
function measureMobileFrame(){
  if(!mobileSheet.matches)return null
  const top=shellHeader.getBoundingClientRect().bottom
  const tools=toolRail.getBoundingClientRect()
  const footer=shellFooter.getBoundingClientRect()
  const wide=document.body.classList.contains('wide')
  const detail=document.body.classList.contains('inspecting')
  const state=wide?'hidden':detail?article.dataset.sheet:'overview'
  let bottom=footer.top
  if(!wide&&detail&&article.open)bottom=article.getBoundingClientRect().top
  if(!wide&&!detail&&panel.childElementCount)bottom=Math.min(bottom,panel.getBoundingClientRect().top)
  const horizontal=tools.width>tools.height
  if(horizontal)bottom=Math.min(bottom,tools.top)
  const left=Math.max(0,parseFloat(getComputedStyle(shellHeader).paddingLeft)||0)
  const right=horizontal?footer.right:tools.left
  return {left,top,right,bottom,width:right-left,height:Math.max(0,bottom-top),state}
}
window.atlasMobileFrame=()=>mobileSheet.matches?mobileFrame:null
function refreshMobileFrame(){
  if(!mobileSheet.matches&&!mobileFrame)return
  mobileFrame=measureMobileFrame()
  if(layoutQueued)return
  layoutQueued=true
  requestAnimationFrame(()=>{
    layoutQueued=false
    mobileFrame=measureMobileFrame()
    window.dispatchEvent(new Event('atlaslayout'))
  })
}
const layoutObserver=new ResizeObserver(refreshMobileFrame)
for(const el of [article,panel,shellHeader,shellFooter,toolRail])layoutObserver.observe(el)
window.addEventListener('resize',refreshMobileFrame)
window.visualViewport?.addEventListener('resize',refreshMobileFrame)
function setSheet(expanded){
  const toggle=$('#sheetToggle')
  if(!toggle)return
  if(!expanded&&article.dataset.sheet==='expanded')sheetScroll=article.scrollTop
  article.dataset.sheet=expanded?'expanded':'compact'
  toggle.setAttribute('aria-expanded',String(expanded))
  toggle.setAttribute('aria-label',expanded?tr('3D · Свернуть описание','3D · Collapse details'):
    tr('Описание','Description')+' · '+article.getAttribute('aria-label'))
  if(mobileSheet.matches)article.scrollTop=expanded?sheetScroll:0
  refreshMobileFrame()
}
article.addEventListener('click',event=>{
  if(event.target.closest('#sheetToggle'))setSheet(article.dataset.sheet!=='expanded')
})
mobileSheet.addEventListener('change',()=>{
  if(article.open&&article.classList.contains('inspection')&&mobileSheet.matches&&article.scrollTop>0){
    sheetScroll=article.scrollTop
    setSheet(true)
  }
  refreshMobileFrame()
})
const shortChapters={13:tr('Византия','Byzantium'),15:tr('Азия','Asia'),16:tr('Африка','Africa'),17:tr('Америка','Americas'),7:tr('Модернизм','Modernism')}
eraBar.innerHTML=chapters.map(({id,key,name})=>'<button data-era="'+key+'" data-section="'+id+'" title="'+name+'">'+(shortChapters[id]||name)+'</button>').join('')
const cursor=$('#timeCursor')
cursor.setAttribute('aria-label',tr('Положение на оси времени','Timeline position'))
let lastTime
function syncTimeline(x){
 if(lastTime===x)return
 lastTime=x
 cursor.value=x
 const year=yearAtX(Number(cursor.value))
 cursor.setAttribute('aria-valuetext',shortDate(year))
 cursor.title=shortDate(year)
}
cursor.oninput=()=>graph.seek(Number(cursor.value))
function timeline(){
  $('#earlier').disabled=eraBar.scrollLeft<2
  $('#later').disabled=eraBar.scrollLeft+eraBar.clientWidth>=eraBar.scrollWidth-2
}
$('#earlier').onclick=()=>eraBar.scrollBy({left:-eraBar.children[0].offsetWidth*2})
$('#later').onclick=()=>eraBar.scrollBy({left:eraBar.children[0].offsetWidth*2})
eraBar.addEventListener('scroll',timeline)
new ResizeObserver(timeline).observe(eraBar)
let returnView
function leaveObject(){
 if(!returnView)return
 const saved=returnView
 select(index.get(saved.id),false,saved)
 history.replaceState(null,'','#'+saved.id)
 canvas.focus({preventScroll:true})
}
function select(x,write=true,restore=null){
  if(!x.overview&&!returnView){
    const id=active?.overview?active.id:x.group
    returnView={id,camera:active?graph.snapshot():null,scroll:active?eraBar.scrollLeft:null,wide:document.body.classList.contains('wide')}
  }
  if(x.overview)returnView=null
  for(const d of document.querySelectorAll('dialog[open]'))if(d!==article||x.overview||d.matches(':modal'))d.close()
  if(write&&location.hash!=='#'+x.id)history.pushState({returnView},'','#'+x.id)
  cursor.disabled=!x.overview
  active=x
  document.body.classList.toggle('inspecting',!x.overview)
  article.classList.toggle('inspection',!x.overview)
  document.title=x.name+' · '+atlasName
  document.body.classList.remove('wide')
  sheetScroll=0
  delete article.dataset.sheet
  $('#wide').innerHTML=icon('wide')
  $('#wide').title=tr('Скрыть описание','Hide description')
  $('#wide').setAttribute('aria-label',$('#wide').title)
  graph.focus(x,restore?.camera)
  lastTime=undefined
  if(!x.overview)syncTimeline(timeX(x.year))
  $('#all').setAttribute('aria-pressed',x.id==='atlas')
  if(x.overview){
    const text=x.id==='atlas'?tr('Открыть каталог','Open catalogue'):x.id==='rome'?tr('Все темы Рима','Explore Rome')+' · '+romanIds.length:tr('Все объекты','All objects')+' · '+x.parts.reduce((count,p)=>count+p[1].length,0)
    panel.innerHTML='<div class="summary"><div class="period">'+esc(dateOf(x))+'</div><h1>'+esc(x.name)+'</h1><div class="actions"><button class="read" data-action="read">'+text+' '+icon('arrow')+'</button>'+button('left',tr('Предыдущая тема','Previous topic'))+button('right',tr('Следующая тема','Next topic'))+'</div></div>'
    if(restore?.wide)$('#wide').click()
  }else{
    panel.replaceChildren()
    read()
  }
  $('#legend').innerHTML=x.id==='atlas'?'<span>'+tr('Развитие','Development')+'</span><span>'+tr('Контакт','Contact')+'</span><span>'+tr('Сравнение','Comparison')+'</span>':''
  panel.scrollTop=0
  refreshMobileFrame()
  Array.from(eraBar.children).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.section===x.era))
  const b=eraBar.querySelector('[aria-pressed=true]')
  if(restore?.scroll!=null){eraBar.scrollTo({left:restore.scroll,behavior:'instant'});return}
  eraBar.scrollLeft=b?b.offsetLeft+(b.offsetWidth-eraBar.clientWidth)/2:0
}

const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X']
const bookMatches=(b,q)=>norm([b.title,b.summary,...b.chapters.flatMap(c=>[c.title,c.text])].join(' ')).includes(q)
function bookList(){
  return '<h3>'+tr('Изобретения и авторство','Inventions and attribution')+'</h3><p>'+tr('В предисловии к книге I Витрувий вспоминает, что изготовлял и чинил метательные машины. В главе IX.8 он прямо отказывается приписывать себе изобретения других мастеров. Как читать его описания, показывают четыре примера.','In his preface to Book I, Vitruvius recalls making and repairing artillery. In IX.8 he explicitly declines to claim the inventions of others. These four examples illustrate the distinction.')+'</p>'+
  [[5,5,tr('Греческая практика','Greek practice')],[8,5,tr('Выбор Витрувия','Vitruvius’s preference')],[10,7,tr('Автор механизма — Ктесибий','Mechanism by Ctesibius')],[10,9,tr('Изобретение предшественников','An earlier invention')]].map(([k,j,what])=>{
    const ch=books[k-1].chapters[j]
    return '<div class="example"><h4>'+esc(ch.title)+' · '+roman[k-1]+'.'+j+'</h4><p>'+esc(ch.text)+'</p><em>'+what+'</em></div>'
  }).join('')+'<section id="books"><h3>'+tr('Десять книг об архитектуре','Ten Books on Architecture')+'</h3><p>'+tr('Краткий разбор каждой главы по изданию 1914 года в переводе Морриса Моргана. Ссылки ведут к полному английскому тексту.','Chapter guides based on Morris Morgan’s 1914 translation. Links lead to the full English text.')+'</p><label>'+icon('search')+'<input id="bookSearch" type="search" placeholder="'+tr('Найти в трактате','Find in the treatise')+'" aria-label="'+tr('Поиск в десяти книгах','Search all ten books')+'"></label><p id="noBook" hidden>'+tr('Совпадений нет. Попробуйте «вода» или «колонн».','No matches. Try “water” or “columns”.')+'</p>'+
  books.map(b=>'<details id="book-'+b.num+'"><summary><b>'+roman[b.num-1]+'</b><span>'+esc(b.title)+'</span>'+icon('right')+'</summary><p>'+esc(b.summary)+'</p>'+b.chapters.map(c=>'<section class="chapter"><h4>'+(c.num?roman[b.num-1]+'.'+c.num+' · ':'')+esc(c.title)+'</h4><p>'+esc(c.text)+'</p></section>').join('')+link(b.source,''+tr('Книга ','Book ')+''+roman[b.num-1]+''+tr(' целиком',' in full')+'')+'</details>').join('')+'</section>'
}
function setupBooks(){
  const input=$('#bookSearch')
  input.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();leaveObject()}}
  input.oninput=()=>{
    const q=norm(input.value.trim())
    let found=false
    document.querySelectorAll('#books details').forEach((d,i)=>{
      d.hidden=!bookMatches(books[i],q)
      if(!d.hidden)found=true
      d.open=!!q&&!d.hidden
      d.querySelectorAll('.chapter').forEach(c=>c.hidden=!!q&&!norm(c.textContent).includes(q))
    })
    $('#noBook').hidden=found
  }
}
function read(){
  const x=active
  if(x.id==='atlas')return browse(false)
  const row=(y,note)=>'<button class="related" data-id="'+y.id+'">'+photo(y,true)+'<span><strong>'+esc(y.name)+'</strong>'+esc(note)+'</span>'+icon('right')+'</button>'
  const labels={contact:tr('Контакт','Contact'),continuity:tr('Развитие','Development'),compare:tr('Сравнение','Comparison')}
  const rows=Array.from(x.near,([y,l])=>row(y,(labels[l.type]?labels[l.type]+' · ':'')+l.note)+(l.source?'<div class="citation">'+link(l.source,tr('Источник связи','Evidence for this link'))+'</div>':'')).join('')
  if(!x.overview){
    inspectObject(x,rows)
  }else{
    const contents=x.parts.map(([label,ids])=>'<h3>'+esc(label)+'</h3>'+ids.map(k=>row(index.get(k),dateOf(index.get(k)))).join('')).join('')
    article.innerHTML='<div class="pin">'+closeBtn+'</div>'+hero(x)+'<div class="story">'+topic(x)+'<p>'+esc(x.description)+'</p>'+contents+credits(x)+'</div>'
  }
  if(x.id==='vitruvius'){
    setupBooks()
    document.querySelectorAll('#books details').forEach((d,i)=>{
      d.ontoggle=()=>{if(d.open&&article.open&&!$('#bookSearch').value)history.replaceState({returnView},'','#vitruvius/'+(i+1))}
    })
  }
  if(x.overview){
    article.showModal()
    if(!location.hash.includes('/'))history.replaceState(null,'','#'+x.id+'/read')
  }else{
    if(!article.open)article.show()
    article.focus({preventScroll:true})
  }
  article.scrollTop=0
  if(!x.overview)setSheet(false)
}
function step(n){
  if(active.id==='atlas')return select(index.get(n<0?'contemporary':'origins'))
  if(active.overview)return select(index.get(active.parts[n<0?active.parts.length-1:0][1].at(n<0?-1:0)))
  select(items[(active.i+n+items.length)%items.length])
}
function zoomPhoto(detail=false){
  const x=detail?detailPhoto(active):active
  light.innerHTML=closeBtn+photo(x)+'<p>'+esc(x.example)+' · '+esc(x.place)+'</p>'+credits(x)
  light.showModal()
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll(/[-–—]/g,' ')
const catalogue=mountCatalogue()
function results(){catalogue.render()}
function browse(search){catalogue.open(search)}
$('#count').textContent=items.length+tr(' тем, ',' topics, ')+edges+tr(' связи. Стили, региональные традиции, инженерные приёмы и архитектурные движения.',' links. Styles, regional traditions, construction techniques and movements.')
$('#search').onclick=()=>browse(true)
$('#list').onclick=()=>browse(false)
$('#help').onclick=()=>$('#about').showModal()
$('#home').onclick=()=>{select(index.get('origins'));graph.reset()}
$('#plus').onclick=()=>graph.zoom(1.23)
$('#minus').onclick=()=>graph.zoom(1/1.23)
$('#reset').onclick=graph.reset
// Во время инерционного скролла карточки браузер может поглотить click.
const wideButton=$('#wide')
let wideTouch=null
wideButton.addEventListener('touchstart',e=>{
  wideTouch=e.touches.length===1?e.touches[0]:null
},{passive:true})
wideButton.addEventListener('touchcancel',()=>{wideTouch=null})
wideButton.addEventListener('touchend',e=>{
  const start=wideTouch,end=e.changedTouches[0]
  wideTouch=null
  if(!start||!end||start.identifier!==end.identifier||e.touches.length||!e.cancelable)return
  e.preventDefault()
  if(Math.hypot(start.clientX-end.clientX,start.clientY-end.clientY)<10)wideButton.click()
},{passive:false})
wideButton.onclick=e=>{
  const flag=document.body.classList.toggle('wide')
  refreshMobileFrame()
  graph.request()
  const b=e.currentTarget
  b.innerHTML=icon(flag?'narrow':'wide')
  b.title=flag?tr('Показать описание','Show description'):tr('Скрыть описание','Hide description')
  b.setAttribute('aria-label',b.title)
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b){
    if(e.target.tagName==='DIALOG'&&e.target.matches(':modal')){
      const r=e.target.getBoundingClientRect()
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()
    }
    return
  }
  const d=b.dataset
  if('close' in d){const dialog=b.closest('dialog');if(dialog===article&&!active.overview)leaveObject();else dialog.close()}
  if(d.id||d.era)select(index.get(d.id||chapterView(+d.section)))
  if(d.filter){filter=Number(d.filter);results()}
  if(d.action)({read,zoom:zoomPhoto,detail:()=>zoomPhoto(true),left:()=>step(-1),right:()=>step(1)})[d.action]()
})
window.addEventListener('keydown',e=>{
  if($('dialog:modal')||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.key==='Escape'&&returnView){if(document.body.classList.contains('wide'))$('#wide').click();else leaveObject();return}
  if(e.target.matches('input,select,textarea'))return
  if(e.key==='/'){e.preventDefault();browse(true)}
  if(e.key==='Escape'&&document.body.classList.contains('wide'))$('#wide').click()
  if(e.target===canvas)return
  if(e.key==='ArrowLeft')step(-1)
  if(e.key==='ArrowRight')step(1)
})
const comparison=mountComparison()
function rememberInspection(destination){
  graph.remember(active.id)
  if(!returnView)return
  const relative=article.scrollTop/Math.max(1,article.scrollHeight-article.clientHeight)
  try{sessionStorage.setItem('atlas-inspection',JSON.stringify({destination,returnView,relative,camera:graph.snapshot(),wide:document.body.classList.contains('wide'),sheet:article.dataset.sheet,comparison:comparison.snapshot()}))}catch{}
}
function load(){
  const parts=location.hash.slice(1).split('/')
  const pair=parts[0]==='compare'&&parts.length===3&&parts[1]!==parts[2]&&parts.slice(1).every(key=>Number.isInteger(index.get(key)?.i))?parts.slice(1).map(key=>index.get(key)):null
  let resume
  try{
    const state=JSON.parse(sessionStorage.getItem('atlas-inspection'))
    sessionStorage.removeItem('atlas-inspection')
    if(state?.destination===location.href)resume=state
  }catch{}
  const origin=resume?.comparison?.origin||history.state?.compareFrom
  if(comparison.open){
    comparison.dismiss()
    if(!pair&&parts[0]===active.id)return
  }
  const [id,section]=pair?[Number.isInteger(index.get(origin)?.i)?origin:pair[0].id]:parts
  const next=index.get(id)||index.get('origins')
  const saved=returnView
  if(resume&&!next.overview)returnView=resume.returnView
  if(!next.overview&&!returnView&&history.state?.returnView)returnView=history.state.returnView
  select(next,false,resume|| (next.id===saved?.id?saved:null))
  if(resume){
    if(resume.sheet==='expanded')setSheet(true)
    if(resume.wide)$('#wide').click()
    document.fonts.ready.then(()=>{if(active===next)article.scrollTop=resume.relative*(article.scrollHeight-article.clientHeight)})
  }
  if(pair)comparison.show(pair,resume?.comparison)
  else if(resume?.comparison?.picker&&!next.overview)comparison.start(next,resume.comparison)
  if(section==='read'||id==='vitruvius'&&section){
    if(active.overview)read()
    else setSheet(true)
    if(section==='read')return
    const book=Number(section)
    const el=Number.isInteger(book)&&book>0&&book<=10?$('#book-'+book):$('#books')
    if(el.tagName==='DETAILS')el.open=true
    requestAnimationFrame(()=>el.scrollIntoView({block:'start'}))
  }
}
article.addEventListener('close',()=>{
  if(!article.open&&returnView){leaveObject();return}
  if(!article.open&&location.hash.startsWith('#'+active.id+'/'))history.replaceState(null,'','#'+active.id)
})
window.addEventListener('hashchange',load)
load()
