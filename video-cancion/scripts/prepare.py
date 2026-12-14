import json,re,unicodedata,difflib,math,shutil
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFont
R=Path(__file__).resolve().parents[1];OLD=R.parents[1]/'Abro paréntesis'
raw=json.loads((R/'docs/transcript-asr.json').read_text(encoding='utf8'))
words=[w for s in raw for w in s['words']]
request=Path(r'C:/Users/Ivana/.codex/attachments/231f7659-e93b-4f16-b5fd-463ff2310e01/Pasted text.txt').read_text(encoding='utf8')
script=request.split('## 4. GUION DEFINITIVO')[1].split('## 5. DIRECCIÓN')[0].strip()
(R/'docs/GUION.txt').write_text(script,encoding='utf8')
tokens=script.split()
def norm(x):return re.sub('[^a-z0-9]','',unicodedata.normalize('NFD',x.lower()).encode('ascii','ignore').decode())
a=[norm(t) for t in tokens];b=[norm(w['word']) for w in words]
times=[None]*len(a);review=[]
for tag,i,j,k,l in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
 if tag=='equal':
  for u,z in zip(range(i,j),range(k,l)):times[u]=(words[z]['start'],words[z]['end'])
 else:
  review.append(dict(script=' '.join(tokens[i:j]),heard=' '.join(w['word'].strip() for w in words[k:l]),tag=tag))
  start=words[k]['start'] if k<len(words) else words[-1]['end'];end=words[l-1]['end'] if l>k else start+.08
  if j>i:
   for u in range(i,j):times[u]=(start+(end-start)*(u-i)/(j-i),start+(end-start)*(u-i+1)/(j-i))
aligned=[dict(word=w,start=round(t[0],3),end=round(t[1],3))for w,t in zip(tokens,times)]
(R/'docs/alignment-review.json').write_text(json.dumps(review,ensure_ascii=False,indent=2),encoding='utf8')
(R/'src/words.json').write_text(json.dumps(aligned,ensure_ascii=False),encoding='utf8')
caps=[];buf=[]
for i,w in enumerate(aligned):
 buf.append(w);text=' '.join(x['word'] for x in buf)
 boundary=w['word'].endswith(('.','?','…')) or (w['word'].endswith(',') and len(text)>29) or len(text)>65 or len(buf)>=11 or i==len(aligned)-1
 if boundary:
  ws=text.split();best=min(range(1,len(ws)),key=lambda k:abs(len(' '.join(ws[:k]))-len(' '.join(ws[k:])))) if len(ws)>1 else 1
  txt=text if len(text)<40 else ' '.join(ws[:best])+'\n'+' '.join(ws[best:])
  caps.append(dict(start=buf[0]['start'],end=buf[-1]['end'],text=txt));buf=[]
grouped=[]
for c in caps:
 if grouped and len(c['text'].split())<=2 and c['text'] not in ['Casarte.','Abro paréntesis.','Seguía primera.']:
  prev=grouped[-1];text=prev['text'].replace('\n',' ')+' '+c['text'].replace('\n',' ');ws=text.split()
  best=min(range(1,len(ws)),key=lambda k:abs(len(' '.join(ws[:k]))-len(' '.join(ws[k:]))))
  prev['text']=' '.join(ws[:best])+'\n'+' '.join(ws[best:]);prev['end']=c['end']
 else:grouped.append(c)
caps=grouped
(R/'src/captions.json').write_text(json.dumps(caps,ensure_ascii=False,indent=2),encoding='utf8')
def stamp(t):
 n=round(t*1000);return f'{n//3600000:02}:{n//60000%60:02}:{n//1000%60:02},{n%1000:03}'
(R/'exports/cuanto-dura-una-cancion.es.srt').write_text('\n\n'.join(f'{i+1}\n{stamp(c["start"])} --> {stamp(c["end"])}\n{c["text"]}'for i,c in enumerate(caps))+'\n',encoding='utf8')
cursor=0;shots=[]
def shot(cue,mode,photo='',title='',detail='',v=0,section=''):
 global cursor
 q=[norm(x) for x in cue.split()];hits=[i for i in range(cursor,len(a)-len(q)+1)if a[i:i+len(q)]==q]
 if not hits:raise ValueError('MISSING CUE '+cue)
 i=hits[0];cursor=i;f=round(aligned[i]['start']*30)
 if not shots:f=0
 shots.append(dict(id=len(shots),from_=f,mode=mode,photo=photo,title=title,detail=detail,variant=v,section=section,cue=cue))
