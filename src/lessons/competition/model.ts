import type {LessonState} from '../../data';
import type {LessonSummary} from '../types';
import {newYearSummary} from '../newYear/model';
export const competitionPrefix='competition-6/v1/';
export const competitionKey=(id:string)=>competitionPrefix+id;
const numbered=(prefix:string,count:number)=>Array.from({length:count},(_,i)=>`${prefix}/${i+1}`);
export const answerIds=[...numbered('vocabulary/match',7),...numbered('reading/tf',3),...numbered('video/winner',3),...numbered('video/match',6),...numbered('video/choice',6),...numbered('grammar/gap',6),...numbered('grammar/notes',12),...Array.from({length:9},(_,i)=>`grammar/bank/${i+2}`),...numbered('listening/match',3),...numbered('listening/tick',10)];
export const movedCompetitionFields=answerIds.filter(id=>id.startsWith('reading/')||id.startsWith('grammar/notes/')||id.startsWith('grammar/bank/'));
export function writeCompetition(state:LessonState,id:string,value:string|boolean):LessonState{
 if(!answerIds.includes(id))return state;
 return {...state,answers:{...state.answers,[competitionKey(id)]:value}};
}
export function competitionSummary(state:LessonState):LessonSummary{
 const warmup=newYearSummary(state),giftDone=Number(warmup.detail.match(/\d+/)?.[0]??0);
 const regular=answerIds.filter(id=>!id.startsWith('listening/tick/')&&!movedCompetitionFields.includes(id));
 const filled=regular.filter(id=>typeof state.answers[competitionKey(id)]==='string'&&(state.answers[competitionKey(id)] as string).trim()).length;
 const ticked=answerIds.some(id=>id.startsWith('listening/tick/')&&typeof state.answers[competitionKey(id)]==='boolean')?1:0;
 const done=giftDone+filled+ticked,total=8+regular.length+1;
 return {percent:Math.round(done/total*100),status:done===total?'completed':done?'in-progress':'not-started',detail:`${done} / ${total} saved responses and activities`};
}
