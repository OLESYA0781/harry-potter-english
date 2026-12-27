import {test,expect} from '@playwright/test';
const route='/#/lessons/lesson-7';
const saved=(page:any,id:string)=>page.evaluate((id:string)=>JSON.parse(localStorage.getItem('hogwarts-english-v1')??'{}').data?.answers?.['@vika/lesson/lesson-7']?.data?.answers?.['messy-room/v1/hotel/item/'+id],id);
for(const phone of [false,true])test(`hotel characters can be placed, carried and restored — ${phone?'phone':'desktop'}`,async({browser})=>{
 test.setTimeout(120000);
 const context=await browser.newContext({viewport:{width:phone?390:1440,height:1100},isMobile:phone,hasTouch:phone,reducedMotion:'reduce'});
 try{
 const page=await context.newPage();page.setDefaultNavigationTimeout(60000);page.setDefaultTimeout(15000);
 const press=async(locator:any)=>phone?locator.tap():locator.click();
 await page.goto('http://127.0.0.1:5173'+route);
 if(phone)await page.getByLabel('Lesson 7 block',{exact:true}).selectOption('10');else await page.locator('[aria-label="Lesson 7 blocks"] [data-block="10"]').click();
 await press(page.getByRole('button',{name:'Enter Reception',exact:true}));
 const source=page.locator('.scene-inventory [data-item="hotel-actor-santa"]');await expect(source).toBeVisible();await expect(page.locator('.adventure-speaker .game-character')).toHaveCount(0);
 await page.locator('.scene-stage').scrollIntoViewIfNeeded();const a=await source.boundingBox(),world=page.locator('[data-scene-world="Reception"]'),b=await world.boundingBox();const target={x:b!.x+b!.width*.42,y:b!.y+b!.height*.83};
 expect(await saved(page,'hotel-actor-santa')).toBeUndefined();
 if(phone){const cdp=await context.newCDPSession(page);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:a!.x+a!.width/2,y:a!.y+a!.height/2,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...target,id:1}]});expect(await saved(page,'hotel-actor-santa')).toBeUndefined();await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 else{await page.mouse.move(a!.x+a!.width/2,a!.y+a!.height/2);await page.mouse.down();await page.mouse.move(target.x,target.y,{steps:10});expect(await saved(page,'hotel-actor-santa')).toBeUndefined();await page.mouse.up();}
 await expect.poll(()=>saved(page,'hotel-actor-santa')).toMatchObject({room:'Reception',container:null,version:2});await expect(page.locator('[data-item="hotel-actor-santa"]')).toHaveCount(1);const position=await saved(page,'hotel-actor-santa');
 await page.reload();await expect(page.locator('.scene-world [data-item="hotel-actor-santa"]')).toBeVisible();expect(await saved(page,'hotel-actor-santa')).toEqual(position);expect(await saved(page,'santa-wallet')).toBeUndefined();
 await press(page.getByRole('button',{name:'Next',exact:true}));await expect(page.locator('.adventure-bubble')).toHaveText("I'm Santa. I'm the manager of this hotel.");
 await press(page.locator('.scene-world [data-item="hotel-actor-santa"]'));await press(page.getByRole('button',{name:'Put held object in carry bag',exact:true}));await expect.poll(()=>saved(page,'hotel-actor-santa')).toMatchObject({room:'Inventory',carried:true});
 const next=page.getByRole('button',{name:'Continue to Hotel Rooms →',exact:true});await next.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));await press(next);await press(page.getByRole('button',{name:'Choose 301',exact:true}));
 // Tap-to-place uses the actual background point, as an alternative to dragging.
 for(const [id,x] of [['hotel-actor-santa',.42],['hotel-actor-snowman',.78]] as const){await press(page.locator(`.scene-inventory [data-item="${id}"]`));const room=page.locator('[data-scene-world="Blue Room"]');const size=await room.boundingBox();if(phone)await room.tap({position:{x:size!.width*x,y:size!.height*.93}});else await room.click({position:{x:size!.width*x,y:size!.height*.93}});await expect.poll(()=>saved(page,id)).toMatchObject({room:'Blue Room',container:null});}
 await expect(page.locator('.scene-world .scene-actor')).toHaveCount(2);await expect(page.locator('[data-item="hotel-actor-santa"]')).toHaveCount(1);await expect(page.locator('[data-item="hotel-actor-snowman"]')).toHaveCount(1);
 await page.reload();await expect(page.locator('.scene-world .scene-actor')).toHaveCount(2);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.locator('.adventure-layout').screenshot({path:`docs/screenshots/lesson7-redesign/${phone?'16-phone-characters':'15-room-characters'}.jpg`,type:'jpeg',quality:88,animations:'disabled'});
 }finally{await context.close();}
});
