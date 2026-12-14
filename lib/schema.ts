import { z } from 'zod';
import fs from 'node:fs';
import path from 'node:path';
export const trackSchema=z.object({puesto:z.number().int().min(1).max(10),artista:z.string(),titulo:z.string(),clave:z.string(),alcance10:z.number().int().min(1).max(18),alcance50:z.number().int().min(1).max(18),tipo:z.enum(['track','video','search']),url:z.string().url(),geo:z.string(),referencia:z.string(),local:z.boolean().nullable()});
export const schema=z.object({consulta:z.string(),mercados:z.record(z.string(),z.string()),paneles:z.record(z.string(),z.object({plataforma:z.string(),cierre:z.string(),n:z.number(),cortes:z.record(z.string(),z.object({distintas:z.number(),unMercado:z.number(),paresSinCoincidencia:z.number(),mediana:z.number(),maximo:z.number()}))})),fichas:z.array(z.object({panel:z.enum(['s','y']),mercado:z.string(),nombre:z.string(),fuente:z.string().url(),top:z.array(trackSchema).length(10),descubrir:z.number().int().min(1).max(10),solo10:z.number(),solo50:z.number(),local10:z.number(),sinGeo:z.number(),artistas:z.record(z.string(),z.number())})),pares:z.array(z.object({panel:z.enum(['s','y']),corte:z.union([z.literal(10),z.literal(50)]),a:z.string(),b:z.string(),n:z.number().int().min(0).max(50)})),cierres:z.array(z.string()).length(12),series:z.array(z.object({tema:z.string(),fuente:z.string().url(),alcance10:z.array(z.number().nullable()).length(12),br:z.array(z.number().nullable()).length(12),py:z.array(z.number().nullable()).length(12)})),referencias:z.array(z.string().url())});
export type Data=z.infer<typeof schema>;
export type Track=z.infer<typeof trackSchema>;
export type ListeningTrack=Omit<Track,'clave'>;
export function readData():Data {return schema.parse(JSON.parse(fs.readFileSync(path.join(process.cwd(),'.private/Latitud_Sonora_01/web/latitud.json'),'utf8')));}
export function pair(d:Pick<Data,'pares'>,p:string,a:string,b:string,k:number){return d.pares.find(r=>r.panel===p&&r.corte===k&&((r.a===a&&r.b===b)||(r.a===b&&r.b===a)));}
export function validate(d:Data){
 if(Object.keys(d.mercados).length!==21||d.fichas.length!==35||d.pares.length!==578) throw Error('Cobertura inválida');
 for(const p of ['s','y']){const n=p==='s'?18:17;const fichas=d.fichas.filter(f=>f.panel===p);if(fichas.length!==n||new Set(fichas.map(f=>f.mercado)).size!==n)throw Error('Fichas duplicadas');
 for(const f of fichas){if(new Set(f.top.map(t=>t.puesto)).size!==10||f.top.some((t,i)=>t.puesto!==i+1||t.alcance50<t.alcance10))throw Error('Puestos inválidos');const winner=[...f.top].sort((a,b)=>a.alcance10-b.alcance10||a.puesto-b.puesto)[0];if(winner.puesto!==f.descubrir)throw Error('Selección inválida');}
 for(const k of [10,50]){const rows=d.pares.filter(r=>r.panel===p&&r.corte===k);if(rows.length!==n*(n-1)/2||new Set(rows.map(r=>[r.a,r.b].sort().join('-'))).size!==rows.length)throw Error('Pares duplicados');}
 }
 for(const [a,b,n10,n50] of [['br','py',1,5],['ni','sv',9,41],['ar','br',0,0]] as const)if(pair(d,'s',a,b,10)?.n!==n10||pair(d,'s',a,b,50)?.n!==n50)throw Error('Cruce inválido');
}
export function safeMusic(t:Pick<Track,'url'|'tipo'>){try{const u=new URL(t.url);if(u.protocol!=='https:')return null;if(t.tipo==='track'&&u.hostname==='open.spotify.com'&&/^\/track\/[A-Za-z0-9]{22}$/.test(u.pathname))return {url:u.href,embed:`https://open.spotify.com/embed${u.pathname}`};if(t.tipo==='video'&&u.hostname==='www.youtube.com'&&u.pathname==='/watch'&&/^[\w-]{11}$/.test(u.searchParams.get('v')||''))return {url:u.href,embed:`https://www.youtube-nocookie.com/embed/${u.searchParams.get('v')}?autoplay=0`};if(t.tipo==='search'&&u.hostname==='www.youtube.com'&&u.pathname==='/results'&&u.searchParams.has('search_query'))return {url:u.href,embed:null};return null;}catch{return null;}}
