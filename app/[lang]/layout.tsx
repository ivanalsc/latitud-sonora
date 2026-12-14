import {notFound} from 'next/navigation';
export default async function Layout({params,children}:{params:Promise<{lang:string}>;children:React.ReactNode}){const {lang}=await params;if(!['es','pt','en'].includes(lang))notFound();return <div lang={lang}>{children}</div>;}
