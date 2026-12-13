import {test,expect} from '@playwright/test';
for(const width of [390,1440])test(`homework is newest-first, independent of lesson order, after reload at ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:1000});await page.goto('/');
 const menu=page.locator('.homework-menu');await menu.locator('summary').click();await expect(menu.locator('li strong')).toHaveText(['Homework 5 — Family and Friends','Homework — Lesson 4','Homework — Lesson 3','Homework — Lesson 2','Homework — Lesson 1','Homework — Lesson 0']);
 await menu.getByRole('link',{name:/Homework — Lesson 1/}).click();await expect(page.getByRole('heading',{name:'Lesson 1 — Present Simple Homework',exact:true})).toBeVisible();
 await page.reload();await menu.locator('summary').click();await expect(menu.locator('li strong')).toHaveText(['Homework 5 — Family and Friends','Homework — Lesson 4','Homework — Lesson 3','Homework — Lesson 2','Homework — Lesson 1','Homework — Lesson 0']);
 await menu.getByRole('link',{name:/Homework — Lesson 0/}).click();await expect(page.getByRole('heading',{name:'Hogwarts Homework — The Magic of To Be',exact:true})).toBeVisible();
 await page.locator('.lesson-menu:not(.homework-menu) > summary').click();await expect(page.locator('.lesson-menu:not(.homework-menu) li strong')).toHaveText(["Lesson 5 — Family and Friends", "Lesson 4 — Countries, Nationalities and People", "Lesson 3 — What's in Your Bag?",'Lesson 2 — The Hogwarts Mystery: Questions & Articles','Lesson 1 — Present Simple','Lesson 0 — To Be','Trial Lesson']);
});
