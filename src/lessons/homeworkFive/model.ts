import { extensionFields,emmaReplies } from './extensionsData';
import type { LessonState } from '../../data';
import { familyLesson } from '../registry';
import { readLesson, updateLesson } from '../progress';
import { key, listeningAnswerIds } from '../family/model';
export const ownPrefix='@vika/lesson/lesson-5-homework/v1/';
// Task 1 aliases the published lesson fields. No copy, migration or revision reset.
export function readAnswer(root:LessonState,id:string):unknown{return id.startsWith('listening/')?readLesson(root,familyLesson).answers[key(id)]:root.answers[ownPrefix+id];}
export function writeAnswers(root:LessonState,patch:Record<string,string|number|boolean>):LessonState{
 if(Object.keys(patch).some(id=>!id.startsWith('listening/')&&!extensionFields.includes(id)))throw new Error('Unsupported Homework 5 field');
 const listening=Object.entries(patch).filter(([id])=>id.startsWith('listening/'));
 const own=Object.entries(patch).filter(([id])=>!id.startsWith('listening/'));
 const next=own.length?{...root,answers:{...root.answers,...Object.fromEntries(own.map(([id,value])=>[ownPrefix+id,value]))}}:root;
 return listening.length?updateLesson(next,familyLesson,previous=>({...previous,answers:{...previous.answers,...Object.fromEntries(listening.map(([id,value])=>[key(id),value]))}})):next;
}
export function listeningSummary(root:LessonState){
 const required=listeningAnswerIds.filter(id=>!id.startsWith('listening/table/'));
 const done=required.filter(id=>typeof readAnswer(root,id)==='string'&&String(readAnswer(root,id)).trim()).length+Number(readAnswer(root,'listening/table/reviewed')===true);
 const total=required.length+1;
 return {done,total,percent:Math.round(done/total*100)};
}

export function homeworkFiveSummary(root:LessonState){
 const listening=listeningSummary(root);
 const done=listening.done+extensionFields.filter(id=>typeof readAnswer(root,id)==='string'&&String(readAnswer(root,id)).trim()).length;
 const total=listening.total+extensionFields.length;
 return {done,total,percent:Math.round(done/total*100)};
}
export function chatCompleted(read:(id:string)=>unknown){return emmaReplies.filter((_,i)=>typeof read(`chat/${i+1}`)==='string'&&String(read(`chat/${i+1}`)).trim()).length;}
