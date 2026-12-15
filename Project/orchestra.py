"""Render loopable original cues with TinySoundFont, FluidR3 GM, scipy and ffmpeg."""
import sys, subprocess, random
import numpy as np
from scipy.signal import fftconvolve
from tinysoundfont import Synth
from pathlib import Path
out=Path(__file__).parent/'Suite'
R=24000
s=Synth(gain=-15,samplerate=R)
bank=s.sfload(sys.argv[1])
lute,pipe,harp,bow,bass,horn,choir,pizz,drum,kit,reed,viol,bell,low,wind,pluck=range(16)
for i,n in enumerate([24,74,46,48,42,60,52,45,47,0,70,40,8,43,73,25]):
 s.program_select(i,bank,0,n,i==kit)
chords=dict(d=[38,57,62,65,69],c=[36,55,60,64,67],b=[34,53,58,62,65],a=[33,52,57,61,64],f=[41,57,60,65,69],g=[31,55,58,62,67],e=[39,55,58,63,67],m=[33,52,57,60,64])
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

  # All stems share a 24-bar passacaglia. A six-note motif changes hands.
  if mode=='ground':
   note(low,root,t,3.98,53)
   note(bow,root+19,t,3.96,41)
   note(bow,q[2],t+.05,3.88,36)
   if j%4!=3:note(bow,q[3],t+.13,3.74,35)
   if j%8 in (0,1,6,7):
    line(harp,[root+12,q[1],q[2],q[4]],[0,.5,1.5,2.5],56)
   else:line(harp,[q[3],q[2],q[1]],[0,1.5,2.5],52)
  if mode=='quays':
   for z,k in enumerate([0,2,1,3,1,2]):
    note(lute,q[k] if k else root+12,t+[0,.66,1,2,2.66,3][z],.8,68-z%3*7)
   pulse(kit,41,[0,2.66],.4,49)
   pulse(kit,54,[1,3],.24,34)
   if j%8 in (0,2,5):
    line(pipe,[q[2],q[3],q[4],q[3],q[2],q[1]],[0,.66,1,2,2.66,3],47)
   elif j%8 in (1,3,6):line(pluck,[q[3],q[4],q[3]],[0,1.5,2],64)
  if mode=='ash':
   pulse(drum,root,[0,1.5,2,3.5] if j%4!=3 else [0,2,2.75,3.25],.53,79)
   pulse(kit,41,[0,2.5,3.5],.4,72)
   for z,k in enumerate([0,1,2,1,0,2,3,1]):
    note(bass,q[k]-12 if k else root,t+z*.5,.35,74-z%2*13)
   if j%8 in (2,3,4,6,7):line(horn,[root+12,root+19,root+12],[0,1.5,3],64)
   else:note(horn,root+12,t,3.8,49)
   note(bow,q[3],t,3.85,45)
  if mode=='veil':
   note(choir,q[1],t,3.99,48)
   note(choir,q[3],t+.09,3.89,47)
   if j%4==0:note(bell,q[2]+12,t+.5,2.75,38)
   if j%8 in (0,2,5):line(viol,[q[2],q[3],q[4]],[0,1,2],42,.99)
   elif j%8 in (1,3,6):line(viol,[q[3],q[2],q[1]],[0,1.5,2.5],41,.98)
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
  ir=gen.normal(size=R*2)*np.exp(-np.arange(R*2)/(R*(.39 if mode in ('veil','ground') else .21)))
  ir[:850]=0
  data[:,c]+=.32*fftconvolve(data[:,c],ir/np.linalg.norm(ir))[:len(data)]
 data[:R*7]+=data[length:]
 data=data[:length]
 data=.87*np.tanh(data*.135/data.std())
 print(name,round(length/R,1),round(float(data.std()),3),round(float(abs(data).max()),3))
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-b:a','96k',str(out/(name+'.mp3'))],input=data.tobytes(),check=True)

for mode in ('ground','quays','ash','veil'):
 render(mode,90,'dbfcgmba'+'dcgbfdga'+'bfcmdgba',mode)
