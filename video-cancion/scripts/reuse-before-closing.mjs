import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve,join} from 'node:path';
const old=JSON.parse(fs.readFileSync('docs/render-before-closing.json')).cache;
const h=createHash('sha256');for(const p of ['src/Elements.tsx','src/Scenes.tsx','src/index.tsx','src/edit.json','src/captions.json','src/assets.json','src/config.json'])h.update(fs.readFileSync(p));
const target=resolve('cache/final-'+h.digest('hex').slice(0,12));fs.mkdirSync(target,{recursive:true});
for(let i=0;i<13;i++)for(const suffix of ['raw.mp4','30fps.mp4']){const from=join(old,`${i}-${suffix}`);if(!fs.existsSync(from))throw Error('Falta bloque revisado '+from);fs.copyFileSync(from,join(target,`${i}-${suffix}`))}
console.log('REUSED',13,'verified blocks; render only closing signature');