shot('Durante 2017','chase','market',v=0)
shot('hacer cualquier tipo','chase','taxi',v=1)
shot('actividad fuera de tu casa','chase','home',v=3)
shot('implicaba correr','chase','stereo',v=0)
shot('el riesgo de escuchar Despacito','chase','market',v=1)
shot('Ir al supermercado','chase','market',v=0)
shot('Tomarte un taxi','chase','taxi',v=1)
shot('Casarte','chase','wedding',v=2)
shot('Y eventualmente','chase','home',v=3)
shot('Pero en algún momento','quiet','headphones',v=0)
shot('entre todas las veces','quiet','vinyl',v=1)
shot('hubo una última vez','obit')
shot('Y probablemente','quiet','stereo',v=1)
shot('Así que me puse','title')
shot('Abro paréntesis','brand')
shot('En febrero de 2017','rank',v=0)
shot('Dos meses después','rank',v=1)
shot('¿En qué puesto estaba','rank',v=1)
shot('Seguía primera','rank',v=2)
shot('Recién en julio','calendar',title='11',detail='6 JULIO 2017',v=0)
shot('Y para que abandonara','calendar',title='53',detail='11 ENERO 2018',v=1)
shot('En total','calendar',title='85',detail='TOP 200 / ARGENTINA',v=2)
shot('Un año y siete meses','calendar',title='85',detail='2017 → 2018',v=4)
shot('Ahora bien','quiet','vinyl',v=1)
shot('Porque tengo la sensación','summer',v=0)
shot('el tema del verano','summer',v=1)
shot('y ahora tenemos','summer',v=2)
shot('cuatro temas','summer',v=3)
shot('Y aparentemente','research',v=0)
shot('En 2025','research',v=1)
shot('65 años de historia','decades',v=0)
shot('A principios de 1959','chart',v=0)
shot('A mediados de los 2000','chart',v=1)
shot('Y después empezó','chart',v=2)
shot('Pero encontraron','tails',v=0)
shot('Mientras una enorme','tails',v=0)
shot('los grandes éxitos','tails',v=1)
shot('Y para entender','quiet','phonograph',v=0)
shot('cómo escuchábamos música','quiet','cds',v=1)
shot('Imaginate que estamos','retro','room',v=0)
shot('Te comprás un disco','tracks')
shot('Escuchás las doce','retro','discman',v=1)
shot('Eventualmente descubrís','retro','discman',v=2)
shot('Y durante los siguientes','retro','room',v=2)
shot('hasta arruinarle','retro','room',v=3)
shot('Para la industria discográfica','retro','cds',v=3)
shot('Hoy podemos registrar','retro','discman',v=2)
shot('la canción número ocho','retro','discman',v=4)
shot('También cambiaron','rule',v=0)
shot("Por ejemplo, Don't Speak",'nodoubt',v=0)
shot('uno de los temas','nodoubt',v=0)
shot('pasó exactamente cero','nodoubt',v=1)
shot('Porque en ese momento','rule',v=0)
shot('Una regla que recién','rule',v=1)
shot('Después llegaron las descargas','digital','cds',title='DESCARGAS',v=0)
shot('el streaming','digital','ipod',title='STREAMING',v=1)
shot('YouTube','digital','desk',title='YOUTUBE',v=2)
shot('y la posibilidad','digital','phone',v=3)
shot('a los cuatro segundos','skip')
shot('sin haber invertido','skip',v=1)
shot('Pero hay algo','quiet','bus',v=0)
shot('¿Cuándo fue la última','quiet','headphones',v=1)
shot('Y, sobre todo','quiet','room',v=0)
shot('¿cómo sabés','quiet','stereo',v=1)
shot('Porque en julio de 2018','calendar',title='196',detail='26 JULIO 2018',v=0)
shot('terminó su primera estadía','calendar',title='—',detail='FUERA DEL TOP 200',v=1)
shot('Volvió a entrar','calendar',title='↗',detail='SEPTIEMBRE / 2018',v=0)
shot('Volvió a salir','calendar',title='—',detail='OCTUBRE / 2018',v=1)
shot('Y en la semana de Navidad','return')
shot('Con más de 162 mil','return',v=1)
shot('Y me gusta pensar','christmas',v=0)
shot('después de meses','christmas',v=1)
shot('alguien se levantó de la mesa','christmas',v=0)
shot('caminó hasta el equipo','christmas',v=2)
shot('y dijo','christmas',v=2)
shot('¿Sabés cuál','christmas',v=3)
end=math.ceil((222.484875+.7)*30);black=math.ceil((aligned[-1]['end']+.32)*30)
shots.append(dict(id=len(shots),from_=min(black,end-8),mode='black',section='',cue='Fin de frase + pausa'))
for i,s in enumerate(shots):s['from']=s.pop('from_');s['to']=shots[i+1]['from_']if i+1<len(shots)else end
for s in shots:
 if s['to']<=s['from']:raise ValueError(str(s))
