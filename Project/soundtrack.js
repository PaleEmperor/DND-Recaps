// One transport for score and foley, unlocked by the first reader gesture.
const tracks=AUDIO_DATA
const scenes={
 fair:['fair','cloth','ask'],game:['puzzle','arms','excuse','cards'],
 pie:['contest','advice','victory'],raid:['raid','hoist'],
 light:['rescue','touch','daybreak'],shadow:['visitor','mansion','memory','pressWall'],
 inn:['vespers','drinks','lodging','rest'],temple:['threshold','commission','prayer'],
 trial:['supper','trial'],grief:['opposite','after'],
 trail:['road','tavern','lodgingManor','infiltration','job'],gate:['quay','gate','windowWay'],
 hunt:['corridor','swoop','chamber'],search:['search','plan'],reveal:['gap']
}
const theme=Object.fromEntries(Object.entries(scenes).flatMap(([name,ids])=>ids.map(id=>[id,name])))
const levels={grief:.36,shadow:.32,temple:.36,light:.38,search:.37,raid:.54,trial:.48}
const cache=new Map(), effects=new Set()
let ctx,active,revision=0
function unlock(){
 if(!enabled||document.hidden)return
 const Engine=window.AudioContext||window.webkitAudioContext
 if(!Engine)return
 ctx??=new Engine()
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
}
function buffer(name){
 if(!cache.has(name)){
  const bytes=Uint8Array.from(atob(tracks[name]),c=>c.charCodeAt(0))
  cache.set(name,ctx.decodeAudioData(bytes.buffer))
  if(cache.size>9)cache.delete(cache.keys().next().value)
 }
 return cache.get(name)
}
function fadeOut(seconds){
 if(!active)return
 const {source,gain}=active,t=ctx.currentTime,value=gain.value
 gain.cancelScheduledValues(t)
 gain.setValueAtTime(value,t)
 gain.linearRampToValueAtTime(0,t+seconds)
 source.stop(t+seconds+.01)
 active=null
}
async function matchScore(kind){
 const ticket=++revision
 if(!ctx||!enabled||document.hidden)return
 const name=index?(kind==='breakWall'?null:theme[kind]||'temple'):null
 if(!name)return fadeOut(.35)
 if(active?.name===name)return
 const audio=await buffer(name)
 if(ticket!==revision)return
 const fast=['raid','opposite','rescue','corridor','gap'].includes(kind)
 fadeOut(fast?.33:1.15)
 const source=ctx.createBufferSource(),node=ctx.createGain(),t=ctx.currentTime
 source.buffer=audio
 source.loop=true
 source.connect(node).connect(ctx.destination)
 node.gain.setValueAtTime(0,t)
 node.gain.linearRampToValueAtTime(levels[name]||.43,t+(fast?.12:.65))
 source.start(t)
 active={name,source,gain:node.gain}
}
async function play(name){
 if(!enabled||!ctx||document.hidden)return
 const page=index,part=chapter,audio=await buffer(name)
 if(page!==index||part!==chapter||!enabled||document.hidden)return
 const source=ctx.createBufferSource(),node=ctx.createGain()
 source.buffer=audio
 node.gain.value=({turn:.19,hinge:.58,chime:.28,bop:.32,bell:.38})[name]
 source.connect(node).connect(ctx.destination)
 effects.add(source)
 source.onended=()=>effects.delete(source)
 source.start()
}
function clearEffects(){
 for(const effect of effects)effect.stop()
 effects.clear()
}
function mute(){
 sound.textContent='♫ '+controls[lang][enabled?4:5]
 if(!enabled){revision++;clearEffects();ctx?.suspend()}
}
document.querySelector('#sound').onclick=()=>{
 enabled=!enabled
 mute()
 if(enabled){unlock();matchScore(book.chapters[lang][chapter][2][index-1]?.[0])}
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){revision++;clearEffects();ctx?.suspend()}
 else if(index&&enabled){unlock();stayAwake();matchScore(book.chapters[lang][chapter][2][index-1][0])}
})
