import fs from 'node:fs';
let all=[];
for(const[id,q]of [['recordvideo','turntable filetype:video'],['streetvideo','Buenos Aires street filetype:video'],['beachvideo','beach Argentina filetype:video'],['tablevideo','family eating food filetype:video']]){
 try{await new Promise(r=>setTimeout(r,3500));const p=new URLSearchParams({action:'query',format:'json',generator:'search',gsrsearch:q,gsrnamespace:'6',gsrlimit:'3',prop:'imageinfo',iiprop:'url|extmetadata|size'});const d=await(await fetch('https://commons.wikimedia.org/w/api.php?'+p)).json();for(const [i,v]of Object.values(d.query?.pages??{}).entries()){const a=v.imageinfo?.[0];if(!a)continue;const m=a.extmetadata??{},license=m.LicenseShortName?.value??'';if(!/CC BY|CC0|Public domain/.test(license))continue;all.push({id,index:i,title:v.title,...a});console.log(id,i,v.title,license,a.size)}}catch(e){console.log(e.message)}
}
fs.writeFileSync('docs/motion-candidates.json',JSON.stringify(all,null,2));
