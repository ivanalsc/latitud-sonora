import {copy,Lang,tr} from '@/lib/i18n';
import {ListeningTrack as Track,safeMusic} from '@/lib/schema';
import Player from './Player';
import Reach from './Reach';
export default function MusicPick({t,l,n,label,modal=false}:{t:Track;l:Lang;n:number;label:string;modal?:boolean}){
 const c=copy(l),link=safeMusic(t),Heading=modal?'h3':'h2';
 return <article className="song music-pick">
  <div className="pick-heading"><span className="rank-sticker">#{t.puesto.toString().padStart(2,'0')}</span><p className="eyebrow">{label}</p></div>
  <Heading>{t.titulo}</Heading><p className="artist">{t.artista}</p>
  {link&&<div className="listen"><a className="button listen-primary" href={link.url} target="_blank" rel="noreferrer"><span aria-hidden="true">↗</span> {t.tipo==='search'?c.search:tr(l,'Escuchar la canción','Ouvir a música','Listen to the song')}</a>{link.embed&&<Player l={l} url={link.embed} title={`${t.artista} · ${t.titulo}`}/>}</div>}
  <p className="reach-sentence">{tr(l,'Entra en','Entra em','Appears in')} <strong>{t.alcance10} {tr(l,'de','de','of')} {n}</strong> Top 10 {tr(l,'de la muestra.','da amostra.','in the sample.')}</p>
  <details className="pick-detail"><summary>{tr(l,'¿Y si miramos hasta el puesto 50?','E se olharmos até a posição 50?','What if we look down to rank 50?')}</summary><Reach l={l} a={t.alcance10} b={t.alcance50} n={n}/><p>{c.definition}</p></details>
  <details className="pick-detail"><summary>{c.geo}: {t.geo==='?'?c.uncertain:t.geo}</summary><p>{c.geonote}</p>{t.referencia&&<a href={t.referencia} target="_blank" rel="noreferrer">{c.source} ↗</a>}</details>
 </article>;
}
