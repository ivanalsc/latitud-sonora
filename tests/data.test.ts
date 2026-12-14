import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readData,validate,pair,safeMusic} from '../lib/schema';
import {readEditorialData,sharedRows} from '../lib/editorial-data';
const d=readData();
test('cobertura, puestos únicos, selección y pares',()=>{validate(d);assert.equal(d.fichas.reduce((n,f)=>n+f.top.length,0),350);});
test('pares sin dirección, cero y ausencia separados',()=>{assert.equal(pair(d,'s','py','br',50)?.n,5);assert.equal(pair(d,'s','ar','br',10)?.n,0);assert.equal(pair(d,'s','pr','br',10),undefined);});
test('todos los cruces Top 10 corresponden a etiquetas observadas',()=>{for(const r of d.pares.filter(r=>r.corte===10)){const a=d.fichas.find(f=>f.panel===r.panel&&f.mercado===r.a)!,b=d.fichas.find(f=>f.panel===r.panel&&f.mercado===r.b)!;assert.equal(a.top.filter(t=>b.top.some(u=>u.clave===t.clave)).length,r.n);}});
test('fechas y null conservados; cinco series BR–PY',()=>{assert.equal(d.paneles.y.cierre,'2026-11-12');assert.equal(d.paneles.s.cierre,'2026-12-10');assert.equal(d.series.slice(9).length,5);assert.equal(d.series[9].py[0],null);});
test('enlaces seguros, IDs y dominios',()=>{for(const f of d.fichas)for(const t of f.top)assert.ok(safeMusic(t));const t=d.fichas[0].top[0];for(const url of ['javascript:alert(1)','http://www.youtube.com/results?search_query=x','https://evil.test/results?search_query=x'])assert.equal(safeMusic({...t,url}),null);});
test('la exportación conserva exactamente las selecciones y cruces del original',()=>{const e=readEditorialData();for(const f of e.fichas){const original=d.fichas.find(o=>o.panel===f.panel&&o.mercado===f.mercado)!;assert.equal(f.descubrir,original.descubrir);assert.deepEqual(f.seleccion,original.top.filter(t=>t.puesto===1||t.puesto===f.descubrir).map(t=>Object.fromEntries(Object.entries(t).filter(([key])=>key!=='clave'))));}for(const r of d.pares.filter(r=>r.corte===10)){const a=d.fichas.find(f=>f.panel===r.panel&&f.mercado===r.a)!,b=d.fichas.find(f=>f.panel===r.panel&&f.mercado===r.b)!;const expected=a.top.flatMap(t=>{const match=b.top.find(u=>u.clave===t.clave);return match?[{name:`${t.titulo} · ${t.artista}`,a:t.puesto,b:match.puesto}]:[];});assert.deepEqual(sharedRows(e,r.panel,r.a,r.b),expected);}assert.deepEqual(e.series,d.series.slice(9));});

