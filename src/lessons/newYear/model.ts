import type {LessonState} from '../../data';
import type {LessonSummary} from '../types';
import {presents,relatives} from './data';
import type {RelativeId} from './data';
export const prefix='new-year/v1/';
export const giftKey=(id:RelativeId)=>`${prefix}gift/${id}`;
export function chosenPresent(state:LessonState,id:RelativeId):number|undefined{
 const value=state.answers[giftKey(id)];
 return typeof value==='number'&&presents.some(present=>present.id===value)?value:undefined;
}
export function choosePresent(state:LessonState,id:RelativeId,value:number|''):LessonState{
 if(!relatives.some(relative=>relative.id===id)||value!==''&&!presents.some(present=>present.id===value))return state;
 // A scalar field per relative: the existing answer codec assigns independent server revisions.
 // Empty string is a deliberate clear operation, preserved by the normal offline outbox.
 return {...state,answers:{...state.answers,[giftKey(id)]:value}};
}
export function newYearSummary(state:LessonState):LessonSummary{
 const done=relatives.filter(relative=>chosenPresent(state,relative.id)!==undefined).length,total=relatives.length;
 return {percent:Math.round(done/total*100),status:done===total?'completed':done?'in-progress':'not-started',detail:`Выбрано подарков: ${done} / ${total}`};
}
