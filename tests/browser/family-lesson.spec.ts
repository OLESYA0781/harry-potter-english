import type {Page} from '@playwright/test';
async function go(page:Page,block:string){const select=page.getByLabel('Choose Lesson 5 block',{exact:true});if(await select.isVisible())await select.selectOption(block);else await page.locator(`.f2-sidebar button[data-block="${block}"]`).click();}
import { test,expect } from '@playwright/test';
import { blocks } from '../../src/lessons/family/data';
for(const width of [320,390,820,1440])test(`Family lesson layout, all responses and navigation at ${width}`,async({page})=>{
 test.setTimeout(120000);await page.setViewportSize({width,height:1000});await page.goto('/#/lessons/lesson-2b');
 await expect(page.getByRole('heading',{name:'Lesson 5 Family and Friends'})).toBeVisible();
 await page.locator('.lesson-menu:not(.homework-menu)>summary').click();await expect(page.locator('.lesson-menu:not(.homework-menu) li a').first()).toHaveAttribute('href','#/lessons/lesson-2b');await page.locator('.lesson-menu:not(.homework-menu)>summary').click();
 await expect(page.locator('.f2-character')).toHaveCount(4);await expect(page.locator('.f2-bag')).toHaveCount(4);
 const saved:Record<string,string|boolean>={};
 for(const [block] of blocks){
  await go(page,block);
  await expect(page.locator('.f2-main')).not.toContainText(/Correct!|Try again!|Incorrect!/);
  await expect(page.locator('.f2-teacher')).toHaveCount(0);
  if(block==='vocabulary'){
   await expect(page.locator('.f2-vocab-pairs .f2-word-pair')).toHaveCount(8);
   await expect(page.locator('.f2-main img,.f2-main [role=img],.f2-main svg')).toHaveCount(0);
   for(const pair of await page.locator('.f2-word-pair').all()){
    const left=await pair.locator('.f2-word').first().boundingBox(),right=await pair.locator('.f2-word').last().boundingBox();
    expect(right!.x).toBeGreaterThan(left!.x+left!.width);expect(Math.abs(left!.y-right!.y)).toBeLessThan(2);
   }
  }
  if(block==='possessive'){await expect(page.locator('#f2-poss-meaning select')).toHaveCount(10);await expect(page.locator('#f2-poss-phrases textarea')).toHaveCount(8);}
  if(block==='detective'){
   await expect(page.locator('.f2-family-reference').first().locator('.f2-tree-person')).toHaveCount(9);
   await page.locator('.f2-tree-dock>summary').click();await expect(page.locator('.f2-tree-dock')).toHaveAttribute('open','');await page.locator('.f2-tree-dock>summary').click();
  }
  if(block==='challenge')await expect(page.locator('.f2-main textarea')).toHaveCount(12);
  if(block==='listening'){
   const names=page.locator('.f2-listening-table tbody th');await expect(names).toHaveText(['Mia','Jessica','Justin','Emma','David']);
   for(const name of await names.all())await expect(name).toHaveCSS('white-space','nowrap');
   if(width>720){
    const widths=await page.locator('.f2-listening-table tbody tr').first().locator('td').evaluateAll(cells=>cells.map(cell=>cell.getBoundingClientRect().width));
    expect(Math.max(...widths)-Math.min(...widths)).toBeLessThan(1);
    expect(await names.first().evaluate(el=>el.getBoundingClientRect().width)).toBeCloseTo(110,0);
   }
  }

  if(block==='missing'){
   await expect(page.locator('.f2-person-card input')).toHaveCount(6);
   await expect(page.locator('.f2-person-card')).not.toContainText(['Sarah is','Pizza','Chef','How old is Alice?']);
  }
  for(const field of await page.locator('.f2-main [data-answer-id]').all()){
   const id=(await field.getAttribute('data-answer-id'))!,tag=await field.evaluate(el=>el.tagName.toLowerCase());
   if(tag==='select'){await field.selectOption({index:1});saved[id]=await field.inputValue();}
   else if(await field.getAttribute('type')==='checkbox'){await field.check();saved[id]=true;}
   else {saved[id]=`My answer for ${id}`;await field.fill(saved[id] as string);}
  }
  if(block==='pronunciation'){
   for(const card of await page.locator('.f2-stress-grid>article').all())await expect(card.locator('.f2-syllables button')).toHaveText(['1','2','3','4']);
   await page.getByRole('button',{name:'computer — stressed syllable 2',exact:true}).click();saved['stress/computer/syllable']='2';
  }
  if(['warmup','vocabulary','detective'].includes(block))await page.locator('.f2-course').screenshot({path:`work/family-${block}-${width}.png`});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`page overflow in ${block}`).toBe(true);
 }
 await page.reload();await expect(page.getByLabel('Choose Lesson 5 block',{exact:true})).toHaveValue('interview');
 for(const [block] of blocks){
  await go(page,block);
  for(const field of await page.locator('.f2-main [data-answer-id]').all()){
   const id=(await field.getAttribute('data-answer-id'))!;
   if(typeof saved[id]==='boolean')await expect(field).toBeChecked();else await expect(field).toHaveValue(saved[id] as string);
  }
 }
 await go(page,'pronunciation');await expect(page.getByRole('button',{name:'computer — stressed syllable 2',exact:true})).toHaveAttribute('aria-pressed','true');
 await go(page,'possessive');await page.locator('.f2-heading .teacher-toggle').click();await expect(page.locator('.f2-heading .teacher-toggle')).toHaveAttribute('aria-pressed','true');await expect(page.locator('.f2-teacher')).toContainText('Possessive; Is',{timeout:15000});await page.getByRole('button',{name:'Exit teacher mode',exact:true}).click();await expect(page.locator('.f2-teacher')).toHaveCount(0);
 await page.goto('/#/vocabulary/lesson-2b');await expect(page.locator('.vocab-entry')).toHaveCount(30);await expect(page.locator('thead')).toContainText('Example');await page.getByRole('searchbox').fill('cousin');await expect(page.locator('.vocab-entry')).toContainText('двоюродный брат или двоюродная сестра');await expect(page.locator('.vocab-entry')).toContainText('My cousin lives in London.');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
test('student account never receives a teacher panel in the lesson UI',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('hogwarts-auth:undefined',JSON.stringify({user:{id:'test-learner',email:'ddarya.rr@gmail.com'}})));
 await page.goto('/#/lessons/lesson-2b');await expect(page.locator('.f2-course').getByRole('button',{name:'Teacher mode',exact:true})).toHaveCount(0);
 await go(page,'missing');await expect(page.locator('.f2-teacher')).toHaveCount(0);await expect(page.locator('.f2-main')).not.toContainText('What is his favourite food?');
});
test('teacher cards, audio keys and saved responses stay behind the existing teacher toggle',async({page})=>{
 await page.goto('/#/lessons/lesson-2b');await go(page,'missing');await expect(page.locator('.f2-main')).not.toContainText('Pizza');
 await page.locator('[data-answer-id="missing/alice/age"]').fill('My answer');
 await page.locator('.f2-heading .teacher-toggle').click();await expect(page.locator('.f2-teacher')).toContainText('Favourite food: Pizza',{timeout:15000});await expect(page.locator('.f2-teacher')).toContainText('My answer');
 await go(page,'listening');await expect(page.locator('.f2-teacher')).toContainText('Mark is from New York City in the USA.');await expect(page.locator('.f2-teacher')).toContainText('Jessica and her husband have a restaurant in Paris.');
 await page.locator('.f2-heading .teacher-toggle').click();await expect(page.locator('.f2-teacher')).toHaveCount(0);await expect(page.locator('.f2-main')).not.toContainText('Mark is from New York City in the USA.');
});
