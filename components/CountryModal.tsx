'use client';
import {useEffect,useRef} from 'react';
import {usePathname,useRouter,useSearchParams} from 'next/navigation';
import {Lang,tr} from '@/lib/i18n';
export default function CountryModal({l,code,color,children}:{l:Lang;code:string;color:string;children:React.ReactNode}){
 const dialog=useRef<HTMLDialogElement>(null),router=useRouter(),path=usePathname(),query=useSearchParams();
 useEffect(()=>{
  const element=dialog.current,trigger=document.activeElement as HTMLElement|null;
  const overflow=document.body.style.overflow;
  element?.showModal();document.body.style.overflow='hidden';
  return ()=>{element?.close();document.body.style.overflow=overflow;if(trigger?.isConnected)trigger.focus();else document.querySelector<HTMLElement>('[data-country="'+code+'"]')?.focus();};
 },[code]);
 function close(){const q=new URLSearchParams(query);q.delete('market');dialog.current?.close();router.replace(`${path}${q.size?'?'+q:''}`,{scroll:false});}
 return <dialog className="country-modal" style={{'--country':color} as React.CSSProperties} ref={dialog} aria-labelledby="country-title" onCancel={e=>{if(e.target!==e.currentTarget)return;e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget){const rect=e.currentTarget.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)close();}}}>
  <div className="country-modal-bar"><span>LATITUD SONORA / {code.toUpperCase()}</span><button autoFocus onClick={close} aria-label={tr(l,'Cerrar ficha','Fechar ficha','Close country')}>{tr(l,'Volver al mapa','Voltar ao mapa','Back to the map')} <span aria-hidden="true">×</span></button></div>
  <div className="country-modal-body">{children}</div>
 </dialog>;
}
