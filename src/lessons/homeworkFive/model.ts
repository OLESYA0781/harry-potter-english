import type { LessonState } from '../../data';
import { familyLesson } from '../registry';
import { readLesson, updateLesson } from '../progress';
import { key, listeningAnswerIds } from '../family/model';
// Task 1 aliases the published lesson fields. No copy, migration or revision reset.
export function readAnswer(root:LessonState,id:string):unknown{return readLesson(root,familyLesson).answers[key(id)];}
export function writeAnswers(root:LessonState,patch:Record<string,string|number|boolean>):LessonState{
 if(Object.keys(patch).some(id=>!id.startsWith('listening/')))throw new Error('Unsupported Homework 5 listening field');
 return updateLesson(root,familyLesson,previous=>({...previous,answers:{...previous.answers,...Object.fromEntries(Object.entries(patch).map(([id,value])=>[key(id),value]))}}));
}
export function homeworkFiveSummary(root:LessonState){
 const required=listeningAnswerIds.filter(id=>!id.startsWith('listening/table/'));
 const done=required.filter(id=>typeof readAnswer(root,id)==='string'&&String(readAnswer(root,id)).trim()).length+Number(readAnswer(root,'listening/table/reviewed')===true);
 const total=required.length+1;
 return {done,total,percent:Math.round(done/total*100)};
}
