import assert from 'node:assert/strict';
for(const [port,expected] of [[3000,false],[3001,true]]){
 const response=await fetch(`http://127.0.0.1:${port}/es/mercado/py?panel=s`);
 assert.equal(response.status,200);
 const html=await response.text();
 assert.equal(html.includes('data-testid="private-review"'),expected);
 console.log(`${port}: ${expected?'revisión de desarrollo habilitada':'producción bloquea revisión privada'}`);
}
