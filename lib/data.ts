import 'server-only';
import {cache} from 'react';
import {readData} from './schema';
import {readEditorialData} from './editorial-data';
export const data=cache(readEditorialData);
export const privateReview=()=>process.env.NODE_ENV==='development'&&process.env.LATITUD_PRIVATE_REVIEW==='1';
export function reviewFicha(panel:string,mercado:string){return privateReview()?readData().fichas.find(f=>f.panel===panel&&f.mercado===mercado):undefined;}
