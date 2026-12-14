import {expect,test} from '@playwright/test';

test('Series opens a mixed untimed chapter and restores committed and pending responses',async({page})=>{
  await page.goto('/');
  const nav=page.getByRole('navigation',{name:'Main navigation'});
  await nav.getByRole('button',{name:'Chapterwise Learning',exact:true}).click();
  await page.getByRole('button',{name:'Test this chapter · 60 mixed questions'}).click();
  await expect(page.getByRole('heading',{name:/Question 1 \/ \d+/})).toBeVisible();
  const size=await page.locator('.cet-palette-grid button').count();expect(size).toBeGreaterThan(0);expect(size).toBeLessThanOrEqual(60);
  await expect(page.getByRole('timer')).toHaveCount(0);
  await page.getByRole('button',{name:'View solution'}).click();
  await expect(page.getByRole('list',{name:'Worked solution'})).toBeVisible();
  await expect(page.locator('.cet-palette-grid button small')).toHaveCount(size);
  await expect(page.getByRole('button',{name:'Submit',exact:true})).toBeDisabled();
  await page.getByRole('button',{name:'Hide solution'}).click();
  await page.getByRole('radio').first().click();
  await page.getByRole('button',{name:'View solution'}).click();
  await page.getByRole('button',{name:'Mark for Review & Next'}).click();
  await expect(page.getByRole('button',{name:'View solution'})).toHaveAttribute('aria-expanded','false');
  await page.getByRole('radio').nth(1).click();
  await page.reload();
  await page.getByRole('button',{name:'Resume saved session'}).click();
  await expect(page.getByRole('heading',{name:'Question 2 / '+size})).toBeVisible();
  await expect(page.getByRole('radio').nth(1)).toHaveAttribute('aria-checked','true');
  await expect(page.getByRole('button',{name:'Question 1 · Answered & marked for review',exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Save & Next'}).click();
  await page.getByRole('button',{name:'Submit',exact:true}).click();
  await page.getByRole('alertdialog').getByRole('button',{name:'Submit',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Series practice review'})).toBeVisible();
});

test('question palette hover preserves every status colour and current outline',async({page})=>{
  await page.goto('/');
  await page.getByRole('navigation',{name:'Main navigation'}).getByRole('button',{name:'Practice',exact:true}).click();
  await page.getByRole('button',{name:/Start \d+-question practice/}).click();
  const buttons=page.locator('.cet-palette-grid button');
  await expect(buttons.first()).toBeVisible();
  const check=async(index:number)=>{
    const button=buttons.nth(index);
    await page.locator('.cet-question-meta h2').hover();
    const appearance=()=>button.evaluate(el=>{const css=getComputedStyle(el);return {background:css.backgroundColor,color:css.color,outline:css.outlineColor,outlineStyle:css.outlineStyle,width:css.outlineWidth}});
    const before=await appearance();
    await button.hover();
    expect(await appearance()).toEqual(before);
    expect(await button.getAttribute('title')).toBeNull();
    expect(await button.getAttribute('aria-description')).toBeTruthy();
  };
  await check(0); // current, visited and unanswered
  await check(1); // unvisited
  await page.getByRole('button',{name:'Mark for Review & Next'}).click();
  await expect(buttons.nth(0)).toHaveClass(/cet-review/);
  await check(0);
  await page.getByRole('radio').first().click();
  await page.getByRole('button',{name:'Save & Next'}).click();
  await expect(buttons.nth(1)).toHaveClass(/cet-answered/);
  await check(1);
  await buttons.first().click();
  await page.getByRole('radio').first().click();
  await page.getByRole('button',{name:'Mark for Review & Next'}).click();
  await expect(buttons.nth(0)).toHaveClass(/cet-answeredReview/);
  await check(0);
});

test('three-level chapter selectors reset correctly and restrict choices to selected category in all sections',async({page})=>{
 await page.goto('/');await page.getByRole('navigation',{name:'Main navigation'}).getByRole('button',{name:'Practice',exact:true}).click();
 const choose=async(label:string,value:string)=>{await page.getByRole('combobox',{name:label,exact:true}).click();await page.getByRole('option',{name:value,exact:true}).click()};
 for(const [section,category] of [['Logical Reasoning','Series'],['Quantitative Aptitude','Arithmetic'],['VARC','Grammar'],['Abstract Reasoning','Figure Series']] as const){
  await choose('Section',section);await choose('Category',category);
  await expect(page.getByRole('combobox',{name:'Chapter',exact:true})).toContainText('All '+category+' topics (mixed)');
  await expect(page.getByRole('combobox',{name:'Category',exact:true})).toContainText('%');
  await page.getByRole('combobox',{name:'Chapter',exact:true}).click();
  const rows=page.getByRole('option');
  const options=await rows.locator('> span:first-child').allTextContents();
  await expect(rows.locator('.choice-share')).toHaveCount(options.length);
  for(const text of await rows.allTextContents())expect(text).not.toMatch(/PYQs?/);
  expect(options).not.toContain('Reverse percentages');
  if(category==='Arithmetic'){for(const title of ['Percentages','Ratio and Proportion','Averages','Profit, Loss and Discount','Time and Work','Pipes and Cisterns','Trains'])expect(options).toContain(title);expect(options).not.toContain('Number Series')}
  if(category==='Series'){for(const title of ['Number Series','Alphabet Series','Alphanumeric Series','Continuous Pattern Series'])expect(options).toContain(title);expect(options).not.toContain('Percentages')}
  await page.keyboard.press('Escape');
 }
 await choose('Section','Quantitative Aptitude');await choose('Category','Arithmetic');await choose('Chapter','Percentages');
 await expect(page.getByRole('button',{name:/Start \d+-question practice/})).toBeEnabled();
 await expect(page.getByRole('combobox',{name:'Category',exact:true})).toContainText('52.7%');
 await expect(page.getByRole('combobox',{name:'Chapter',exact:true})).toContainText('10.5%');
 await expect(page.locator('.studio-totals')).toContainText('5.6% of Quantitative Aptitude');
 await choose('Category','Algebra');await expect(page.getByRole('combobox',{name:'Chapter',exact:true})).toContainText('All Algebra topics (mixed)');
});
