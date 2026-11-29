import { test,expect } from '@playwright/test';
for(const width of [320,390,820,1440])test(`Homework 4 original tasks and restoration at ${width}`,async({page})=>{
 await page.setViewportSize({width,height:1000});await page.goto('/#/homework/4');
 await expect(page.getByRole('heading',{name:'Homework — Lesson 4',exact:true})).toBeVisible();
 await page.locator('.homework-menu > summary').click();await expect(page.locator('.homework-menu a').first()).toHaveAttribute('href','#/homework/4');await page.locator('.homework-menu > summary').click();
 await expect(page.locator('.hw4-part')).toHaveCount(4);await expect(page.locator('.ct-exercise h2')).toHaveCount(8);
 await expect(page.locator('.ct-blog')).toContainText('Francisca');await expect(page.locator('.ct-blog')).toContainText('Finn');await expect(page.locator('.ct-blog strong')).toHaveText(['big','small','old','cold','tired','friendly']);
 for(const month of ['MAY','JUNE','JULY'])await expect(page.locator('.ct-blog')).toContainText(month);
 await expect(page.locator('#hw4-5d input')).toHaveCount(5);await expect(page.locator('#hw4-p96-3 input')).toHaveCount(12);await expect(page.locator('#hw4-p96-3 sup')).toHaveText(Array.from({length:13},(_,i)=>String(i+1)));
 await page.getByLabel('Page 19, Exercise 5D, gap 1',{exact:true}).fill('old');await page.getByLabel('Page 96, Exercise 3, gap 2',{exact:true}).fill('What');
 await expect(page.getByLabel('Workbook 1.08',{exact:true})).toHaveCount(1);await expect(page.getByLabel('Workbook 1.09',{exact:true})).toHaveCount(1);
 for(const audio of await page.locator('audio').all()){await expect.poll(()=>audio.evaluate(el=>(el as HTMLAudioElement).readyState)).toBeGreaterThan(0);expect(await audio.getAttribute('src')).not.toContain('1_04');}
 await page.getByRole('button',{name:'Photo B',exact:true}).click();await page.getByLabel('Student Card, Name',{exact:true}).fill('My own answer');
 await expect(page.locator('#hw4-3c textarea')).toHaveCount(6);await page.getByLabel('Exercise 3C, question 1',{exact:true}).fill('What is your surname?');
 const original=page.getByLabel('Original New students chat',{exact:true});await expect(original).toContainText('warsaw');await expect(original).toContainText('switzerland');await expect(original).toContainText('I’m noemi');await expect(original).toContainText('No, i’m not I’m in the UK.');
 await expect(page.locator('#hw4-8a input')).toHaveCount(6);await page.getByLabel('Exercise 8A, gap 1',{exact:true}).fill('Warsaw');
 const edit=page.getByLabel('Exercise 8B, message 1, Ewa',{exact:true});await expect(edit).toHaveValue('Hello everyone. I’m Ewa I’m from warsaw in Poland. Where are you from');await expect(edit).toHaveAttribute('autocapitalize','off');await expect(edit).toHaveAttribute('autocorrect','off');await expect(edit).toHaveAttribute('spellcheck','false');await edit.fill('My corrected message.');
 await expect(page.locator('#hw4-9 .hw4-profile')).toHaveCount(3);
 for(const image of await page.locator('.hw4-photo-choices img,.hw4-profiles img').all()){await image.scrollIntoViewIfNeeded();await expect.poll(()=>image.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);}
 await expect(page.locator('.hw4-source-missing')).toHaveCount(0);await expect(page.locator('#hw4-9')).toContainText('Meera');await expect(page.locator('#hw4-9')).toContainText('Birmingham, UK');await expect(page.locator('#hw4-9')).toContainText('Mexico City, Mexico');await page.getByLabel('Exercise 9, your chat messages',{exact:true}).fill('My original chat.\nSecond line.');
 await page.reload();await expect(edit).toHaveValue('My corrected message.');await expect(page.getByLabel('Student Card, Name',{exact:true})).toHaveValue('My own answer');await expect(page.getByRole('button',{name:'Photo B',exact:true})).toHaveAttribute('aria-pressed','true');await expect(page.getByLabel('Exercise 9, your chat messages',{exact:true})).toHaveValue('My original chat.\nSecond line.');
 await expect(original).toContainText('warsaw');await expect(page.locator('.ct-teacher')).toHaveCount(0);await page.getByRole('button',{name:'Teacher mode',exact:true}).click();await expect(page.locator('.ct-teacher')).toContainText('5 small');await expect(page.locator('.ct-teacher')).toContainText('My corrected message.');await page.getByRole('button',{name:'Exit teacher mode',exact:true}).click();
 await expect(page.locator('.hw4-homework')).not.toContainText(/Correct!|Incorrect!|Try again!|Peppa/);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.screenshot({path:`work/homework4-${width}.png`});
});
