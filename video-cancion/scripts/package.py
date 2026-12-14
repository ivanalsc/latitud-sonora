from pathlib import Path
import zipfile,json
R=Path(__file__).resolve().parents[1];output=R/'exports/CuantoDuraUnaCancion-proyecto.zip'
files=[]
for folder in ['src','public','scripts']:
 files.extend(p for p in (R/folder).rglob('*')if p.is_file() and '__pycache__'not in p.parts)
files.extend(R/p for p in ['package.json','tsconfig.json','README.md','ASSETS_CREDITS.md','FUENTES.md','.gitignore'])
for name in ['DM-Sans-OFL.txt','Space-Grotesk-OFL.txt','transcript-asr.json','alignment-review.json','STRUCTURAL_QA.json','DELIVERY_QA.json','CAPTION_LAYOUT_QA.json','CIERRE_QA.json','AUDIO.json','RENDER_CADENCE.json','GUION.txt','MARCADORES_TIKTOK.json','REVISION_EDITORIAL.md','audio-measurement.log']:
 p=R/'docs'/name
 if p.exists():files.append(p)
for name in ['portada-tiktok.png','cuanto-dura-una-cancion.es.srt','narracion-Franco.mp3','instrumental-original.wav','foley-original.wav','revision-final.jpg']:
 files.append(R/'exports'/name)
with zipfile.ZipFile(output,'w',zipfile.ZIP_DEFLATED,compresslevel=5)as z:
 for p in files:z.write(p,'CuantoDuraUnaCancion/'+p.relative_to(R).as_posix())
with zipfile.ZipFile(output)as z:
 assert z.testzip()is None
 assert any(n.endswith('/public/master.wav')for n in z.namelist())
 assert not any('node_modules/'in n for n in z.namelist())
print('PACKAGE_READY',output,output.stat().st_size,'bytes',len(files),'files')
