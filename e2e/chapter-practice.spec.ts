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

test('chapter mastery exposes actual chapters and named parts in all sections',async({page})=>{
 await page.goto('/');await page.getByRole('navigation',{name:'Main navigation'}).getByRole('button',{name:'Practice',exact:true}).click();
 for(const [section,expected] of [['Logical Reasoning',['Number Series','Alphabet Series','Blood Relations','Syllogism']],['Quantitative Aptitude',['Percentages','Ratio and Proportion','Averages','Profit, Loss and Discount','Time and Work','Pipes and Cisterns','Quadratic Equations','Bar Graphs','Probability']],['VARC',['Reading Comprehension','Grammar','Para Jumbles']],['Abstract Reasoning',['Figure Series','Figure Analogy','Cubes and Dice','Paper Folding and Cutting']]] as const){
  await page.getByRole('combobox',{name:'Section',exact:true}).click();await page.getByRole('option',{name:section,exact:true}).click();
  await page.getByRole('combobox',{name:'Chapter',exact:true}).click();const options=await page.getByRole('option').allTextContents();
  for(const label of expected)expect(options).toContain(label);
  expect(options).not.toContain('Reverse percentages');await page.keyboard.press('Escape');
 }
 await page.getByRole('combobox',{name:'Section',exact:true}).click();await page.getByRole('option',{name:'Quantitative Aptitude',exact:true}).click();
 await page.getByRole('combobox',{name:'Chapter',exact:true}).click();await page.getByRole('option',{name:'Percentages',exact:true}).click();
 await expect(page.getByRole('button',{name:/Start \d+-question practice/})).toBeEnabled();
});
