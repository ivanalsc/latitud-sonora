import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync('docs/motion-candidates.json'));const a=data.find(a=>a.title.includes('Record player loop'));
const r=await fetch(a.url,{signal:AbortSignal.timeout(180000)});if(!r.ok)throw Error('Download '+r.status);const bytes=Buffer.from(await r.arrayBuffer());fs.writeFileSync('docs/record-source.mpg',bytes);console.log('DOWNLOADED',bytes.length);
