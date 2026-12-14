import 'server-only';
import {cache} from 'react';
import {readData} from './schema';
export const data=cache(readData);
export const privateReview=()=>process.env.NODE_ENV==='development'&&process.env.LATITUD_PRIVATE_REVIEW==='1';
