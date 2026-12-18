"""Small diegetic sounds for the house and the vault."""
import math, array, wave, random
from pathlib import Path
rate=24000
sin=math.sin
rng=random.Random(44)
def save(name,samples):
 peak=max(map(abs,samples))
 with wave.open(str(Path(__file__).with_name(name+'.wav')),'wb') as f:
  f.setparams((1,2,rate,0,'NONE',''))
  f.writeframes(array.array('h',(round(x*26500/peak) for x in samples)).tobytes())
a=[0.]*(rate*7)
for n,key in enumerate([50,57,62,65,69,67,65,62,57,62]):
 start=int(n*.39*rate)
 for j in range(rate*3):
  t=j/rate
  v=t*math.tau*440*2**((key-69)/12)
  a[start+j]+=min(1,t*180)*math.exp(-t*2.35)*(sin(v)+.42*sin(2.003*v)+.24*sin(3.008*v)+.12*sin(5.017*v))
save('piano',a)
for call in [True,False]:
 a=[]
 phase=slow=mid=0
 for j in range(int(rate*(.87 if call else 3.4))):
  t=j/rate
  x=rng.uniform(-1,1)
  mid=.82*mid+.18*x
  slow=.979*slow+.021*x
  if call:
   phase+=math.tau*(370+171*sin(t*4.8)+31*sin(t*115)+180*mid)/rate
   v=(sin(phase)+.54*sin(2.03*phase)+.27*sin(3.1*phase)+mid*2)*(.73+.24*sin(t*141))*min(1,t*45)*max(0,1-t/.87)
  else:
   v=(slow*6+mid*.9+x*.09+.18*sin(460*t-32*t*t))*min(1,t*3.1)*(1-t/3.4)**1.5
  a.append(v)
 save('caw' if call else 'breath',a)
# The existing breath begins 950 ms after the page opens.
for j in range(len(a)):
 t=j/rate-1.97
 a[j]*=max(0,min(1,1-t*6))
 if -.18<t<0:
  a[j]+=.43*rng.uniform(-1,1)*(1+t/.18)**2
 if t>=0:
  a[j]+=(.54*sin(2*math.pi*1234*t)+.33*sin(2*math.pi*1788*t))*math.exp(-t*5)+1.2*sin(571*t)*math.exp(-t*19)
save('breath',a)
