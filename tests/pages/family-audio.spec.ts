import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
const tracks=[['pronunciation','2.04',66.528,'032_SO3_A1_SB_2B_Audio_2_04.mp3'],['listening','2.05',115.344,'033_SO3_A1_SB_2B_Audio_2_05.mp3']] as const;
for(const [block,track,duration,file] of tracks)test(`Lesson 5 original ${track} actually plays and seeks under GitHub project prefix`,async({page,request})=>{
 if(track==='2.05')await page.goto('#/homework/5');else {await page.goto('#/lessons/lesson-2b');await page.getByLabel('Choose Lesson 5 block',{exact:true}).selectOption(block,{force:true});}
 const player=page.getByLabel(`Speakout Student’s Book ${track}`,{exact:true});await expect(player).toBeVisible();
 await expect.poll(()=>player.evaluate(el=>(el as HTMLAudioElement).readyState)).toBeGreaterThanOrEqual(2);
 const source=(await player.getAttribute('src'))!;expect(source).toContain('/harry-potter-english/assets/');const response=await request.get(source);expect(response.ok()).toBe(true);expect(await response.body()).toEqual(readFileSync(file));
 expect(await player.evaluate(el=>(el as HTMLAudioElement).duration)).toBeCloseTo(duration,1);
 await player.evaluate(el=>(el as HTMLAudioElement).play());await expect.poll(()=>player.evaluate(el=>(el as HTMLAudioElement).currentTime)).toBeGreaterThan(.3);
 await player.evaluate(el=>{const audio=el as HTMLAudioElement;audio.pause();audio.currentTime=20;});
 await expect.poll(()=>player.evaluate(el=>(el as HTMLAudioElement).currentTime)).toBeCloseTo(20,0);
 await player.evaluate(el=>(el as HTMLAudioElement).play());await expect.poll(()=>player.evaluate(el=>(el as HTMLAudioElement).currentTime)).toBeGreaterThan(20.3);await player.evaluate(el=>(el as HTMLAudioElement).pause());
});
