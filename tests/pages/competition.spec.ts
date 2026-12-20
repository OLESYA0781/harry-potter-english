import {test,expect} from '@playwright/test';
test('complete Lesson 6 production paths, source exercises, media references and art',async({page,request})=>{
 await page.goto('./#/lessons/lesson-6');await expect(page.locator('.comp-sidebar h1')).toContainText("The Great New Year's Competition");
 for(const name of ['competition','cakes','party'])expect((await request.get(`./art/lesson-6/${name}.png`)).ok()).toBe(true);
 await page.locator('[aria-label="Lesson 6 blocks"] [data-block="reading"]').click();await expect(page.locator('.comp-bbc-text')).toContainText('The task is to make a children’s birthday cake.');
 await page.locator('[aria-label="Lesson 6 blocks"] [data-block="grammar"]').click();await expect(page.locator('.comp-bank-questions li')).toHaveCount(10);await page.getByLabel('Grammar Bank — question 2',{exact:true}).fill('Where’s');await page.reload();await page.locator('[aria-label="Lesson 6 blocks"] [data-block="grammar"]').click();await expect(page.getByLabel('Grammar Bank — question 2',{exact:true})).toHaveValue('Where’s');
 await page.locator('[aria-label="Lesson 6 blocks"] [data-block="video"]').click();await page.getByRole('button',{name:'Teacher mode',exact:true}).click();await expect(page.getByRole('complementary',{name:'Lesson 6 teacher notes'})).toContainText('Suzie, Robin, Katie');await page.getByRole('button',{name:'Exit teacher mode',exact:true}).click();
 await page.locator('[aria-label="Lesson 6 blocks"] [data-block="cakes"]').click();await page.getByRole('button',{name:'Увеличить Cake D',exact:true}).click();await expect(page.getByRole('dialog',{name:'Увеличенное изображение — Cake D'})).toBeVisible();await page.getByRole('button',{name:'Закрыть изображение'}).click();await expect(page.locator('.comp-course audio,.comp-course video,iframe')).toHaveCount(0);
 await page.getByRole('link',{name:'My Vocabulary',exact:true}).click();await expect(page.locator('.vocab-entry')).toHaveCount(23);
});
