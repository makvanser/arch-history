// URL имеет приоритет над последним выбором. Сайт работает и без localStorage.
const langCode=new URLSearchParams(location.search).get('lang')
let remembered
try{remembered=localStorage.getItem('arch-history-language')}catch{}
const english=(['en','ru'].includes(langCode)?langCode:['en','ru'].includes(remembered)?remembered:'en')==='en'
const tr=(ru,en)=>english?en:ru
const atlasName=tr('История архитектуры','History of Architecture')
const uiEN={
 'Участвовать':'Contribute','Участвовать в проекте':'Contribute to the atlas',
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
