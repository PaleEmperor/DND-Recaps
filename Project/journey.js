// The party passes behind the parapet. The same quay at dusk and in daylight.
function crossing(dusk){
 const {actor,port,raven}=coast,{shroom}=temple
 const group=dusk?['omuru','varkesh','uther','corvina']:['omuru','uther','corvina','varkesh','ratchet']
 const bastion=rect('#38273a',-105,-216,210,342)+p('#241b35','M-133 -209L0 -362L133 -209Z')+many(3,i=>rect('#fed68d',-75+i*57,-155,32,89,16))+rect('#241b35',-96,-20,192,132,80)
 const walker=(id,i)=>{
  const size=[.47,.56,.52,.56,.5][i]
  const face=id==='ratchet'?manor.ratchet(0,0,size):actor(id,0,0,size)
  return at(165+125*i,492-size*195,tag('g','class="stride" style="animation-delay:-'+i*.27+'s"',face))
 }
 return port(dusk)+(dusk?rect('#18093692',0,0,1000,600)+oval('#ffe3ab',199,117,43)+oval('#542c51',213,103,39):'')
 +at(923,288,bastion,.87)+at(73,315,bastion,.53)
 +rect('#4e3540',0,444,1000,156)+many(10,i=>rect('#ad6950',i*105,447,102,39,4))
 +anim('crossQuay',group.map(walker).join(''))
 +rect('#322238',0,484,1000,116)+many(8,i=>rect('#68414a',i*143-63,510,139,92,5))+rect('#cb8055',0,484,1000,18)
 +shroom(dusk?143:218,483,.25,3.8)+(dusk?'':shroom(238,483,.15,4.4))
 +many(2,i=>at(61+856*i,0,rect('#271b30',-8,238,16,362)+rect('#251530',-27,175,54,78,11)+anim('lights',rect('#ffcb74',-18,186,36,55,8))+p('#332032','M-42 181L0 139L42 181Z')))
}
Object.assign(sets,{vespers:()=>crossing(true),quay:()=>crossing(false)})
