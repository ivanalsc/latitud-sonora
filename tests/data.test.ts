import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readData,validate,pair,safeMusic} from '../lib/schema';
const d=readData();
test('cobertura, puestos únicos, selección y pares',()=>{validate(d);assert.equal(d.fichas.reduce((n,f)=>n+f.top.length,0),350);});
test('pares sin dirección, cero y ausencia separados',()=>{assert.equal(pair(d,'s','py','br',50)?.n,5);assert.equal(pair(d,'s','ar','br',10)?.n,0);assert.equal(pair(d,'s','pr','br',10),undefined);});
test('todos los cruces Top 10 corresponden a etiquetas observadas',()=>{for(const r of d.pares.filter(r=>r.corte===10)){const a=d.fichas.find(f=>f.panel===r.panel&&f.mercado===r.a)!,b=d.fichas.find(f=>f.panel===r.panel&&f.mercado===r.b)!;assert.equal(a.top.filter(t=>b.top.some(u=>u.clave===t.clave)).length,r.n);}});
test('fechas y null conservados; cinco series BR–PY',()=>{assert.equal(d.paneles.y.cierre,'2026-11-12');assert.equal(d.paneles.s.cierre,'2026-12-10');assert.equal(d.series.slice(9).length,5);assert.equal(d.series[9].py[0],null);});
test('enlaces seguros, IDs y dominios',()=>{for(const f of d.fichas)for(const t of f.top)assert.ok(safeMusic(t));const t=d.fichas[0].top[0];for(const url of ['javascript:alert(1)','http://www.youtube.com/results?search_query=x','https://evil.test/results?search_query=x'])assert.equal(safeMusic({...t,url}),null);});
