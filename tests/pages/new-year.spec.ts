import {test,expect} from '@playwright/test';
test('Lesson 6 works under the GitHub project path with original art and isolated teacher reveals',async({page,request})=>{
 await page.goto('./#/lessons/lesson-6');
 await expect(page.locator('.ny-gift')).toHaveCount(12);
 for(const name of ['presents','relatives']){
  const response=await request.get(`./art/lesson-6/${name}.png`);expect(response.ok()).toBe(true);expect(response.headers()['content-type']).toContain('image/png');
 }
 const art=await page.locator('.ny-gift .comp-art').first().evaluate(el=>getComputedStyle(el).backgroundImage);expect(art).toContain('/harry-potter-english/art/lesson-6/presents.png');
 const first=page.locator('.ny-relative').first();await first.getByRole('button',{name:'Показать описание',exact:true}).click();await expect(first.locator('.ny-description')).toBeVisible();
 await page.getByRole('button',{name:'Teacher mode',exact:true}).click();await expect(page.locator('.ny-teacher-descriptions article')).toHaveCount(8);await expect(page.locator('.ny-relative .ny-description')).toHaveCount(1);
 await page.getByRole('button',{name:'Exit teacher mode',exact:true}).click();await expect(first.locator('.ny-description')).toBeVisible();await page.reload();await expect(page.locator('.ny-relative .ny-description')).toHaveCount(0);
 await page.getByRole('link',{name:'My Vocabulary',exact:true}).click();await expect(page).toHaveURL(/#\/vocabulary\/lesson-6$/);await expect(page.locator('.my-vocabulary')).toBeVisible();
});
