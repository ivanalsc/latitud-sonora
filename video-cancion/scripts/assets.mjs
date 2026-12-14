import fs from 'node:fs';
const targets=[['market','supermarket interior Argentina'],['taxi','Buenos Aires taxi'],['wedding','wedding ceremony Argentina'],['home','Buenos Aires apartment building'],['summer','Mar del Plata beach summer'],['discman','Sony Discman'],['stereo','Technics stereo system'],['cds','compact disc jewel case'],['vinyl','vinyl record turntable'],['cassette','audio cassette tape'],['ipod','iPod classic'],['computer','desktop computer 1997'],['headphones','headphones table'],['christmas','Argentina Christmas table'],['bus','Buenos Aires bus night'],['fan','table fan']];
const strip=x=>(x??'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
let out=fs.existsSync('src/assets.json')?JSON.parse(fs.readFileSync('src/assets.json')):{};
for(const [id,q]of targets){
 if(out[id])continue;
 await new Promise(r=>setTimeout(r,3500));
 try{
  let pages=[];
  for(let attempt=0;attempt<3;attempt++){
   const params=new URLSearchParams({action:'query',format:'json',generator:'search',gsrsearch:q+' filetype:bitmap',gsrnamespace:'6',gsrlimit:'5',prop:'imageinfo',iiprop:'url|extmetadata|size',iiurlwidth:'1600'});
   const r=await fetch('https://commons.wikimedia.org/w/api.php?'+params,{headers:{'User-Agent':'AbroParentesisVideo/1.0 (editorial educational video)'},signal:AbortSignal.timeout(40000)});const d=await r.json();pages=Object.values(d.query?.pages??{});if(pages.length)break;
   await new Promise(r=>setTimeout(r,1500));
  }
  const options=pages.flatMap(p=>{const a=p.imageinfo?.[0],m=a?.extmetadata??{};return a?[{title:p.title,...a,license:strip(m.LicenseShortName?.value),author:strip(m.Artist?.value),licenseURL:strip(m.LicenseUrl?.value)}]:[]}).filter(a=>/CC0|CC BY|Public domain/i.test(a.license)&&a.width>=600);
  if(!options.length){console.log('NO_ASSET',id);continue;}
  const a=options[0];const r=await fetch(a.thumburl??a.url,{signal:AbortSignal.timeout(60000)});if(!r.ok)throw Error('download '+r.status);const file='media/'+id+'.jpg';fs.writeFileSync('public/'+file,Buffer.from(await r.arrayBuffer()));
  out[id]={file,title:a.title,author:a.author,url:a.descriptionurl,license:a.license,licenseURL:a.licenseURL,width:a.width,height:a.height,modifications:'Recorte, montaje editorial, color y elementos superpuestos. No documenta un acontecimiento del guion.'};fs.writeFileSync('src/assets.json',JSON.stringify(out,null,2));console.log('ASSET',id,a.title,a.license);
 }catch(e){console.log('FAIL',id,e.message);}
}
