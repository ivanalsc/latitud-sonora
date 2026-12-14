import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
for(const width of [390,1440])test(`modal de país, foco e historial ${width}`,async({page})=>{
 await page.setViewportSize({width,height:1000});await page.goto('/es?panel=y');
 const fills=await page.locator('.map-wrap svg a>path').evaluateAll(nodes=>Array.from(new Set(nodes.map(n=>n.getAttribute('fill')).filter(v=>v?.startsWith('#')))));
 expect(fills.length).toBe(17);
 const trigger=page.locator('.market-list [data-country="py"]');await trigger.click();
 const modal=page.locator('.country-modal');await expect(modal).toBeVisible();await expect(page).toHaveURL(/\/es\?.*market=py/);await expect(modal.locator('#country-title')).toHaveText('Paraguay');
 await expect(modal.locator('.music-pick')).toHaveCount(1);await expect(modal).toContainText('El líder también es la selección');await expect(page.locator('iframe')).toHaveCount(0);
 expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
 await page.screenshot({path:`output/modal-${width}.png`});
 await page.keyboard.press('Escape');await expect(modal).toHaveCount(0);await expect(trigger).toBeFocused();
 await trigger.click();await expect(modal).toBeVisible();await page.goBack();await expect(modal).toHaveCount(0);await page.goForward();await expect(modal).toBeVisible();
 await modal.getByRole('link',{name:/Spotify/}).click();await expect(modal.locator('.country-intro')).toContainText('10 de diciembre de 2026');await expect(page).toHaveURL(/panel=s/);await expect(modal.locator('.music-pick')).toHaveCount(2);await page.screenshot({path:`output/modal-spotify-${width}.png`});
 const player=modal.getByRole('button',{name:/Cargar reproductor/}).first();await player.click();await expect(page.locator('iframe')).toHaveCount(1);await page.keyboard.press('Escape');await expect(page.locator('iframe')).toHaveCount(0);await expect(modal).toBeVisible();await expect(player).toBeFocused();
 await modal.getByRole('button',{name:'Cerrar ficha'}).click();await expect(modal).toHaveCount(0);
});
test('enlace de modal reproducible, países sin ficha y tres idiomas',async({page})=>{
 for(const lang of ['es','pt','en']){await page.goto(`/${lang}?market=pr&panel=y`);await expect(page.locator('.country-modal')).toBeVisible();await expect(page.locator('.peek-empty')).toBeVisible();await expect(page.locator('iframe')).toHaveCount(0);await page.reload();await expect(page.locator('.country-modal')).toBeVisible();await page.keyboard.press('Escape');await expect(page).not.toHaveURL(/market=/);}
 await page.goto('/es?market=ve&panel=y');await page.locator('.peek-empty a').click();await expect(page.locator('.peek-songs')).toBeVisible();await expect(page).toHaveURL(/market=ve/);
});
