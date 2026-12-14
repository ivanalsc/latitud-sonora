import {NextRequest,NextResponse} from 'next/server';
export function proxy(request:NextRequest){
 const language=request.nextUrl.pathname.split('/')[1];
 const requestHeaders=new Headers(request.headers);
 requestHeaders.set('x-latitud-language',['es','pt','en'].includes(language)?language:'es');
 return NextResponse.next({request:{headers:requestHeaders}});
}
export const config={matcher:['/es/:path*','/pt/:path*','/en/:path*']};
