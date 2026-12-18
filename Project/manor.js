// Chapter III. The same wall module is used for the search, plan and reveal.
const manor=(()=>{
const {actor,jewel,port,counter,spirit}=coast
const {shroom,votive,mug,crest}=temple
const flax=pearl,brass='#e3a65b',purple='#35233d',wood='#783e36',blue='#19324a',rust='#a13829',iron='#57546a'
const reverse=b=>g(b,'scale(-1 1)')
const pair=b=>b+reverse(b)
function ratchet(x,y,k=1,flip=false,angle=0){
 const horn=at(-37,-83,p('#342632','M-12 14Q-81 -79 -39 -109Q-21 -121 12 -90L-16 -96Q-54 -88 18 2Z')
  +many(6,i=>at(-39+Math.cos(i*.32)*26,-i*14,p(i%2?'#80635a':'#61545a','M-18 -9L-4 -14L18 -8L22 7L7 1L-14 10Z'),1-i*.045,-33+i*7))
  +p('#948676','M-53 -73Q-68 -113 -10 -105L11 -89Q-33 -109 -31 -74Z'))
 const face=p('#722633','M-51 -68L32 -85L60 -51L54 -33L69 -15L52 -10L39 18L-29 5L-71 -26Z')
  +p('#bc493d','M11 -57L46 -63L65 -17L33 -24L23 -9L0 -29Z')+p('#902a38','M-27 -34L-101 -58L-48 -10Z')
  +line(gold,5,'M-63 -29Q-68 -8 -55 -13')+oval('#42142a',24,-40,24,14)
  +anim('blink',oval('#ffb537',28,-40,12,10)+oval(ink,31,-40,4,9)+oval(pearl,32,-45,2))
  +line(ink,6,'M2 -48L38 -57')+p('#30212a','M-28 -18L11 -3L30 -17L59 -10L36 -5L46 10L19 39L-14 8Z')
  +p('#6f4a3a','M25 -3L87 -11L87 1L26 3Z')+anim('lights',oval('#fe6a2f',87,-5,5,7))
  +p('#342631','M-81 -77L-60 -129L39 -135L67 -80Z')+pair(horn)
  +p('#342530','M-119 -73Q-51 -101 111 -87L96 -66L-64 -48Z')+line('#a67a5f',6,'M-113 -77Q-36 -103 106 -86')
 const jacket=rect('#815232',-127,6,104,121,18)+oval('#af7243',-104,31,34)+many(3,i=>oval(i%2?'#ac7556':'#613535',-104,31,25-6*i))
  +p('#533636','M-93 29L-29 -12L36 8L81 62L113 219L-104 208L-71 139L-135 174Z')
  +p('#845a49','M-68 20L30 110L-28 199L-105 208L-41 114Z')+p('#302732','M-113 27L-34 -8L1 32L-55 71L-138 65Z')
  +atelier.cuts('#764635','M-89 29L-42 75L-78 147L-112 120Z')
  +line('#c39463',2,'M-105 91L-90 41L-54 74M17 37L43 72L55 52')
  +many(4,i=>at(-89+5*i,58+7*i,line('#d6ae81',1.8,'M-4 3L1 -3')))
  +line('#342530',21,'M-66 132L51 58')+many(7,i=>oval(brass,-39+13*i,115-i*8.2,1.9))+jewel(-52,124,.75)
  +p(red,'M-55 -8L23 10L55 -3L34 71L-9 29L-108 6Z')+p('#701e31','M-52 -1L22 20L46 12L27 29Z')
 return at(x,y,shade(g(jacket+at(0,0,anim('incline',face+line('#fdba65',1.5,'M-83 -91L-73 -119L4 -127M60 -11L80 -11')
 +many(4,i=>line('#51313a',2,'M'+(3+i*8)+' 16l7 10'))+at(86,-7,anim('smokeTrail',line('#c9babc8a',2,'M0 -3C20 -24 -20 -27 13 -57S-1 -88 18 -115')))),1,angle),flip?'scale(-1 1)':'')),k)
}
function target(){
 return shade(oval(brass,0,0,139)+oval('#3e453c',0,0,132)+tag('clipPath','id="omuruHead"',oval(pearl,0,0,128))+tag('g','clip-path="url(#omuruHead)"',actor('omuru',-21,54,1.24,false,5)))
}
function pursuit(){
 return atelier.spireHouse()+rect('#0a0e20a1',0,0,1000,600)+at(670,266,oval('#8e4236de',0,0,220)+many(48,i=>at(0,0,line('#efbe76',2,'M0 -210V-187'),1,i*7.5))+anim('orbit',runes()),1.16)
 +at(673,292,anim('unfold',target()),1.37)+line('#ffce8b',4,'M466 294H523M819 294H884M670 65V125M670 458V522')
 +ratchet(270,362,1.69)+at(711,503,anim('stamp',rect(rust,-173,-36,346,72)+label('LEBEND',0,15,42,pearl)),1,-6)
}
function road(){
 const route='M150 382Q359 374 281 196T550 241Q633 381 754 246L842 166'
 return desk()+at(503,309,shade(rect('#e6c187',-446,-240,892,480)+many(19,i=>rect('#9b674421',-430+i*48,-225,2,450))),1,3)
 +p('#357585','M102 424L292 391L447 442L637 361L775 358L902 234L890 553L106 513Z')
 +many(11,i=>at(123+i*69,156+i*77%202,p('#816046','M-39 9L0 -63L44 9Z')+p('#fff4ca','M-19 -25L0 -63L24 -23L4 -35L-5 -26Z'),.6+i%3*.22))
 +tag('path','class="trail" d="'+route+'" stroke="'+rust+'" fill="none" stroke-width="9" stroke-linecap="round"')
 +at(843,169,anim('pop',oval(rust,0,0,21)+oval(pearl,0,0,9)))+label('Nicodranas',744,122,31)
 +at(149,382,anim('rock',die(20)),.56,-8)
}
function tavern(){
 return desk()+rect('#30152caf',0,0,1000,600)+many(2,i=>rect('#211928',0,126+i*201,1000,15)+many(16,j=>at(j*70,125+i*201,rect(j%2?'#306263':'#713342',-17,-57,34,57,7)+rect('#968460',-6,-78,12,25)+rect('#b98552',-13,-42,27,19),.5+j%5*.1)))+actor('sailor',210,295,1.42)+ratchet(767,323,1.34,true,-4)
 +at(455,142,anim('pop',rect(pearl,-152,-77,304,154,60)+p(pearl,'M-87 55L-124 105L-50 67Z')+at(0,9,crest(),.35)))
 +counter(477)+mug(303,501,2)+mug(672,507,-4)+votive(493,520,1.72)
}
function lodging(){
 const column=x=>at(x,0,rect('#a05545',-47,-20,94,550)+rect('#e3a769',-31,0,37,500)+many(2,i=>rect('#f4c27c',-64,45+i*396,128,38)))
 return port()+pairOfCurtains()+column(111)+column(889)+actor('lorenzo',503,280,1.42)
 +actor('corvina',153,370,1.24)+actor('varkesh',815,341,1.42,true)+counter(526)+mug(568,534,-3)
}
function pairOfCurtains(){
 const curtain=p('#82304b','M0 0H500Q236 136 89 307L136 600H0Z')+p('#592239','M0 0H230L46 313L67 600H0Z')+line(brass,9,'M91 307Q276 92 491 0')
 return at(500,0,pair(at(-500,0,curtain)))
}
function infiltration(){
 return port()+pairOfCurtains()+actor('omuru',187,336,1.31,false,-4)+actor('varkesh',803,289,1.46,true,8)
 +at(483,381,anim('slipIn',ratchet(0,0,1.16)))+counter(550)
}
function box(){
 return rect('#422733',-156,-86,312,192,9)+rect('#b66a34',-142,-66,284,156)+p('#7d3b31','M-142 -32H142V85H-142Z')+rect(brass,-160,-30,320,18)+pair(rect('#f7cb75',96,-88,23,192))+jewel(0,0,1.7)
}
function job(){
 return desk()+at(324,283,shade(rect(pearl,-220,-224,440,448)+label('I',0,-146,44)+at(0,2,box(),1.01)+many(4,i=>rect('#c4a06b',-141,142+14*i,265-i*22,5))),1,-7)
 +at(721,311,anim('unfold',shade(rect('#f7d097',-181,-213,362,426)+label('II',0,-148,40)+rect(wood,-108,-16,216,119)+p(purple,'M-144 -12L0 -124L144 -12Z')+rect(blue,-24,33,48,70)+pair(rect(flax,58,12,29,44))+label('?',0,171,45))),1,7)
}
function guard(x,y,k){
 return at(x,y,shade(p('#32516a','M-99 223L-81 19L-37 -13L47 4L76 211Z')+p('#999998','M-66 -7L-46 -86L0 -115L56 -76L61 5L11 28Z')+rect(blue,-47,-54,97,26)+line(brass,8,'M-56 -69L0 -86L50 -67M0 -84L7 -1')+jewel(2,67,1.26)),k)
}
function gate(){
 return rect('#a86946',0,0,1000,600)+many(22,i=>rect('#d19a6c',i%5*234-125+i%2*52,Math.floor(i/5)*141,223,135,8))
 +rect('#462539',235,42,530,820,265)+many(9,i=>rect(wood,282+50*i,262,42,371))+pairOfRings()+guard(250,281,1.49)+guard(732,281,1.49)+ratchet(87,421,.97)+actor('varkesh',925,394,1.24,true)
}
function pairOfRings(){return at(500,371,pair(at(53,0,jewel(0,0,1.6)+oval(gold,0,26,22)+oval(wood,0,26,14))))}
function windowWay(){
 return port()+actor('varkesh',316,307,1.4)+anim('peep',actor('omuru',633,364,1.38,true))
 +at(500,0,pair(rect('#241d32',311,0,204,630)+rect(wood,295,0,34,600)+anim('shutter',rect('#432533',0,0,300,600)+many(9,i=>rect('#7f4442',12,i*59+22,271,48,6))+rect(brass,240,0,13,600))))
 +rect('#352238',0,0,1000,72)+counter(504)
}
function passage(){
 return rect('url(#midnight)',0,0,1000,600)+many(6,i=>at(500,290,pair(p(i%2?'#584052':'#30283e','M-609 -371L-377 -235V224L-600 396Z')+rect('#b17859',-439,-305,21,603)+at(-400,20,anim('lights',votive(0,0,1.3))))+p(i%2?'#643044':'#452439','M-235 222H235L399 375H-399Z'),Math.pow(.68,i)))+atelier.rose(500,244,.32)+anim('windowGlow',p('url(#coldRay)','M455 250L525 232L333 600H92Z'))
}
function corridor(){
 return passage()+anim('wraith',spirit(357,255,1.7,true)+spirit(737,169,.98))+actor('uther',126,429,1.34)+actor('corvina',843,457,1.21,true,-11)
}
function hawk(x,y,k){
 const wing=p('#332438','M0 -3L-93 -71L-226 -108L-184 -72L-201 -72L-157 -29L-176 -24L-105 9L-126 22L-34 38Z')+p('#85465b','M-196 -91L-36 19L-65 -32Z')+line(brass,6,'M-151 -67L-65 -13')
 return at(x,y,shade(pair(anim('beatWing',wing))+p(blue,'M-36 27L-35 -43L0 -66L42 -38L31 30L0 96Z')+pair(p(mint,'M-39 -29L-5 -21L-15 -11Z'))+p(gold,'M-14 -7L0 -21L20 -3L4 25Z')),k,-12)
}
function swoop(){return passage()+anim('swoop',hawk(241,147,.68)+hawk(727,380,1.06)+hawk(368,333,1.32))}
function panel(){
 return rect('url(#wallPaper)',0,0,300,600)+many(3,i=>rect('#985342',9+i*96,0,87,600)+atelier.cuts('#583340','M'+(16+i*96)+' 0h74v600h-74Z')+at(53+i*96,283,line('#a26651',2,'M0 -108L27 -73V65L0 105L-27 65V-73Z')+p('#b97e50','M0 -59L8 0L0 59L-8 0Z')))
 +many(2,i=>rect('#3d2430',0,106+i*315,300,41)+rect(iron,0,109+i*315,300,26)+many(5,j=>oval(brass,j*63+24,122+i*315,5)))
}
function wall(){return rect('#1a1725',0,0,1000,600)+many(5,i=>at(i*300-115,0,panel()))}
function bureau(){
 return shade(rect('#582b28',-227,-219,454,439,13)+rect(brass,-221,-216,442,429,8)+rect('#753833',-215,-210,430,418)
 +many(3,i=>at(0,i*49-170,rect('#341f2d',-188,-22,376,45,5)+many(4,j=>rect('#91513b',j*94-183,-17,84,33,3)+oval(gold,j*94-141,0,5))))
 +p('#ce8852','M-199 -43H199L249 35H-249Z')+rect('#502638',-250,35,500,18)+many(2,i=>at(0,93+i*66,rect('#372431',-205,-30,410,62)+(rect('#a65a42',-199,-26,398,53)+pair(oval(gold,122,1,16,8))))))
}
function wisp(x,y,k,tilt){
 const wings=pair(p('#674664','M16 9L55 -25L99 -33L78 15L55 7L42 30Z')+p('#bb8ba8','M29 5L54 -23L96 -32L57 -10Z'))
 const face=p('#363048','M-44 -52L-10 -31L10 -31L44 -52L29 0L0 29L-29 0Z')+pair(p('#ffdb85','M5 0L27 -13L17 2Z'))
 return at(x,y,anim('hovering',shade(wings+p('#9c739e','M-25 12L27 12L9 40L26 53L-16 76L5 52L-19 42Z')+face)),k,tilt)
}
function chamber(){
 return wall()+wisp(389,208,1.34,-9)+wisp(601,333,1.06,16)+actor('corvina',147,354,1.44)+ratchet(883,395,1.25,true)
}
function search(){
 return wall()+actor('varkesh',375,299,1.7)+actor('omuru',690,376,1.48,true)+at(665,112,anim('pop',label('?',0,25,95,pearl)))+votive(152,496,1.42)+counter(550)
}
function plan(){
 const border='M-316 -151H316V151H-316Z'
 const room=rect('#f6d69d',-392,-232,784,464)+many(16,i=>rect('#b5866244',-360+i*47,-219,2,438))+many(10,i=>rect('#b5866244',-375,-214+i*47,749,2))+line(wood,11,border)+p(wood,'M-40 144H40V166H-40Z')
 return desk()+at(499,302,shade(room+anim('missingSpace',rect('#b33b3555',133,-145,175,290)+many(7,i=>line('#9f3a38',3,'M140 '+(i*38-103)+'l151 -36')))
 +anim('shortWall',rect('#253b43',126,-151,12,302))+at(219,27,anim('lateQuestion',label('?',0,0,89,wine)))),1,-5)
}
const wine='#77213b'
function mechanism(){
 const wheel=oval(iron,0,0,58)+oval('#302337',0,0,43)+many(10,i=>at(0,0,rect(iron,-9,-66,18,16)+rect(brass,-4,-48,8,48),1,i*36))+oval(brass,0,0,17)+oval(wood,0,0,7)
 return rect('#301b29',0,-15,98,630)+rect('#a35c44',3,-15,36,630)
 +many(12,i=>rect('#5a3840',44,i*51,48,46))
 +rect(iron,99,15,17,575)+rect(brass,113,34,6,527)
 +many(2,i=>at(0,110+i*375,rect(iron,0,-12,162,28)+many(4,j=>oval(brass,15+34*j,2,6))))
 +line(iron,14,'M107 74L157 221L108 338L151 484')+at(129,296,wheel)+at(152,205,wheel,.53,18)
}
function brace(open){
 const hand=rect('#b64c3c',-51,-33,54,76,15)+many(4,i=>rect('#c45b44',-14-i*11,-73+(i%3)*8,10,57,6))
 const v=actor('varkesh',274,308,1.81,false,14)+line('#584750',85,'M259 458L338 421L510 319')+line(brass,9,'M389 337L437 400M422 308L465 368')+at(542,296,hand)
 const room=wall()+rect('#0f1022',544,0,456,600)+many(12,i=>rect('#252033',546+(i%3)*169,Math.floor(i/3)*153,165,148,5))
 const debris=many(25,i=>at(544+(i%4)*19,22+i*73%565,anim('splinter',p(i%2?brass:iron,'M-6 14L-5 -30L9 -13Z')),1,i*77))
 const surface=at(544,0,panel()+at(300,0,panel()))
 return (open?room+anim('giveWay',at(544,0,mechanism()))+anim('cutaway',surface):wall()+anim('tremble',surface))+anim(open?'followPanel':'push',v)+(open?debris:'')
}
function gap(){
 const view=rect('#181427',0,0,1000,600)+p('#382336','M270 416H730L946 600H54Z')
 +p('#edb56226','M384 0H531L773 550H307Z')+at(510,312,bureau(),.89)
 +many(32,i=>at(275+37*i%436,60+i*211%497,anim('mote',oval('#f6d893',0,0,1+i%3))))
 return anim('focusRoom',view)+at(-85,0,panel())+at(771,-18,mechanism(),1.1,4)
 +many(10,i=>at(i*153%910,579-i%3*17,p(i%2?wood:iron,'M-43 5L-10 -12L37 5Z'),.6+i%3*.25,i%2?9:-6))
}
function coffer(){
 const front=rect('#371e28',-353,-124,706,248,8)+rect(brass,-344,-116,688,232,6)
  +atelier.cuts('#854632','M-338 -110H338V110H-338Z')+pair(oval(brass,222,0,38,19)+oval(wood,222,0,25,11))+jewel(0,0,1.3)
 return wall()+at(500,145,bureau(),1.77)+rect('#1c101e',148,189,704,250)
  +oval('url(#haze)',500,297,355,263)+at(500,306,shade(box()),1.08)
  +at(500,310,anim('revealDrawer',shade(front)))+at(500,307,anim('sealLight',gleam()),.53)
}
function departure(){
 const group=actor('uther',108,321,.96)+ratchet(246,354,1.05)+actor('varkesh',435,326,1.38)
  +actor('corvina',764,359,1.01)+actor('omuru',559,414,.93)
 return wall()+at(101,285,bureau(),.56)+rect('#101322',795,0,205,600)
  +p('url(#coldRay)','M812 0H990L768 600H478Z')+at(966,0,mechanism(),.95)
  +anim('returnParty',group)+counter(551)+many(9,i=>at(48+i*117,572-i%3*13,p(i%2?wood:iron,'M-40 7L-10 -12L36 5Z'),.8,i*17))
}
return {wall,passage,coffer,departure,ratchet,pursuit,road,tavern,lodgingManor:lodging,infiltration,job,gate,windowWay,corridor,swoop,chamber,search,plan,pressWall:()=>brace(false),breakWall:()=>brace(true),gap}
})()
Object.assign(sets,manor)
