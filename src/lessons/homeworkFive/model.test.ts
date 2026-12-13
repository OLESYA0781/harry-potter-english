import { extensionFields,riddles,blogParagraphs,emmaReplies,possessiveWords } from './extensionsData';
import { riddleKeys,blogKeys,chatExamples } from './extensionKeys';
import { findWords } from '../../vocabulary/model';
import { describe,it,expect } from 'vitest';
import { initial } from '../../data';
import { bind,edit,flatten,newJournal,reconcile } from '../../progress';
import { familyLesson,lostBagLesson } from '../registry';
import { readLesson,updateLesson } from '../progress';
import { key,familySummary,validBlock,listeningAnswerIds } from '../family/model';
import { readAnswer,writeAnswers,homeworkFiveSummary,listeningSummary,ownPrefix,chatCompleted } from './model';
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
  expect(listeningSummary(root)).toEqual({done:17,total:17,percent:100});
  expect(homeworkFiveSummary(root)).toEqual({done:17,total:49,percent:35});
  expect(familySummary(readLesson(root,familyLesson))).toMatchObject({percent:0,status:'not-started'});
  expect(readAnswer(root,'listening/table/mia/0')).toBeUndefined();
 });
});

describe('Homework 5 Tasks 2–4',()=>{
 it('has exactly 32 independent fields and approved prompt/key counts',()=>{
  expect(riddles).toHaveLength(10);expect(riddleKeys).toHaveLength(10);expect(emmaReplies).toHaveLength(10);expect(chatExamples).toHaveLength(10);expect(blogKeys).toHaveLength(12);
  expect(extensionFields).toHaveLength(32);expect(new Set(extensionFields).size).toBe(32);
  expect(blogParagraphs.flatMap(text=>[...text.matchAll(/\{\{(\d+)\}\}/g)].map(match=>Number(match[1])))).toEqual(Array.from({length:12},(_,i)=>i+1));
  expect(possessiveWords).toEqual(['my','your','his','her','its','our','their']);
  for(const word of new Set(riddleKeys))expect(findWords(word,'all','lesson-2b').some(entry=>entry.english===word)).toBe(true);
 });
 it('writes new fields without changing the original lesson record or listening revisions',()=>{
  const before=writeAnswers(structuredClone(initial),{'listening/first/1':'Keep original listening','listening/tf/1':'False'}),copy=structuredClone(before);
  const fields=Object.fromEntries(Object.entries(flatten(before)).map(([id,value])=>[id,{value,revision:17,mutation:'old'}]));
  const journal=reconcile(bind(newJournal(before),'existing-user'),fields,{});
  const after=writeAnswers(before,{'riddles/1':'uncle','blog/1':'my','chat/1':'My own question?'});
  expect(Object.keys(edit(journal,after).pending).sort()).toEqual(['riddles/1','blog/1','chat/1'].map(id=>'answers:'+ownPrefix+id).sort());
  expect(readLesson(after,familyLesson)).toEqual(readLesson(before,familyLesson));expect(listeningSummary(after)).toEqual(listeningSummary(before));expect(before).toEqual(copy);
  expect(readAnswer(after,'chat/1')).toBe('My own question?');
 });
 it('counts nonblank chat messages without grading and can complete all 49 responses/activities',()=>{
  const blank=writeAnswers(structuredClone(initial),{'chat/1':'  ','chat/2':'Wrong grammar still counts'});
  expect(chatCompleted(id=>readAnswer(blank,id))).toBe(1);
  const patch:Record<string,string|boolean>={};for(const id of listeningAnswerIds)if(!id.startsWith('listening/table/'))patch[id]='My answer';patch['listening/table/reviewed']=true;
  for(const id of extensionFields)patch[id]='My ungraded answer';const completed=writeAnswers(blank,patch);
  expect(chatCompleted(id=>readAnswer(completed,id))).toBe(10);expect(homeworkFiveSummary(completed)).toEqual({done:49,total:49,percent:100});
 });
});
