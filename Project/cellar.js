// Chapter IV. Cut-paper interiors above the cellar.
const cellar=(()=>{
const {actor,jewel,counter,spirit}=coast,{wall,ratchet,passage}=manor
const {votive,shroom}=temple,{rose,cuts,motes}=atelier
const dark='#130f21',brass='#edb563',ice='#a5e5ee',coalBlack='#24192a',flame='#ff6429',bone='#ffdfa4'
const pair=b=>b+g(b,'scale(-1 1)')
const timed=(c,t,b)=>tag('g','class="'+c+'" style="animation-delay:'+t+'s"',b)
const floor=()=>rect('#372331',0,476,1000,124)+many(10,i=>line('#8a5053',3,'M500 455L'+(i*254-620)+' 616'))
const steam=(x,y,n=4)=>many(n,i=>at(x+36*i,y,timed('vapour',-.65*i,line('#fff5ccac',6,'M0 0Q-25 -20 1 -47T3 -100'))))
function fire(x,y,k=1){
 return at(x,y,oval('url(#haze)',0,-48,118)+many(5,i=>at(-29+i*14,0,timed('tongue',-.23*i,p(i%2?gold:flame,'M-12 0Q-39 -44 -7 -76L-5 -43Q17 -66 5 -118Q47 -52 16 -9L2 4Z')),.67+i%3*.25,12*i-24))+p('#fff5ad','M0 2Q-30 -22 3 -65L1 -29L19 -41L14 -7Z'),k)
}
function imp(x,y,k,flip){
 const wing=cuts('#4386b1','M-16 -23L-83 -73L-160 -52L-120 -39L-133 -5L-97 -10L-99 21L-48 5Z')+line(ice,3,'M-131 -54L-84 -62L-29 -22M-87 -58L-102 -14')
 return at(x,y,g(anim('hovering',shade(pair(wing)+p('#76c7df','M-32 0L42 -5L12 61L33 79L-12 122L1 78L-38 46Z')
 +p(ice,'M-74 -106L-11 -64L37 -103L33 -65L81 -83L54 -13L2 20L-62 -26Z')+p('#32628b','M-39 -47L30 -58L50 -21L13 3L-32 -19Z')
 +p(pearl,'M-23 -37L7 -27L-8 -21ZM41 -41L22 -29L32 -24Z')+line('#64a7c3',19,'M-7 31L65 67L138 46')+oval(ice,139,44,17))),flip?'scale(-1 1)':''),k)
}
function mantleCloth(){return shade(cuts('#902a41','M-179 -18Q-63 35 0 7Q94 45 179 -18L118 282L49 225L-19 301L-71 234L-135 264Z')+p('#491f38','M-131 36L-78 222L-13 68L32 228L107 264L91 79L18 60Z')+line(brass,6,'M-166 17Q0 128 166 17')+jewel(0,53,1.44))}
function mantle(){
 return wall()+floor()+rect('#0f315677',0,0,1000,600)+oval('url(#aether)',500,294,379)
 +anim('tug',imp(184,200,1.04)+imp(816,200,1.04,true)+at(500,252,mantleCloth()))
 +motes(ice,42)
}
function frost(){
 const grip=line('#545227',51,'M241 391L335 416L425 304')+line('#949149',35,'M242 384L332 405L422 300')
  +line(brass,9,'M374 319L406 346')+oval('#878642',426,296,29,25)+many(3,i=>at(412+i*13,287,oval('#c9b367',0,0,6,14),1,19))
 const struggle=actor('omuru',217,337,1.39,false,-13)+at(565,309,mantleCloth(),.8,-3)+grip
  +imp(809,250,.8,true)+imp(747,379,.75,true)
 return passage()+actor('uther',103,180,.88)+actor('varkesh',928,153,1.02,true)
 +at(477,145,anim('iceBurst',imp(0,0,.72)))+many(40,i=>at(477,145,at(0,0,timed('shards',.55+i%5*.03,p(i%2?ice:'#5690ba','M-4 0L-11 -31L5 -65L12 -28Z')),.43+i%7*.16,i*137)))
 +anim('tugBack',struggle)
 +many(24,i=>at(278+53*i%462,505+i*57%70,p(i%3?ice:'#5485a6','M-18 2L5 -14L27 3Z'),.6+i%3*.32))
}
function lock(){
 return passage()+anim('forced',at(588,0,panelDoor()))+actor('varkesh',258,330,1.83,false,11)
 +anim('shoulder',line('#494459',81,'M215 490L365 416L543 273')+line(brass,9,'M440 314L489 378')+rect('#ae493b',518,190,49,111,19))
 +at(631,293,anim('fallKey',oval(brass,0,0,45)+oval(wood,0,0,35)+p(dark,'M-5 0A15 15 0 1 1 5 0L13 24H-14Z')))
}
const wood='#703738'
function panelDoor(){return rect(wood,-40,-10,467,650)+many(5,i=>rect('#492236',-24+86*i,20,78,561))+many(2,i=>at(0,86+i*385,rect(ink,-40,0,472,51)+many(8,j=>oval(brass,j*55,24,7))))+rose(194,272,.74)}
function bath(){
 return rect('url(#tideGlass)',0,0,1000,600)+many(13,i=>many(6,j=>at(i*84,42+j*84,rect('#1b4959',-39,-39,78,78,5)+p('#347381','M-39 0L0 -39L39 0L0 39Z')+at(0,0,gleam(),.55))))
 +actor('uther',192,243,1.35,false,19)+actor('varkesh',500,219,1.51,false,20)+actor('omuru',798,282,1.29,true,18)
 +shade(p('#b59774','M96 375L178 543Q490 620 831 543L902 375Z')+p('#fce0ac','M99 376L157 495Q337 590 712 507L886 393Z')+oval('#ffeac4',500,379,424,54)+oval('#428193',500,377,392,37)+anim('tide',many(9,i=>rect(ice,225+i*70,361+i%3*13,36,3))))
 +line(brass,22,'M87 400V277Q87 230 133 230H165V274')+at(165,282,anim('drip',oval(ice,0,0,7,11)))
}
function canvas(){
 return shade(rect('#301e31',-191,-239,382,478)+rect('url(#brassPaper)',-179,-227,358,454)+rect('#19333d',-158,-206,316,412)
 +oval('#bd7249',-6,-62,122)+oval('#f0b86b',-6,-62,113)
 +many(12,i=>at(-6,-62,line('#ffe4a0',2,'M0 -125V-137'),1,i*30))
 +p('#a84a50','M-39 -57L14 -48Q9 -5 40 4Q108 16 108 54L120 173H-127L-104 50Q-103 29 -74 22L-41 8Z')
 +p('#de7763','M-39 -36Q-33 10 -77 23Q-112 35 -93 88L-72 61L-47 117L1 138L54 73L55 33L-7 11Z')
 +p('#793248','M10 -33Q0 3 35 10L78 25L38 24L-1 48L-7 3Z')
 +line('#ffbb7d',3,'M-97 52Q-94 27 -54 19M-61 47L-34 61L-22 84')
 +p('#ba504f','M-58 -117L23 -110L26 -64L-18 -26L-56 -19L-65 -43L-81 -48L-66 -66Z')
 +p('#f1916d','M-59 -105L-26 -80L-36 -61L-56 -42L-79 -49L-66 -66Z')
 +p('#351c33','M-66 -112Q-17 -166 47 -121Q89 -81 42 -26Q21 7 64 28Q19 27 7 -16L-13 -86Z')
 +oval('#331e32',52,-116,42)+line(brass,3,'M22 -136Q67 -139 72 -102')
 +p('#d2655c','M-11 -66L42 -90L1 -49Z')+oval(gold,3,-49,5)+line(gold,2,'M3 -49V-27')+at(3,-23,gleam(),.37)
 +cuts('#54283a','M-43 -106Q-1 -124 -37 -182Q24 -141 -3 -98ZM-61 -105Q-91 -122 -68 -167Q-70 -132 -34 -119Z')
 +line(brass,3,'M-27 -123L-5 -113M-71 -131L-57 -139')
 +p(dark,'M-62 -72L-32 -78L-56 -63Z')+oval(gold,-54,-70,3)+line('#692133',3,'M-63 -36L-52 -36')
 +cuts('#235266','M-158 82L-94 105Q15 148 111 65L158 54V205H-158Z')
 +p('#142e43','M-158 115Q-31 172 101 96L-35 190L-158 155ZM53 205L158 101V175Z')
 +line(brass,4,'M-155 87Q0 168 115 68L155 58')+jewel(109,76,.76))
}
function easel(){
 return wall()+at(504,271,canvas(),1,-3)+counter(535)+many(4,i=>at(105+i*46,535,rect(['#9a2939','#3a8695',gold,ice][i],-17,-27,34,32,4)+line('#d79253',6,'M0 -25L10 -113')+oval(ink,10,-124,8,24),1,i*8-16))+votive(849,544,2)
}
function chaperone(){
 return easel()+ratchet(168,350,1.24)+anim('shieldView',actor('varkesh',521,318,2.1,true,8))
}
function hearth(){
 return wall()+rect('#a77154',551,70,402,501)+rect('#2e1b29',586,138,332,415,152)+rect('#b48963',503,62,490,49)+fire(747,452,2.2)
}
function keys(){
 const keys=rect(dark,0,0,584,98)+many(17,i=>at(8+i*33,0,timed('ivory',i%5*.33,rect(pearl,0,0,30,85,4))))+many(16,i=>[2,6].includes(i%7)?'':rect(dark,28+i*33,0,16,51,2))
 return hearth()+actor('uther',224,262,1.55,false,15)+at(468,325,shade(rect('#361e22',-99,-62,653,398)+rect(brass,-77,-34,615,8)+at(-76,17,keys,.98)) ,1,5)
 +many(2,i=>at(0,0,timed('pianist',i*.36,line('#454659',51,'M188 412L350 495L'+(488+i*164)+' 391')+oval('#72737e',488+i*164,393,39,22))))
 +many(5,i=>at(366+i*53,242,timed('musicRise',-i*.85,label('♪',0,0,47,pearl))))
}
function banquet(){
 return passage()+spirit(247,139,1.22,true)+imp(526,242,.85)+spirit(787,213,1.47)+p(wood,'M320 358H680L984 600H16Z')+p('#942842','M438 358H562L667 600H333Z')
 +many(3,i=>at(500,381+i*87,pair(oval(pearl,170+i*58,0,57+i*16,13+i*4))+votive(0,0,.92+i*.22)))
}
function broth(){
 return hearth()+actor('varkesh',332,284,1.63,false,14)+counter(523)+at(615,399,shade(rect(ink,-184,-29,368,171,70)+oval('#657177',0,-25,192,42)+oval('#df9338',0,-23,177,30)
 +many(12,i=>oval(i%2?'#799844':pearl,i*47%263-134,-20+i%3*7,12,5))+anim('ladle',line('#865134',26,'M0 -23L-218 -183')+oval('#b34a39',-201,-168,39,29))+steam(-91,-65,6)))
 +fire(599,581,.52)+shroom(168,524,.39,1)
}
function vault(){
 return rect('#22172a',0,0,1000,600)+many(40,i=>rect(i%3?'#3c2534':'#4a2d36',i%8*149-(i%16>7?99:24),Math.floor(i/8)*101,143,96,7))+floor()+oval('url(#haze)',520,512,710,560)
}
function descent(){
 return vault()+rect(dark,189,37,622,588,270)+anim('heatPulse',oval('url(#haze)',500,411,377,328))
 +many(9,i=>at(500,237+i*i*5,rect('#341d2e',-114-i*i*6,0,228+i*i*12,18+i*9)+rect('#db7234',-114-i*i*6,0,228+i*i*12,5)))
 +many(2,i=>at(i*1000,0,g(actor(i?'omuru':'corvina',96,457,1.52),i?'scale(-1 1)':'')))+motes(gold,46)
}
function vintage(){
 const bottle=i=>oval(i%3?'#273734':'#4d2031',0,0,33)+oval('#120f1c',0,0,20)
  +oval('#53807a',-3,-4,16)+oval('#251523',-3,-4,13)+oval(i%4?'#a83736':'#d89b55',-4,-5,10)
  +line('#ffdfa582',4,'M-27 4Q-28 -18 -11 -24')+line('#ffc375',2,'M-9 -8L0 -3')
 const rack=rect(wood,-145,-210,290,421)+many(12,i=>at(i%3*89-89,Math.floor(i/3)*91-143,oval('#bd7145',0,0,42)+oval(dark,0,0,38)+bottle(i)))
 return vault()+at(176,287,rack)+at(824,287,rack)+ratchet(489,306,1.41,true)+counter(522)+votive(623,528,1.48)
 +at(355,455,rect('#162727',-28,-100,56,145,21)+rect('#193333',-11,-164,22,85,6)+rect('#af3837',-15,-168,30,30,4)+rect('#e4b46e',-27,-59,54,67,5)+jewel(0,-26,.91)+line('#a4d5ba77',4,'M-18 -74V-84L-6 -99V-126'),1,9)
 +anim('heatPulse',oval('url(#haze)',470,581,638,180))
}
function mirage(){
 const crate=rect(wood,0,0,184,147,4)+many(5,i=>rect('#452332',i*35+17,6,5,131))+line('#b47045',14,'M8 9H175V138H8V9L175 138')
 return vault()+at(6,351,crate)+at(29,223,crate,.83)+at(744,321,crate,1.19)+at(500,278,anim('illusion',rect('#180f21',-170,-232,340,468,144)+oval('url(#haze)',0,149,159)+many(7,i=>at(0,i*63-182,line('#ff92528c',3,'M-151 0Q-32 -36 2 0T154 5')))))
 +actor('varkesh',227,299,1.64)+actor('corvina',893,376,1.24,true)+line('#554755',73,'M185 443L340 401L457 303')+line(brass,9,'M373 320L427 377')+anim('illusion',oval('url(#aether)',466,300,75))
}
function bird(x,y,k,flight=false,cry=false){
 const wing=cuts('#22273c','M10 -23Q-42 -110 -180 -98L-131 -71L-175 -65L-112 -42L-150 -31L-53 16L-13 22Z')+many(4,i=>line('#66728e',3,'M-35 '+(-27+i*10)+'l-68 -34'))
 return at(x,y,shade(line('#b17849',6,'M-15 17L-23 62L4 66M15 23L26 59L48 62')+p('#151328','M-104 79L-37 -2L5 -26L30 -68Q72 -93 86 -50L58 -20Q51 44 -16 43Z')
 +p('#343550','M-94 67L-23 -1L21 -13L-23 27Z')+p('#eab561','M74 -59Q113 -62 127 -41L75 -44Z')+at(77,-41,anim(cry?'beakCall':'',p('#ca884e','M-1 -5L46 0L-3 10Z')))
 +oval(gold,59,-55,9)+oval(dark,62,-55,5)+oval(pearl,64,-58,2)+(flight?anim('ravenWing',wing):'')),k)
}
function snoring(){
 return vault()+p(dark,'M360 520V145Q360 13 655 66V519Z')+many(3,i=>at(561,329,timed('snore',-i*1.14,line(brass,5,'M-92 -81Q-151 0 -87 81'))))
 +actor('varkesh',167,309,1.66)+actor('corvina',837,328,1.53,true)+at(580,274,anim('flyIn',bird(0,0,.81,true)))
}
function sight(){
 return rect('url(#midnight)',0,0,1000,600)+actor('corvina',171,336,2.38)+at(614,265,anim('orbit',runes()),1.12)
 +p('#ffdf9a','M366 267Q631 31 923 267Q631 504 366 267Z')+oval('#ae4b29',638,267,119)+oval(dark,638,267,88)+bird(629,284,.75,true)+motes(ice,34)
}
function skeleton(x,y,k,engage=false){
 const torso=pair(line(bone,13,'M0 -21L57 -2L26 9M6 17L54 33L41 49M5 51L45 64L28 81M7 83L32 96')+at(54,0,anim(engage?'burnStrike':'swayBones',line(bone,13,'M0 0L35 75L59 139')+oval(pearl,34,73,11)+many(4,i=>line(bone,4,'M59 139l'+(i*9-9)+' 26')))))
 const skull=p(bone,'M-58 -62L-43 -115L-12 -130L38 -119L56 -81L45 -38L29 -32L22 -8H-27L-32 -33L-51 -38Z')+pair(p(dark,'M10 -71L44 -83L32 -51L15 -53Z')+anim('lights',oval(flame,25,-65,7,9)))+p(dark,'M0 -58L-8 -38H7Z')+many(5,i=>rect(wood,-22+i*10,-23,4,17))
 return at(x,y,fire(0,-45,1.45)+fire(-48,98,.97)+fire(43,92,1.18)+pair(line(bone,17,'M18 127L48 194L59 276L90 283'))+anim(engage?'skullRush':'swayBones',line(bone,12,'M0 -54V123')+torso+skull+p(bone,'M-48 109L0 120L46 109L36 145H-32Z')),k)
}
function door(){
 return rect(ink,267,15,466,539,200)+rect('#a05942',288,34,424,515,190)+rect(dark,305,51,390,491,172)+many(22,i=>at(500,236,oval(brass,0,-203,6),1,180+i*8.6))
 +p('#975039','M307 479H693L896 600H104Z')+many(3,i=>line('#ff8c43',5,'M'+(291-i*56)+' '+(494+i*42)+'h'+(416+i*112)))
}
function bones(){return vault()+door()+skeleton(268,228,1.24)+skeleton(742,228,1.24)+motes(flame,79)}
function cacheGold(){
 return oval('url(#haze)',498,424,500,219)+p('url(#brassPaper)','M81 512L182 437L289 424L363 370L567 402L728 383L904 468L967 539Q506 623 81 512Z')
 +many(83,i=>at(151+i*113%740,462+i*43%84,oval(i%3?'#c3782c':'#f3c551',0,0,11+i%6*4,7)+line('#ffdd77',3,'M-8 -3H9'),1,(i%7-3)*6))
 +many(13,i=>at(196+i*157%611,455+i*37%91,timed('goldBlink',-i*.27,gleam()),.4+i%3*.24))
}
function dragon(x,y,k,awake=false,breathing=false,part=null){
 const scale='#9b2930',ember='#da4830'
 const wing=cuts('#77182c','M-54 21L-168 -147L-275 -190L-196 -125L-288 -128L-206 -72L-280 -36L-130 -10L-100 52Z')+line('#f88b43',5,'M-61 24L-166 -144L-252 -178M-171 -140L-202 -79L-247 -49')
 const head=p('#cf4b2e','M-69 -52L-88 -122L-32 -79L58 -65L84 -26L147 -9L159 27L86 42L6 42L-61 10Z')
 +p('#702036','M-53 -29L6 -23L28 11L93 27L34 54L-43 7Z')+cuts('#ffc581','M-52 -50L-102 -82L-152 -151L-91 -105L0 -66Z')+p(brass,'M-47 -23L-125 -40L-62 7L-101 25L-25 34Z')
 +p('#ff8b44','M9 -56L54 -52L81 -25L149 -6L86 -5L33 -21Z')+oval(dark,129,2,7,4)
 +anim(breathing?'lowerJaw':'',p('#672133','M34 22L147 14L160 27L106 47L48 36Z'))+many(4,i=>p(bone,'M'+(66+22*i)+' '+(20-i)+'l8 13l6 -14Z'))
 +line(dark,8,'M-3 -38L32 -16L62 -31')+(awake?anim('wakeEye',p('#ffdf49','M9 -31L31 -9L57 -24L34 -17Z')+oval('#ffbd39',34,-21,14,9)+oval(dark,35,-21,3,10)):'')
 const back=oval(scale,-104,42,158,92)+many(8,i=>at(-225+i*28,34+i%3*20,p('#732131','M-15 -12L5 -1L25 -10L4 8Z')))
 const tail=line('#802234',39,'M-208 47Q-344 134 -105 134Q-24 134 50 96')+line(ember,13,'M-208 36Q-331 128 -100 127Q-13 126 36 94')+p(brass,'M23 104L34 73L93 79L61 111Z')
 if(part==='head')return head
 if(part==='body')return back+wing+tail
 return at(x,y,shade(back+anim(awake?'drakeWing':'drakeRest',wing)+anim(breathing?'wyrmFall':'drakeRest',at(21,awake?-30:45,head,1,awake?-12:8))
 +tail),k)
}
function hoard(){return vault()+cacheGold()+dragon(562,277,1.36)+motes(gold,24)}
function current(){
 return vault()+skeleton(152,206,.81)+skeleton(843,206,.81)+at(358,122,cacheGold()+dragon(548,293,1.2),.34)
 +oval('url(#aether)',492,373,220,123)+many(12,i=>at(321+i*87%360,439-i%4*21,timed('arcaneRise',-i*.38,line(ice,4,'M0 0Q-41 -64 8 -92T-5 -188'))))
 +bird(103,467,1.97,true)
}
function talons(){
 return vault()+door()+anim('heatPulse',oval('url(#haze)',513,508,410,111))
 +at(478,381,anim('land',bird(0,0,1.86,true)))+steam(480,496,3)
}
function alarm(){
 return rect('#551525',0,0,1000,600)+many(19,i=>at(493,330,p(i%2?'#8f292b':'#ab3a24','M0 0L-52 -697L55 -694Z'),1,i*19))
 +bird(335,389,3.55,true,true)+at(779,147,anim('pop',label('KRAH!',0,0,85,pearl)),1,-9)
}
function embersFight(){
 return vault()+cacheGold()+dragon(535,213,.77,true)+skeleton(197,272,1.07,true)+skeleton(826,272,1.07,true)
 +actor('uther',42,486,1.13)+ratchet(905,521,1.13,true)+motes(flame,65)
}
function pursuitVault(){
 return vault()+door()+anim('flee',dragon(516,301,.96,true))+anim('inChase',actor('varkesh',149,401,1.55,false,18))+motes(flame,48)
}
function greatsword(){
 const steel=p('#effbfb','M55 -16H353L424 0L353 17H55Z')+p('#7394ae','M55 0H424L353 17H55Z')+line('#b9cddd',3,'M84 -6H327')
 const guard=p(brass,'M36 -12L61 -69L79 -76L63 -15L78 0L63 15L79 76L61 69L36 12Z')+jewel(56,0,.7)
 const grip=line('#452332',19,'M-63 0H50')+many(7,i=>line(brass,2,'M'+(i*15-60)+' -8l7 16'))+jewel(-70,0,.69)
 const fist=rect('#aa4132',-23,-24,51,48,9)+many(4,i=>rect('#e77346',i*11-18,-26,9,24,4))
 const gauntlet=at(-32,0,fist)+at(21,0,fist)
 const etching=many(6,i=>at(101+i*32,0,line('#45627a',2,'M-8 -3L0 5L8 -3M0 5V-6')))
 return anim('ironGrip',grip+steel+etching+guard+gauntlet+anim('edgeLight',at(73,-15,gleam(),1.7)))
}
function sleeve(side){
 return anim(side,many(2,i=>anim('link',p('#21192a','M0 -34L100 -27V27L0 34Z')+p(i?'#615563':'#47394a','M0 -29L100 -21V20L0 28Z')+p('#918082','M0 -29L100 -21L98 -14L0 -12Z')+many(3,j=>rect(j===2?brass:'#362639',16+27*j,-26,5,52))))+anim('elbow',oval('#342638',0,0,35)+jewel(0,0,1.3)))
}
function splinters(){
 return many(34,i=>at(0,0,timed('chip',i%5*.017,p(i%3?'#fff5b4':flame,'M0 -4L74 0L0 4Z')),.42+i%7*.19,i*137))
}
function duel(firestorm=false,finish=false){
 const mantle=at(233,372,anim('redCape',cuts('#912032','M0 -46L-258 -119L-208 -61L-318 -29L-261 40L-309 142L-11 110Z')+p('#d0412f','M0 -46L-260 -112L-208 -61L-138 5Z')))
 const hero=actor('varkesh',256,281,1.66,false,9)
 const foe=at(806,342,g(dragon(0,0,.92,true,firestorm),'scale(-1 1)'))
 const plume=many(8,i=>at(0,0,timed('torrent',.94+i*.075,p(['#eb3824','#ff7624','#ffb332','#ffe488'][i%4],'M0 0Q-121 -51 -238 -43L-335 -95L-308 -51L-426 -120L-411 -54L-685 -97L-573 -21L-727 28L-502 123L-416 91L-450 146L-211 58Q-114 54 0 0Z')),.99-i*.066,i*3-11))
 const breath=anim('spentFlame',at(666,310,plume))+anim('forgeGlow',oval('url(#haze)',255,286,434,540))
 const action=mantle+anim('wyrmBody',foe)+breath+sleeve('distantArm')+hero+sleeve('nearArm')+greatsword()
 const hit=anim('cutTrail',p('#fffcc8','M379 -202Q966 -155 939 429L917 369Q910 -64 379 -202Z')+line('#ffa341',4,'M539 -129Q967 -5 952 479'))+at(813,324,anim('shockStar',at(0,0,gleam(),7,9))+anim('burst',splinters()))
 const set=vault()+at(308,-35,door(),.94)+oval('url(#haze)',491,386,533,327)
 if(!firestorm)return set+mantle+hero+foe+anim('kindle',oval('url(#haze)',664,310,116))
 return anim(finish?'impactCam':'riseCam',set+action+(finish?hit:anim('whiteHeat',rect('#fff9cd',0,0,1000,600)))+motes('#ffbb55',75))
}
function lastEmbers(){
 const remains=many(17,i=>at(70+i*59,535+i*27%62,line('#a28776',9,'M-22 0H22')+oval(bone,-22,0,6,9)+oval(bone,22,0,6,9),.77,i*69))
 return vault()+at(235,0,door(),.88)+actor('varkesh',478,257,1.32,true,-13)+actor('uther',204,348,1.02,false,17)+actor('corvina',783,347,1,true,-14)+actor('omuru',75,446,.86,false,13)+ratchet(888,458,.89,true,-12)+remains+anim('dying',fire(565,540,.74))+steam(536,526,2)
}
function field(){
 return oval('url(#aether)',0,0,306,96)+many(10,i=>at(i*48-221,9+i*19%34,timed('arcaneRise',-i*.38,line(ice,4,'M0 0Q-41 -64 8 -92T-5 -188'))))
}
function stillField(){return vault()+at(315,38,door(),.91)+at(624,473,field())+actor('uther',176,322,1.67,false,13)+motes(ice,28)}
function carving(i){
 const d=['M-17 69L-12 -65L36 -13L-44 27M-41 -35L23 43','M-33 -42L10 63L31 -65M-26 20L40 -23','M-40 51L34 -64L20 50L-42 -38M4 23L-6 68'][i%3]
 return at(2,4,line('#ba7462',11,d))+line(dark,13,d)+anim('incision',line(ice,3,d))+line('#160e24',2,'M-17 19L-33 11L-42 -14M13 -11L27 21L52 39')
}
function runeAnchor(){
 return vault()+rect('#0a163680',0,0,1000,600)+many(7,i=>at(71+i*145,142+i*77%98,carving(i),.84+i*.078,i*13%21-10))
 +oval('url(#aether)',710,514,381,107)+many(5,i=>line('#a7efeb55',2,'M713 510Q'+(i*155+120)+' 450 '+(i*145+355)+' '+(i*77%98+198)))+actor('uther',196,376,1.85,false,-9)
}
function morra(){
 const scute=(x,y,k,r,color)=>at(x,y,p(color,'M-49 -27L-5 -54L47 -30L50 22L5 53L-47 32Z')
  +p('#ffd78844','M-49 -27L-5 -54L47 -30L-3 -39L-40 -20L-47 32Z')
  +line('#30262877',3,'M-32 19L-34 -17L-4 -34L34 -17L33 13L4 34Z'),k,r)
 const shell=oval('#261928',0,0,137,171)+many(24,i=>at(119*Math.sin(i*Math.PI/12),-150*Math.cos(i*Math.PI/12),
  p(i%2?'#ab713e':'#d99d57','M-15 -15L13 -13L18 15L-17 19Z'),1,i*15))
  +oval('#38292a',0,0,116,143)+many(6,i=>at(0,0,scute(0,-91,.92,3,['#785337','#8b623d','#624531'][i%3]),1,i*60))
  +scute(0,0,1.04,-3,'#997146')+line('#dfbb7a',3,'M-106 -72L-82 -53L-87 -41L-65 -28M57 89L71 73')
 const beyond=at(225,14,door(),.55)+at(504,246,field(),.29)+rect('#1914287a',0,0,1000,600)
 return vault()+beyond+anim('quietTalk',actor('omuru',223,278,1.6,false,6)+actor('corvina',767,243,1.72,true,-9)
  +oval('url(#haze)',469,437,280,213)+at(466,427,shade(shell),.95,-13))+motes(brass,12)
}
function runeRisk(){return vault()+at(896,238,carving(0),2)+actor('uther',651,289,1.57,true,-4)+actor('varkesh',189,237,1.84,false,8)+ratchet(406,421,1.38)+at(722,556,field(),.54)}
function runeShot(){
 return vault()+oval('url(#aether)',738,289,281)+at(738,289,carving(0),2.95)+anim('boltLine',line('#ffeba5',6,'M-148 414L696 292'))+at(696,292,anim('boltHit',splinters()))+at(696,292,anim('hitMark',p(dark,'M-14 -14L-5 -9L21 -19L8 4L14 18L-18 7Z')))
}
function recede(){
 return vault()+rect('#061634aa',0,0,1000,600)+at(513,207,line('#986466',6,'M-321 -207V287M333 -207V287')+carving(0)+at(-201,-4,carving(1))+at(206,4,carving(2)))
 +at(516,492,anim('withdraw',oval('url(#haze)',0,-140,915,751)+field()+many(21,i=>at(0,0,anim('inward',line(i%2?ice:gold,3,'M90 0H400')),.55+i%5*.18,i*17))))
 +actor('uther',102,370,1.23)+ratchet(880,432,1.14,true)
}
function twoFronts(){
 const battle=vault()+skeleton(206,187,.79,true)+skeleton(419,192,.74,true)+actor('uther',59,346,.92)+ratchet(182,388,.91)+actor('omuru',332,420,.82,true)+actor('corvina',466,392,.9,true)
 return battle+p('#170f20','M613 0H1000V600H490Z')+line(brass,7,'M613 0L490 600')+oval('url(#haze)',809,272,295)+at(715,297,anim('standSmoke',steam(0,0,6)))+actor('varkesh',771,314,1.65,true,12)+at(655,469,rect(brass,-52,-6,104,13)+rect(wood,-7,-75,14,68)+jewel(0,-83,.55)+p('#d8e6e5','M-12 9H12L10 139H-10Z'),1,12)+motes(flame,57)
}
function burden(carrying){
 const load=at(410,240,anim(carrying?'':'haul',at(0,0,dragon(0,0,1,false,false,'body'),1.06,17)))
 const belt=line('#321b27',36,'M397 392L584 363')+line('#965134',23,'M397 392L584 363')+jewel(524,372,1.05)
 const cord=line('#ffc36d',6,'M540 366L600 445L524 370L563 437')
 const prize=at(583,437,anim('swayPrize',at(0,0,dragon(0,0,1,false,false,'head'),.89,26)))
 return load+actor('varkesh',478,168,1.71,false,11)+belt+cord+prize
}
function trophy(){
 return vault()+at(245,3,door(),1)+oval('url(#aether)',491,312,415,355)+burden(false)+motes(gold,18)
}
function wayOut(){
 const party=actor('uther',852,295,.99)+actor('corvina',628,317,.94)+actor('omuru',462,404,.93)+ratchet(760,481,.85)+at(-187,177,burden(true),.81)
 return passage()+anim('homeward',party)+motes(brass,23)
}
function cellarCover(){return vault()+door()+oval('url(#haze)',500,252,385)+cacheGold()+dragon(667,298,1.05)+bird(183,352,1.68,true)+motes(gold,38)}
return {standoff:()=>duel(),inferno:()=>duel(true),downstroke:()=>duel(true,true),lastEmbers,stillField,runeAnchor,morra,runeRisk,runeShot,recede,trophy,wayOut,cellarCover,mantle,frost,lock,bath,easel,chaperone,keys,banquet,broth,descent,vintage,mirage,snoring,sight,bones,hoard,current,talons,alarm,embersFight,pursuitVault,twoFronts}
})()
Object.assign(sets,cellar)
// One clock for both hands, the edge and the two articulated vambraces.
function swordMotion(strike,reduced){
 const poses=strike?[[0,391,101,-177],[2200,384,93,-179],[2760,384,93,-179],[3000,408,129,-121],[3180,481,183,-51],[3320,507,292,6],[3440,507,292,6],[3680,480,454,57],[4200,469,482,62],[5400,461,488,63]]
 :[[0,423,452,11],[1350,442,413,-3],[2040,484,306,-38],[2730,432,185,-106],[3400,391,101,-177]]
 const parts=['.ironGrip',...['.nearArm','.distantArm'].flatMap(s=>[s+' .link',s+' .link:nth-child(2)',s+' .elbow'])]
 const frames=parts.map(()=>[]),duration=poses.at(-1)[0]
 for(let j=1;j<poses.length;j++){
  const prev=poses[j-1],next=poses[j],steps=Math.ceil((next[0]-prev[0])/24)
  for(let n=j===1?0:1;n<=steps;n++){
   const [time,x,y,a]=prev.map((v,k)=>v+(next[k]-v)*n/steps)
   const record=(i,transform)=>frames[i].push({offset:time/duration,transform})
   record(0,'translate('+x+'px,'+y+'px) rotate('+a+'deg)')
   for(const far of [0,1]){
    const sign=far?1:-1,base=1+3*far,r=a*Math.PI/180
    const sx=far?329:174,sy=far?362:366,hx=x+sign*27*Math.cos(r),hy=y+sign*27*Math.sin(r)
    const dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy),bend=sign*Math.sqrt(Math.max(100,166**2-d*d/4))/d
    const ex=sx+dx/2-dy*bend-(far?0:Math.min(120,Math.max(0,227-hy))),ey=sy+dy/2+dx*bend+(!far?Math.min(190,Math.max(0,(hy-160)*1.28)):0)
    const link=(x,y,u,v)=>'translate('+x+'px,'+y+'px) rotate('+Math.atan2(v-y,u-x)+'rad) scaleX('+Math.hypot(v-y,u-x)/100+')'
    record(base,link(sx,sy,ex,ey));record(base+1,link(ex,ey,hx,hy));record(base+2,'translate('+ex+'px,'+ey+'px)')
   }
  }
 }
 parts.forEach((s,i)=>{
  const el=document.querySelector('.stage '+s)
  if(reduced)el.style.transform=(strike?frames[i].find(f=>f.offset>=3320/duration):frames[i].at(-1)).transform
  else el.animate(frames[i],{duration,fill:'both'})
 })
}
