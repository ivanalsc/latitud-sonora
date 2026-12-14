import urllib.request,json,re,subprocess
from pathlib import Path
R=Path(__file__).resolve().parents[1];OLD=R.parents[1]/'Abro paréntesis';F=str(OLD/'.tools/documentary-runtime/ffmpeg.exe')
data=json.loads((R/'docs/motion-candidates.json').read_text(encoding='utf8'));a=next(a for a in data if 'Record player loop' in a['title'])
source=R/'docs/record-source.mpg'
if not source.exists():
 req=urllib.request.Request(a['url'],headers={'User-Agent':'AbroParentesis/1.0'})
 with urllib.request.urlopen(req,timeout=180)as response,source.open('wb')as out:
  import shutil;shutil.copyfileobj(response,out)
subprocess.run([F,'-v','error','-y','-ss','16','-i',str(source),'-t','8','-an','-vf','scale=1080:-2','-c:v','libx264','-preset','veryfast','-crf','20',str(R/'public/media/recordvideo.mp4')],check=True)
assets=json.loads((R/'src/assets.json').read_text(encoding='utf8'));m=a['extmetadata'];strip=lambda s:re.sub('<[^>]*>','',s)
assets['recordvideo']=dict(file='media/recordvideo.mp4',title=a['title'],author=strip(m['Artist']['value']),url=a['descriptionurl'],license=strip(m['LicenseShortName']['value']),licenseURL=strip(m.get('LicenseUrl',{}).get('value','')),modifications='Fragmento 00:16–00:24, sin sonido original, reencuadre. La adaptación conserva CC BY-SA 4.0.')
(R/'src/assets.json').write_text(json.dumps(assets,ensure_ascii=False,indent=2),encoding='utf8')
print('MOTION_READY',assets['recordvideo'])
