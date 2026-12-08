import {expect,test} from '@playwright/test';

test('Series opens a mixed untimed chapter and restores committed and pending responses',async({page})=>{
  await page.goto('/');
  const nav=page.getByRole('navigation',{name:'Main navigation'});
  await nav.getByRole('button',{name:'Chapterwise Learning',exact:true}).click();
  await page.getByRole('button',{name:'Test this chapter · 40 mixed questions'}).click();
  await expect(page.getByRole('heading',{name:'Question 1 / 40'})).toBeVisible();
  await expect(page.locator('.cet-palette-grid button')).toHaveCount(40);
  await expect(page.getByRole('timer')).toHaveCount(0);
  await page.getByRole('button',{name:'View solution'}).click();
  await expect(page.getByLabel('Worked solution')).toBeVisible();
  await expect(page.getByRole('button',{name:'Submit',exact:true})).toBeDisabled();
  await page.getByRole('button',{name:'Hide solution'}).click();
  await page.getByRole('radio').first().click();
  await page.getByRole('button',{name:'View solution'}).click();
  await page.getByRole('button',{name:'Mark for Review & Next'}).click();
  await expect(page.getByRole('button',{name:'View solution'})).toHaveAttribute('aria-expanded','false');
  await page.getByRole('radio').nth(1).click();
  await page.reload();
  await page.getByRole('button',{name:'Resume saved session'}).click();
  await expect(page.getByRole('heading',{name:'Question 2 / 40'})).toBeVisible();
  await expect(page.getByRole('radio').nth(1)).toHaveAttribute('aria-checked','true');
  await expect(page.getByRole('button',{name:'Question 1 · Answered & marked for review',exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Save & Next'}).click();
  await page.getByRole('button',{name:'Submit',exact:true}).click();
  await page.getByRole('alertdialog').getByRole('button',{name:'Submit',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Series practice review'})).toBeVisible();
});
