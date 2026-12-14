import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('teclado sin audio, alcance conserva tema, capa y 200% equivalente',async({page})=>{
 await page.setViewportSize({width:720,height:500}); // área CSS equivalente a 1440x1000 con zoom 200%
 await page.goto('/es');await page.keyboard.press('Tab');await expect(page.locator('.skip')).toBeFocused();await page.keyboard.press('Enter');
 for(let i=0;i<20;i++){await page.keyboard.press('Tab');if(await page.getByRole('combobox',{name:'Mercado',exact:true}).evaluate(el=>el===document.activeElement))break;}
 await expect(page.getByRole('combobox',{name:'Mercado',exact:true})).toBeFocused();await page.keyboard.press('p');await page.keyboard.press('Enter');
 await expect(page).toHaveURL(/market=/);await expect(page.locator(".country-modal")).toBeVisible();await expect(page.locator('iframe')).toHaveCount(0);
 await page.goto('/es/mercado/ar?panel=s');const song=page.locator('.song').nth(1);const title=await song.locator(':scope > h2').innerText();await song.locator('.pick-detail').first().locator('summary').click();await song.getByRole('button',{name:'Top 50',exact:true}).focus();await page.keyboard.press('Enter');await expect(song.locator(':scope > h2')).toHaveText(title);await expect(song.locator('[aria-live]')).toContainText('10/18');
 await page.goto('/es?panel=y&layer=unique');await expect(page.locator('.map-wrap')).toContainText('0 → 10');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
for(const route of ['/es/mercado/py?panel=s','/es/comparar?a=br&b=py&panel=s&k=50','/pt/historias','/en/metodo'])test(`axe ${route}`,async({page})=>{await page.goto(route);const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);});
test('sin conexiones a terceros antes de acción y rutas inválidas',async({page})=>{const external:string[]=[];page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:3000'))external.push(r.url());});await page.goto('/es/mercado/py?panel=s');await page.waitForLoadState('networkidle');expect(external).toEqual([]);expect((await page.goto('/es/comparar?a=invalid&b=br'))?.status()).toBe(404);expect((await page.goto('/es/no-existe'))?.status()).toBe(404);});

