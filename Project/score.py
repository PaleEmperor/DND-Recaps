"""Render a looping original miniature with plucked strings, bowed bass and bells."""
import math, array, subprocess
rate=22050
data=array.array('f',[0])*(rate*48)
def voice(t,n,length,volume,pluck=True,bell=False):
    w=math.tau*440*2**((n-69)/12)
    for i in range(int(rate*length)):
        s=i/rate
        phase=w*s
        env=min(1,s*(120 if pluck else .8))*(1-s/length)**(3 if pluck else 1)
        v=math.sin(phase)+.35*math.sin(phase*(2.72 if bell else 2.003))+.17*math.sin(phase*3.01)
        data[(int(rate*t)+i)%len(data)]+=v*volume*env
def render(file):
    samples=array.array('h',(round(29000*v/maxv) for v in data))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(rate),'-i','-','-b:a','64k',file],input=samples.tobytes(),check=True)
for j,chord in enumerate([(38,57,62,65),(34,53,60,62),(41,57,60,65),(36,55,60,64),(38,57,62,69),(34,53,62,65),(31,55,58,62),(33,52,57,61)]):
    voice(j*6,chord[0],8,.27,False)
    voice(j*6,chord[1],7,.1,False)
    for k,i in enumerate((1,2,3,2,1,3)):
        voice(j*6+[0,.75,1.5,2.25,3.75,4.5][k],chord[i]+(12 if k==5 else 0),3,.14)
maxv=max(map(abs,data))
render('score.mp3')
data=array.array('f',[0])*(rate*5)
for n in [38,50,57,62]: voice(0,n,5,.3,True,True)
maxv=max(map(abs,data))
render('bell.mp3')
