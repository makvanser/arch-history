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
