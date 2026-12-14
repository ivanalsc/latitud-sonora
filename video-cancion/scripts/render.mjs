import fs from 'node:fs';
import {resolve} from 'node:path';
import {bundle} from '@remotion/bundler';
import {openBrowser,selectComposition,renderStill,renderMedia} from '@remotion/renderer';
const mode=process.argv[2]??'audit',edit=JSON.parse(fs.readFileSync('src/edit.json'));
fs.mkdirSync('exports/revision',{recursive:true});
const serveUrl=await bundle({entryPoint:resolve('src/index.tsx'),publicDir:resolve('public'),outDir:resolve('build'),onProgress:p=>{if(p===100)console.log('BUNDLE_READY')}});
const browser=await openBrowser('chrome');
try{
 const inputProps={includeAudio:mode!=='audit',includeCaptions:true};
 const composition=await selectComposition({serveUrl,id:'CuantoDuraUnaCancion',inputProps,puppeteerInstance:browser});
 if(mode==='audit'){
  const selected=process.argv[3]?edit.filter(s=>process.argv[3].split(',').includes(String(s.id))):edit;
  for(const s of selected){const frame=s.from+Math.min(Math.round((s.to-s.from)*.55),65);await renderStill({serveUrl,composition,inputProps,frame,output:resolve(`exports/revision/${String(s.id).padStart(3,'0')}.jpg`),imageFormat:'jpeg',jpegQuality:88,scale:.5,puppeteerInstance:browser});console.log('STILL',s.id,s.mode)}
  const cover=await selectComposition({serveUrl,id:'PortadaCancion',puppeteerInstance:browser});await renderStill({serveUrl,composition:cover,frame:0,output:resolve('exports/portada-tiktok.png'),puppeteerInstance:browser});
 }else{
  const preview=mode==='preview';let last=-1;
  await renderMedia({serveUrl,composition,inputProps,puppeteerInstance:browser,outputLocation:resolve(preview?'exports/cuanto-dura-una-cancion-prueba.mp4':'exports/cuanto-dura-una-cancion.mp4'),codec:'h264',crf:preview?25:18,scale:preview?.5:1,x264Preset:'veryfast',pixelFormat:'yuv420p',audioCodec:'aac',audioBitrate:'256k',imageFormat:'jpeg',jpegQuality:preview?85:95,concurrency:3,timeoutInMilliseconds:120000,onProgress:({progress,renderedFrames})=>{const p=Math.floor(progress*100);if(p!==last){last=p;console.log('RENDER',mode,p+'%',renderedFrames)}}});
 }
}finally{await browser.close({silent:true})}
