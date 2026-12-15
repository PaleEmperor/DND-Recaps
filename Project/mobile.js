const fullButton=$('#screen')
const root=document.documentElement
if(!root?.requestFullscreen||document.fullscreenEnabled===false)fullButton.hidden=true
let wake
async function stayAwake(){
 if(!globalThis.navigator?.wakeLock||document.hidden||wake&&!wake.released)return
 try{wake=await navigator.wakeLock.request('screen')}catch{}
}
fullButton.onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else{await root.requestFullscreen({navigationUI:'hide'});await stayAwake()}
 }catch{fullButton.hidden=true}
}
document.addEventListener('fullscreenchange',()=>fullButton.textContent=document.fullscreenElement?ui().exit:ui().full)
function fit(){
 const el=$('article')
 if(!el||typeof innerHeight==='undefined')return
 el.style.fontSize=''
 if(innerWidth<=innerHeight)return
 let size=parseFloat(getComputedStyle(el).fontSize)
 const limit=innerHeight*.725
 for(let j=0;j<20&&size>12&&el.scrollHeight>limit;j++){
  size=Math.max(12,size-.5);el.style.fontSize=size+'px'
 }
}
globalThis.addEventListener?.('resize',()=>requestAnimationFrame(fit))
