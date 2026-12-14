import fs from 'node:fs';
fs.mkdirSync('docs/candidates',{recursive:true});
let all=[];
for(const [id,q] of [['discman','intitle:Discman Sony'],['wedding','wedding bride groom Argentina'],['table','Christmas dinner summer'],['cassette','intitle:Compact cassette']]){
 await new Promise(r=>setTimeout(r,4000));
 try{const p=new URLSearchParams({action:'query',format:'json',generator:'search',gsrsearch:q,gsrnamespace:'6',gsrlimit:'6',prop:'imageinfo',iiprop:'url|extmetadata|size',iiurlwidth:'1200'});const d=await(await fetch('https://commons.wikimedia.org/w/api.php?'+p)).json();
 for(const [i,v] of Object.values(d.query?.pages??{}).entries()){const a=v.imageinfo?.[0];if(!a)continue;const m=a.extmetadata??{},license=m.LicenseShortName?.value??'';if(!/CC BY|CC0|Public domain/.test(license))continue;const r=await fetch(a.thumburl??a.url);if(!r.ok)continue;const file=`docs/candidates/${id}-${i}.jpg`;fs.writeFileSync(file,Buffer.from(await r.arrayBuffer()));all.push({id,index:i,file,title:v.title,...a});console.log(id,i,v.title);}}
 catch(e){console.log(e.message)}
}
fs.writeFileSync('docs/candidates.json',JSON.stringify(all,null,2));
