import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const origin=process.env.LATITUD_AUDIT_ORIGIN||'http://127.0.0.1:3000';
function files(p){return fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(p,e.name)):[path.join(p,e.name)]);}
for(const p of files('public'))assert.ok(!/latitud\.json|notas\.json|\.pdf$|observaciones|datos[\\/]/i.test(p),p);
for(const p of files('.next/static')){assert.ok(!p.endsWith('.map'),p);if(/\.(js|json|html)$/.test(p)){const s=fs.readFileSync(p,'utf8');for(const token of ['"alcance50":','"pares50":','"descubrir":','datos/observaciones.json'])assert.ok(!s.includes(token),`${token} exposed in ${p}`);}}
for(const route of ['/es','/es?market=py&panel=s','/es?market=pr&panel=y','/es/mercado/py?panel=s','/es/comparar?a=br&b=py&panel=s&k=50','/es/historias','/es/metodo']){
 for(const rsc of [false,true]){const res=await fetch(`${origin}${route}`,{headers:rsc?{RSC:'1'}:{}});const s=await res.text();assert.equal(res.status,200);assert.ok(!s.includes('data-testid="private-review"'));for(const token of ['"alcance50":','"pares50":','"descubrir":','datos/observaciones.json'])assert.ok(!s.includes(token),`${route}: ${token}`);}
}
for(const route of ['/.private/Latitud_Sonora_01/web/latitud.json','/datos/observaciones.json','/web/latitud.json','/Latitud_Sonora_01.pdf','/content/editorial.json','/content/notas.es.json'])assert.equal((await fetch(`${origin}${route}`)).status,404);
for(const file of files('.next/server').filter(f=>f.endsWith('.nft.json'))){const trace=JSON.parse(fs.readFileSync(file,'utf8'));assert.ok(!trace.files.some(f=>/(?:^|[\\/])\.private[\\/]/.test(f)),`Insumo privado empaquetado en ${file}`);}
console.log('Auditoría aprobada: public, bundles sin mapas de fuente, HTML, RSC y rutas privadas bloqueadas.');
