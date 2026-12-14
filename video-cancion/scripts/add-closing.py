import json,subprocess,wave,shutil,hashlib,sys
from pathlib import Path
R=Path(__file__).resolve().parents[1];OLD=R.parents[1]/'Abro paréntesis'
F=str(OLD/'.tools/documentary-runtime/ffmpeg.exe')
signature=R/'public/cierro-parentesis.mp3'
if not signature.exists():shutil.copy2(OLD/'public/brand/cierro-parentesis.mp3',signature)
at=6696;end=6756;seconds=1.384490
if '--audio-only'not in sys.argv:
 cfg=json.loads((R/'src/config.json').read_text());cfg.update(durationInFrames=end,signatureAtFrame=at,signatureSeconds=seconds)
 (R/'src/config.json').write_text(json.dumps(cfg,indent=2),encoding='utf8')
 shots=json.loads((R/'src/edit.json').read_text(encoding='utf8'));shots=[s for s in shots if s['mode']!='close'];shots[-1]['to']=at
 shots.append(dict(id=77,mode='close',section='CIERRO PARÉNTESIS',cue='Firma original del canal',**{'from':at,'to':end}))
 (R/'src/edit.json').write_text(json.dumps(shots,ensure_ascii=False,indent=2),encoding='utf8')
 caps=json.loads((R/'src/captions.json').read_text(encoding='utf8'));caps=[c for c in caps if c['start']<at/30];caps.append(dict(start=at/30,end=at/30+seconds,text='Cierro paréntesis.'))
 (R/'src/captions.json').write_text(json.dumps(caps,ensure_ascii=False,indent=2),encoding='utf8')
 def stamp(t):
  n=round(t*1000);return f'{n//3600000:02}:{n//60000%60:02}:{n//1000%60:02},{n%1000:03}'
 (R/'exports/cuanto-dura-una-cancion.es.srt').write_text('\n\n'.join(f'{i+1}\n{stamp(c["start"])} --> {stamp(c["end"])}\n{c["text"]}'for i,c in enumerate(caps))+'\n',encoding='utf8')
if '--timeline-only'not in sys.argv:
 original=R/'docs/master-sin-firma.wav'
 if not original.exists():shutil.copy2(R/'public/master.wav',original)
 decoded=R/'docs/firma48.wav'
 subprocess.run([F,'-v','error','-y','-i',str(signature),'-af','loudnorm=I=-16:TP=-1.5:LRA=9','-ar','48000','-ac','2','-c:a','pcm_s16le',str(decoded)],check=True)
 with wave.open(str(R/'public/master.wav'),'rb')as w:
  assert (w.getframerate(),w.getnchannels(),w.getsampwidth())==(48000,2,2)
  prefix=w.readframes(at*1600)
 with wave.open(str(decoded),'rb')as w:tag=w.readframes(w.getnframes())
 data=prefix+tag;data+=bytes(max(0,end*1600*4-len(data)))
 with wave.open(str(R/'public/master.wav'),'wb')as w:
  w.setnchannels(2);w.setsampwidth(2);w.setframerate(48000);w.writeframes(data[:end*1600*4])
 with wave.open(str(R/'public/master.wav'),'rb')as w:assert prefix==w.readframes(at*1600)
 (R/'docs/CIERRE_QA.json').write_text(json.dumps(dict(signature='Firma original del canal, no sintetizada',signatureAtSeconds=at/30,durationSeconds=end/30,originalMixPrefixIdentical=True,signatureSHA256=hashlib.sha256(signature.read_bytes()).hexdigest()),ensure_ascii=False,indent=2),encoding='utf8')
print('CIERRE_READY',end/30,'seconds')
