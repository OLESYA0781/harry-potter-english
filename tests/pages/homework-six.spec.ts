import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
test('Homework 6 project paths, canonical answers and original audio bytes',async({page,request})=>{
 await page.goto('./#/homework/6');await expect(page.locator('.hw6-main>section[data-task]')).toHaveCount(8);await expect(page.locator('.hw6-baxter-text')).toContainText('Their names are Luca and Leo.');await page.getByLabel('Grammar Bank — question 2',{exact:true}).fill('Where’s');await page.reload();await expect(page.getByLabel('Grammar Bank — question 2',{exact:true})).toHaveValue('Where’s');
 const files=['SO3_A1_WB_1C_Audio_1_08.mp3','SO3_A1_WB_1C_Audio_1_09.mp3','033_SO3_A1_SB_2B_Audio_2_05.mp3'];const audios=page.locator('audio');await expect(audios).toHaveCount(3);for(let i=0;i<3;i++){const src=(await audios.nth(i).getAttribute('src'))!;expect(src).toContain('/harry-potter-english/assets/');const response=await request.get(src);expect(response.ok()).toBe(true);expect(await response.body()).toEqual(readFileSync(files[i]));}
 expect((await request.get('./art/lesson-6/baxter-bakery.png')).ok()).toBe(true);await page.getByRole('button',{name:'Teacher mode',exact:true}).click();await expect(page.locator('.hw6-teacher')).toContainText('Mark is from New York City in the USA.');
});
