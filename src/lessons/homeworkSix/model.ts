import type {LessonState} from '../../data';
import {newYearLesson} from '../registry';
import {readLesson,updateLesson} from '../progress';
import {competitionKey,movedCompetitionFields,writeCompetition} from '../competition/model';
import {listeningFields,readAnswer as readFour} from '../homeworkFour/model';
import {listeningSummary} from '../homeworkFive/model';
export const prefix='@vika/lesson/lesson-6-homework/v1/';
const numbered=(id:string,count:number)=>Array.from({length:count},(_,i)=>`${id}/${i+1}`);
export const ownFields=[...numbered('reading/correction',3),...numbered('questions',12),...numbered('mistakes',12),...numbered('baxter/tf',10),...numbered('baxter/correction',10),...numbered('baxter/family',10)];
export function readAnswer(root:LessonState,id:string):unknown{
 return movedCompetitionFields.includes(id)?readLesson(root,newYearLesson).answers[competitionKey(id)]:root.answers[prefix+id];
}
export function writeAnswer(root:LessonState,id:string,value:string|boolean):LessonState{
 if(movedCompetitionFields.includes(id))return updateLesson(root,newYearLesson,state=>writeCompetition(state,id,value));
 if(!ownFields.includes(id))throw new Error('Unsupported Homework 6 answer');
 return {...root,answers:{...root.answers,[prefix+id]:value}};
}
export function homeworkSixSummary(root:LessonState){
 const regular=[...movedCompetitionFields,...ownFields.filter(id=>!id.includes('/correction/')&&!id.startsWith('mistakes/'))];
 const conditional=[...Array.from({length:3},(_,i)=>readAnswer(root,`reading/tf/${i+1}`)==='False'?`reading/correction/${i+1}`:null),...Array.from({length:10},(_,i)=>readAnswer(root,`baxter/tf/${i+1}`)==='False'?`baxter/correction/${i+1}`:null)].filter((id):id is string=>!!id);
 const ids=[...regular,...conditional],filled=(value:unknown)=>typeof value==='string'&&value.trim();
 const listening=listeningSummary(root);
 const done=ids.filter(id=>filled(readAnswer(root,id))).length+listeningFields.filter(id=>filled(readFour(root,id))).length+listening.done;
 const total=ids.length+listeningFields.length+listening.total;
 return {done,total,percent:Math.round(done/total*100)};
}
