'use client';
import {useRef,useState} from 'react';
import {copy,Lang} from '@/lib/i18n';
export default function Player({l,url,title}:{l:Lang;url:string;title:string}){
 const c=copy(l),ref=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),[loaded,setLoaded]=useState(false);
 function close(){setLoaded(false);ref.current?.close();trigger.current?.focus();}
 return <><button className="quiet" ref={trigger} onClick={()=>{setLoaded(true);ref.current?.showModal();}}>{c.player} ↗</button><dialog aria-label={title} ref={ref} onCancel={e=>{e.preventDefault();close();}}><button autoFocus onClick={close}>{c.close} ×</button><h2>{title}</h2><p>{c.consent}</p>{loaded&&<iframe title={title} src={url} allow="encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>}</dialog></>;
}

