import json,re,functools,math
from pathlib import Path
from PIL import ImageFont
R=Path(__file__).resolve().parents[1]
words=json.loads((R/'src/words.json').read_text(encoding='utf8'))
font=ImageFont.truetype(str(R/'public/dm-sans.ttf'),47);font.set_variation_by_axes([9,750])
width=lambda s:font.getlength(s)
joins={('Estados','Unidos.'),('Estados','Unidos,'),('Luis','Fonsi.'),('Luis','Fonsi,'),('Luis','Fonsi'),('Daddy','Yankee'),('No','Doubt,'),('No','Doubt'),("Don't",'Speak,'),('Billboard','Hot'),('Hot','100'),('Spotify','Argentina.'),('Spotify','Argentina,')}
bad={'a','de','en','el','la','los','las','un','una','y','que','del','al','su','sus','por','para','hasta'}
@functools.lru_cache(None)
def layout(ts):
 text=' '.join(ts)
 if width(text)<=775:return text
 choices=[]
 for k in range(1,len(ts)):
  if (ts[k-1],ts[k])in joins:continue
  a,b=' '.join(ts[:k]),' '.join(ts[k:]);wa,wb=width(a),width(b)
  if max(wa,wb)<=775:
   penalty=abs(wa-wb)+(130 if ts[k-1].lower()in bad else 0)
   choices.append((penalty,a+'\n'+b))
 return min(choices)[1]if choices else None
sentences=[];buf=[]
for w in words:
 buf.append(w)
 if w['word'].endswith(('.','?','!','…')):sentences.append(buf);buf=[]
if buf:sentences.append(buf)
caps=[]
for sent in sentences:
 n=len(sent)
 @functools.lru_cache(None)
 def solve(i):
  if i==n:return 0,[]
  choices=[]
  for j in range(i+1,min(n,i+11)+1):
   ts=tuple(x['word']for x in sent[i:j]);txt=layout(ts)
   if txt is None:continue
   if j<n and (sent[j-1]['word'],sent[j]['word'])in joins:continue
   rest,rows=solve(j)
   count=j-i;duration=sent[j-1]['end']-sent[i]['start']
   cost=6+(200 if count==1 and n>1 else 12 if count==2 and n>2 else 0)
   cost+=25 if ts[-1].lower().strip(',')in bad else 0
   cost+=max(0,duration-3.2)*4
   cost-=2 if ts[-1].endswith(',')else 0
   choices.append((cost+rest,[dict(start=sent[i]['start'],end=sent[j-1]['end'],text=txt)]+rows))
  if not choices:raise ValueError('No caption layout '+str(sent[i:]))
  return min(choices,key=lambda x:x[0])
 caps.extend(solve(0)[1])
for c in caps:
 assert len(c['text'].splitlines())<=2
 assert max(width(line)for line in c['text'].splitlines())<=775
 assert c['end']>c['start']
(R/'src/captions.json').write_text(json.dumps(caps,ensure_ascii=False,indent=2),encoding='utf8')
def stamp(t):
 n=round(t*1000);return f'{n//3600000:02}:{n//60000%60:02}:{n//1000%60:02},{n%1000:03}'
(R/'exports/cuanto-dura-una-cancion.es.srt').write_text('\n\n'.join(f'{i+1}\n{stamp(c["start"])} --> {stamp(c["end"])}\n{c["text"]}'for i,c in enumerate(caps))+'\n',encoding='utf8')
report=dict(captions=len(caps),font='DM Sans',fontSize=47,weight=750,maxMeasuredLineWidth=max(width(line)for c in caps for line in c['text'].splitlines()),availableWidth=830,maxLines=2,semanticNamePairsPreserved=True,allWordsPreserved=' '.join(c['text'].replace('\n',' ')for c in caps)==' '.join(w['word']for w in words))
assert report['allWordsPreserved']
(R/'docs/CAPTION_LAYOUT_QA.json').write_text(json.dumps(report,indent=2),encoding='utf8');print('CAPTION_LAYOUT_QA',report)
