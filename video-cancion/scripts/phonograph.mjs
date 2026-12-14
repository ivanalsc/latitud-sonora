import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
const data=JSON.parse(fs.readFileSync('docs/motion-candidates.json'));const a=data.find(a=>a.title.includes('Edison Phonograph'));
const r=await fetch(a.url,{signal:AbortSignal.timeout(180000)});if(!r.ok)throw Error('Download '+r.status);fs.writeFileSync('docs/phonograph-source.webm',Buffer.from(await r.arrayBuffer()));
execFileSync(resolve('../../Abro paréntesis/.tools/documentary-runtime/ffmpeg.exe'),['-v','error','-y','-ss','2','-i','docs/phonograph-source.webm','-t','8','-an','-vf','scale=1080:-2','-c:v','libx264','-preset','veryfast','-crf','20','public/media/phonograph.mp4']);
execFileSync(resolve('../../Abro paréntesis/.tools/documentary-runtime/ffmpeg.exe'),['-v','error','-y','-ss','1','-i','public/media/phonograph.mp4','-frames:v','1','docs/phonograph.jpg']);
const strip=s=>(s??'').replace(/<[^>]*>/g,'');const m=a.extmetadata,assets=JSON.parse(fs.readFileSync('src/assets.json'));assets.phonograph={file:'media/phonograph.mp4',title:a.title,author:strip(m.Artist?.value),url:a.descriptionurl,license:strip(m.LicenseShortName?.value),licenseURL:strip(m.LicenseUrl?.value),modifications:'Fragmento 00:02–00:10 sin sonido original. Evocación de la historia de los soportes, sin asignarle fecha de 1997.'};delete assets.recordvideo;fs.writeFileSync('src/assets.json',JSON.stringify(assets,null,2));console.log('PHONOGRAPH_READY');
