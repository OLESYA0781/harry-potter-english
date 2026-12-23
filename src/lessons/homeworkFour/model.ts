import type { LessonState } from '../../data';
import { lostBagLesson } from '../registry';
import { readLesson, updateLesson } from '../progress';
import { key as lessonKey, gapIds } from '../countries/model';
import { readingAdjectives, bank96conversation } from '../countries/data';
import { messages } from './data';
export const prefix='@vika/lesson/lesson-4-homework/v1/';
export const movedFields=[...gapIds('p19/5d',readingAdjectives),...gapIds('p96/3',bank96conversation)];
export const ownFields=['wb8/3a/photo',...['name','nationality','address','phone'].map(id=>'wb8/3b/'+id),...Array.from({length:6},(_,i)=>'wb8/3c/'+(i+1)),...Array.from({length:6},(_,i)=>'wb5/8a/'+(i+1)),...messages.map((_,i)=>'wb5/8b/'+(i+1))];
export const listeningFields=ownFields.filter(id=>id.startsWith('wb8/'));
export function readAnswer(root:LessonState,id:string):unknown {
 return movedFields.includes(id)?readLesson(root,lostBagLesson).answers[lessonKey(id)]:root.answers[prefix+id];
}
// Transferred questions retain their original field addresses and server revisions.
// No copying, reinitialization or migration races with another device's offline work.
export function writeAnswers(root:LessonState,patch:Record<string,string|number|boolean>):LessonState {
 const moved=Object.entries(patch).filter(([id])=>movedFields.includes(id));
 let next={...root,answers:{...root.answers,...Object.fromEntries(Object.entries(patch).filter(([id])=>!movedFields.includes(id)).map(([id,value])=>[prefix+id,value]))}};
 if(moved.length)next=updateLesson(next,lostBagLesson,previous=>({...previous,answers:{...previous.answers,...Object.fromEntries(moved.map(([id,value])=>[lessonKey(id),value]))}}));
 return next;
}
export function homeworkFourSummary(root:LessonState){
 const fields=[...movedFields,...ownFields.filter(id=>!listeningFields.includes(id))];
 const done=fields.filter(id=>typeof readAnswer(root,id)==='string'&&String(readAnswer(root,id)).trim()).length;
 const total=fields.length;
 return {done,total,percent:Math.round(done/total*100)};
}
