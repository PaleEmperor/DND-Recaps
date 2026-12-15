// The second chapter shares the harbour puppets but has its own stage and lighting.
const temple=(()=>{
const {actor,port,counter,pie,jewel,raven}=coast
const dusk='#211d35',flax='#ffdb90',wine='#77213b',night='#141528', plum='#43253f', frost='#92c6ce', brass='#d4974b', stone='#44394d'
const reflected=b=>g(b,'scale(-1 1)')
const both=b=>b+reflected(b)
const arch='M-185 300V-20Q-181 -161 0 -251Q181 -161 185 -20V300Z'
function mask(k){
 const half=p('#ebd4aa','M0 -63L-43 -52L-51 -19L-34 40L-12 63L0 71Z')+p('#bb9775','M-50 -18L-24 0L-34 40L-45 19Z')+p(night,'M-40 -20L-12 -13L-7 -4L-29 -6Z')+p('#88634e','M-23 32L0 26V34Z')
 return at(0,0,both(half)+p('#815e55','M1 -20L10 17L0 21Z')+p('#fff4d7','M0 -54L-30 -44L-2 -26Z'),k)
}
function crest(){
 const wing=many(9,i=>at(-26,-6,p(i%2?'#29263f':'#16172e','M0 0Q-26 -45 -14 -164L-7 -136L-1 -193Q24 -134 18 -61L35 -80L23 -22Z')+line('#50445d',2,'M2 -17L-1 -129'),1-i*.03,-14-i*13))
 return both(wing)+mask(1.13)
}
function windowArt(){
 return p('#baa375',arch)+at(0,0,p('url(#tideGlass)',arch),.967)
 +many(7,i=>at(-124+i*41,50,rect(i%2?'#6599ae':'#538099',-16,-145+Math.abs(3-i)*26,32,390,16)))
 +many(7,i=>at(-125+i*41,106,many(5,j=>line('#f8df9977',1.8,'M-18 '+(j*45)+'l18 -25l18 25l-18 25Z'))))+at(0,-62,atelier.rose(0,0,1.21))+oval(night,0,-66,113)+oval('#6c7492',0,-66,103)+oval('#f8df99',0,-66,88)
 +both(line('#2b233d',9,'M-63 300V105L-158 8M-130 300V157L0 20'))+at(0,-62,crest(),.64)
}
function pillar(x,k){
 return at(x,260,shade(rect('#201e34',-64,-370,128,750)+rect('#594c59',-50,-370,30,750)+rect('#786269',-50,-370,7,750)+rect('#353147',-4,-370,49,750)
 +many(2,i=>at(0,i*412-235,rect(plum,-82,-27,164,54)+rect(brass,-78,-17,156,6)+rect(brass,-78,9,156,6)+jewel(0,0,1.23)))),k)
}
function nave(){
 return rect('#252035',0,0,1000,600)+many(3,i=>at(500+(i-1)*435,262,windowArt(),i===1?.94:.72))
 +rect('#292238',0,430,1000,191)+many(7,i=>line('#544053',3,'M500 400L'+(i*234-205)+' 618'))
 +many(4,i=>pillar([22,269,731,978][i],i%3?.77:1.04))
 +many(3,i=>rect(i%2?'#453448':'#352c43',281-i*34,427+i*32,438+i*68,31))
 +p('#77273f','M434 428H556L763 605H214Z')+line('#cb9c60',3,'M445 430L244 600M547 430L732 600')
 +anim('windowGlow',p('url(#coldRay)','M352 75L673 31L366 600H-75ZM701 0L727 0L492 600H391Z'))
}
function votive(x,y,k){
 return at(x,y,rect('#4e3135',-21,-4,42,12,4)+rect('#f4c97d',-13,-58,26,56,3)+rect('#ffefba',-12,-56,7,46)+at(0,-59,anim('flame',oval('#ffbb3520',0,-13,62)+p(gold,'M0 0Q-21 -10 3 -43Q19 -6 0 0Z')+oval(pearl,0,-10,5,11))),k)
}
function shroom(x,y,k,delay=0){
 return at(x,y,tag('g','class="sprout" style="animation-delay:'+delay+'s"',shade(p(pearl,'M-13 0L-6 -38H7L16 0Z')+oval('#bc8246',0,-32,37,8)+p('#e76734','M-39 -34Q0 -96 39 -34Q0 -28 -39 -34Z')+oval(pearl,-15,-44,5,4)+oval(pearl,4,-56,6,4)+oval(pearl,19,-41,4))),k)
}
function drift(){
 return many(10,i=>at((131*i+17)%955,i*173%530,tag('g','class="floating" style="animation-delay:-'+i*1.14+'s"',p('#100f22','M0 54Q-20 41 -18 -3L-9 4L-17 -12L-7 -50Q22 -30 20 -4L9 5L19 0Q18 34 0 54Z')+line('#6e5d78',2,'M0 65L-5 -39')),.28+i%4*.16,i*43))
}
function icon(){
 return rect('#18162b',0,0,1000,600)+starfield()+at(500,292,anim('orbit',runes()),1.2)
 +at(500,286,shade(oval('#694054',0,0,239)+oval('#e6a959',0,0,228)+oval('#f9d895',0,0,215)+anim('revealMask',crest())),1)
 +bothSides()+many(10,i=>votive(49+((i%5)*69)+(i>4?617:0),568-i%3*19,.8+i%4*.36))+drift()
}
function bothSides(){return pillar(22,1)+pillar(978,1)}
function mug(x,y,r){
 return at(x,y,shade(line(brass,12,'M31 -61Q100 -71 58 -19H27')+rect('#753839',-35,-76,70,75,7)+rect(brass,-35,-17,70,11)+rect(gold,-36,-74,72,8)+oval(creamFoam,0,-77,36,9)+oval(creamFoam,-18,-72,9,13)),1,r)
}
const creamFoam='#ffdead'
function drinks(){
 return port()+rect('#30133899',0,0,1000,600)+many(2,i=>at(179+i*642,0,anim('swing',line(dusk,4,'M0 0V79')+rect('#95353d',-42,68,84,86,20)+rect(gold,-27,77,54,67,13)+oval('#f8a53435',0,115,98))))+
 actor('varkesh',148,248,1.29)+actor('corvina',374,312,1.01)+actor('uther',586,282,1.1,true)+actor('omuru',805,303,1.21,true)
 +counter(453)+many(4,i=>mug(202+i*189,464+9*(i%2),i%2?4:-6))
}
function lodging(){
 return rect('#302339',0,0,1000,600)+at(682,255,windowArt(),1.14)+pillar(423,1)+actor('corvina',301,300,1.95,false,-7)
 +at(718,328,anim('pop',shade(rect(pearl,-156,-75,312,150,67)+p(pearl,'M-97 42L-181 94L-56 58Z')+rect(plum,-104,-20,16,63)+rect(plum,-90,8,122,22)+rect(plum,31,9,11,35)+rect(brass,-84,-7,43,12,5)+label('?',86,24,64,wine))))
 +counter(547)
}
function threshold(){
 return nave()+actor('maren',501,295,1.01)+actor('omuru',81,391,1.03)+actor('varkesh',274,325,1.47)+actor('corvina',731,371,1.12,true)+actor('uther',926,347,1.31,true)
}
function memory(){
 return rect('#2b1526',0,0,1000,600)+oval('#b04638',492,325,365)+many(3,i=>at(500+(i-1)*347,174,anim('loom',p('#181322','M-213 393L-131 -73L0 -189L133 -69L210 431Z')+p('#542339','M-58 -7L0 -119L68 0L0 142Z')+both(p('#ec9849','M-41 -22L-7 -4L-22 -1Z'))),i===1?1.12:.87))
 +actor('varkesh',485,464,1.28,false,-17)
}
function touch(){
 const arm=line('#17182b',79,'M747 463L631 472L459 347')+line('#493451',32,'M628 480L488 376')+line(gold,10,'M449 377L496 321')
 const hand=p('#cb9377','M446 359Q417 334 380 333L331 310L296 267L297 251L308 251L340 280L358 279L341 247Q343 234 353 241L397 279L425 313L465 326Z')+line('#ab6f5c',4,'M339 304L307 269M351 292L323 270')
 return rect('#39263b',0,0,1000,600)+at(478,254,windowArt(),1.22)+pillar(80,1.42)+pillar(926,1.42)
 +rect('#692d3329',0,0,1000,600)+actor('varkesh',281,326,2.12,false,4)+actor('maren',740,305,1.94,true,0)
 +anim('caress',shade(arm+hand))+votive(913,600,1.88)
}
function commission(){
 return nave()+actor('osric',827,313,1.36,true,5)+actor('maren',195,294,1.56,false,8)+actor('corvina',509,364,1.29,true,-5)
 +counter(536)+votive(110,537,1.5)+votive(164,534,.87)
}
function supper(){
 return nave()+actor('osric',525,251,1.56,true,6)+actor('corvina',211,356,1.32,false,-6)+actor('varkesh',862,294,1.56,true)
 +counter(461)+many(3,i=>at(176+i*315,543,oval(brass,0,0,108,14)+p('#b86737','M-89 -38H89L59 0H-59Z')+oval(flax,0,-39,89,16)+oval('#ab4931',0,-38,75,12)))
 +votive(321,488,1.43)+votive(693,482,1.11)
}
function court(){
 const arcade=at(0,0,atelier.cuts('#2e293b','M-85 135V-40L0 -107L85 -40V135H58V-5Q58 -32 0 -66Q-58 -32 -58 -5V135Z')
  +line('#c29865',3,'M-63 63V-9Q-63 -41 0 -72Q63 -41 63 -9V63')
  +rect('#141c2c',-88,78,176,19)+rect('#5d4a53',-88,74,176,6))
 return rect('url(#moonlit)',0,0,1000,600)+starfield()+oval('url(#haze)',500,106,223)+oval('#ffe8b7',500,103,71)+oval('url(#etch)',500,103,70)
  +many(13,i=>atelier.tower(i*87,305,.4+(i*3%7)*.069,'#202137'))
  +many(7,i=>at(i*166,202,arcade))
  +many(2,i=>at(88+i*824,0,p('#161727','M-56 0H56V186L0 238L-56 186Z')+line(brass,2,'M-47 0V179L0 225L47 179V0')+at(0,114,crest(),.28)))
  +rect('#474256',0,300,1000,300)+many(15,i=>line('#292737',3,'M500 240L'+(i*371-2010)+' 620'))
  +many(7,i=>rect('#211b334d',0,302+i*i*8,1000,5))+oval('#28253b',500,456,406,102)+oval('#a27857',500,456,385,95)+oval('#504657',500,456,379,91)
  +at(500,456,g(roseFloor(),'scale(1 .24)'))+many(2,i=>at(155+690*i,289,rect(ink,-7,-109,14,132)+oval('#f28a3340',0,-113,61)+anim('flame',p('#ffd181','M-14 -94L-23 -122L-8 -115L6 -153L17 -102Z'))))
}
function roseFloor(){
 return many(16,i=>at(0,0,atelier.cuts('#9a7864','M0 -373L30 -200L0 -14L-25 -192Z'),1,22.5*i))
}
function trial(){
 const elite=()=>atelier.cuts('#222434','M-66 207L-97 37L-44 -14H42L97 46L57 210Z')
  +p('#83919b','M-59 -34L-50 -86L0 -118L54 -78L42 -7L0 17Z')+p('#353042','M0 -118L54 -78L42 -7L0 17Z')
  +p(ink,'M-52 -55L35 -43L-14 -30L-30 -6Z')+line(brass,6,'M-52 -72L0 -94L49 -66M-8 -82L-15 -11')
  +at(-5,91,crest(),.39)+line(brass,4,'M-76 39L-44 172H30L78 37')
 const fighter=(id,x,y,k,delay)=>{
  const foe=id==='guard'||id==='valette'
  const move=(name,body)=>tag('g','class="'+name+'" style="animation-delay:'+delay+'s"',body)
  const boots=many(2,i=>at(i?36:-33,175,p('#14192a','M-25 0H20L31 87L53 99V115H-15L-25 78Z')+line('#b88859',6,'M-19 63H23'),1,i?-19:22))
  const arm=line(foe?'#4c465e':'#43394b',33,'M2 62L69 96L135 49')+line(brass,6,'M89 57L109 86')+oval('#b07a54',139,44,19,17)
  return oval('#14162799',x,y+282*k,k*132,k*22)+at(x,y,move(foe?'repelled':'advance',boots+(id==='guard'?elite():actor(id,0,0,1,false,10))+at(4,23,move(foe?'parry concede':'parry',arm))),k,0).replace('class=""','class=""')
 }
 const opponent=(id,x,y,k,d)=>g(fighter(id,1000-x,y,k,d),'translate(1000 0) scale(-1 1)')
 const clash=(x,y,d,c)=>at(x,y,tag('g','class="contact" style="animation-delay:'+d+'s"',oval('url(#aether)',0,0,103)+many(14,i=>at(0,0,p(c,'M-4 -9L0 -'+(49+i*17%64)+'L5 -14Z'),1,i*360/14))))
 return court()+at(500,215,actor('osric',0,0,.39,true))
  +fighter('uther',312,212,.55,.06)+opponent('guard',673,212,.55,.06)
  +fighter('omuru',89,217,.52,.56)+opponent('guard',908,217,.52,.56)
  +fighter('varkesh',238,322,.78,.22)+opponent('guard',762,322,.78,.22)
  +fighter('corvina',364,399,.63,.94)+opponent('valette',636,399,.63,.94)
  +clash(495,240,1.02,flax)+clash(494,369,1.25,'#ffc056')+clash(500,447,1.94,'#e1faff')
  +anim('arcFlight',p('#63c8cbc2','M148 242Q500 7 845 242Q504 25 148 242Z'))
  +many(2,i=>at(i*1000,600,g(p('#161829','M0 0V-184L28 -121L79 -126L40 -94L165 -17L245 0Z'),i?'scale(-1 1)':'')))
}
function opposite(){
 const then=rect('#a55347',0,0,1000,600)+actor('corvina',349,296,1.42)+actor('valette',678,290,1.42,true)+counter(464)+pie(340,496,.93)+pie(647,496,.93)
 const now=court()+rect('#20193670',0,0,1000,600)+actor('corvina',228,324,1.74,false,0,true)+actor('valette',788,321,1.74,true,6,true)
 return now+anim('echo',then)+anim('divide',p(pearl,'M521 -20L479 252L526 301L469 643L499 305L454 268Z'))
}
function after(){
 return rect('#1a1b32',0,0,1000,600)+at(480,322,windowArt(),1.42)+rect('#1b17326b',0,0,1000,600)
 +actor('corvina',448,351,2.38,false,21,true)+drift()
}
function rest(){
 const bed=(x,y,k)=>at(x,y,shade(rect('#50303a',-176,-86,358,146,7)+rect('#aa6a4e',-187,-125,32,214,9)+rect('#ebd4ab',-151,-81,116,43,22)+rect('#d29968',-156,-44,349,63,12)+rect('#673657',-65,-51,255,86,9)+line(brass,5,'M-44 -49V30')) ,k)
 return rect('#262038',0,0,1000,600)+at(395,213,windowArt(),.93)+pillar(78,1)+pillar(699,.85)+bed(791,340,.8)+bed(475,432,1.02)+bed(167,549,1.33)+votive(888,567,1.48)
}
function prayer(){
 return nave()+at(489,499,anim('bow',actor('uther',0,-55,1.46,false,25)))+many(8,i=>votive(94+(i%4)*69+(i>3?587:0),559-i%3*25,1+i%3*.45))+drift()
}
function daybreak(){
 return port()+anim('firstLight',rect('#211d49cd',0,0,1000,600))+bothSides()+at(488,303,anim('swing',raven(1.38)))+counter(417)
}
return {shroom,votive,mug,crest,icon,drinks,lodging,threshold,memory,touch,commission,supper,trial,opposite,after,rest,prayer,daybreak}
})()
Object.assign(sets,temple)
