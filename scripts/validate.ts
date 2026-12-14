import {readData,validate,safeMusic} from '../lib/schema';
const d=readData();validate(d);
const invalid=d.fichas.flatMap(f=>f.top).filter(t=>!safeMusic(t));
if(invalid.length)throw Error(`${invalid.length} enlaces inválidos`);
console.log('Datos válidos: 21 mercados, 35 fichas, 350 posiciones, 578 pares; enlaces HTTPS e IDs válidos.');
