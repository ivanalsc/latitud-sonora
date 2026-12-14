import json,subprocess,wave,math
from pathlib import Path
import numpy as np
R=Path(__file__).resolve().parents[1];OLD=R.parents[1]/'Abro paréntesis';F=str(OLD/'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe');sr=48000
cfg=json.loads((R/'src/config.json').read_text());shots=json.loads((R/'src/edit.json').read_text(encoding='utf8'));N=cfg['durationInFrames']*1600
subprocess.run([F,'-v','error','-y','-i',str(R/'public/narracion.mp3'),'-ar',str(sr),'-ac','1',str(R/'docs/voice48.wav')],check=True)
with wave.open(str(R/'docs/voice48.wav'))as w:voice=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float32)/32768
music=np.zeros(N,dtype=np.float32);sfx=np.zeros(N,dtype=np.float32);rng=np.random.default_rng(20171997)
sections=[(0,23.26,102,55,'funk'),(28.68,61.66,102,55,'funk'),(63,73.18,114,65.406,'summer'),(76.7,115.28,88,73.416,'research'),(115.28,144.54,82,55,'tape'),(147.02,153.3,70,55,'suspense'),(163.14,178.38,124,65.406,'digital'),(178.38,208.42,68,55,'quiet')]
for start,end,bpm,root,style in sections:
 a=round(start*sr);b=min(N,round(end*sr));t=np.arange(b-a,dtype=np.float32)/sr;beat=60/bpm;phase=t%beat;half=t%(beat/2);bar=(t/(beat*4)).astype(int);ratio=np.array([1,4/3,1.5,1.125],dtype=np.float32)[bar%4];freq=root*ratio;ph=np.cumsum(freq/sr)*2*np.pi
 bass=(np.sin(ph)+.2*np.sin(ph*2))*.035*np.exp(-phase*8)
 kick=np.sin(2*np.pi*(44*phase+2*(1-np.exp(-phase*30))))*.025*np.exp(-phase*28)
 snare=rng.uniform(-1,1,len(t)).astype(np.float32)*.012*np.exp(-((t-beat)%(beat*2))*60)
 hat=rng.uniform(-1,1,len(t)).astype(np.float32)*.006*np.exp(-half*180)
 keys=(np.sin(ph*4)+.4*np.sin(ph*5)+.3*np.sin(ph*6))*.006*np.exp(-((t+beat/4)%(beat*2))*2)
 if style=='research':kick*=.35;snare*=.2;hat*=.6;keys*=.35
 if style=='tape':kick*=.5;snare*=.5;hat*=.2;keys*=1.6;keys*=1+.012*np.sin(2*np.pi*t*3)
 if style=='suspense':bass*=.2;kick*=.1;snare*=0;hat*=0;keys*=2
 if style=='digital':bass=np.sin(ph)*.026*np.exp(-half*12);hat*=1.2;keys*=.5
 if style=='quiet':bass*=.2;kick*=0;snare*=0;hat*=0;keys*=.7
 fade=np.minimum(1,np.minimum(t/.25,(end-start-t)/.45)).clip(0,1)
 music[a:b]=(bass+kick+snare+hat+keys)*fade
for a,b in [(42.2,45.3),(59.2,61.66),(153.2,158.26),(184.65,187.94),(208.3,223)]:music[round(a*sr):round(b*sr)]=0
# Sidechain follows the actual recorded speech envelope.
v=np.pad(voice,(0,max(0,N-len(voice))))[:N];block=960;env=[];g=1
for a in range(0,N,block):
 rms=np.sqrt(np.mean(v[a:a+block]**2));target=.3 if rms>.015 else .65;g+=(target-g)*(.85 if target<g else .06);env.append(g)
music*=np.interp(np.arange(N)/block,np.arange(len(env)),env).astype(np.float32)*3.5
def put(at,x,gain=1):
 a=round(at*sr);b=min(N,a+len(x));sfx[a:b]+=x[:b-a]*gain
