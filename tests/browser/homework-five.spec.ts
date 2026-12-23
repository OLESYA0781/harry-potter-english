import {test,expect} from '@playwright/test';
import {initial} from '../../src/data';
import {key} from '../../src/lessons/family/model';
for(const width of [320,390,820,1440])test(`Homework 6 transferred answers and four listening parts at ${width}`,async({page})=>{
 const seed={...initial,answers:{oldHomework:'keep','@vika/lesson/lesson-2b':{version:1,data:{...initial,answers:{[key('ui/block')]:'listening',[key('listening/first/1')]:'Previously saved answer',[key('listening/table/mia/0')]:'8',[key('listening/tf/2')]:'True',[key('plural/write/1')]:'Keep my grammar'}}}}};
 await page.addInitScript(state=>{if(!localStorage.getItem('hogwarts-english-v1'))localStorage.setItem('hogwarts-english-v1',JSON.stringify({version:3,data:state}));},seed);
 await page.setViewportSize({width,height:1000});await page.goto('/#/lessons/lesson-2b');
 await expect(page.getByLabel('Choose Lesson 5 block',{exact:true})).toHaveValue('missing');await expect(page.getByRole('heading',{name:'9. Speaking — Missing Information',exact:true})).toBeVisible();
 await expect(page.locator('.f2-mobile-menu option')).toHaveCount(10);await expect(page.locator('[data-block="listening"]')).toHaveCount(0);await expect(page.locator('audio')).toHaveCount(0);
 await page.getByLabel('Choose Lesson 5 block',{exact:true}).selectOption('interview',{force:true});await expect(page.getByRole('heading',{name:'10. Final Speaking — Family Interview',exact:true})).toBeVisible();
 await page.goto('/#/homework/6');await expect(page.getByRole('heading',{name:"Homework 6 — The Great New Year's Competition",exact:true})).toBeVisible();await expect(page.locator('#hw6-task-8')).toHaveCount(1);
 await page.locator('.homework-menu>summary').click();await expect(page.locator('.homework-menu a').first()).toHaveAttribute('href','#/homework/6');await page.locator('.homework-menu>summary').click();
 for(const [part,title] of [['a','Part A. First Listening'],['b','Part B. Second Listening'],['c','Part C. True or False'],['d','Part D. Answer the questions']])await expect(page.locator(`#f2-listening-${part}`).getByRole('heading',{name:title,exact:true})).toBeVisible();
 await expect(page.locator('#f2-listening-a textarea')).toHaveCount(3);await expect(page.locator('#f2-listening-b input[type=text]')).toHaveCount(20);await expect(page.locator('#f2-listening-c select')).toHaveCount(8);await expect(page.locator('#f2-listening-d textarea')).toHaveCount(5);
 const first=page.locator('[data-answer-id="listening/first/1"]'),age=page.getByLabel('Mia — Age',{exact:true}),tf=page.getByLabel('Listening statement 2',{exact:true});
 await expect(first).toHaveValue('Previously saved answer');await expect(age).toHaveValue('8');await expect(tf).toHaveValue('True');
 await first.fill('My new answer');await page.getByLabel('Jessica — Job or studies',{exact:true}).fill('My saved job');await tf.selectOption('False');
 await page.locator('[data-answer-id="listening/answers/5"]').fill('My own full answer.');await page.getByLabel('I have finished the table; facts not mentioned are left blank',{exact:true}).check();
 const names=page.locator('.f2-listening-table tbody th');await expect(names).toHaveText(['Mia','Jessica','Justin','Emma','David']);for(const name of await names.all())await expect(name).toHaveCSS('white-space','nowrap');
 if(width>720){const widths=await page.locator('.f2-listening-table tbody tr').first().locator('td').evaluateAll(cells=>cells.map(cell=>cell.getBoundingClientRect().width));expect(Math.max(...widths)-Math.min(...widths)).toBeLessThan(1);}
 await page.reload();await expect(first).toHaveValue('My new answer');await expect(age).toHaveValue('8');await expect(tf).toHaveValue('False');await expect(page.getByLabel('Jessica — Job or studies',{exact:true})).toHaveValue('My saved job');await expect(page.locator('[data-answer-id="listening/answers/5"]')).toHaveValue('My own full answer.');
 await expect(page.locator('.f2-teacher[aria-label="Lesson 5 teacher notes"]')).toHaveCount(0);await page.getByRole('button',{name:'Teacher mode',exact:true}).click();await expect(page.locator('.f2-teacher[aria-label="Lesson 5 teacher notes"]')).toContainText('Mark is from New York City in the USA.',{timeout:15000});await page.getByText('Saved responses in this block',{exact:true}).click();await expect(page.locator('.f2-teacher[aria-label="Lesson 5 teacher notes"]')).toContainText('My new answer');await page.getByRole('button',{name:'Exit teacher mode',exact:true}).click();await expect(page.locator('.f2-teacher[aria-label="Lesson 5 teacher notes"]')).toHaveCount(0);
 await expect(page.locator('.hw6-course')).not.toContainText(/Correct!|Try again!/);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.goto('/#/lessons/lesson-2b');await page.getByLabel('Choose Lesson 5 block',{exact:true}).selectOption('plurals',{force:true});await expect(page.locator('[data-answer-id="plural/write/1"]')).toHaveValue('Keep my grammar');await expect(page.locator('[data-answer-id^="listening/"]')).toHaveCount(0);
});
test('student account cannot open Homework 5 teacher notes',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('hogwarts-auth:undefined',JSON.stringify({user:{id:'test-learner',email:'ddarya.rr@gmail.com'}})));
 await page.goto('/#/homework/6');await expect(page.getByRole('button',{name:'Teacher mode',exact:true})).toHaveCount(0);await expect(page.locator('.f2-teacher[aria-label="Lesson 5 teacher notes"]')).toHaveCount(0);
});
