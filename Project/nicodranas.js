// The harbour players. Each figure is assembled around the neck joint, facing right.
const coast=(()=>{
const wine='#77213b', dusk='#211d35', rust='#ba4930', flax='#ffdb90', silver='#b8bbb5', moss='#777c39'
const mirror=b=>g(b,'scale(-1 1)')
const jewel=(x,y,k=1)=>at(x,y,oval('#713931',0,0,20)+oval(gold,0,0,18)+oval('#753437',0,0,14)+at(0,0,gleam(),.62),k)
function cape(c){
 return atelier.cuts(c,'M-41 -10L-96 30L-138 232L-76 201L-42 242L-9 204L53 235L97 214L84 54L41 6Z')+p('#100f2344','M-94 36L-40 8L-80 205L-138 232ZM28 18L-12 210L53 235Z')
 +line('#ffcf8080',2,'M-91 46L-125 208L-71 183L-42 221M64 35L90 201')
 +many(8,i=>at(-96-i*3.4,55+i*17,p('#fff2ba88','M0 -6L3 0L0 6L-3 0Z'),1,13))
}
const braid=(x,y)=>at(x,y,anim('swing',many(8,i=>at(0,12*i,p(i===6?gold:i%2?'#e4dabe':'#979388','M-12 -4L10 -7L12 6L0 17L-12 8Z'),1,i%2?14:-14))+p(silver,'M0 94L-10 124L14 119Z')))
function elder(){
 return p(silver,'M-54 15Q-95 13 -81 -59L-61 -96L-8 -107L47 -82L17 2L-62 55Z')
 +p('#9d372b','M-51 -67L50 -82L62 -52L59 -42L80 -17L61 -16L44 24L-16 32L-44 -9Z')
 +p('#e4673b','M12 -67L49 -66L77 -19L52 -20L31 -9L1 -26Z')
 +p('#6f2429','M-8 -42L58 -52L44 -31L10 -30Z')+anim('blink',p(gold,'M16 -42L48 -48L39 -36L26 -34Z'))
 +p(pearl,'M-17 -55L52 -61L35 -51L-3 -44ZM-67 -71L-34 -99L12 -105L51 -82L-9 -78L-38 -53Z')
 +p('#ad382a','M-17 -52L-114 -69L-40 -17Z')+p('#571d30','M-41 -43L-85 -57L-47 -29Z')
 +p('#979181','M-26 -21L13 -12L46 -21L66 -13L87 41L67 29L54 89L41 62L16 100L2 65L-28 71L-9 41L-42 23Z')
 +p('#f4e3ba','M-10 -23L12 11L27 68L45 31L48 60L64 15L38 4L29 32L12 -7ZM35 -16L62 -20L79 12L49 -4L16 13Z')
 +many(6,i=>line('#66483e77',1.7,'M'+(i*10-8)+' 16l12 '+(16+i%3*9)))
 +many(4,i=>line('#76595488',1.6,'M'+(i*13-55)+' -76l14 -14'))
 +line('#662634',2,'M45 -29L58 -34M40 -24L52 -26')+oval('#492020',34,-41,2.4,4)+braid(-50,-22)+oval(gold,-67,-38,5)
}
function pilgrim(talk){
 const neck=p('#979355','M-63 48L-32 -54L22 -73L49 -37L23 10L47 50Z')
 const jaw=p('#e4bb75','M-18 -9L106 -24L86 -1L31 16Z')+line('#8e773e',4,'M7 1L70 -6')
 return neck+at(2,-29,oval('#452b29',44,-13,56,17)+anim(talk?'jaw':'',jaw)
 +p('#868941','M-39 -8L-20 -64L30 -78L95 -51L115 -26L103 -13L61 -17L34 -10Z')
 +p('#beb263','M34 -74L93 -52L111 -28L50 -38Z')+p('#e6c483','M27 -23L109 -35L103 -13L70 -20L35 -11Z')
 +many(4,i=>line('#3a432c88',2,'M'+(i*9-16)+' -60l12 6l-3 9'))
 +line('#fff3bc99',2,'M35 -72L89 -51L101 -38')+many(7,i=>oval('#4a5b32',-18+i*6,-24-i%3*13,4,3))+oval(dusk,95,-42,5,3)
 +anim('blink',oval('#475232',38,-45,15)+oval(gold,38,-45,11)+oval(ink,41,-45,6,9)+oval(pearl,43,-50,3)))
}
const hues={maren:["#343044","#cd9677","#716050"],osric:["#262039","#af795e","#211b29"],corvina:['#432a4a','#c28a73','#221c2a'],valette:['#1c344b','#edb388','#9d331e'],baker:['#734651','#8c9a50','#45293a'],drow:['#633469','#8d80a0','#fff0d6'],boy:['#448886','#d89963','#642b22'],dwarf:['#276461','#c0724a','#993823'],sailor:['#1e5968','#bc704e','#4a2430'],lorenzo:['#19606a','#e4a272','#893e22']}
function face(id,sad=false){
 const [,skin,hair]=hues[id],long=id==='corvina', beard=id==='osric'||id==='lorenzo'||id==='sailor'
 let top=p(hair,'M-57 -6Q-97 -77 -29 -101L4 -97L21 -111L59 -87L75 -52L45 -65L18 -81L-13 -50L-3 -25L-28 -44L-34 -5Z')
 if(id==='maren')top+=oval('#746355',-57,-88,37)+line('#c9b8a1',5,'M-72 -51Q-48 -105 20 -97M-63 -35L-45 -76')+line('#9e644e',2,'M2 -37L-9 -32M13 -28L2 -24')+oval(gold,-34,-11,6,12)
 if(id==='osric')top+=p('#1c1824','M-52 -13L-83 43L-68 -41L-47 -78L19 -93L52 -49L4 -72Z')+line('#654432',6,'M7 -53L37 -47')
 if(id==='valette')top+=p('#c54a24','M-46 -14L-87 -4L-72 -51L-99 -37L-66 -82L-4 -105L40 -92L-19 -76L-14 -59Z')+line('#ef8541',4,'M-65 -65L-7 -94L26 -87')
 if(long)top+=p('#191624','M-41 -72Q-98 -63 -80 27L-103 119L-65 76L-70 113L-32 6L-27 -25L-2 2L-13 -61L40 -88Z')+line('#463647',5,'M-43 -72L-57 -41L-54 35')
 if(id==='dwarf')top+=braid(-55,-27)+braid(-75,-10)+oval(hair,-53,-83,41)+line(gold,8,'M-80 -56L-21 -69')
 if(id==='baker')top+=rect(pearl,-68,-106,133,44,8)+many(3,i=>oval('#fff9dc',-55+i*53,-119-i%2*14,41,38))
 if(id==='sailor')top+=p('#e5d7b8','M-72 -54Q-61 -125 31 -109L65 -69Z')+line('#294966',11,'M-68 -62L60 -77')
 if(id==='lorenzo')top+=p(wine,'M-106 -79L-85 -130Q-17 -173 84 -116L98 -80Z')+oval('#3e1a31',-6,-87,116,24)+line(gold,6,'M-83 -106L75 -93')+jewel(-54,-93,.78)
 return p(skin,'M-44 -77L29 -86L52 -62L48 -40L66 -21L53 -18L40 11L9 16L-37 -11Z')+p('#682f3640','M-46 -64L12 -46L-4 -24L18 10L-40 4Z')
 +p(skin,id==='drow'?'M-8 -38L-121 -62L-32 -8Z':'M-12 -43L-49 -50L-39 -13L-13 -15Z')
 +p('#733d4740','M8 -24L43 -29L30 -17L13 -12Z')+line('#ffdeb977',2,'M48 -41L61 -23L50 -21')
 +oval('#64292a',-32,-15,9)+oval(gold,-32,-15,6)+anim('blink',p(ink,'M8 -42L41 -45L29 -32L19 -33Z')+oval(pearl,30,-40,2.7))
 +line(hair,5,sad?'M12 -51L39 -61':'M11 -54L36 -53')+line('#792e34',4,sad||id==='osric'?'M19 -4Q32 -12 47 -7':'M20 -8Q32 -3 47 -10')
 +(beard?p(hair,'M-17 -28L15 -7L27 -15L52 -13L58 -5L33 -9L25 1L46 0L45 15L13 34L-19 10Z'):'')
 +(id==='baker'?p(pearl,'M11 -20L17 1L26 0ZM49 -1L53 -18L43 0Z'):'')+top
}
function raven(k){
 return at(-89,1,anim('swing',p('#111422','M-46 105L-27 -14Q-31 -66 12 -46L45 -27L19 -25L9 19L-17 49Z')+p('#41405a','M-28 -9L-6 -21L-19 27L-51 64Z')+oval(flax,6,-34,3)),k)
}
function actor(id,x,y,k=1,flip=false,tilt=0,talk=false){
 let body,head
 if(id==='varkesh'){
  head=elder()
  body=cape('#92242e')+p('#45414a','M-66 16L29 1L73 50L83 193L-71 199Z')+many(3,i=>line('#9a8159',5,'M-70 '+(85+i*34)+'l112 -43'))
   +p('#b1332c','M-94 34L21 -1L75 18L-73 83Z')+line('#641d34',9,'M-78 62L51 13')+jewel(-57,46,1.3)
   +p('#73635c','M-46 62L-104 71L-126 112L-93 129L-37 108Z')+line(flax,4,'M-120 105L-72 105L-45 87')
 }else if(id==='omuru'){
  head=pilgrim(talk)
  body=oval('#4c4928',-56,101,108,124)+many(11,i=>at(-88+Math.sin(i*3)*38,5+i*14,oval(i%2?moss:'#535927',0,0,37,29)+oval('#ad883e',-5,-12,16,6)))
   +cape('#605333')+many(5,i=>line(i%2?'#626727':'#a8904c',9,'M-103 '+(i*9)+'Q-19 107 56 33'))+jewel(11,68)+jewel(-55,52,.65)
 }else if(id==='uther'){
  head=p('#566779','M-56 -10L-60 -66L-7 -113L48 -81L65 -13L19 25Z')+p('#101625','M-9 -109L48 -80L65 -13L19 25L14 -51Z')
   +line('#b0cad0',5,'M-9 -108L16 -48L18 21M-57 -63L15 -45L51 -60')+anim('lights',p('#ff4c29','M-33 -49L10 -37L8 -26L-20 -35ZM22 -34L49 -52L44 -36L25 -25Z'))
  body=cape('#161b28')+line('#526478',22,'M-88 3Q19 81 74 9')+jewel(-54,56,1.6)+oval('#7ee3ff',-54,56,11)+raven(.9)
 }else{
  head=face(id,talk)
  body=cape(hues[id][0])+p('#211a31aa','M-66 13L4 51L47 14L67 217L-76 228Z')
   +line(id==='lorenzo'?gold:'#642f39',16,'M-65 6L51 119M45 6L-72 142')+jewel(4,67,.7)
  if(id==='maren'||id==='osric')body+=p('#241e34','M-85 0L-64 -30L11 39L54 0L31 73L-37 117Z')+line('#a46168',14,'M-71 17L65 134')+jewel(2,75,.98)
  if(id==='corvina')body+=raven(1)
  if(id==='baker')body+=p(pearl,'M-57 43H55L84 195H-81Z')
 }
 const stitches=many(6,i=>at(-12+i*10,69+i*11,p('#ffdc94b3','M0 -4L3 0L0 4L-3 0Z'),1,-41))
 if(['corvina','valette','osric','maren','lorenzo'].includes(id)){
  body+=stitches+line('#e3ab6b',1.7,'M-26 65L40 137M-34 74L28 142')
  body+=many(4,i=>line('#dcb97755',1.8,'M-62 '+(109+i*12)+'l33 -15'))
  if(id==='corvina'||id==='maren')body+=many(7,i=>at(-67+i*4,38+i*9,p(i%2?'#171a29':'#2e2a41','M0 0L16 11L9 42L-2 23Z'),1,i*5))
 }
 if(id==='varkesh'||id==='uther'){
  body+=many(3,i=>at(-62,58+19*i,atelier.cuts(i%2?'#46404a':'#615962','M-50 24Q-36 -16 3 -18L45 -5L18 24L-16 31Z')+line('#d4a867',2,'M-42 21L-15 26L16 20L40 -3')+many(3,j=>oval('#f5cc7d',-24+15*j,13,2.6)),1-i*.045))
  body+=many(4,i=>at(-16+i*13,136-i*6,line('#f2cc81',1.8,'M0 0V15M-4 3L4 10M0 6L5 0'),1,-18))
 }
 if(id==='omuru')body+=many(10,i=>at(-94+i*8,105+Math.sin(i*.65)*12,p(i%2?'#b39d4b':'#6b853f','M0 0Q-25 -9 -12 -27Q4 -19 0 0'),.6+i%3*.16,i*19))
 return at(x,y,g(shade(body+at(0,0,anim('incline',head),1,tilt)),flip?'scale(-1 1)':''),k)
}
function boat(x,y,k){
 return at(x,y,anim('rock',many(5,i=>line('#40243599',1.8,'M0 -192L'+(i*57-108)+' 0'))+line('#673347',7,'M0 -206V14')+p(pearl,'M-9 -189Q-107 -102 -94 -29L-8 -22ZM10 -163L97 -33L9 -23Z')+p('#df8553','M-9 -183L-73 -41L-12 -33ZM0 -205L82 -191L0 -179Z')+p(wine,'M-119 -12H127L78 25H-78Z')),k)
}
function houses(){
 return many(25,i=>at(i*43,340,rect(['#ba5941','#efb374','#ffe6ab','#cb7756'][i%4],-51,-123,104,189)+p(i%2?wine:'#33767e','M-58 -120L0 -176L60 -120Z')+many(2,j=>rect('#453449',j*45-33,-98,19,51,9))+rect('#864535',-16,-31,28,58,14),.39+(i*7%9)*.042))
}
function port(dusk=false){
 return rect(dusk?'url(#skyNight)':'url(#skyDay)',0,0,1000,600)+(dusk?'':oval('url(#haze)',683,168,253)+oval('#ffe9a7',683,168,93)+many(24,i=>at(683,168,line('#ffe8a688',2,'M100 0H142'),1,15*i)))+anim('cloud',p('#ffd98b','M-60 95L77 74L132 92L333 119L-65 108ZM528 125L708 123L764 99L948 132Z'))
 +atelier.skyline()+houses()+rect('url(#lagoon)',0,344,1000,256)+anim('tide',many(41,i=>rect(i%2?'#8fcdc1':'#f9c574',i*163%1020,356+5*i,25+i%7*17,4)))
 +many(19,i=>rect('#ffe69588',637+i*103%39-i*2,354+i*10,12+i*4,2+i%3))
 +boat(291,432,1.24)+boat(779,389,.85)+boat(512,371,.39)
 +anim('gulls',many(4,i=>at(324+i*87,76+i%3*31,line('#632e3e',4,'M-25 -5Q-10 -12 0 0Q9 -12 26 -6'),.65+i%2*.25)))
}
function flags(){
 return line('#54202a',5,'M-60 -32Q480 179 1060 -45')+many(16,i=>at(i*68-9,69-100*Math.pow((i-7.5)/7.5,2),anim('swing',p([red,flax,'#207379',wine][i%4],'M-24 0H24L0 65Z')+p('#ffdf9a','M0 3L6 19L0 35L-6 19Z')+line('#ffdfa999',1.5,'M-18 6L0 51L18 6')),1,21-i*2.9))
}
function stall(x,y,k,c){
 return at(x,y,shade(rect('#75333a',-176,0,352,345)+rect('#442738',-160,0,320,345)+many(7,i=>at(i*55-165,0,p(i%2?pearl:c,'M-28 0L-23 -84H23L28 0L12 26H-12Z')))+rect('#a45536',-199,239,398,122)+rect(flax,-210,236,420,17)),k)
}
function crowd(){
 return many(13,i=>at(i*89-17,575-((i*97)%65),oval('#291d30',0,3,33,40)+p(i%3?'#301b31':'#573047','M-33 33L0 19L41 40L68 120H-76Z')))
}
function counter(y){
 return rect('#702d34',0,y,1000,620-y)+rect('#da834c',0,y,1000,19)+many(14,i=>rect('#4e2033',i*80,y+19,5,170))
}
function fair(){
 return port()+stall(0,326,.78,red)+stall(1000,326,.78,'#15616a')+flags()+counter(553)+many(9,i=>at(27+115*i,550,oval('#461b20',0,0,13)+oval('#b7482b',3,-4,12)))
}
function fairCover(){
 return port()+stall(58,315,.8,red)+stall(956,315,.8,'#15616a')+flags()
 +at(494,410,anim('unfold',actor('uther',-369,-28,1.25)+actor('corvina',-167,12,1.25)+actor('varkesh',77,-66,1.58,true)+actor('omuru',340,1,1.31,true)))+crowd()
}
function cloth(){
 return fair()+stall(519,198,1.17,'#296574')+at(501,289,anim('swing',line(flax,4,'M-64 1L0 -55L66 2Z')+cape('#bf3735')+jewel(2,27)+line(gold,6,'M-58 45L-99 197M54 32L81 175')),.94)
 +actor('boy',214,417,1.07,false,-17)+actor('varkesh',786,285,1.61,true,13)+counter(525)+many(4,i=>at(304+i*97,508,rect(i%2?gold:'#538f80',-42,-34,84,48,11)+oval('#7b4341',-32,-10,13,22)))
}
function ask(){
 return port()+flags()+actor('omuru',252,343,1.87,false,-5)+actor('varkesh',745,271,1.78,true,13)+at(500,177,anim('pop',oval(pearl,0,0,52)+label('?',0,28,85,wine)),1,13)
}
function puzzle(){
 return fair()+actor('uther',183,280,1.76,false,14)+actor('dwarf',838,347,1.59,true,3)+at(514,335,shade(oval(dusk,0,0,183)+oval(gold,0,0,169)+oval('#392844',0,0,159)+anim('orbit',runes())+anim('reverseRune',many(8,i=>at(0,0,rect('#a65242',-21,-123,42,42,6)+at(0,-100,gleam(),.77),1,45*i)))+at(0,0,anim('lights',gleam()),2.8)),.78)+counter(527)
}
function arms(){
 const arm=(c,r)=>g(line(c,57,'M0 0L-15 -140')+line(r,32,'M-7 -67L-9 -102')+oval(c,-12,-173,38,53),r===ink?'':'scale(-1 1)')
 return fair()+actor('varkesh',221,284,1.52,false,12)+actor('sailor',774,295,1.47,true,6)+counter(462)
 +line('#777680',71,'M180 397L444 465')+line('#b56b47',76,'M844 395L562 468')+at(501,453,anim('pin',arm('#c16b46',wine)+arm('#a6342a',ink)+line('#efaf70',11,'M-37 -166L9 -160M-33 -183L10 -179')))
 +at(498,164,anim('pop',rect(wine,-109,-31,218,62,7)+label('II  /  III',0,12,35,pearl)))
}
function excuse(){
 return fair()+actor('omuru',207,349,1.85,false,-8)+actor('varkesh',751,302,1.98,true,-8)+at(495,123,anim('stamp',rect(wine,-210,-42,420,84)+label('ABSICHT.',0,15,51,flax)),.86,-8)
}
const crown=p(gold,'M-73 -50L-35 -15L0 -69L35 -15L73 -50L55 34H-55Z')+rect('#a5552e',-56,11,112,12)+oval(red,0,0,11)
function cards(){
 return desk()+many(3,i=>at(500+(i-1)*267,304,anim(['dealLeft','findKing','dealRight'][i],shade(rect(pearl,-115,-173,230,346,15)+rect(i===1?'#9a2531':'#204c60',-102,-160,204,320,9)
 +many(2,j=>at(j?71:-71,j?121:-121,gleam(),.8))+ (i===1?crown:at(0,0,runes(),.38))+at(0,0,gleam(),i===1?0:1.75))),1,(i-1)*7))
 +many(5,i=>at(151+i*170,549,anim('pingCoin',oval('#b8652b',0,0,32)+oval(gold,0,-6,32)+at(0,-6,gleam(),.8))))
}
function pie(x,y,k){
 return at(x,y,shade(oval(pearl,0,0,126,24)+rect('#a94e29',-97,-52,194,54,10)+rect('#ffd989',-97,-36,194,13)+oval('#cf4739',0,-54,99,29)+many(9,i=>oval(pearl,Math.cos(i*.7)*86,-58+Math.sin(i*.7)*19,18,14))+oval(red,0,-72,23)+line('#4c693b',6,'M0 -89Q-3 -116 24 -118')),k)
}
function contest(win=false){
 return fair()+rect('#702337',0,134,1000,330)+many(17,i=>rect('#8d3341',i*63,134,31,328))+actor('baker',131,282,.95,false)
 +actor('corvina',388,302,1.12,false,win?16:0)+actor('valette',655,298,1.17,true,win?-9:3)
 +anim('exitElf',actor('drow',916,286,1.01,true,-14))+counter(423)+pie(142,451,.72)+pie(374,467,.81)+pie(891,452,.64)
 +(win?at(656,151,anim('pop',crown),.79)+oval(pearl,663,451,94,12)+many(28,i=>at(i*59%1000,60+i*79%378,anim('scatter',rect(i%2?flax:sky,-4,-12,8,24)),1,i*37)):pie(633,463,.86))+crowd()
}
function advice(){
 return fair()+actor('omuru',243,344,1.85,false,2,true)+actor('corvina',805,328,1.65,true,-6)+counter(522)+pie(719,529,1)
 +at(383,397,anim('point',line('#979355',43,'M-137 100L-65 20L19 -65')+line('#e2bd73',19,'M21 -65L35 -106')+oval('#afa556',14,-58,28)))
 +at(529,124,anim('pop',rect(pearl,-166,-46,332,92,42)+p(pearl,'M-95 31L-142 88L-49 37Z')+label('SO! SO!',0,17,51,wine)))
}
function spirit(x,y,k,light=false){
 const rim=light?'#b1ebd8':'#7b7da5',c=light?'#396373':'#100e20'
 const trail=many(7,i=>at(-32+i*12,18,tag('g','class="rags" style="animation-delay:-'+i*.3+'s"',p(i%2?c:'#292240','M-11 -7Q-26 47 60 59T'+(154+i*8)+' '+(34-i*9)+'Q87 98 0 53Z')+line(rim,1,'M-5 5Q-10 55 93 66')),1,i*6-18))
 return at(x,y,anim('haunt',oval('url(#aether)',-10,-20,94)+trail+atelier.cuts(c,'M-84 84L-65 -4L-31 -66L3 -88L46 -53L71 31L44 5L28 55L-26 94L-39 37Z')
 +line(rim,2.2,'M-68 1L-30 -64L4 -87L46 -52')+p('#080f1c','M-42 -16L-13 -60L16 -42L29 21L-17 58Z')
 +anim('lights',p('#b0ffef','M-32 -19L-10 -10L-17 -6ZM14 -25L-1 -11L7 -10Z')+line('#84b9bf',1.5,'M-15 -1L-14 17M6 -6L2 5'))),k,-17)
}
const night=()=>fair()+rect('#0a0934aa',0,0,1000,600)+crowd()
function raid(){
 const defenders=actor('uther',112,430,1.42,false,-20)+actor('corvina',857,467,1.34,true,-22)

 return fair()+anim('eclipse',rect('#0b0737bc',0,0,1000,600))+anim('rush',spirit(178,133,.78)+spirit(414,235,1.66)+spirit(760,113,1.1,true)+spirit(894,364,1.46)+spirit(265,378,.7,true))+defenders+crowd()
}
function hoist(){
 return night()+spirit(741,112,1.38)+spirit(176,251,.9,true)+oval('#1b183c',466,546,142,25)
 +at(477,404,anim('updraft',anim('swing',actor('omuru',0,0,.98,false,-15)+many(2,i=>oval(moss,125*i-56,214,44,21))+many(3,i=>line('#b0e1e870',4,'M'+(i*101-124)+' 257v84')))))
}
function rescue(){
 const feather=p('#e7ffed','M0 64Q-52 43 -33 -7L-10 0L-29 -19L4 -78Q44 -46 34 -3L13 13L34 7Q28 52 0 64Z')+line('#76bbae',5,'M0 -47V84')
 return night()+actor('varkesh',183,346,1.38)+line('#7e635d',57,'M203 479L351 378')+oval('#ae482d',369,360,34,29)
 +at(395,348,anim('orbit',runes()),.46)+at(400,341,anim('lights',feather),.84,33)
 +oval('#251d3c',712,533,167,19)+at(730,305,anim('fallSafe',actor('omuru',0,0,.94,true)+many(2,i=>oval(moss,129*i-70,207,41,21))))
 +many(12,i=>at(430+i*47,60+(109*i)%481,anim('flake',feather),.17+(i%3)*.1,i*41))
}
function visitor(){
 return port()+rect('#5d213855',0,0,1000,600)+actor('varkesh',126,331,1.43)+actor('corvina',901,383,1.25,true)+at(532,278,anim('unfold',actor('lorenzo',0,0,1.63,true)))+crowd()
}
function mansion(){
 return rect('#25233e',0,0,1000,600)+starfield()+oval('#ffdb98',741,138,99)+houses()+ground('#15132a',359)
 +at(480,499,shade(rect('#462b46',-252,-284,504,284)+p('#0f1428','M-298 -275L-189 -395H179L299 -275Z')
 +many(5,i=>rect(ink,-230+i*100,-238,58,87,27)+anim(i===3?'hauntLight':'lights',rect(i===3?mint:gold,-221+i*100,-228,40,67,20))+rect(ink,-204+i*100,-231,6,79))
 +rect('#161323',-63,-128,126,133,61)+jewel(34,-37,.53)))+ground('#100e24',509)+p('#644055','M432 498L536 498L699 620H285Z')+anim('vanish',spirit(618,284,.44))+tree(69,526,2.4)+tree(940,558,2.7)
}
return {actor,port,counter,pie,jewel,raven,spirit,fairCover,fair,cloth,ask,puzzle,arms,excuse,cards,contest,advice,victory:()=>contest(true),raid,hoist,rescue,visitor,mansion}
})()
Object.assign(sets,coast)
