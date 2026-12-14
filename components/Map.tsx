import fs from 'node:fs';
import {geoMercator,geoPath,geoCentroid} from 'd3-geo';
import type {FeatureCollection,Geometry} from 'geojson';
import Link from 'next/link';
import {copy,Lang,marketName} from '@/lib/i18n';
import {countryColor} from '@/lib/colors';
import type {EditorialData as Data} from '@/lib/editorial-data';
export default function Map({d,l,p,layer,selected,inline=false}:{d:Data;l:Lang;p:string;layer:string;selected?:string;inline?:boolean}){
 const c=copy(l),geo=JSON.parse(fs.readFileSync('public/geo/americas.json','utf8')) as FeatureCollection<Geometry,{code:string;name:string}>;
 const main=geoMercator().center([-64,-13]).scale(380).translate([390,380]);
 const caribbean=geoMercator().center([-74.4,19]).scale(780).translate([145,90]);
 const views=[{id:'main',projection:main,features:geo.features},{id:'caribbean',projection:caribbean,features:geo.features.filter(f=>['cu','ht','do','pr','jm','bs'].includes(f.properties.code))}];
 const destination=(code:string)=>inline?`/${l}?panel=${p}&layer=${layer}&market=${code}`:`/${l}/mercado/${code}?panel=${p}`;
 const small=['gt','sv','hn','ni','cr','pa'];
 return <div className="map-wrap"><svg viewBox="0 0 780 920" role="group" aria-labelledby="map-title map-desc">
  <title id="map-title">{c.explore}</title><desc id="map-desc">{c.tabular}. {c.missing}. Puerto Rico: {c.missing}.</desc>
  <defs>{Object.keys(d.mercados).map(code=><pattern key={code} id={`missing-${code}`} width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill={countryColor(code)}/><path d="M0 7L7 0" stroke="#171427" strokeWidth="1"/></pattern>)}<clipPath id="main-clip"><rect width="780" height="920"/></clipPath><clipPath id="island-clip"><rect width="290" height="180"/></clipPath></defs>
  <g clipPath="url(#main-clip)">{views.map(v=><g key={v.id} transform={v.id==='caribbean'?'translate(460,35)':undefined} clipPath={v.id==='caribbean'?'url(#island-clip)':undefined}>
   {v.id==='caribbean'&&<rect width="290" height="180" fill="#f0eadd" stroke="#756f80"/>}
   {v.features.map(f=>{const code=f.properties.code,inSample=Object.hasOwn(d.mercados,code),record=d.fichas.find(x=>x.panel===p&&x.mercado===code),value=record?.solo10,sel=code===selected;
    const fill=!inSample?'#e8e3db':!record?`url(#missing-${code})`:layer==='unique'?`hsl(256 66% ${90-(value??0)*5}%)`:countryColor(code);
    const path=geoPath(v.projection)(f)||'',label=`${marketName(code,l)}: ${!record?c.missing:sel?c.selected:c.available}${record&&layer==='unique'?`, ${value} / 10`:''}`;
    return inSample?<Link key={code} href={destination(code)} scroll={false} prefetch={false} data-country={code} aria-label={label} tabIndex={-1}><path d={path} fill={fill} stroke={sel?'#171427':'#FAF6EB'} strokeWidth={sel?4:1.5}><title>{label}</title></path>{v.id==='caribbean'&&(()=>{const pos=v.projection(geoCentroid(f));return pos?<text x={pos[0]} y={pos[1]-8} textAnchor="middle">{code.toUpperCase()}</text>:null;})()}</Link>:<path key={code} d={path} fill={fill} stroke="#FAF6EB"/>;
   })}{v.id==='caribbean'&&<text x="12" y="169">CARIBE / CARIBBEAN</text>}
  </g>)}{small.map((code,i)=>{const f=geo.features.find(f=>f.properties.code===code),pos=f&&main(geoCentroid(f));return pos?<g key={code}><path d={`M${pos[0]},${pos[1]} L52,${180+i*33}`} fill="none" stroke="#756f80"/><Link tabIndex={-1} href={destination(code)} scroll={false} prefetch={false} data-country={code}><text x="10" y={180+i*33-5}>{marketName(code,l)}</text></Link></g>:null;})}</g>
 </svg><div className="map-key"><span><i className="country-spectrum"/>{c.available}</span><span><i className="selected-key"/>{c.selected}</span><span><i className="hatched"/>{c.missing}</span><span><i className="outside"/>{c.outside}</span></div>{layer==='unique'&&<p>0 → 10 · {c.unique}. {c.missing} ≠ 0.</p>}</div>;
}
