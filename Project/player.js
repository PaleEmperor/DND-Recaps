const book=BOOK_DATA
const languages={en:'English',de:'Deutsch',fi:'Suomi'}
const controls={
 en:['Open','Back','Next','Again','Sound on','Sound off','Full screen','Exit full screen','Language','Session','Campaign chronicle','Page'],
 de:['Öffnen','Zurück','Weiter','Nochmal','Ton an','Ton aus','Vollbild','Verkleinern','Sprache','Kapitel','Kampagnenchronik','Seite'],
 fi:['Avaa','Takaisin','Seuraava','Uudelleen','Ääni päällä','Ääni pois','Koko näyttö','Pienennä','Kieli','Pelikerta','Kampanjan kronikka','Sivu']
}
const locales=Object.keys(book.chapters)
let lang=locales.includes(navigator.language.slice(0,2))?navigator.language.slice(0,2):locales[0]
const ui=()=>({full:controls[lang][6],exit:controls[lang][7]})
const $=s=>document.querySelector(s),sound=$('#sound'),less=matchMedia('(prefers-reduced-motion: reduce)').matches
let enabled=true,index=0,chapter=book.chapters[lang].length-1,timer,cue
MOBILE_CODE
function choices(){
 const el=document.createElement('div')
 el.className='languages'
 el.setAttribute('role','group')
 el.setAttribute('aria-label',controls[lang][8])
 if(locales.length>1)for(const code of locales){
  const button=document.createElement('button')
  button.lang=code
  button.textContent=languages[code]
  button.dataset.lang=code
  button.setAttribute('aria-pressed',code===lang)
  el.append(button)
 }
 $('article').append(el)
 if(book.chapters[lang].length>1){
  const list=document.createElement('select')
  list.setAttribute('aria-label',controls[lang][9])
  book.chapters[lang].forEach(([title],i)=>list.add(new Option((i+1)+' · '+title,i,false,i===chapter)))
  list.onchange=()=>{chapter=Number(list.value);show();$('select').focus()}
  $('article').append(list)
 }
 const start=document.createElement('button')
 start.className='start'
 start.textContent=controls[lang][0]+'　→'
 $('article').append(start)
}
function show(){
 clearTimeout(cue)
 const words=controls[lang],[title,subtitle,pages]=book.chapters[lang][chapter]
 const [art,heading,body]=index?pages[index-1]:[pages[0][0]==='mantle'?'cellarCover':pages[0][0]==='road'?'pursuit':pages[0][0]==='drinks'?'icon':pages[0][0]==='fair'?'fairCover':'codex',title,['fair','drinks','road','mantle'].includes(pages[0][0])?['Nicodranas · Das Handwerksfest','Nicodranas · Im Tempel der Rabenkönigin','Nicodranas · Lorenzos Anwesen','Nicodranas · Unter Lorenzos Anwesen'][chapter]:subtitle||words[9]+' '+(chapter+1)]
 const [kind,param]=art.split(':')
 matchScore(kind)
 root.lang=lang
 document.title=title+' · '+words[10]
 mute()
 fullButton.textContent=document.fullscreenElement?ui().exit:ui().full
 $('#place').textContent='Nicodranas  ·  '+words[10]
 $('#back').textContent='← '+words[1]
 const dark=(pages[0][0]==='mantle'&&index>=10)||['raid','hoist','rescue','visitor','mansion','drinks','lodging','vespers','threshold','memory','touch','commission','supper','trial','opposite','after','rest','prayer','corridor','swoop','chamber','search','plan','pressWall','breakWall','gap','coffer','departure'].includes(kind)
 $('#book').className=!index?'cover':index===pages.length?'finish':dark?'dark':''
 $('#book').dataset.scene=kind
 $('main').innerHTML='<div class="stage"><svg viewBox="0 0 1000 600" role="img">'+illuminated(kind,param)+'</svg></div><article><small></small><h1></h1><p></p></article>'
 $('.stage svg').setAttribute('aria-label',heading)
 $('small').textContent=index?('✦  '+title):words[9]+' '+String(chapter+1).padStart(2,'0')
 $('h1').textContent=heading
 for(const part of body.split(/\n\n+/)){const span=document.createElement('span');span.textContent=part;$('p').append(span)}
 if(!index)choices()
 $('#bar').style.width=index/pages.length*100+'%'
 $('.count').textContent=index+' / '+pages.length
 $('#next').textContent=index===pages.length&&chapter===book.chapters[lang].length-1?'↶ '+words[3]:words[2]+' →'
 $('footer').inert=!index
 const cues={runeShot:['ricochet',1750],downstroke:['strike',0],keys:['piano',380],alarm:['caw',300],inferno:['breath',950],frost:['chime',650],lock:['bop',890],breakWall:['hinge',0],plan:['chime',2250],windowWay:['bop',1200],threshold:['bell',510],trial:['bop',970],daybreak:['chime',1500],arms:['bop',2210],excuse:['bop',590],cards:['chime',1700],advice:['bop',410],victory:['chime',580],raid:['bell',100],rescue:['chime',510]}
 if(kind==='inferno'||kind==='downstroke')swordMotion(kind==='downstroke',less)
 if(cues[kind]&&!(kind==='downstroke'&&less))cue=setTimeout(()=>play(cues[kind][0]),less?0:cues[kind][1])
 if(index&&['bell','roll','contract','varkesh'].includes(kind))cue=setTimeout(()=>play(kind==='bell'?'bell':kind==='roll'?'bop':'chime'),less?0:kind==='roll'?860:450)
 fit();document.fonts.ready.then(fit);scrollTo(0,0)
}
function step(d){
 if(timer||(!index&&d<0))return
 unlock()
 stayAwake()
 clearTimeout(timer);clearTimeout(cue)
 clearEffects()
 index+=d
 if(index>book.chapters[lang][chapter][2].length){
  if(chapter+1<book.chapters[lang].length)chapter++
  index=0
 }
 play('turn')
 $('#turn').innerHTML=less?'':'<b></b>'
 if(!less)timer=setTimeout(()=>{timer=null;show()},255)
 else show()
}
document.addEventListener('click',e=>{
 if(timer)return
 const button=e.target.closest('[data-lang]')
 if(button){
  lang=button.dataset.lang;show()
  document.querySelector('[data-lang="'+lang+'"]').focus({preventScroll:true})
  return
 }
 if(e.target.closest('#sound,#screen,.languages,select,option'))return
 step(e.target.closest('#back')?-1:1)
})
document.addEventListener('keydown',e=>{
 if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='SELECT')return
 if(e.key==='ArrowRight')step(1)
 if(e.key==='ArrowLeft')step(-1)
 if((e.key===' '||e.key==='Enter')&&e.target.tagName!=='BUTTON'){e.preventDefault();step(1)}
})
show()
