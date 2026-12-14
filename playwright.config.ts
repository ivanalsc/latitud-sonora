import {defineConfig} from '@playwright/test';
const baseURL=process.env.PLAYWRIGHT_BASE_URL||'http://127.0.0.1:3000';
const port=new URL(baseURL).port||'3000';
export default defineConfig({testDir:'./tests/browser',workers:1,use:{baseURL,headless:true},webServer:{command:`npm run start -- --port ${port}`,url:baseURL,reuseExistingServer:true,timeout:120000},reporter:[['list'],['html',{open:'never'}]]});
