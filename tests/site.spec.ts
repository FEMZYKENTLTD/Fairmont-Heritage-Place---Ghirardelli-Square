import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const routes=['/','/residences','/experience','/gallery','/visit','/sources','/privacy'];
for(const width of [390,768,1440]){
 test(`pages, links and accessibility at ${width}px`,async({page})=>{
  await page.setViewportSize({width,height:900});
  // External imagery is separately documented; network is restricted in the QA sandbox.
  await page.route('https://m.ahstatic.com/**',r=>r.abort());
  for(const route of routes){
   await page.goto('/#'+route);
   await expect(page.locator('h1')).toHaveCount(1);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
   const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
   expect(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
   const bad=await page.locator('a').evaluateAll(links=>links.map(l=>l.getAttribute('href')).filter(h=>!h||h==='#'||h.startsWith('javascript:')));
   expect(bad).toEqual([]);
  }
 });
}
test('residence filters and official destinations',async({page})=>{
 await page.goto('/#/residences');
 await page.getByRole('button',{name:'Two bedrooms',exact:true}).click();
 await expect(page.locator('.residence-grid article')).toHaveCount(1);
 await expect(page.getByRole('heading',{name:'Two-bedroom bay-view residence'})).toBeVisible();
 await page.getByRole('button',{name:'All residences'}).click();
 await expect(page.locator('.residence-grid article')).toHaveCount(4);
 await expect(page.locator('.header-cta')).toHaveAttribute('href',/fairmont.com/);
 await page.goto('/#/visit');
 await page.getByText('Can I book on this website?',{exact:true}).click();
 await expect(page.locator('details').first()).toHaveAttribute('open','');
 await expect(page.locator('.contact-item a')).toHaveAttribute('href','tel:+14152689900');
});
test('mobile menu and navigation',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/');
 const menu=page.getByRole('button',{name:'Open menu'});await menu.click();
 await expect(page.getByRole('button',{name:'Close menu'})).toHaveAttribute('aria-expanded','true');
 await page.getByRole('navigation').getByRole('link',{name:'The residences'}).click();
 await expect(page).toHaveURL(/residences/);
 await expect(page.getByRole('button',{name:'Open menu'})).toHaveAttribute('aria-expanded','false');
});
