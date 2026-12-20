import {test,expect} from '@playwright/test';
import {relatives,presents} from '../../src/lessons/newYear/data';
for(const width of [320,820,1440])test(`New Year warm-up, reveals and choices at ${width}px`,async({page})=>{
 test.setTimeout(90000);await page.setViewportSize({width,height:1000});await page.goto('/#/lessons/lesson-6');
 await expect(page.getByRole('heading',{name:'The Perfect New Year’s Present',exact:true})).toBeVisible();
 await expect(page.locator('.ny-gift')).toHaveCount(12);await expect(page.locator('.ny-gift h3')).toHaveText(presents.map(p=>p.label));await expect(page.locator('.ny-relative')).toHaveCount(8);
 await expect(page.locator('.ny-description')).toHaveCount(0);await expect(page.locator('.ny-relatives select')).toHaveCount(0);await expect(page.locator('#ny-extra-questions')).toHaveCount(0);
 const cards=page.locator('.ny-relative');
 for(let i=0;i<8;i++){
  await cards.nth(i).getByRole('button',{name:'Показать описание',exact:true}).click();
  await expect(page.locator('.ny-description')).toHaveCount(1);await expect(cards.nth(i).locator('.ny-description')).toHaveText(relatives[i].text);
  await cards.nth(i).getByRole('button',{name:'Скрыть описание',exact:true}).click();await expect(page.locator('.ny-description')).toHaveCount(0);
 }
 await cards.nth(0).getByRole('button',{name:'Показать описание',exact:true}).click();await cards.nth(1).getByRole('button',{name:'Показать описание',exact:true}).click();await expect(cards.nth(0).locator('.ny-description')).toHaveCount(0);
 for(let i=0;i<8;i++){if(await cards.nth(i).getByRole('button',{name:'Показать описание',exact:true}).isVisible())await cards.nth(i).getByRole('button',{name:'Показать описание',exact:true}).click();await page.getByLabel(`Present for ${relatives[i].label}`,{exact:true}).selectOption(String(i+1));}
 await expect(page.locator('.ny-selection')).toHaveCount(8);await expect(page.locator('.ny-gift')).toHaveCount(12);await expect(page.locator('[data-present="1"]')).toContainText("Emma's mother");
 await cards.nth(0).getByRole('button',{name:'Показать описание',exact:true}).click();await page.getByLabel("Present for Emma's mother",{exact:true}).selectOption('12');await expect(cards.nth(0).locator('.ny-selection')).toContainText('Big black headphones');await expect(page.locator('[data-present="1"] .ny-assigned')).toHaveCount(0);
 await page.getByRole('button',{name:"Отменить подарок для Jack's father",exact:true}).click();await expect(cards.nth(1).locator('.ny-selection')).toHaveCount(0);
 await page.getByRole('button',{name:'Дополнительные вопросы',exact:true}).click();await expect(page.locator('#ny-extra-questions li')).toHaveCount(10);await page.getByRole('button',{name:'Скрыть дополнительные вопросы'}).click();await expect(page.locator('#ny-extra-questions')).toHaveCount(0);
 await page.reload();await expect(page.locator('.ny-description')).toHaveCount(0);await cards.nth(0).getByRole('button',{name:'Показать описание',exact:true}).click();await expect(page.getByLabel("Present for Emma's mother",{exact:true})).toHaveValue('12');await cards.nth(1).getByRole('button',{name:'Показать описание',exact:true}).click();await expect(page.getByLabel("Present for Jack's father",{exact:true})).toHaveValue('');await cards.nth(1).getByRole('button',{name:'Скрыть описание',exact:true}).click();await expect(page.locator('.ny-description')).toHaveCount(0);
 const notes=page.getByRole('complementary',{name:'Lesson 6 teacher notes'});await expect(notes).toHaveCount(0);await page.getByRole('button',{name:'Teacher mode',exact:true}).click();await expect(notes.locator('.ny-teacher-descriptions article')).toHaveCount(8);for(const person of relatives)await expect(notes).toContainText(person.text);await expect(page.locator('.ny-relative .ny-description')).toHaveCount(0);await page.getByRole('button',{name:'Exit teacher mode',exact:true}).click();await expect(notes).toHaveCount(0);
 await expect(page.locator('.ny-course input,.ny-course textarea,.ny-course audio')).toHaveCount(0);await expect(page.locator('.ny-course')).not.toContainText(/Correct!|Try again!/);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.locator('#f2-ny-shop').screenshot({path:`work/new-year-shop-${width}.png`,style:'.platform-bar{visibility:hidden}'});await cards.nth(0).screenshot({path:`work/new-year-relative-${width}.png`,style:'.platform-bar{visibility:hidden}'});
});
test('new lesson appears first in main menu',async({page})=>{
 await page.goto('/#/');await expect(page.locator('.lesson-card h3').first()).toContainText('Lesson 6');
 await expect(page.locator('#dashboard-lesson option').first()).toHaveAttribute('value','lesson-6');
 await page.goto('/#/lessons/lesson-6');await expect(page.locator('.ny-sidebar h1')).toContainText('Lesson 6');
 await page.getByRole('link',{name:'My Vocabulary',exact:true}).click();await expect(page).toHaveURL(/#\/vocabulary$/);await expect(page.locator('.my-vocabulary')).toBeVisible();
});
