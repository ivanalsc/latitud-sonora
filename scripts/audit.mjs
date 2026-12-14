import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
function files(p){return fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(p,e.name)):[path.join(p,e.name)]);}
for(const p of files('public'))assert.ok(!/latitud\.json|notas\.json|\.pdf$|observaciones|datos[\\/]/i.test(p),p);
for(const p of files('.next/static')){assert.ok(!p.endsWith('.map'),p);if(/\.(js|json|html)$/.test(p)){const s=fs.readFileSync(p,'utf8');for(const token of ['"alcance50":','"pares50":','"descubrir":','datos/observaciones.json'])assert.ok(!s.includes(token),`${token} exposed in ${p}`);}}
for(const route of ['/es','/es?market=py&panel=s','/es?market=pr&panel=y','/es/mercado/py?panel=s','/es/comparar?a=br&b=py&panel=s&k=50','/es/historias','/es/metodo']){
 for(const rsc of [false,true]){const res=await fetch(`http://127.0.0.1:3000${route}`,{headers:rsc?{RSC:'1'}:{}});const s=await res.text();assert.equal(res.status,200);assert.ok(!s.includes('data-testid="private-review"'));for(const token of ['"alcance50":','"pares50":','"descubrir":','datos/observaciones.json'])assert.ok(!s.includes(token),`${route}: ${token}`);}
}
for(const route of ['/.private/Latitud_Sonora_01/web/latitud.json','/datos/observaciones.json','/web/latitud.json','/Latitud_Sonora_01.pdf'])assert.equal((await fetch(`http://127.0.0.1:3000${route}`)).status,404);
console.log('Auditoría aprobada: public, bundles sin mapas de fuente, HTML, RSC y rutas privadas bloqueadas.');
