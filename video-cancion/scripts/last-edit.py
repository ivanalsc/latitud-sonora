from pathlib import Path
R=Path(__file__).resolve().parents[1];p=R/'src/Scenes.tsx';s=p.read_text(encoding='utf8')
s=s.replace('<Disc size={sz} style={{left:x,top:y,transform:`rotate(${v===3?0:stop*(v%2?-.6:.8)}deg)`}}/>', '''{v===3?<div style={{position:'absolute',left:440,top:570,width:330,height:470,background:'#252a22',border:'18px solid #e6e1d1',boxShadow:'14px 16px 0 #141510',overflow:'hidden',transform:'rotate(-2deg)'}}><Disc size={240} style={{left:30,top:interpolate(f,[0,d*.4,d*.95],[500,500,160],clamp)}}/><div style={{position:'absolute',left:144,top:0,width:14,height:'100%',background:'#e6e1d1'}}/><div style={{position:'absolute',left:0,top:200,width:'100%',height:15,background:'#e6e1d1'}}/></div>:<Disc size={sz} style={{left:x,top:y,transform:`rotate(${stop*(v%2?-.6:.8)}deg)`}}/>}''')
s=s.replace("top:interpolate(f,[0,60],[800,490],clamp)","top:v===1?490:interpolate(f,[0,60],[800,490],clamp)")
insert='''
 if(s.mode==='decades')return <Paper color={C.ink}><Header section="BILLBOARD / ESTADOS UNIDOS"/><Type size={150} style={{position:'absolute',left:70,top:250,color:C.acid}}>65 AÑOS</Type><Label style={{position:'absolute',left:75,top:440,color:C.paper}}>1958 → 2023 / CAMBIOS DE SOPORTE</Label>{['vinyl','cds','discman','phone'].map((id,i)=>{const at=i*14;if(f<at)return null;const local=Math.floor((f-at)/3)*3;return <PhotoFrame key={id} id={id} angle={[-8,6,-5,9][i]} style={{left:90+(i%2)*250+Math.max(0,220-local*26),top:580+i*135,width:630,height:460,zIndex:i,padding:12,paddingBottom:35}}/>})}</Paper>;
'''
s=s.replace(" if(s.mode==='research')",insert+" if(s.mode==='research')")
p.write_text(s,encoding='utf8')
print('LAST_EDIT_READY')
