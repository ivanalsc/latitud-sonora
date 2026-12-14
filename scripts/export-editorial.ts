import fs from 'node:fs';
import {readData,validate} from '../lib/schema';
import {editorialSchema,validateEditorial} from '../lib/editorial-data';
const d=readData();validate(d);
const exported=editorialSchema.parse({
 formato:'latitud-editorial-v1',consulta:d.consulta,mercados:d.mercados,paneles:d.paneles,
 fichas:d.fichas.map(f=>({panel:f.panel,mercado:f.mercado,nombre:f.nombre,fuente:f.fuente,seleccion:f.top.filter(t=>t.puesto===1||t.puesto===f.descubrir).map(t=>Object.fromEntries(Object.entries(t).filter(([key])=>key!=='clave'))),descubrir:f.descubrir,solo10:f.solo10,solo50:f.solo50})),
 pares:d.pares,
 puntos:d.fichas.map(f=>({panel:f.panel,mercado:f.mercado,unicos:f.top.map(t=>t.alcance10===1)})),
 cruces10:d.pares.filter(r=>r.corte===10).map(r=>{const a=d.fichas.find(f=>f.panel===r.panel&&f.mercado===r.a)!,b=d.fichas.find(f=>f.panel===r.panel&&f.mercado===r.b)!;return {panel:r.panel,a:r.a,b:r.b,temas:a.top.flatMap(t=>{const match=b.top.find(u=>u.clave===t.clave);return match?[{name:`${t.titulo} · ${t.artista}`,a:t.puesto,b:match.puesto}]:[];})};}),
 bbyWow:d.fichas.filter(f=>f.panel==='y').flatMap(f=>{const t=f.top.find(t=>t.titulo==='BbY WOW');return t?[{mercado:f.mercado,puesto:t.puesto}]:[];}),
 cierres:d.cierres,series:d.series.slice(9),referencias:d.referencias
});
validateEditorial(exported);
fs.mkdirSync('content',{recursive:true});
fs.writeFileSync('content/editorial.json',JSON.stringify(exported,null,2)+'\n');
const notes=JSON.parse(fs.readFileSync('.private/Latitud_Sonora_01/web/notas.json','utf8'));
fs.writeFileSync('content/notas.es.json',JSON.stringify(notes,null,2)+'\n');
console.log(`Exportación editorial: ${exported.fichas.length} fichas, ${exported.fichas.reduce((n,f)=>n+f.seleccion.length,0)} selecciones. Sin listas completas ni claves de observación.`);

