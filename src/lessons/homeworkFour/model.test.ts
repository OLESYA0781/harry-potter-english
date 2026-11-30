import { describe,expect,it } from 'vitest';
import { initial } from '../../data';
import { lostBagLesson } from '../registry';
import { readLesson,updateLesson } from '../progress';
import { splitFields } from '../../progressFields';
import { homeworkFourSummary,movedFields,ownFields,prefix,readAnswer,writeAnswers } from './model';
import { messages,questionAnswers,tableRows } from './data';
const letterNotebookField='creative/letter-emma/notebook-done'; // Historical saved field, no longer exposed in the UI.
describe('Homework Lesson 4',()=>{
 it('retains transferred answers at their original addresses and only revises the edited field',()=>{
  const before=updateLesson({...initial,answers:{otherHomework:'keep'}},lostBagLesson,old=>({...old,answers:{'lost-bag/v1/question/alice/name':'Keep my question','countries/v1/p19/5d/1':'old','countries/v1/p96/3/2':'What'}}));
  expect(readAnswer(before,'p19/5d/1')).toBe('old');expect(readAnswer(before,'p96/3/2')).toBe('What');
  const after=writeAnswers(before,{'p19/5d/1':'my own word','wb5/8a/1':'Warsaw'});
  expect(before.answers).not.toEqual(after.answers);expect(readLesson(after,lostBagLesson).answers['lost-bag/v1/question/alice/name']).toBe('Keep my question');expect(after.answers.otherHomework).toBe('keep');
  expect(readAnswer(after,'p96/3/2')).toBe('What');
  const a=splitFields(Object.fromEntries(Object.entries(before.answers).map(([k,v])=>['answers:'+k,v]))),b=splitFields(Object.fromEntries(Object.entries(after.answers).map(([k,v])=>['answers:'+k,v])));
  expect(Object.keys(b).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k])).sort()).toEqual(['answers:@vika/lesson/lesson-4/~sync/answers/countries/v1/p19/5d/1','answers:'+prefix+'wb5/8a/1'].sort());
 });
 it('keeps original error-bearing chat, six table gaps and all transferred numbering',()=>{
  expect(movedFields).toHaveLength(17);expect(movedFields.filter(id=>id.startsWith('p96/3/'))).toEqual(Array.from({length:12},(_,i)=>'p96/3/'+(i+2)));
  expect(messages).toHaveLength(8);expect(messages[4].text).toBe('No, I’m not I’m from Zurich.');expect(messages[7].text).toBe('No, i’m not I’m in the UK.');
  expect(messages.map(m=>m.text).join(' ')).toContain('warsaw');expect(messages.map(m=>m.text).join(' ')).toContain('switzerland');expect(messages.map(m=>m.text).join(' ')).toContain('I’m noemi');
  expect(tableRows.flat().join(' ').match(/\{\{\d+\}\}/g)).toHaveLength(6);expect(questionAnswers).toHaveLength(6);
  expect(new Set([...movedFields,...ownFields]).size).toBe(42);
 });
 it('counts only written work, does not prefill progress with the original editable chat',()=>{
  expect(homeworkFourSummary(initial).done).toBe(0);
  const answered=writeAnswers(initial,Object.fromEntries([...movedFields,...ownFields].map(id=>[id,'any ungraded answer'])));
  expect(homeworkFourSummary(answered)).toMatchObject({done:42,total:42,percent:100});
  const completed=writeAnswers(answered,{[letterNotebookField]:true});
  expect(homeworkFourSummary(completed)).toMatchObject({done:42,total:42,percent:100});
  expect(homeworkFourSummary(writeAnswers(completed,{[letterNotebookField]:false}))).toMatchObject({done:42,total:42,percent:100});
 });
 it('preserves historical notebook data when editing current answers without counting it as completion',()=>{
  const before=writeAnswers({...initial,answers:{previousHomework:'keep'}},{'p19/5d/1':'old','wb5/9/chat':'Keep my original chat.',[letterNotebookField]:true});
  const after=writeAnswers(before,{'wb5/8b/1':'My revised message.'});
  expect(readAnswer(after,letterNotebookField)).toBe(true);expect(readAnswer(after,'p19/5d/1')).toBe('old');expect(after.answers.previousHomework).toBe('keep');
  expect(homeworkFourSummary(before)).toMatchObject({done:1,total:42});expect(homeworkFourSummary(after)).toMatchObject({done:2,total:42});
  expect(readAnswer(after,'wb5/9/chat')).toBe('Keep my original chat.');
  const a=splitFields(Object.fromEntries(Object.entries(before.answers).map(([id,value])=>['answers:'+id,value]))),b=splitFields(Object.fromEntries(Object.entries(after.answers).map(([id,value])=>['answers:'+id,value])));
  expect(Object.keys(b).filter(id=>JSON.stringify(a[id])!==JSON.stringify(b[id]))).toEqual(['answers:'+prefix+'wb5/8b/1']);
 });
});