def click(at,kind='button',gain=.06):
 dur=.12 if kind=='button'else .32;t=np.arange(round(dur*sr),dtype=np.float32)/sr;n=rng.uniform(-1,1,len(t)).astype(np.float32)
 if kind=='paper':x=n*np.exp(-t*15)*np.sin(t*45)**2
 elif kind=='metal':x=(np.sin(2*np.pi*1737*t)+.5*np.sin(2*np.pi*2381*t)+.3*np.sin(2*np.pi*3217*t))*np.exp(-t*22)
 else:x=(n*.3+np.sin(2*np.pi*430*t)*.7)*np.exp(-t*65)
 put(at,x,gain)
for s in shots:
 at=s['from']/30
 if s['mode'] in ['tracks','research','calendar','rule'] and (s['id']%2==0 or s['mode']=='tracks'):click(at,'paper',.028)
 if s['mode']=='retro' and s['variant'] in [1,2,4]:click(at,'button',.055)
 if s['mode']=='chase' and s['id']in[5,6,7]:click(at,'button',.025)
 if s['mode']=='skip':
  for j in range(5):click(at+j*.32,'button',.035)
# In-world textures: filtered noise, low-frequency fan, cutlery, chair friction.
def room(at,duration,kind):
 t=np.arange(round(duration*sr),dtype=np.float32)/sr;n=rng.uniform(-1,1,len(t)).astype(np.float32);smooth=np.convolve(n,np.ones(35,dtype=np.float32)/35,mode='same');fade=np.minimum(1,np.minimum(t/.3,(duration-t)/.4)).clip(0,1)
 x=smooth*.012
 if kind=='traffic':x+=np.sin(2*np.pi*(65*t+3*np.sin(t)))*.004
 if kind=='fan':x+=np.sin(2*np.pi*49*t)*.003*(1+.3*np.sin(t*12))
 if kind=='chair':x=smooth*.06*np.sin(t*35)**2
 put(at,x*fade)
room(7.9,1.3,'market');room(9.2,1.25,'traffic');room(11.8,2.5,'fan');room(208.4,13.4,'fan');room(215.2,.9,'chair')
for t in [210,212.1,214.2,216.3]:click(t,'metal',.009)
# Muffled original score behind the apartment wall, no commercial recording.
t=np.arange(int(2.7*sr),dtype=np.float32)/sr;put(11.8,np.sin(2*np.pi*73.416*t)*np.exp(-(t%.58)*8),.009)
mix=v*.88+music+sfx;peak=float(np.max(np.abs(mix)));mix*=min(1,.89/max(peak,.001))
def write(p,x):
 with wave.open(str(p),'wb')as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
write(R/'docs/premaster.wav',mix);write(R/'exports/instrumental-original.wav',music);write(R/'exports/foley-original.wav',sfx)
subprocess.run([F,'-hide_banner','-y','-i',str(R/'docs/premaster.wav'),'-af','loudnorm=I=-16:TP=-1.5:LRA=9','-ar','48000','-ac','2',str(R/'public/master.wav')],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
shutil=None
(R/'docs/AUDIO.json').write_text(json.dumps(dict(sampleRate=sr,narrationSpeed=1,originalNarrationUnchanged=True,music='Síntesis original; ocho bloques con cuatro tratamientos y silencios deliberados.',ambiences='Diseño sonoro sintético original: no son registros de un supermercado o una familia real.',peakBeforeMaster=peak,musicRmsDb=20*math.log10(float(np.sqrt(np.mean(music**2)))+1e-10),voiceRmsDb=20*math.log10(float(np.sqrt(np.mean(v**2)))+1e-10),targetLufs=-16,targetTruePeak=-1.5),ensure_ascii=False,indent=2),encoding='utf8')
print('AUDIO_READY',N/sr,'seconds')
import sys
subprocess.run([sys.executable,str(R/'scripts/add-closing.py'),'--audio-only'],check=True)
