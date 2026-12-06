import {test,expect} from '@playwright/test';
test('Production study workspace requires no external requests',async({page,context})=>{
 test.setTimeout(120000);const external:string[]=[],errors:string[]=[];
 await context.route('**/*',route=>{const url=new URL(route.request().url());if(url.origin==='http://127.0.0.1:4173')return route.continue();external.push(url.href);return route.abort('internetdisconnected')});
 page.on('pageerror',e=>errors.push(e.message));await page.goto('/');await expect(page.getByRole('heading',{name:'Mission AIR 1 · JBIMS'})).toBeVisible();
 for(const name of ['Chapterwise Learning','Daily 60m revision','PYQ weightage','Concept drills','Content quality','Analytics','Notebook','Settings','CET tests']){
  await page.getByRole('navigation',{name:'Main navigation'}).getByRole('button',{name,exact:true}).click();await expect(page.getByRole('main',{name,exact:true})).toBeVisible();await expect(page.locator('.workspace-loading')).toHaveCount(0);
 }
 await page.getByRole('button',{name:'Start LR mastery test'}).click();await expect(page.getByRole('heading',{name:'Question 1 / 60'})).toBeVisible();await page.getByRole('radio').first().click();await page.reload();await page.getByRole('button',{name:'Resume saved session'}).click();await expect(page.getByRole('radio').first()).toHaveAttribute('aria-checked','true');await page.getByRole('button',{name:'Discard test',exact:true}).click();await page.getByRole('button',{name:'Discard without saving'}).click();
 await page.evaluate(()=>document.fonts.ready.then(()=>true));expect(external).toEqual([]);expect(errors).toEqual([]);
});
