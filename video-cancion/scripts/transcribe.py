import sys,json,subprocess,wave
from pathlib import Path
R=Path(__file__).resolve().parents[1]
OLD=R.parents[1]/'Abro paréntesis'
sys.path.insert(0,str(OLD/'.tools/asr'))
import numpy as np
from faster_whisper import WhisperModel
ff=OLD/'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
subprocess.run([str(ff),'-v','error','-y','-i',str(R/'public/narracion.mp3'),'-ar','16000','-ac','1',str(R/'docs/voice.wav')],check=True)
with wave.open(str(R/'docs/voice.wav')) as w:x=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float32)/32768
m=WhisperModel(str(OLD/'.tools/models/faster-whisper-small'),device='cpu',compute_type='int8',cpu_threads=6)
ss,info=m.transcribe(x,language='es',word_timestamps=True,beam_size=5,initial_prompt="Despacito. Luis Fonsi. Daddy Yankee. Spotify Argentina. Billboard Hot 100. Don't Speak. No Doubt. Abro paréntesis.")
rows=[]
for s in ss:
 rows.append(dict(start=s.start,end=s.end,text=s.text,words=[dict(start=w.start,end=w.end,word=w.word) for w in s.words or []]));print(s.start,s.text,flush=True)
(R/'docs/transcript-asr.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf8')
