import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=process.cwd(),destination=path.join(root,'.private','vercel-repro-'+Date.now());
const files=fs.readFileSync('.private/deployment-files.txt','utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/).filter(Boolean);
assert.ok(files.includes('content/editorial.json')&&files.includes('content/notas.es.json'),'La exportación debe entrar en Git');
assert.ok(!files.some(f=>/^\.private\//.test(f)),'No se debe versionar .private');
fs.mkdirSync(destination,{recursive:true});let copied=0;
for(const file of files){if(!fs.existsSync(file))continue;assert.ok(!/^(?:node_modules|\.next)\//.test(file));const target=path.resolve(destination,file);assert.ok(target.startsWith(destination+path.sep));fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(path.resolve(root,file),target);copied++;}
assert.ok(!fs.existsSync(path.join(destination,'.private')));
fs.writeFileSync('.private/deployment-fixture-path.txt',destination);
console.log(`${copied} archivos copiados sin .private, node_modules ni .next.\n${destination}`);
