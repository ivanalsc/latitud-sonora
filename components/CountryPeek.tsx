import Link from 'next/link';
import {copy,date,Lang,marketName,tr} from '@/lib/i18n';
import type {EditorialData as Data} from '@/lib/editorial-data';
import {reviewFicha} from '@/lib/data';
import {note} from '@/lib/notes';
import {countryColor} from '@/lib/colors';
import CountryModal from './CountryModal';
import MusicPick from './MusicPick';
export default function CountryPeek({d,l,code,p,layer,review}:{d:Data;l:Lang;code:string;p:string;layer:string;review:boolean}){
 const c=copy(l),panel=d.paneles[p],f=d.fichas.find(f=>f.mercado===code&&f.panel===p),all=Object.keys(d.mercados).sort((a,b)=>marketName(a,l).localeCompare(marketName(b,l),l)),index=all.indexOf(code);
 const href=(market:string,panelCode=p)=>`/${l}?panel=${panelCode}&layer=${layer}&market=${market}`;
 const reviewRecord=review?reviewFicha(p,code):undefined;
 const discovery=f?.seleccion.find(t=>t.puesto===f.descubrir);
 return <CountryModal key={code} l={l} code={code} color={countryColor(code)}>
  <header className="country-intro"><p className="eyebrow">{tr(l,'Un país para escuchar','Um país para ouvir','A country to listen to')}</p><h2 id="country-title">{marketName(code,l)}</h2><p>{panel.plataforma} · {c.closed} {date(panel.cierre,l)}</p></header>
  <nav className="peek-panels" aria-label={c.source}>{['y','s'].map(v=><Link scroll={false} key={v} href={href(code,v)} aria-current={v===p?'page':undefined}>{d.paneles[v].plataforma}<small>{date(d.paneles[v].cierre,l)}</small></Link>)}</nav>
  <p className="peek-date-note">{c.change}</p>
  {f&&discovery?<>
   <div className="peek-note"><span aria-hidden="true">↳</span><p>{note(`${p}-${code}`,l)}</p></div>
   <div className="songs peek-songs"><MusicPick t={f.seleccion[0]} l={l} n={panel.n} label={f.descubrir===1?`${c.leader} + ${c.discover}`:tr(l,'Para empezar: el número uno','Para começar: o número um','Start with the number one')} modal/>{f.descubrir!==1&&<MusicPick t={discovery} l={l} n={panel.n} label={tr(l,'Después, salí de lo más compartido','Depois, saia do mais compartilhado','Then, take a different turn')} modal/>}</div>
   {f.descubrir===1&&<p>{c.same}</p>}
   <details className="peek-method"><summary>{tr(l,'La letra chica, en simple','Os detalhes, sem complicar','A little more context')}</summary><p>{tr(l,'La segunda canción es la de menor alcance entre los Top 10. Si hay empate, elegimos la mejor ubicada. No significa que sea nueva o desconocida.','A segunda música tem o menor alcance entre os Top 10. Em caso de empate, escolhemos a melhor colocada. Isso não significa que seja nova ou desconhecida.','The second song has the lowest reach across Top 10 charts; ties go to the best local rank. This does not mean it is new or unknown.')}</p><p>{c.solo}: <strong>{f.solo10} / Top 10</strong> · <strong>{f.solo50} / Top 50</strong>. {tr(l,'Son conjuntos distintos; no se restan.','São conjuntos diferentes; não devem ser subtraídos.','These are different sets; they cannot be subtracted.')}</p><p>{c.credits}</p><a href={f.fuente} target="_blank" rel="noreferrer">Kworb · {c.source} ↗</a></details>
   {reviewRecord&&<details data-testid="private-review"><summary>{c.review}</summary><ol>{reviewRecord.top.map(t=><li key={t.puesto}>{t.artista} — {t.titulo}</li>)}</ol></details>}
  </>:<section className="peek-empty"><h3>{tr(l,'Esta parada todavía no tiene lista','Esta parada ainda não tem lista','No chart for this stop yet')}</h3><p>{c.unavailable}</p>{code==='ve'&&p==='y'&&<Link className="button" href={href(code,'s')} scroll={false}>Spotify →</Link>}</section>}
  <nav className="country-hopping" aria-label={tr(l,'Seguí viajando','Continue viajando','Keep exploring')}><Link scroll={false} href={href(all[(index-1+all.length)%all.length])}>← {marketName(all[(index-1+all.length)%all.length],l)}</Link><span>{tr(l,'Otra parada','Outra parada','Next stop')}</span><Link scroll={false} href={href(all[(index+1)%all.length])}>{marketName(all[(index+1)%all.length],l)} →</Link></nav>
 </CountryModal>;
}
