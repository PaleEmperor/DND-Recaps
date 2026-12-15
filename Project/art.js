const ink='#152636', pearl='#ffefce',coal='#2c2025',gold='#fdc15f',red='#c64230',sky='#81bac3',peach='#ffc79a'
const tag=(name,a,b='')=>'<'+name+' '+a+'>'+b+'</'+name+'>'
const g=(content,tf='',cl='')=>tag('g','transform="'+tf+'" class="'+cl+'"',content)
const at=(x,y,b,scale=1,r=0,cl='')=>g(b,'translate('+x+' '+y+') rotate('+r+') scale('+scale+')',cl)
const anim=(c,b)=>g(b,'',c)
const p=(fill,d)=>tag('path','fill="'+fill+'" d="'+d+'"')
const line=(color,w,d)=>tag('path','stroke="'+color+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" d="'+d+'"')
const rect=(c,x,y,w,h,r=0)=>tag('rect','x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"')
const oval=(c,x,y,r,s=r)=>tag('ellipse','fill="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'"')
const label=(s,x,y,size,c=ink)=>tag('text','font-size="'+size+'" fill="'+c+'" text-anchor="middle" x="'+x+'" y="'+y+'" font-family="DejaVu Sans,sans-serif" font-weight="bold"',s)
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const shade=(b)=>anim('shadow',b)
const heart=(c=red)=>p(c,'M0 25 L-22 2 L-22 -10 L-14 -18 L-6 -17 L0 -10 L7 -18 L18 -16 L23 -7 L21 3Z')+p('#ffffff36','M0 25L0 -10L7 -18L18 -16L23 -7L21 3Z')
const gleam=()=>p(pearl,'M0 -20L4 -4L13 0L4 4L0 20L-4 4L-13 0L-4 -4Z')
function tree(x,y,k,c='#123640'){
 return at(x,y,shade(p(c,'M0 -210L46 -114L30 -119L66 -44L43 -54L79 0L-75 0L-43 -60L-63 -51L-28 -126L-43 -119Z')+p('#ffffff17','M0 -210L0 0L-75 0L-43 -60L-63 -51L-28 -126L-43 -119Z')),k)
}
function ground(c,y,seed=1){
 return shade(p(c,'M-70 '+y+many(40,i=>'L'+(i*30-60)+' '+(y+Math.sin(i*.22+seed)*28+Math.sin(i*18)*3))+'V680H-70Z'))
}
function dungeon(){
 return rect('#191b30',0,0,1000,600)+many(42,i=>rect(i%3?'#39334e':'#453b56',i%7*173-130+Math.floor(i/7)%2*86,Math.floor(i/7)*104,167,98,8))+at(500,316,shade(rect(ink,-163,-254,326,510,152)+many(4,i=>rect('#634d72',-109+i*68,-201,18,417))+anim('lights',label('✧',0,47,146,mint))))+many(2,i=>at(226+i*548,-17,anim('swing',many(5,j=>rect(gold,-25,j*65,50,86,24)+rect(ink,-13,j*65+12,26,62,12))+oval('#b77840',0,414,111)+oval(ink,0,414,82)+oval('#493647',0,414,66)+rect(gold,-31,477,62,50,5)),1,i?-8:8))
}
function world(){
 const castle=rect('#172437',-147,-97,294,173)+many(5,i=>at(i*75-150,0,rect('#1a2339',-38,-196,76,254)+p('#562f49','M-52 -195L0 -319L52 -195Z')+anim('lights',many(3,j=>rect(gold,-6,-164+j*51,12,24,5))),i===2?1.24:i%2?.63:.94))
 return rect('#392e51',0,0,1000,600)+anim('sun',oval('#f7b478',650,169,131))+anim('cloud',ground('#79516a',284))+at(472,410,shade(castle),.94)+ground('#142739',442)+p('#955765','M482 417Q220 506 583 600H800Q313 501 482 417Z')+many(10,i=>tree(i<5?i*56:515+i*50,572,1.68+i%3*.72,'#0b192c'))
}
function tower(){
 const half=p('#782338','M0 144L-92 85L-106 9L-173 -73L-81 -45L-62 -99L0 -120Z')+p('#bb4533','M0 118L-68 80L-95 -24L-62 -97L0 -86Z')+p('#ef7842','M-106 -17L-142 -53L-91 -36ZM-77 10L-17 23L-71 54Z')+p('#301f33','M-91 -55L-12 -21L-9 5L-71 -20Z')+anim('blink',p('#ffdf59','M-65 -13L-23 0L-35 9L-55 5Z'))+p(pearl,'M-66 78L-57 43L-39 79Z')+many(7,i=>at(-100-i*3,45+i*20,rect(i===5?gold:ink,-19,-13,38,26,9),1,i%2?25:-25))
 const mask=many(2,i=>g(half,i?'scale(-1 1)':''))+p('#271e31','M-98 -71L-64 -139L-16 -169L62 -147L100 -77L0 -104Z')+p('#db6135','M0 -18L-21 41L18 41Z')+line(ink,6,'M-39 74H39')+line(gold,5,'M0 -111V-50L-16 -69L0 -88L16 -69L0 -50')
 return rect('#171e30',0,0,1000,600)+many(2,i=>at(98+804*i,0,p('#862f31','M-61 0H61V511L0 441L-61 511Z')+line(gold,5,'M0 80V366M-37 135L37 209L-37 283L37 357')))+at(500,295,anim('thought',shade(oval('#986039',0,0,269)+oval(gold,0,0,258)+oval('#492a36',0,0,247)+anim('orbit',many(32,i=>at(0,0,line(i%2?pearl:gold,5,'M-10 -233L0 -212L10 -233M0 -212V-239'),1,i*11.25)))+oval('#ae6537',0,0,207)+oval('#29223a',0,0,199)+mask)))
}
function die(number){
 const dice=p('#8e2738','M0 -154L135 -78L121 85L0 156L-124 78L-136 -70Z')+p('#e5513a','M0 -154L82 -46L-79 -46ZM-124 78L-79 -46L0 93ZM0 93L82 -46L121 85Z')+p('#ae302e','M-79 -46L82 -46L0 93Z')+line(gold,4,'M0 -154L135 -78L121 85L0 156L-124 78L-136 -70ZM0 -154L82 -46L0 93L-79 -46ZM-136 -70L-79 -46H82L135 -78M-79 -46L-124 78L0 93L121 85L82 -46M0 93V156')+label(number,0,15,51,pearl)
 return dice
}
const mint='#97e3c9'
function desk(){
 return rect('#462331',0,0,1000,600)+many(8,i=>at(0,i*80,rect(i%2?'#633035':'#783933',0,0,1000,77)+many(5,j=>line('#2a142455',2,'M'+((j*193+i*59)%790)+' '+(9+j*14)+'q97 -9 253 2'))))
}
const starfield=()=>many(42,i=>at(i*173%1000,i*109%470,anim('lights',gleam()),.1+i%4*.09))
const runes=()=>many(24,i=>at(0,0,line(i%2?pearl:gold,4,'M-9 -215L0 -233L9 -215M0 -212V-239'),1,i*15))
function seal(){
 return shade(oval('#912331',0,0,78)+oval('#d34d37',0,-2,67)+oval('#892433',0,0,55)+at(0,0,gleam(),2))
}
function candle(x,y){
 return at(x,y,oval('#2a1424',0,0,74,28)+oval('#d48a43',0,-6,72,25)+rect(pearl,-37,-113,74,105,6)+oval('#ffe3a2',0,-109,37,11)+line(ink,5,'M0 -111v-26')+at(0,-131,anim('flame',oval('#ffbb3526',0,0,131)+oval('#ffc64d',0,-18,17,40)+oval(pearl,0,-12,9,21))))
}
function codex(){
 const leaf=p('#d5a261','M0 0L-341 -52L-411 87L0 178Z')+p(pearl,'M0 0L-341 -52L-411 67L0 154Z')+many(5,i=>line('#b67242',2,'M-7 '+(154+i*5)+'l-389 -86'))
 const city=many(5,i=>at((i-2)*72,1,rect('#28223b',-42,-145,84,180)+p('#953749','M-54 -143L0 -265L54 -143Z')+rect('#413150',-42,-142,34,170)+many(3,j=>anim('lights',rect(gold,-8,-116+j*46,15,28,8)))+line('#261b33',4,'M0 -250V-300')+anim('swing',p('#d36949','M0 -300L68 -285L0 -270Z')),[.57,.79,1.14,.91,.59][i]))
 return rect('#151930',0,0,1000,600)+starfield()+at(500,266,anim('orbit',runes()),1.08)+oval('#db855a',500,263,201)+oval('#f5b566',500,255,190)
 +ground('#55334a',290)+ground('#30263e',348)+many(8,i=>tree(i<4?i*74:478+i*75,491,1.24+i%3*.45,'#0e1929'))
 +at(500,376,shade(p('#992f3b','M-352 -46L0 13L352 -46L430 100L0 205L-430 100Z')+leaf+g(leaf,'scale(-1 1)')+p(red,'M-13 139L-20 240L8 216L39 235L12 139Z')))
 +at(500,365,anim('unfold',shade(city)+groundMini()+many(7,i=>tree(-220+i*70,66,.31+(i%3)*.1))))
 +at(499,515,anim('pop',seal()),.59)
}
function groundMini(){return p('#235356','M-255 21L-168 -12L-70 5L23 -14L253 28L0 91Z')+p('#df8246','M0 4Q103 28 -33 81L37 81Q116 23 0 4Z')}
function contract(){
 return desk()+at(477,291,shade(rect('#d19857',-224,-230,448,470)+rect(pearl,-220,-234,440,465)+label('✦',0,-141,58,'#8e2c32')+many(6,i=>line('#583340',5,'M-151 '+(i*32-91)+'q44 -10 88 1t99 -2t107 2'))+label('50',-80,162,69)),1,-6)+at(589,443,anim('pop',seal()),1.2)+candle(837,306)+many(7,i=>at(80+(i*61)%208,431+(i*47)%150,shade(oval('#a85e38',0,0,31)+oval(gold,0,-4,28)+at(0,-3,gleam(),.88))))
}
function belfry(){
 return world()+rect('#12192b',0,0,1000,55)+many(2,i=>g(p('#1d1930','M0 0H531Q166 43 159 335V610H0Z')+many(7,j=>rect('#45334a',-3,73*j,135,69,6)),i?'translate(1000 0) scale(-1 1)':''))+rect('#251625',0,519,1000,81)
 +rect('#503039',101,82,798,45)+at(500,122,anim('swing',line('#1d1b2b',19,'M0 0V47Q-61 111 5 113Q49 112 39 69')))+many(4,i=>at(210+i*19,67,line('#b79b7f',9,'M0 0v75')))
}
function bell(){
 const brass=p('#a36036','M-206 158Q-143 97 -132 -44Q-118 -164 0 -162Q118 -164 132 -44Q143 97 206 158Z')+p('#ffc56a','M-206 158Q-143 97 -132 -44Q-118 -164 0 -162Q-67 -112 -64 154Z')+p('#ea934c','M-64 154L-22 -160Q67 -142 77 156Z')+rect(gold,-142,-51,284,15)+rect(gold,-166,90,332,17)+oval(gold,0,158,208,37)+oval('#442339',0,159,187,26)+at(0,21,gleam(),2.45)
 return rect('#161329',0,0,1000,600)+starfield()+at(500,320,anim('orbit',runes()),1.35)+many(2,i=>at(500,331,anim(i?'wave late':'wave',oval('#e770361e',0,0,243)+tag('circle','r="242" stroke="#fdc15f" stroke-width="4" fill="none"'))))
 +at(500,67,anim('toll',rect('#a5623f',-12,-116,24,239)+at(0,227,shade(brass)+anim('clapper',line('#482834',15,'M0 154V210')+oval('#bc6b40',0,210,29)))))+rect('#391e32',0,18,1000,50)
}
function roll(value){
 return desk()+at(500,300,oval('#1b1b31',0,0,278)+oval('#413451',0,0,257)+anim('orbit',runes())+anim('tumble',shade(die(value))),1.06)+candle(130,364)
}
function portrait(name){
 const portrait=book.portraits[name]
 return rect('#172239',0,0,1000,600)+starfield()+at(500,300,anim('orbit',runes()),1.18)+oval(gold,500,300,239)+oval(ink,500,300,229)
 +tag('clipPath','id="face"',oval(pearl,500,300,222))
 +tag('image','href="'+portrait+'" x="278" y="78" width="444" height="444" preserveAspectRatio="xMidYMid slice" clip-path="url(#face)"')
}
const sets={codex,castle:world,contract,belfry,dungeon,bell,roll,varkesh:tower,portrait}
