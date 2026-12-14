import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve,join} from 'node:path';
const h=createHash('sha256');for(const p of ['src/Elements.tsx','src/Scenes.tsx','src/index.tsx','src/edit.json','src/captions.json','src/assets.json','src/config.json'])h.update(fs.readFileSync(p));
const target=resolve('cache/final-'+h.digest('hex').slice(0,12));const old=fs.readdirSync('cache').filter(x=>x.startsWith('final-')).map(x=>resolve('cache',x)).find(x=>x!==target);if(!old)throw Error('Missing reviewed render cache');fs.mkdirSync(target,{recursive:true});
for(const i of [0,1,2,3,5,7])for(const suffix of ['raw.mp4','30fps.mp4']){const from=join(old,`${i}-${suffix}`);if(fs.existsSync(from)){fs.copyFileSync(from,join(target,`${i}-${suffix}`));console.log('REUSED_REVIEWED',i,suffix)}}
console.log('CAPTION_FIX_RANGES',[4,6,8,10]);
