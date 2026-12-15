"""Render loopable original cues with TinySoundFont, FluidR3 GM, scipy and ffmpeg."""
import sys, subprocess, random
import numpy as np
from scipy.signal import fftconvolve
from tinysoundfont import Synth
from pathlib import Path
out=Path(__file__).parent/'Music'
R=32000
s=Synth(gain=-15,samplerate=R)
bank=s.sfload(sys.argv[1])
lute,pipe,harp,bow,bass,horn,choir,pizz,drum,kit,reed,viol,bell,low,wind,pluck=range(16)
for i,n in enumerate([24,74,46,48,42,60,52,45,47,0,70,40,8,43,73,25]):
 s.program_select(i,bank,0,n,i==kit)
chords=dict(d=[38,57,62,65,69],c=[36,55,60,64,67],b=[34,53,58,62,65],a=[33,52,57,61,64],f=[41,57,60,65,69],g=[31,55,58,62,67],e=[39,55,58,63,67],m=[33,52,57,60,64])
# Each line is a two-bar phrase. The contest tune returns in the temple in half time.
dance=[[69,72,74,77,76,74],[72,67,64,67,72,74],[70,69,65,62,65,69],[67,64,62,60,61,64]]
duet=[[65,69,72,69,67,65],[64,67,72,74,72,67],[62,65,70,69,65,62],[64,65,67,64,61,57]]
def render(name,bpm,seq,mode,level=1):
 rng=random.Random(name)
 events=[]
 unit=60/bpm
 length=round(len(seq)*4*unit*R)
 def note(i,n,t,d,v):
  at=round((t*unit+rng.uniform(-.009,.009))*R)%length
  events.extend([(at,i,n,v+rng.randint(-3,3)),(at+round(d*unit*R),i,n,0)])
 for j,x in enumerate(seq):
  q=chords[x]; root=q[0]; t=j*4
  def pulse(i,k,rhythm,d,v):
   for a in rhythm:note(i,k,t+a,d,v if a%2==0 else v-12)
  def line(i,keys,hits,v,d=.9):
   for z,(k,a) in enumerate(zip(keys,hits)):
    note(i,k,t+a,((hits[z+1] if z+1<len(hits) else 4)-a)*d,v-(z%2)*6)
  if mode in ('fair','game','pie','inn'):
   note(bass,root,t,1.3,69);note(bass,root+7,t+2,.85,57)
   for a in [0,.67,1,1.67,2,2.67,3,3.67]:
    note(lute,q[rng.choice([1,2,3])] if a%2 else root+12,t+a,.51,75 if a%1 else 84)
   pulse(kit,41,[0,2.67],.35,57);pulse(kit,54,[1,3],.24,46)
   if mode=='game':
    line(reed,[root+12,q[1],q[2],q[1]],[0,.67,1.5,3],63,.56)
    pulse(pizz,q[3],[1,1.67,3.67],.22,85)
   else:
    notes=(duet if mode=='pie' else dance)[j%4]
    line((pipe if j%8<4 else viol) if mode!='inn' else pluck,notes,[0,.67,1,2,2.67,3],54 if mode!='inn' else 70)
    if j%8>=4:note(bow,q[2],t,3.6,42)
  elif mode in ('raid','trial','hunt'):
   for k in (root,root+7):note(bow,k,t,4,62)
   pulse(drum,root,[0,1.5,2,3.5] if mode!='trial' else [0,2,2.75,3.25],.42,83)
   pulse(kit,41,[0,2.5,3.5],.33,75)
   for z,k in enumerate([0,1,2,1,0,2,3,1]):
    note(bass,q[k]-12 if k else root,t+z*.5,.34,84-z%2*13)
   if mode=='raid':
    note(choir,q[3],t,3.7,54)
    line(horn,[root+12,root+19,root+12],[0,1.5,3],70)
   elif mode=='trial':
    line(horn,[root+12,q[1],q[2],q[3]],[0,.75,1,2],74,.72)
    pulse(kit,38,[1,3,3.25,3.75],.14,51)
   else:
    line(viol,[q[4],q[3],q[2],q[3]],[0,.5,1.5,3],55,.73)
  elif mode in ('trail','gate','search'):
   pulse(pizz,root+12,[0,1.5,2.5],.4,87)
   note(low,root,t,3.7,49)
   for z,k in enumerate([1,2,3,2,4,3,2,1]):
    note(harp if mode=='search' else lute,q[k],t+z*.5,.79,62+10*(z%2))
   if mode=='gate':
    line(reed,[q[1],q[2],root+12],[.5,1,2.75],62,.48)
   if mode=='trail':
    pulse(kit,45,[0,.75,2,3.5],.2,56)
    line(wind,[q[3],q[4],q[2]],[.5,1,2.5],54)
   if mode=='search':
    note(bow,q[1],t,4,45)
    note(bell,q[2]+12,t+2,1.5,46)
  else:
   note(low,root,t,4,57)
   for k in q[1:4]:note(choir if mode in ('temple','shadow') else bow,k,t,4,40 if mode=='grief' else 49)
   if mode=='shadow':
    note(bow,root+13,t+.5,2.7,43);pulse(drum,root,[0,.5,2,2.5],.42,52)
   elif mode=='grief':
    a=duet[j//2%4][3*(j%2):3*(j%2)+3]
    line(viol,a,[0,1,2],47,.98)
    line(harp,[root+12,q[1],q[2]],[0,.5,1],61)
   else:
    line(harp,[root+12,q[1],q[2],q[3],q[4],q[2]],[0,.5,1,1.5,2,3],61)
    if mode=='temple':note(bell,q[3]+12,t+1,2,40)
    if mode=='light':line(wind,[q[3]+12,q[4]+12,q[3]+12,q[2]+12],[0,.5,1.5,2],49)
    if mode=='reveal':
     for z,k in enumerate(q[1:]):note(bell,k+12,t+.23*z,2,50 if j==0 else 34)
 s.sounds_off()
 # Wrap note releases, delays and reverb across the loop boundary.
 data=np.zeros((length+R*7,2),dtype=np.float32)
 prev=0
 for a,i,k,v in sorted(events)+[(len(data),0,0,0)]:
  if a>prev:data[prev:a]=np.frombuffer(s.generate_simple(a-prev),dtype=np.float32).reshape(-1,2)
  if v:s.noteon(i,k,v)
  else:s.noteoff(i,k)
  prev=a
 gen=np.random.default_rng(26)
 for c in range(2):
  ir=gen.normal(size=R*2)*np.exp(-np.arange(R*2)/(R*(.39 if mode in ('grief','temple','shadow','reveal') else .21)))
  ir[:850]=0
  data[:,c]+=.32*fftconvolve(data[:,c],ir/np.linalg.norm(ir))[:len(data)]
 data[:R*7]+=data[length:]
 data=data[:length]
 data=.87*np.tanh(data*.135/data.std())
 print(name,round(length/R,1),round(float(data.std()),3),round(float(abs(data).max()),3))
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-b:a','96k',str(out/(name+'.mp3'))],input=data.tobytes(),check=True)
for mode,bpm,harmony in [
 ('fair',112,'dcbadcbadcbadcba'),('game',118,'dgda'),('pie',126,'fcbafcba'),
 ('raid',128,'dedabged'),('light',82,'dfcgbfca'),('inn',92,'dcba'),
 ('temple',62,'dbfcdgba'),('shadow',70,'dedadgeb'),('trial',122,'dgba'),
 ('grief',66,'ffccbbma'),('trail',96,'dcbadgeb'),('gate',102,'dgcadgba'),
 ('hunt',136,'dgedbgea'),('search',79,'dmgadbea'),('reveal',65,'dfcbgmad')]:
 render(mode,bpm,harmony*max(1,round(bpm*30/240/len(harmony))),mode)
