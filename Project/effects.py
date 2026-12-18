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
# Wind-up, a held breath, blade, impact and the vault's long metallic echo.
a=[]
for j in range(rate*6):
 t=j/rate-3.32
 x=rng.uniform(-1,1)
 mid=.86*mid+.14*x
 slow=.98*slow+.02*x
 v=(slow*3+.07*sin(277*t))*max(0,min(1,-1.3-t))*min(1,j/2200)
 if -.47<t<0:
  v+=(mid*1.6+.11*sin(1800*t+1400*t*t))*(1+t/.47)**2
 for delay,gain in [(0,1),(.12,.21),(.28,.11),(.47,.055)]:
  u=t-delay
  if u>=0:
   v+=gain*((1.4*sin(319*u+12*(1-math.exp(-45*u)))+.6*sin(601*u))*math.exp(-u*5.2)
     +(mid*3+.56*x)*math.exp(-u*19)+sum(.11*sin(math.tau*f*u) for f in (874,879,1326,1844))*math.exp(-u*2.7))
 a.append(v)
save('strike',a)
# A sharp ricochet with a fading stone-room reflection.
a=[]
for j in range(rate*2):
 t=j/rate
 x=rng.uniform(-1,1)
 v=0
 for delay,gain in [(0,1),(.12,.32),(.24,.17),(.41,.1)]:
  u=t-delay
  if u>=0:
   v+=gain*((x+sin(945*u))*math.exp(-57*u)+.13*(sin(8153*u)+sin(9941*u))*math.exp(-4*u))
 a.append(v)
save('ricochet',a)