(R/'src/edit.json').write_text(json.dumps(shots,ensure_ascii=False,indent=2),encoding='utf8')
(R/'src/config.json').write_text(json.dumps(dict(durationInFrames=end,voiceDuration=222.484875,width=1080,height=1920,fps=30),indent=2),encoding='utf8')
# Reutilización de fotografías con su procedencia original.
assets=json.loads((R/'src/assets.json').read_text(encoding='utf8'));oldassets=json.loads((OLD/'src/episodes/internet-nostalgia/assets.json').read_text(encoding='utf8'))
for key in ['room','phone','desk','ciber']:
 x=oldassets[key];assets[key]=dict(file='media/'+key+'.jpg',title=x['title'],author=x['author'],url=x['source'],license=x['license'],licenseURL=x['licenseUrl'],modifications='Encuadre, textura y montaje. La habitación es una evocación, no un registro de 1997.')
# El resultado de búsqueda computer era una foto irrelevante: nunca se usa.
assets.pop('computer',None)
(R/'src/assets.json').write_text(json.dumps(assets,ensure_ascii=False,indent=2),encoding='utf8')
rng=np.random.default_rng(2017);noise=np.clip(rng.normal(238,9,(960,540)),205,255).astype('uint8');Image.fromarray(noise).convert('RGB').save(R/'public/paper.jpg',quality=88)
credits=['# Recursos audiovisuales','', 'Las fotografías son ilustrativas. No se presentan como registros de los acontecimientos narrados. Las adaptaciones de imágenes con ShareAlike conservan su licencia original. El código y las composiciones gráficas originales forman parte del proyecto editable.','', '| Archivo | Autor | Original | Licencia | Atribución / modificaciones | Escena |','|---|---|---|---|---|---|']
for key,x in assets.items():
 scenes=', '.join(str(s['id'])for s in shots if s.get('photo')==key) or 'Objetos y collage editorial'
 credits.append('| '+ ' | '.join([x['file'],x['author'].replace('|','/'),'[Ficha original]('+x['url']+')','['+x['license']+']('+ (x['licenseURL']or x['url'])+')',x['author']+' · '+x.get('modifications','Recorte y montaje'),scenes])+' |')
credits+=['','Locución: MP3 proporcionado por Ivana, ElevenLabs / Franco. Archivo original intacto; no se generó otra voz ni se cambió su velocidad.','Diseño de CD, lápida, gráficos y recreaciones: originales de esta producción. Textura de papel y sonido instrumental/foley: síntesis original reproducible, sin muestras comerciales.','Tipografías: DM Sans y Space Grotesk, SIL OFL 1.1; Impact/Consolas/Georgia del sistema local. Ver archivos OFL en docs.','Las adaptaciones fotográficas pueden reutilizarse bajo la licencia indicada en cada fila, con autor, enlace y aviso de modificación. No se relicencian los originales.']
(R/'ASSETS_CREDITS.md').write_text('\n'.join(credits),encoding='utf8')
import subprocess,sys
subprocess.run([sys.executable,str(R/'scripts/captions.py')],check=True)
subprocess.run([sys.executable,str(R/'scripts/add-closing.py'),'--timeline-only'],check=True)
print('PREPARED',len(shots),'shots',len(json.loads((R/'src/captions.json').read_text(encoding='utf8'))),'captions',len(tokens),'words; mismatches',len(review))
