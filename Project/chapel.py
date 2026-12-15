"""Quiet modal voices and glass harmonics for the temple."""
from pathlib import Path
import array, math, subprocess
rate=22050
out=array.array('f',[0])*(rate*40)
def tone(t,m,duration,level,glass=False):
    f=440*2**((m-69)/12)
    start=int(t*rate)
    for i in range(int(duration*rate)):
        s=i/rate
        a=math.tau*f*s
        if glass:
            v=(math.sin(a)+.21*math.sin(3.017*a)+.14*math.sin(a*4.12))*min(1,s*100)*(1-s/duration)**4
        else:
            a+=.12*math.sin(27*s)+.14*math.sin(5*s)
            v=(math.sin(a)+.23*math.sin(2.002*a)+.14*math.sin(3*a))*math.sin(math.pi*s/duration)**2
        out[(start+i)%len(out)]+=v*level
for j,chord in enumerate([(38,57,62,65),(36,55,60,64),(34,53,60,62),(33,52,57,61),(38,50,57,65),(41,53,57,64),(31,50,58,62),(33,52,57,64)]):
    for i,n in enumerate(chord):tone(j*5+i*.21,n,8,.27 if i==0 else .13)
    for k in range(2):tone(j*5+2+k*1.25,chord[3-k]+12,4,.075,True)
peak=max(map(abs,out))
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(rate),'-i','-','-b:a','64k',str(Path(__file__).with_suffix('.mp3'))], input=array.array('h',(round(22000*x/peak) for x in out)).tobytes(),check=True)
