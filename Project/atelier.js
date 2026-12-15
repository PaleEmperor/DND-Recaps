// Cut paper, engraved borders and the light falling across the miniature stage.
const atelier=(()=>{
 const brass='#edbf72',night='#101924'
 function gradient(id,colors,radial=false){
  return tag(radial?'radialGradient':'linearGradient','id="'+id+'" '+(radial?'':'x2="0" y2="1"'),colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join(''))
 }
 const defs=tag('defs','',
 gradient('skyDay',['#9f4d45','#f4ac62','#ffe8a6'])+gradient('skyNight',['#15192f','#68395b','#e68368'])+
 gradient('lagoon',['#397b7e','#165365','#072536'])+gradient('moonlit',['#111628','#325269','#d4a47e'])+
 gradient('wallPaper',['#2d1f2e','#623336','#321c28'])+gradient('brassPaper',['#ffe7a7','#b8793b','#f4ca74'])+
 gradient('haze',['#ffd98571','#ffa84000'],true)+gradient('aether',['#adffffac','#64eee000'],true)+
 gradient('shadeEdge',['#080c1700','#080c1700','#080c1755'],true)+gradient('ray',['#ffecb047','#fff5da00'])+
 gradient('coldRay',['#a8e7ff52','#4cb7c700'])+gradient('tideGlass',['#153045','#30808c','#dd9658'])+
 gradient('midnight',['#111121','#231935','#76405a'])+
 tag('pattern','id="etch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"',rect('#180e2240',0,0,1.3,7)))
 const cuts=(c,d)=>p(c,d)+p('url(#etch)',d)
 function rose(x,y,k){
  const spoke=p('#122137','M0 -119L23 -79L0 -29L-23 -79Z')+p('url(#tideGlass)','M0 -109L17 -79L0 -42L-17 -79Z')+line(brass,1.2,'M0 -107V-45')+oval('#ffe3a2',0,-79,4)
  return at(x,y,oval('#171928',0,0,137)+oval(brass,0,0,132)+oval('#203451',0,0,127)+many(16,i=>at(0,0,spoke,1,i*22.5))+oval(brass,0,0,43)+oval('#182939',0,0,39)+many(8,i=>at(0,0,p(brass,'M0 -37L7 -17L0 0L-7 -17Z'),1,i*45)),k)
 }
 function tower(x,y,k,c){
  return at(x,y,cuts(c,'M-49 0V-153L-62 -167H-48V-219H-41L-32 -251L-17 -265L0 -324L12 -267L34 -247L43 -216H49V-165H62L49 -148V0Z')
   +p('#120f2444','M0 0V-323L34 -247L43 -216V-165H60L46 -148V0Z')
   +rect('#ffe6a95c',-51,-218,99,5)+many(4,i=>rect('#fddfa4',-37+i*21,-203,10,33,5))
   +many(3,i=>rect('#462639',-32+i*24,-127,14,57,7))+line(c,3,'M0 -310V-358')+anim('swing',p('#983c39','M1 -358Q30 -371 79 -350L54 -348L70 -335L1 -341Z')),k)
 }
 function skyline(){
  return p('#a04b4459','M0 166L172 78L403 223L507 156L820 263L987 128L1000 355H0Z')
  +many(35,i=>at(i*31,310,rect('#a66152',0,-37,37,96)+p('#914837','M-5 -36L17 -61L41 -36Z'),.6+i%5*.25))
  +tower(196,333,.86,'#ab5949')+tower(252,334,.55,'#c87853')+tower(855,350,.71,'#a85a4f')+tower(447,329,.45,'#9b4c42')
 }
 function silhouette(x,y,k){
  const span=many(6,i=>p(i%2?'#302337':'#251f33','M0 -11L'+(46+16*i)+' '+(-30-i*10)+'L'+(55+i*17)+' '+(-20-i*6)+'L10 15Z'))
  return at(x,y,anim('wingBeat',span)+g(anim('wingBeat',span),'scale(-1 1)')+p('#151520','M-26 48L-11 0Q-13 -32 10 -24L33 -11L14 -9L10 18L25 46Z'),k)
 }
 function spireHouse(){
  return rect('url(#midnight)',0,0,1000,600)+starfield()+oval('url(#haze)',709,168,325)+oval('#fee2a1',709,168,131)+oval('url(#etch)',709,168,131)
   +ground('#412e49',340,1)+many(14,i=>tower(i*83,442,.23+i%4*.13,'#30243c'))
   +ground('#18182d',404,3)+at(500,468,shade(tower(-229,0,.98,'#282337')+tower(221,0,1.25,'#232035')
   +cuts('#37283a','M-204 0V-197L-118 -302L-83 -249L-2 -383L111 -241L159 -289L211 -210V0Z')
   +p(night,'M-227 -186L-118 -323L-86 -271L0 -407L111 -263L157 -313L239 -191L157 -269L107 -217L0 -356L-84 -227L-118 -277Z')
   +many(7,i=>at((i-3)*54,-160,rect(night,-16,-43,32,89,16)+rect(i===4?'#a2efdc':'#ce7949',-10,-36,20,69,11)+rect(night,-2,-37,4,73)+rect(night,-15,-9,30,4)))
   +rose(0,-265,.39)+rect(night,-41,-99,82,132,41)+anim('lights',oval('url(#aether)',54,-159,91))))
   +ground('#0b1120',454,9)+p('#966451','M465 465H536L721 600H260Z')
   +many(10,i=>tree(i<5?i*50:560+i*49,540,1+(i*3%5)*.24,'#0d1321'))
   +many(2,i=>at(i*1000,0,g(many(10,j=>at(j*40,j*10,rect(night,0,321,8,325)+p(night,'M4 284L17 334L4 347L-9 334Z'),1)) +line(night,15,'M0 354Q270 479 371 437M0 420Q235 530 370 510'),i?'scale(-1 1)':'')))
 }
 function motes(c,n){
  return many(n,i=>at((i*311+31)%1000,50+(i*193)%560,tag('g','class="embers" style="animation-delay:-'+i*.83+'s;animation-duration:'+(5+i%8)+'s"',oval(c,0,0,1.1+i%4*.59))))
 }
 function edges(){
  const corner=line('#d7a968',2,'M16 111V16H111M23 76V23H76M23 63L63 23')+p('#f4d591','M29 29L48 31L31 48Z')+at(53,53,gleam(),.37)+many(4,i=>at(73+i*12,23,oval(brass,0,0,2.4-i*.38)))
  return many(4,i=>g(corner,'translate('+(i%2*1000)+' '+(i>1?600:0)+') scale('+(i%2?-1:1)+' '+(i>1?-1:1)+')'))
 }
 return {defs,cuts,skyline,tower,rose,spireHouse,motes,edges,silhouette}
})()
sets.mansion=atelier.spireHouse
function illuminated(kind,param){
 const cold=['corridor','chamber','gap','hoist','raid','rescue','swoop','prayer','opposite','threshold','commission','after','icon','trial'].includes(kind)
 return atelier.defs+sets[kind](param)+rect('url(#shadeEdge)',0,0,1000,600)+atelier.motes(cold?'#acf3ff':'#ffdc97',cold?38:14)+atelier.edges()
}
