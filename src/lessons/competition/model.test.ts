import {describe,it,expect} from 'vitest';
import {initial} from '../../data';
import {flatten} from '../../progress';
import {readLesson,updateLesson} from '../progress';
import {newYearLesson} from '../registry';
import {blocks,grammarGaps,presenterNotes,keyPhrases} from './data';
import {answerIds,competitionKey,competitionSummary,writeCompetition} from './model';
import {choosePresent,giftKey} from '../newYear/model';
import {dictionary,findWords} from '../../vocabulary/model';
import {lesson6Terms} from '../../vocabulary/lesson6';
import {somethingWrongNotes,gapAnswers,notesAnswers} from './TeacherContent';
describe('Lesson 6 competition',()=>{
 it('has exactly eight remaining blocks and all approved exercise counts',()=>{
  expect(blocks).toHaveLength(8);expect(answerIds).toHaveLength(65);expect(new Set(answerIds).size).toBe(65);expect(grammarGaps).toHaveLength(6);expect(presenterNotes).toHaveLength(12);expect(keyPhrases).toHaveLength(10);expect(somethingWrongNotes).toHaveLength(13);expect(gapAnswers).toHaveLength(6);expect(notesAnswers).toHaveLength(12);
 });
 it('preserves old gifts and unrelated fields while changing one scalar',()=>{
  const old=choosePresent({...initial,answers:{oldDraft:'keep'}},'emma-mother',7);
  const next=writeCompetition(old,'grammar/notes/1','My ungraded question?');
  expect(next.answers[giftKey('emma-mother')]).toBe(7);expect(next.answers.oldDraft).toBe('keep');expect(old.answers).not.toHaveProperty(competitionKey('grammar/notes/1'));
  expect(writeCompetition(next,'invented','no')).toBe(next);
 });
 it('uses the existing lesson-6 record and independent answer revisions',()=>{
  const root={...initial,answers:{'@vika/lesson/lesson-6':{version:1,data:choosePresent(initial,'emma-mother',7)},oldHomework:'keep'}};
  const next=updateLesson(root,newYearLesson,state=>writeCompetition(state,'reading/tf/1','False'));
  const before=flatten(root),after=flatten(next);for(const [id,value] of Object.entries(before))expect(after[id]).toEqual(value);
  expect(after['answers:@vika/lesson/lesson-6/~sync/answers/'+competitionKey('reading/tf/1')]).toBe('False');expect(readLesson(next,newYearLesson).answers[giftKey('emma-mother')]).toBe(7);
 });
 it('counts completed answers without judging correctness and treats tick phrases as one activity',()=>{
  let state=initial;for(const id of answerIds)state=writeCompetition(state,id,id.startsWith('listening/tick/')?false:'Unusual answer');
  expect(competitionSummary(state).detail).toBe('32 / 40 saved responses and activities');
  expect(competitionSummary(state).status).toBe('in-progress');expect(competitionSummary(initial).percent).toBe(0);
 });
 it('shows all 23 approved terms in order and reuses earlier records without article duplicates',()=>{
  expect(findWords('','all','lesson-6').map(word=>[word.english,word.russian,word.example,word.group])).toEqual(lesson6Terms);
  const canonical=(word:string)=>word.toLowerCase().replace(/^(a|an) /,'');
  for(const [word] of lesson6Terms)expect(dictionary.filter(entry=>canonical(entry.english)===canonical(word))).toHaveLength(1);
  expect(findWords('married','all','lesson-6')[0].id).toBe(findWords('married','all','lesson-2b')[0].id);
  expect(findWords('friendly','all','lesson-6')[0].id).toBe(findWords('friendly','all','lesson-4')[0].id);
 });
});
