import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {openBrowser,selectComposition,renderMedia} from '@remotion/renderer';
const edit=JSON.parse(fs.readFileSync('src/edit.json')),cfg=JSON.parse(fs.readFileSync('src/config.json'));
const F=process.env.FFMPEG_PATH??resolve('../../Abro paréntesis/.tools/documentary-runtime/ffmpeg.exe');
if(!fs.existsSync(F))throw Error('Definir FFMPEG_PATH con un FFmpeg completo.');
const h=createHash('sha256');for(const p of ['src/Elements.tsx','src/Scenes.tsx','src/index.tsx','src/edit.json','src/captions.json','src/assets.json','src/config.json'])h.update(fs.readFileSync(p));
const cache=resolve('cache/final-'+h.digest('hex').slice(0,12));fs.mkdirSync(cache,{recursive:true});
// Cadencia de recorte: 10 fps. Datos, vídeo, ventana y gesto final: 30 fps.
const fluid=s=>s.mode==='close'||s.mode==='chart'||s.mode==='tails'||s.mode==='skip'||s.mode==='rank'&&s.variant===1||s.mode==='chase'&&s.variant===3||s.mode==='quiet'&&s.photo==='phonograph'||s.mode==='christmas'&&s.variant===3;
const ranges=[];for(const s of edit){const step=fluid(s)?1:3;const p=ranges.at(-1);if(p&&p.step===step&&p.to===s.from)p.to=s.to;else ranges.push({from:s.from,to:s.to,step})}
fs.writeFileSync('docs/RENDER_CADENCE.json',JSON.stringify({outputFps:30,ranges,reason:'Cadencia de cutout por bloques; datos y acciones continuas a 30 fps. Cortes y audio conservan sus fotogramas reales.'},null,2));
const serveUrl=await bundle({entryPoint:resolve('src/index.tsx'),publicDir:resolve('public'),outDir:resolve('build-final')});console.log('FINAL_BUNDLE_READY',ranges.length,'blocks');
const browser=await openBrowser('chrome');const inputProps={includeAudio:false,includeCaptions:true};
try{
const composition=await selectComposition({serveUrl,id:'CuantoDuraUnaCancion',inputProps,puppeteerInstance:browser});
let files=[];
for(const [i,r]of ranges.entries()){
 const raw=join(cache,`${i}-raw.mp4`),output=join(cache,`${i}-30fps.mp4`);files.push(output);
 if(!fs.existsSync(raw)){let last=-1;await renderMedia({serveUrl,composition,inputProps,puppeteerInstance:browser,frameRange:[r.from,r.to-1],everyNthFrame:r.step,outputLocation:raw,codec:'h264',crf:17,x264Preset:'veryfast',pixelFormat:'yuv420p',imageFormat:'jpeg',jpegQuality:95,concurrency:2,muted:true,timeoutInMilliseconds:120000,onProgress:({progress})=>{const p=Math.floor(progress*10)*10;if(p!==last){last=p;console.log('FINAL_BLOCK',i+1,'/',ranges.length,p+'%',r.from,r.to)}}})}
 if(!fs.existsSync(output))execFileSync(F,['-v','error','-y','-i',raw,'-vf','fps=30,tpad=stop_mode=clone:stop_duration=0.2','-frames:v',String(r.to-r.from),'-an','-c:v','libx264','-preset','veryfast','-crf','17','-threads','2','-pix_fmt','yuv420p',output]);
 console.log('BLOCK_READY',i+1,'/',ranges.length);
}
fs.writeFileSync(join(cache,'concat.txt'),files.map(p=>`file '${p.replaceAll('\\','/')}'`).join('\n'));
execFileSync(F,['-v','error','-y','-f','concat','-safe','0','-i',join(cache,'concat.txt'),'-i',resolve('public/master.wav'),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-t',String(cfg.durationInFrames/30),'-movflags','+faststart',resolve('exports/cuanto-dura-una-cancion.mp4')]);
console.log('FINAL_READY',resolve('exports/cuanto-dura-una-cancion.mp4'));
}finally{await browser.close({silent:true})}
