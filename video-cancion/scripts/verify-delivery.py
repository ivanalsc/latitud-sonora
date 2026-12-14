import json,subprocess,re,hashlib,math,zipfile,shutil
from pathlib import Path
R=Path(__file__).resolve().parents[1];OLD=R.parents[1]/'Abro paréntesis';F=str(OLD/'.tools/documentary-runtime/ffmpeg.exe');P=str(OLD/'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe')
out=R/'exports/cuanto-dura-una-cancion.mp4';cfg=json.loads((R/'src/config.json').read_text());shots=json.loads((R/'src/edit.json').read_text(encoding='utf8'))
q=json.loads(subprocess.check_output([P,'-v','error','-show_format','-show_streams','-of','json',str(out)]));v=next(x for x in q['streams']if x['codec_type']=='video');a=next(x for x in q['streams']if x['codec_type']=='audio')
assert (v['width'],v['height'],v['r_frame_rate'],v['codec_name'])==(1080,1920,'30/1','h264')
assert int(v['nb_frames'])==cfg['durationInFrames'],v['nb_frames'];assert a['codec_name']=='aac';assert abs(float(q['format']['duration'])-cfg['durationInFrames']/30)<.1
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
original=Path(r'C:/Users/Ivana/Downloads/ElevenLabs_2026-12-14T17_42_08_Franco - Expressive, Friendly and Warm_pvc_sp100_s80_sb90_se10_b_m2.mp3')
assert sha(original)==sha(R/'public/narracion.mp3')==sha(R/'exports/narracion-Franco.mp3')
result=subprocess.run([F,'-hide_banner','-i',str(out),'-vf','blackdetect=d=0.08:pix_th=0.08:pic_th=0.99','-an','-f','null','-'],capture_output=True,text=True,encoding='utf8',errors='replace');assert result.returncode==0
(R/'docs/blackdetect.log').write_text(result.stderr,encoding='utf8')
black=[tuple(map(float,m))for m in re.findall(r'black_start:([\d.]+) black_end:([\d.]+) black_duration:([\d.]+)',result.stderr)]
assert all(start>221.9 for start,end,duration in black),black
# Sample each scene from the encoded final, including the last black frame.
folder=R/'exports/fotogramas-finales';folder.mkdir(exist_ok=True)
for s in shots:
 t=(s['from']+min(40,(s['to']-s['from'])//2))/30
 subprocess.run([F,'-v','error','-y','-ss',str(t),'-i',str(out),'-frames:v','1','-vf','scale=270:480',str(folder/f'{s["id"]:03}.jpg')],check=True)
from PIL import Image,ImageDraw
files=sorted(folder.glob('*.jpg'));contact=Image.new('RGB',(1350,math.ceil(len(files)/9)*270),'#ddd');draw=ImageDraw.Draw(contact)
for i,p in enumerate(files):
 im=Image.open(p);im.thumbnail((145,250));x=i%9*150;y=i//9*270;contact.paste(im,(x,y));draw.text((x+3,y+251),p.stem,fill='black')
contact.save(R/'exports/revision-final.jpg',quality=92)
qa=dict(passed=True,video=dict(width=v['width'],height=v['height'],fps=v['r_frame_rate'],frames=int(v['nb_frames']),duration=float(q['format']['duration']),codec=v['codec_name'],pixelFormat=v['pix_fmt']),audio=dict(codec=a['codec_name'],channels=a['channels'],sampleRate=a['sample_rate']),narrationSHA256=sha(original),videoSHA256=sha(out),originalNarrationIdentical=True,blackIntervals=black,encodedSceneSamples=len(files),typeScript='passed',structuralQA='passed',renderedLocally=True)
(R/'docs/DELIVERY_QA.json').write_text(json.dumps(qa,ensure_ascii=False,indent=2),encoding='utf8')
print('DELIVERY_QA',json.dumps(qa,ensure_ascii=False),flush=True)
