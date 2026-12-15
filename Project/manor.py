"""A plucked ostinato and the door's hinge, splitting timber and final thud."""
import array, math, random, subprocess
from pathlib import Path
rate=22050
data=array.array('f',[0])*(rate*36)
def save(file):
    peak=max(map(abs,data))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(rate),'-i','-','-b:a','64k',str(Path(__file__).with_name(file))],input=array.array('h',(round(27500*t/peak) for t in data)).tobytes(),check=True)
def tone(t,m,duration,level,pluck=True):
    w=math.tau*440*2**((m-69)/12)
    start=round(t*rate)
    for i in range(round(duration*rate)):
        s=i/rate
        a=w*s
        env=min(1,s*75)*(1-s/duration)**3 if pluck else math.sin(math.pi*s/duration)**2
        data[(start+i)%len(data)]+=level*env*(math.sin(a)+.21*math.sin(2.003*a)+.14*math.sin(3.001*a))
for j,ch in enumerate([(38,57,62,65),(41,56,60,65),(36,55,60,64),(33,52,58,61),(38,57,62,65),(34,53,60,62),(31,53,58,62),(33,52,57,61)]):
    t=j*4.5
    tone(t,ch[0],5.9,.37,False)
    tone(t+.45,ch[2],4,.085,False)
    for index,key in enumerate((0,2,1,2,3,2,1,2)):
        tone(t+index*.5625,ch[key],1.65,.18 if index%2==0 else .09)
    tone(t+1.6875,ch[1]+12,3,.077)
save('manor.mp3')
rng=random.Random(18)
data=array.array('f',[0])*(rate*4)
phase=0
for i in range(len(data)):
    t=i/rate
    phase+=math.tau/rate*(318+62*math.sin(t*5)+23*math.sin(t*16)+rng.uniform(-8,8))
    data[i]=.15*max(0,math.sin(t*1.35))**2*(1+.33*math.sin(t*31))*(math.sin(phase)+.36*math.sin(2.86*phase)+.1*math.sin(5.11*phase))
for start,vol,duration in [(0,.45,.53),(.47,.35,.19),(1.2,.52,.2),(1.34,.66,.2),(1.86,.8,.41),(2.09,.9,.27),(2.45,1.4,1.4)]:
    low=0
    for i in range(int(duration*rate)):
        s=i/rate
        low=.86*low+.14*rng.uniform(-1,1)
        data[int(start*rate)+i]+=vol*(low+.43*math.sin(s*(444-120*s)))*(1-s/duration)**4
save('hinge.mp3')
