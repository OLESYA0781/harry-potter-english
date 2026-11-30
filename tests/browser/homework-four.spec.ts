import { test,expect } from '@playwright/test';
for(const width of [320,390,820,1440])test(`Homework 4 original tasks and restoration at ${width}`,async({page})=>{
 await page.setViewportSize({width,height:1000});await page.goto('/#/homework/4');
 await expect(page.getByRole('heading',{name:'Homework — Lesson 4',exact:true})).toBeVisible();
 await page.locator('.homework-menu > summary').click();await expect(page.locator('.homework-menu a').first()).toHaveAttribute('href','#/homework/4');await page.locator('.homework-menu > summary').click();
 await expect(page.locator('.hw4-part')).toHaveCount(5);await expect(page.locator('.ct-exercise h2')).toHaveCount(8);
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
 const part5=page.locator('#hw4-part-5');await expect(page.locator('.hw4-part').last()).toHaveAttribute('id','hw4-part-5');
 await expect(part5.getByRole('heading',{name:"Part 5. You've Got a Letter!",exact:true})).toBeVisible();
 await expect(part5.locator('textarea,input:not([type=checkbox]),[contenteditable]')).toHaveCount(0);await expect(part5.getByRole('checkbox')).toHaveCount(1);
 const letter=part5.getByRole('article',{name:'Letter from Emma'});
 const expectedLetter=[
  'Dear Vika,',
  'My name is Emma and I am from Australia. I live in a small town.',
  'I love books and I have a lot of them in my room. My favourite place in town is an old bookshop. I usually go there on Saturdays.',
  'I have a big school bag. Inside my bag, I always have a notebook, a bottle of water and a small purse. I often write stories in my notebook.',
  'I have some interesting questions for you!',
  'What three things do you always have in your school bag?',
  'What is your favourite place in your town? Why?',
  'What school subjects are easy for you? What subjects are difficult?',
  'What country do you want to visit? Why?',
  "Now it's your turn! Ask me some interesting questions. I love answering questions about my life!",
  'Write back soon!','Your new friend,','Emma',
 ];
 expect((await letter.locator('p,li').allTextContents()).map(text=>text.replace(/\s+/g,' ').trim())).toEqual(expectedLetter);
 await expect(letter.locator('.hw4-emma-question')).toHaveCount(7);await expect(letter.locator('ol')).toHaveCSS('list-style-type','decimal');await expect(letter).not.toContainText(/[А-Яа-яЁё]/);
 await expect(part5.locator('.hw4-emma-mission')).toContainText('Write a letter to Emma. Answer all seven questions in full sentences.');
 await expect(part5.locator('.hw4-emma-mission li')).toHaveText(['Australia;','food;','family;','weekends;','favourite things.']);
 const owl=part5.locator('.hw4-emma-delivery img');await owl.scrollIntoViewIfNeeded();await expect.poll(()=>owl.evaluate(image=>(image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
 const mark=part5.getByRole('checkbox',{name:'Выполнено в тетради',exact:true});await mark.check();await page.reload();await expect(mark).toBeChecked();
 await expect(page.getByLabel('Exercise 9, your chat messages',{exact:true})).toHaveValue('My original chat.\nSecond line.');
 await mark.uncheck();await page.reload();await expect(mark).not.toBeChecked();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await part5.screenshot({path:`work/homework4-letter-${width}.png`});
 await page.screenshot({path:`work/homework4-${width}.png`});
});
