import fs from 'node:fs';
import path from 'node:path';
import {z} from 'zod';
import {schema,trackSchema,safeMusic} from './schema';
const selectedTrack=trackSchema.omit({clave:true}).strict();
export const editorialSchema=z.object({
 formato:z.literal('latitud-editorial-v1'),
 consulta:z.string(),mercados:schema.shape.mercados,paneles:schema.shape.paneles,
 fichas:z.array(z.object({panel:z.enum(['s','y']),mercado:z.string(),nombre:z.string(),fuente:z.string().url(),seleccion:z.array(selectedTrack).min(1).max(2),descubrir:z.number().int().min(1).max(10),solo10:z.number(),solo50:z.number()}).strict()),
 pares:schema.shape.pares,
 puntos:z.array(z.object({panel:z.enum(['s','y']),mercado:z.string(),unicos:z.array(z.boolean()).length(10)}).strict()),
 cruces10:z.array(z.object({panel:z.enum(['s','y']),a:z.string(),b:z.string(),temas:z.array(z.object({name:z.string(),a:z.number().int().min(1).max(10),b:z.number().int().min(1).max(10)}).strict()).max(10)}).strict()),
 bbyWow:z.array(z.object({mercado:z.string(),puesto:z.number().int().min(1).max(10)}).strict()),
 cierres:schema.shape.cierres,series:schema.shape.series.length(5),referencias:schema.shape.referencias
}).strict();
export type EditorialData=z.infer<typeof editorialSchema>;
export function readEditorialData():EditorialData{return editorialSchema.parse(JSON.parse(fs.readFileSync(path.join(process.cwd(),'content/editorial.json'),'utf8')));}
export function sharedRows(d:EditorialData,p:string,a:string,b:string){const r=d.cruces10.find(r=>r.panel===p&&((r.a===a&&r.b===b)||(r.a===b&&r.b===a)));return !r?[]:r.a===a?r.temas:r.temas.map(t=>({...t,a:t.b,b:t.a}));}
export function validateEditorial(d:EditorialData){
 if(Object.keys(d.mercados).length!==21||d.fichas.length!==35||d.pares.length!==578||d.puntos.length!==35)throw Error('Cobertura editorial inválida');
 for(const p of ['y','s']){const n=p==='y'?17:18;const fichas=d.fichas.filter(f=>f.panel===p);if(fichas.length!==n||new Set(fichas.map(f=>f.mercado)).size!==n)throw Error('Fichas editoriales duplicadas');
  for(const k of [10,50]){const rows=d.pares.filter(r=>r.panel===p&&r.corte===k);if(rows.length!==n*(n-1)/2||new Set(rows.map(r=>[r.a,r.b].sort().join('-'))).size!==rows.length)throw Error('Pares editoriales inválidos');}
 }
 for(const f of d.fichas){const expected=new Set([1,f.descubrir]);if(f.seleccion.length!==expected.size||!f.seleccion.every(t=>expected.has(t.puesto)&&safeMusic(t)&&t.alcance10<=t.alcance50))throw Error('Selección editorial inválida');const dots=d.puntos.filter(r=>r.panel===f.panel&&r.mercado===f.mercado);if(dots.length!==1||dots[0].unicos.filter(Boolean).length!==f.solo10)throw Error('Matriz editorial inválida');}
 const rows=d.pares.filter(r=>r.corte===10);if(d.cruces10.length!==rows.length||new Set(d.cruces10.map(r=>r.panel+'-'+[r.a,r.b].sort().join('-'))).size!==rows.length)throw Error('Cruces editoriales duplicados');
 for(const r of rows)if(sharedRows(d,r.panel,r.a,r.b).length!==r.n)throw Error('Cruce editorial inconsistente');
 if(d.bbyWow.length!==14||d.bbyWow.filter(r=>r.puesto===1).length!==4)throw Error('Historia BbY WOW inválida');
 for(const [a,b,n10,n50] of [['br','py',1,5],['ni','sv',9,41],['ar','br',0,0]] as const)for(const [k,n] of [[10,n10],[50,n50]])if(d.pares.find(r=>r.panel==='s'&&r.corte===k&&((r.a===a&&r.b===b)||(r.a===b&&r.b===a)))?.n!==n)throw Error('Par de referencia inválido');
}
