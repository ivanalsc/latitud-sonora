'use client';
import {usePathname} from 'next/navigation';
import {langOf,copy} from '@/lib/i18n';
export default function ErrorPage({reset}:{reset:()=>void}){const c=copy(langOf(usePathname().split('/')[1]));return <main><section className="page-heading"><h1>{c.error}</h1><button onClick={reset}>{c.retry}</button></section></main>;}
