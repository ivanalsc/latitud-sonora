from pathlib import Path
import json,shutil,re
R=Path(__file__).resolve().parents[1]
p=R/'src/Scenes.tsx';s=p.read_text(encoding='utf8')
s=s.replace("s.title??'1'","s.title||'1'")
s=s.replace('marginTop:135}}>UNA',"marginTop:135,background:C.paper,padding:'12px 14px',transform:'rotate(-1deg)'}}>UNA")
s=s.replace('<Header section="SPOTIFY / ARGENTINA"/>{Array.from', '<Header section="SPOTIFY / ARGENTINA"/>{s.title===\'11\'&&<Label style={{position:\'absolute\',left:70,top:220}}>27 ABRIL 2017 · PUESTO 2<br/>↓</Label>}{Array.from')
p.write_text(s,encoding='utf8')
