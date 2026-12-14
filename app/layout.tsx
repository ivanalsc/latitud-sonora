import type {Metadata} from 'next';
import {headers} from 'next/headers';
import './globals.css';
export const metadata:Metadata={title:{default:'Latitud Sonora · 01',template:'%s · Latitud Sonora'},description:'Una exploración musical de las listas de Latinoamérica.',  icons: {
    icon: [
      { url: '/favicon.ico' }
    ]}};
export default async function RootLayout({children}:{children:React.ReactNode}){const value=(await headers()).get('x-latitud-language');const lang=value==='pt'||value==='en'?value:'es';return <html lang={lang}><body>{children}</body></html>;}
