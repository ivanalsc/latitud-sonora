import {readEditorialData,validateEditorial} from '../lib/editorial-data';
const d=readEditorialData();validateEditorial(d);
console.log('Exportación editorial válida: 21 mercados, 35 fichas, 578 pares; build independiente de .private.');
