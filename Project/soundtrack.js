// The four orchestral parts share a single 24-bar clock, including across chapter boundaries.
const tracks=AUDIO_DATA
const stems=['ground','quays','ash','veil']
const moods=[
 [[.27,.23,0,0],'fair cloth ask puzzle arms excuse cards contest advice victory'],
 [[.27,0,.32,.08],'raid hoist'],
 [[.26,0,.03,.20],'rescue visitor mansion'],
 [[.27,.11,0,.075],'drinks lodging vespers'],
 [[.24,0,0,.21],'threshold memory touch commission'],
 [[.25,0,.17,.13],'supper trial'],
 [[.19,0,0,.16],'opposite after rest prayer'],
 [[.25,.04,0,.14],'daybreak road tavern lodgingManor infiltration job'],
 [[.27,.115,0,.05],'quay gate windowWay'],
 [[.26,0,.23,.09],'corridor swoop chamber'],
 [[.23,0,.035,.10],'search plan pressWall'],
 [[.12,0,.01,.055],'breakWall'],
 [[.25,0,0,.20],'gap coffer'],
 [[.22,.04,0,.11],'departure mantle frost lock bath easel chaperone'],
 [[.19,.01,0,.06],'keys banquet broth'],
 [[.22,0,.04,.12],'descent vintage mirage snoring'],
 [[.18,0,.02,.20],'sight bones hoard current talons'],
 [[.23,0,.25,.12],'alarm embersFight pursuitVault'],
 [[.18,0,.08,.14],'standoff'],
 [[.25,0,.33,.15],'inferno downstroke twoFronts'],
 [[.17,0,.01,.09],'lastEmbers trophy wayOut'],
 [[.11,0,0,.13],'morra'],
 [[.17,0,0,.22],'stillField runeAnchor runeRisk runeShot recede']
]
const mix=new Map(moods.flatMap(([weights,names])=>names.split(' ').map(key=>[key,weights])))
const cache=new Map(),effects=new Set()
let ctx,ensemble,revision=0
function unlock(){
 if(!enabled||document.hidden)return
 const Engine=window.AudioContext||window.webkitAudioContext
 if(!Engine)return
 ctx??=new Engine({sampleRate:24000})
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
}
function buffer(name){
 if(!cache.has(name)){
  const bytes=Uint8Array.from(atob(tracks[name]),c=>c.charCodeAt(0))
  cache.set(name,ctx.decodeAudioData(bytes.buffer))
 }
 return cache.get(name)
}
async function startEnsemble(){
 const parts=await Promise.all(stems.map(buffer))
 const start=ctx.currentTime+.08
 return parts.map(audio=>{
  const source=ctx.createBufferSource(),node=ctx.createGain()
  source.buffer=audio
  source.loop=true
  source.loopEnd=64
  source.connect(node).connect(ctx.destination)
  node.gain.value=0
  source.start(start)
  return node.gain
 })
}
async function matchScore(kind){
 const ticket=++revision
 if(!ctx||!enabled||document.hidden||(!ensemble&&!index))return
 const gains=await (ensemble??=startEnsemble())
 if(ticket!==revision)return
 const target=index?mix.get(kind)||moods[3][0]:[.12,0,0,.05]
 const t=ctx.currentTime
 gains.forEach((g,i)=>{
  // Exponential automation remains continuous even when pages turn mid-fade.
  const current=g.value
  g.cancelScheduledValues(t)
  g.setValueAtTime(current,t)
  if(kind==='downstroke'){
   g.setTargetAtTime(.004,t,.58)
   g.setTargetAtTime(target[i],t+3.32,.43)
  }else g.setTargetAtTime(target[i],t,kind==='breakWall'?.48:kind==='raid'?.82:1.55)
 })
}
async function play(name){
 if(!enabled||!ctx||document.hidden)return
 const page=index,part=chapter,audio=await buffer(name)
 if(page!==index||part!==chapter||!enabled||document.hidden)return
 const source=ctx.createBufferSource(),node=ctx.createGain()
 source.buffer=audio
 node.gain.value=({piano:.35,caw:.31,ricochet:.36,strike:.68,breath:.44,turn:.065,hinge:.42,chime:.12,bop:.15,bell:.22})[name]
 source.connect(node).connect(ctx.destination)
 const effect={source,gain:node.gain}
 effects.add(effect)
 source.onended=()=>effects.delete(effect)
 source.start()
}
function clearEffects(){
 for(const {gain,source} of effects){
  gain.setTargetAtTime(0,ctx.currentTime,.035)
  source.stop(ctx.currentTime+.18)
 }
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
 else if(enabled&&ctx){unlock();if(index)stayAwake();matchScore(book.chapters[lang][chapter][2][index-1]?.[0])}
})
