import { describe,it,expect } from 'vitest';
import { initial } from '../../data';
import { bind,edit,flatten,newJournal,reconcile } from '../../progress';
import { familyLesson,lostBagLesson } from '../registry';
import { readLesson,updateLesson } from '../progress';
import { key,familySummary,validBlock,listeningAnswerIds } from '../family/model';
import { readAnswer,writeAnswers,homeworkFiveSummary } from './model';
describe('Homework 5 transferred listening',()=>{
 it('reads original lesson answers and emits only changed canonical fields',()=>{
  let before=updateLesson(structuredClone(initial),familyLesson,s=>({...s,answers:{[key('ui/block')]:'listening',[key('listening/first/1')]:'My saved answer',[key('listening/table/mia/0')]:'8',[key('plural/write/1')]:'Keep grammar'}}));
  before=updateLesson(before,lostBagLesson,s=>({...s,answers:{old:'Keep Lesson 4'}}));before.answers.oldHomework='Keep old homework';
  const original=structuredClone(before),fields=Object.fromEntries(Object.entries(flatten(before)).map(([id,value])=>[id,{value,revision:11,mutation:'original'}]));
  const journal=reconcile(bind(newJournal(before),'existing-user'),fields,{});
  expect(readAnswer(before,'listening/first/1')).toBe('My saved answer');
  const after=writeAnswers(before,{'listening/tf/1':'False'});
  expect(Object.keys(edit(journal,after).pending)).toEqual(['answers:@vika/lesson/lesson-2b/~sync/answers/'+key('listening/tf/1')]);
  expect(readAnswer(after,'listening/table/mia/0')).toBe('8');expect(readLesson(after,familyLesson).answers[key('plural/write/1')]).toBe('Keep grammar');
  expect(readLesson(after,lostBagLesson)).toEqual(readLesson(original,lostBagLesson));expect(after.answers.oldHomework).toBe('Keep old homework');expect(before).toEqual(original);
  expect(()=>writeAnswers(before,{'ui/block':'warmup'})).toThrow();
 });
 it('allows blank unmentioned table facts and counts the transferred work only in homework',()=>{
  expect(listeningAnswerIds).toHaveLength(36);expect(validBlock('listening')).toBe('missing');
  let root=structuredClone(initial);const patch:Record<string,string|boolean>={};
  for(const id of listeningAnswerIds)if(!id.startsWith('listening/table/'))patch[id]='An ungraded answer.';
  patch['listening/table/reviewed']=true;root=writeAnswers(root,patch);
  expect(homeworkFiveSummary(root)).toEqual({done:17,total:17,percent:100});
  expect(familySummary(readLesson(root,familyLesson))).toMatchObject({percent:0,status:'not-started'});
  expect(readAnswer(root,'listening/table/mia/0')).toBeUndefined();
 });
});
