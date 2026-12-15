"""Generate a lilting instrumental for the fair, with a matching minor-key transition."""
import math, array, subprocess
from pathlib import Path
rate=22050
data=array.array('f',[0])*(rate*32)
def note(t,midi,length,gain,wind=False):
    w=math.tau*440*2**((midi-69)/12)
    start=round(t*rate)
    for i in range(round(length*rate)):
        s=i/rate
        phase=w*s
        if wind:
            phase+=.066*math.sin(31*s)
            env=min(1,s*16,(length-s)*6)*.8
            v=math.sin(phase)+.12*math.sin(2*phase)
        else:
            env=min(1,s*130)*(1-s/length)**2.4
            v=math.sin(phase)+.4*math.sin(phase*2.002)+.22*math.sin(3*phase)+.1*math.sin(4.01*phase)
        data[(start+i)%len(data)]+=gain*v*env
chords=[(38,57,62,65),(36,55,60,64),(34,53,58,62),(36,55,60,64),(38,57,62,65),(41,57,60,65),(36,55,60,64),(33,52,57,61)]
tune=[[69,72,74,76,77,76],[74,72,67],[65,69,70,72],[67,64,62],[69,72,74,77],[81,79,77],[76,74,72,67],[69,73]]
for bar in range(16):
 t=bar*2
 ch=chords[bar%8]
 for j,v in enumerate([0,2,3,1,3,2]):
    note(t+j/3,ch[v],1.3 if v else 1.8,.12 if v else .25)
 for j,v in enumerate(tune[bar%8]):
    note(t+[0,1/3,2/3,1,4/3,5/3][j],v if bar<8 else v-12,.39 if j<len(tune[bar%8])-1 else 2-j/3,.098,True)
for i in range(len(data)-3900):data[i+3900]+=.16*data[i]
peak=max(map(abs,data))
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(rate),'-i','-','-b:a','64k',str(Path(__file__).with_name('fair.mp3'))],input=array.array('h',(round(24500*v/peak) for v in data)).tobytes(),check=True)
