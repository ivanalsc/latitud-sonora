import type { NextConfig } from 'next';
const config: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  outputFileTracingIncludes: {'/*':['./content/*.json','./public/geo/americas.json']},
  outputFileTracingExcludes: {'/*':['./.private/**/*'],'next-server':['./.private/**/*']},
  experimental: { cpus: 2 },
  async headers() { return [{source: '/:path*', headers: [
    {key:'X-Content-Type-Options',value:'nosniff'},
    {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
    {key:'Content-Security-Policy',value:"default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src https://www.youtube-nocookie.com https://open.spotify.com; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"}
  ]}]; }
};
export default config;
