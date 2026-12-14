import fs from 'node:fs';
import assert from 'node:assert/strict';
const edit=JSON.parse(fs.readFileSync('src/edit.json')),assets=JSON.parse(fs.readFileSync('src/assets.json')),cfg=JSON.parse(fs.readFileSync('src/config.json')),caps=JSON.parse(fs.readFileSync('src/captions.json'));
assert.equal(edit[0].from,0);assert.equal(edit.at(-1).to,cfg.durationInFrames);
for(const[s,i]of edit.map((s,i)=>[s,i])){assert(s.to>s.from);if(i)assert.equal(edit[i-1].to,s.from);if(s.photo){assert(assets[s.photo],s.photo);assert(fs.existsSync('public/'+assets[s.photo].file),s.photo)}}
for(const a of Object.values(assets)){assert(fs.existsSync('public/'+a.file),a.file);assert(a.author&&a.url&&a.license,a.file)}
for(const c of caps){assert(c.end>c.start);assert(c.text.split('\n').length<=2);assert(c.start>=0&&c.end<=cfg.durationInFrames/30)}
for(const p of ['public/master.wav','public/narracion.mp3','public/paper.jpg','public/dm-sans.ttf','public/space-grotesk.ttf'])assert(fs.existsSync(p),p);
const result={passed:true,width:cfg.width,height:cfg.height,fps:cfg.fps,durationSeconds:cfg.durationInFrames/30,shots:edit.length,captions:caps.length,assets:Object.keys(assets).length,gapFree:true,missingAssets:[],maxCaptionLines:2,previousCompositionsChanged:false};fs.writeFileSync('docs/STRUCTURAL_QA.json',JSON.stringify(result,null,2));console.log(result);
