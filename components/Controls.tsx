'use client';
import {useRouter,usePathname,useSearchParams} from 'next/navigation';
import {copy,Lang} from '@/lib/i18n';
export function MarketSelect({l,name,value,options}:{l:Lang;name:string;value:string;options:{code:string;name:string}[]}){
 const router=useRouter(),pathname=usePathname(),query=useSearchParams(),c=copy(l);
 return <label className="select-label">{name==='market'?c.country:name.toUpperCase()}<select name={name} value={value} onChange={e=>{const q=new URLSearchParams(query);if(name==='market'&&pathname===`/${l}`){q.set('market',e.target.value);router.push(`${pathname}?${q}`,{scroll:false});}else if(name==='market')router.push(`/${l}/mercado/${e.target.value}?panel=${q.get('panel')||'y'}`);else{q.set(name,e.target.value);router.push(`${pathname}?${q}`);}}}>{options.map(o=><option key={o.code} value={o.code}>{o.name}</option>)}</select></label>;
}
export function LanguageLinks({l}:{l:Lang}){const pathname=usePathname(),q=useSearchParams();return <nav aria-label="Language" className="languages">{(['es','pt','en'] as const).map(v=><a href={`/${v}${pathname.replace(/^\/(es|pt|en)/,'')}${q.size?'?'+q.toString():''}`} hrefLang={v} lang={v} aria-current={l===v?'page':undefined} key={v}>{v.toUpperCase()}</a>)}</nav>;}
