import subprocess,json,hashlib,math
from pathlib import Path
from PIL import Image,ImageDraw
R=Path(__file__).resolve().parents[1];OLD=R.parents[1]/'Abro paréntesis';F=str(OLD/'.tools/documentary-runtime/ffmpeg.exe');P=str(OLD/'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe')
out=R/'exports/cuanto-dura-una-cancion.mp4';previous=R/'exports/cuanto-dura-una-cancion-sin-cierre.mp4'
def prefix(p):return subprocess.check_output([F,'-v','error','-i',str(p),'-map','0:v:0','-c:v','copy','-frames:v','6696','-f','hash','-hash','sha256','-']).decode().strip()
assert prefix(out)==prefix(previous),'El montaje anterior cambió'
q=json.loads(subprocess.check_output([P,'-v','error','-show_streams','-show_format','-of','json',str(out)]));v=next(s for s in q['streams']if s['codec_type']=='video');a=next(s for s in q['streams']if s['codec_type']=='audio')
assert (v['width'],v['height'],v['r_frame_rate'],v['codec_name'],int(v['nb_frames']))==(1080,1920,'30/1','h264',6756)
assert abs(float(q['format']['duration'])-225.2)<.1 and a['codec_name']=='aac'
dest=R/'exports/fotogramas-finales/077.jpg'
subprocess.run([F,'-v','error','-y','-ss','223.8','-i',str(out),'-frames:v','1','-vf','scale=540:960',str(R/'exports/revision-cierre.jpg')],check=True)
Image.open(R/'exports/revision-cierre.jpg').resize((270,480)).save(dest)
files=sorted((R/'exports/fotogramas-finales').glob('*.jpg'));contact=Image.new('RGB',(1350,math.ceil(len(files)/9)*270),'#ddd');draw=ImageDraw.Draw(contact)
for i,p in enumerate(files):
 im=Image.open(p);im.thumbnail((145,250));x=i%9*150;y=i//9*270;contact.paste(im,(x,y));draw.text((x+3,y+251),p.stem,fill='black')
contact.save(R/'exports/revision-final.jpg',quality=92)
qa=json.loads((R/'docs/DELIVERY_QA.json').read_text(encoding='utf8'));qa['video'].update(frames=6756,duration=225.2);qa.update(videoSHA256=hashlib.sha256(out.read_bytes()).hexdigest(),encodedSceneSamples=78,closingSignatureAdded=True,previousVideoBitstreamIdentical=True)
(R/'docs/DELIVERY_QA.json').write_text(json.dumps(qa,ensure_ascii=False,indent=2),encoding='utf8')
print('VERIFIED',225.2,'seconds; 6756 frames; previous video prefix identical; original channel closing added')
