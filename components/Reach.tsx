'use client';
import {useState} from 'react';
import {Lang,copy} from '@/lib/i18n';
export default function Reach({l,a,b,n}:{l:Lang;a:number;b:number;n:number}){const [k,setK]=useState<10|50>(10),c=copy(l);return <div className="reach-interactive"><div className="segmented" role="group" aria-label={c.reach}>{([10,50] as const).map(v=><button key={v} className={k===v?'active':''} aria-pressed={k===v} onClick={()=>setK(v)}>Top {v}</button>)}</div><p aria-live="polite"><b>{k===10?a:b}/{n}</b> {c.country} · Top {k}</p><div className="reach-dots" aria-hidden="true">{Array.from({length:n},(_,i)=><i className={i<(k===10?a:b)?'on':''} key={i}/>)}</div></div>;}
