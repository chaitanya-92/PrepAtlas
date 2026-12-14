import {test,expect,type Page} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const pages=['Dashboard','Exam roadmap','Daily planner','PYQ weightage','Chapterwise Learning','Daily 60m revision','Notebook','Practice','Concept drills','CET tests','Revision','Error log','Analytics','Content quality','Settings'];
const sizes=[{width:1440,height:900},{width:1100,height:720},{width:900,height:600}];
const navigate=async(page:Page,name:string)=>{await page.getByRole('navigation',{name:'Main navigation'}).getByRole('button',{name,exact:true}).click();await expect(page.getByRole('main',{name,exact:true})).toBeVisible();await expect(page.locator('.workspace-loading')).toHaveCount(0);await page.evaluate(()=>document.fonts.ready.then(()=>true));};
async function inspect(page:Page){return page.evaluate(()=>{
 const shell=document.querySelector('.sidebar')!,top=document.querySelector('.topbar')!,main=document.querySelector('.workspace')!;
 const rect=(el:Element)=>{const b=el.getBoundingClientRect();return {x:b.x,y:b.y,width:b.width,height:b.height,right:b.right,bottom:b.bottom}};
 const localOverflow=Array.from(main.querySelectorAll('.panel,.page,.lesson-scroll,.lesson-main,.practice-config')).filter(el=>el.clientWidth>0&&el.scrollWidth>el.clientWidth+2).slice(0,30).map(el=>({className:el.className,width:el.clientWidth,scrollWidth:el.scrollWidth}));
 return {viewport:{width:innerWidth,height:innerHeight},shell:rect(shell),topbar:rect(top),workspace:rect(main),shellColor:getComputedStyle(shell).backgroundColor,topbarColor:getComputedStyle(top).backgroundColor,rootOverflow:document.documentElement.scrollWidth-innerWidth,workspaceOverflow:main.scrollWidth-main.clientWidth,topbarOverflow:top.scrollWidth-top.clientWidth,localOverflow};
})}
for(const size of sizes)for(const theme of ['light','dark'])test('Visual inventory '+size.width+'x'+size.height+' '+theme,async({page},info)=>{
 test.setTimeout(180000);await page.setViewportSize(size);await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');await expect(page.getByRole('heading',{name:'Mission AIR 1 · JBIMS'})).toBeVisible();
 if(theme==='dark')await page.getByRole('button',{name:'Toggle theme'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
 const report=[];await mkdir(info.outputDir,{recursive:true});for(const [i,name] of pages.entries()){
  await navigate(page,name);await page.mouse.move(size.width-2,size.height-2);await page.evaluate(()=>new Promise<void>(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
  const layout=await inspect(page);report.push({route:name,theme,...layout});await page.screenshot({path:info.outputPath(String(i+1).padStart(2,'0')+'-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.png'),animations:'disabled',caret:'hide'});
  expect.soft(layout.shellColor,name+' unified shell').toBe(layout.topbarColor);expect.soft(layout.rootOverflow,name+' root overflow').toBeLessThanOrEqual(1);
  expect.soft(layout.topbarOverflow,name+' topbar overflow').toBeLessThanOrEqual(2);
  expect.soft(layout.workspace.right,name+' workspace right boundary').toBeLessThanOrEqual(size.width+1);
  expect.soft(layout.workspace.bottom,name+' workspace bottom boundary').toBeLessThanOrEqual(size.height+1);
 }
 await writeFile(info.outputPath('visual-layout-report.json'),JSON.stringify(report,null,2));console.log('Captured '+report.length+' routes at '+size.width+'x'+size.height+' '+theme+'; internal overflow candidates: '+report.reduce((n,r)=>n+r.localOverflow.length,0));
});
test('Capture key active workflow states',async({page},info)=>{
 test.setTimeout(90000);await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');await mkdir(info.outputDir,{recursive:true});const shot=async(name:string)=>{await page.evaluate(()=>document.fonts.ready.then(()=>true));await page.screenshot({path:info.outputPath(name+'.png'),animations:'disabled',caret:'hide'})};
 await navigate(page,'Practice');await page.getByRole('button',{name:/Start \d+-question practice/}).click();await expect(page.getByRole('heading',{name:/Question 1 \/ /})).toBeVisible();await shot('practice-active');await page.getByRole('button',{name:'Discard practice'}).click();await shot('practice-discard-dialog');await page.getByRole('alertdialog').getByRole('button',{name:'Discard',exact:true}).click();
 await navigate(page,'CET tests');await page.getByRole('button',{name:'Start LR mastery test'}).click();await expect(page.getByRole('heading',{name:'Question 1 / 60'})).toBeVisible();await page.getByRole('radio').first().click();await shot('timed-test-active');await page.reload();await expect(page.getByRole('heading',{name:'Interrupted session'})).toBeVisible();await shot('interrupted-session');await page.getByRole('button',{name:'Resume saved session'}).click();await page.getByRole('button',{name:'Discard test',exact:true}).click();await page.getByRole('button',{name:'Discard without saving'}).click();
 await navigate(page,'Content quality');await page.getByRole('combobox',{name:'Workspace'}).click();await page.getByRole('option',{name:'Calibration evidence',exact:true}).click();await expect(page.getByRole('heading',{name:'Question quality & external calibration'})).toBeVisible();await shot('calibration-evidence');
 await navigate(page,'Daily 60m revision');await page.getByRole('button',{name:'Chapter memory',exact:true}).click();await expect(page.getByRole('heading',{name:'Chapter memory library'})).toBeVisible();await shot('chapter-memory');
});
