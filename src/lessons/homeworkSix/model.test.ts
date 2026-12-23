import {describe,it,expect} from 'vitest';
import workbookSource from '../../../sources/homework-6/workbook-p15.txt?raw';
import {initial} from '../../data';
import {flatten} from '../../progress';
import {newYearLesson,familyLesson} from '../registry';
import {readLesson,updateLesson} from '../progress';
import {competitionKey,movedCompetitionFields} from '../competition/model';
import {prefix as fourPrefix,readAnswer as readFour,writeAnswers as writeFour} from '../homeworkFour/model';
import {writeAnswers as writeFive,readAnswer as readFive} from '../homeworkFive/model';
import {homeworks} from '../homeworkCatalog';
import {baxterArticle,baxterIntro,baxterQuestions,baxterStatements,missingReplies,mistakes,relationships,taskTitles} from './data';
import {prefix,ownFields,readAnswer,writeAnswer,homeworkSixSummary} from './model';
describe('Homework 6 transfers',()=>{
 it('has eight tasks, all requested counts and 57 unique independent new fields',()=>{
  expect(homeworks[0].id).toBe('homework-6');expect(taskTitles).toHaveLength(8);expect(ownFields).toHaveLength(57);expect(new Set(ownFields).size).toBe(57);expect(movedCompetitionFields).toHaveLength(24);expect(missingReplies).toHaveLength(12);expect(mistakes).toHaveLength(12);expect(baxterQuestions).toHaveLength(15);expect(baxterStatements).toHaveLength(10);expect(relationships).toHaveLength(10);
 });
 it('reads legacy Lesson 6 answers and changes exactly the old canonical address',()=>{
  let root=updateLesson({...initial,answers:{oldHomework:'keep'}},newYearLesson,state=>({...state,answers:{[competitionKey('reading/tf/1')]:'True',[competitionKey('grammar/notes/1')]:'Old full question',[competitionKey('grammar/bank/2')]:'Where’s','new-year/v1/gift/emma-mother':7}}));
  expect(readAnswer(root,'reading/tf/1')).toBe('True');expect(readAnswer(root,'grammar/notes/1')).toBe('Old full question');expect(readAnswer(root,'grammar/bank/2')).toBe('Where’s');
  const before=flatten(root),next=writeAnswer(root,'grammar/notes/1','New question?'),after=flatten(next);
  expect(Object.keys(after).filter(id=>JSON.stringify(after[id])!==JSON.stringify(before[id]))).toEqual(['answers:@vika/lesson/lesson-6/~sync/answers/'+competitionKey('grammar/notes/1')]);expect(next.answers.oldHomework).toBe('keep');expect(readLesson(next,newYearLesson).answers['new-year/v1/gift/emma-mother']).toBe(7);
 });
 it('keeps new correction text while True/False is toggled and never overwrites moved answers',()=>{
  let root=writeAnswer(initial,'reading/tf/2','False');root=writeAnswer(root,'reading/correction/2','Seven bakers.');root=writeAnswer(root,'reading/tf/2','True');expect(readAnswer(root,'reading/correction/2')).toBe('Seven bakers.');root=writeAnswer(root,'baxter/correction/2','A small shop.');root=writeAnswer(root,'baxter/tf/2','True');root=writeAnswer(root,'baxter/tf/2','False');expect(readAnswer(root,'baxter/correction/2')).toBe('A small shop.');expect(root.answers[prefix+'reading/correction/2']).toBe('Seven bakers.');expect(()=>writeAnswer(root,'unknown','x')).toThrow();
 });
 it('retains the original Homework 4 and 5 listening storage for reuse without copying',()=>{
  let root=writeFour(initial,{'wb8/3a/photo':'B','wb8/3b/name':'Original name'});root=writeFive(root,{'listening/first/1':'Original family answer','listening/table/mia/0':'8'});const before=flatten(root);root=writeAnswer(root,'questions/1','Where?');
  expect(readFour(root,'wb8/3a/photo')).toBe('B');expect(readFive(root,'listening/first/1')).toBe('Original family answer');expect(readFive(root,'listening/table/mia/0')).toBe('8');expect(root.answers[fourPrefix+'wb8/3b/name']).toBe('Original name');for(const [id,value] of Object.entries(before))expect(flatten(root)[id]).toEqual(value);expect(readLesson(root,familyLesson).answers['family-2b/v1/listening/first/1']).toBe('Original family answer');
 });
 it('reproduces the complete supplied article with only source column/line-wrap normalization',()=>{
  const source=workbookSource.split('\n').map(line=>line.slice(76).trim()).join(' '),article=source.slice(source.indexOf('In the family'),source.indexOf('B Read the article'));
  const actual=['In the family',baxterIntro,...baxterArticle.flat()].join(' '),normalize=(value:string)=>value.replace(/\s+/g,' ').trim();expect(normalize(actual)).toBe(normalize(article));
 });
 it('counts completed fields without grading and counts corrections only when visible',()=>{
  expect(homeworkSixSummary(initial)).toEqual({done:0,total:84,percent:0});const oldWritten=writeAnswer(initial,'mistakes/1','Previously saved answer');expect(readAnswer(oldWritten,'mistakes/1')).toBe('Previously saved answer');expect(homeworkSixSummary(oldWritten)).toEqual(homeworkSixSummary(initial));let root=writeAnswer(initial,'baxter/tf/2','False');expect(homeworkSixSummary(root).total).toBe(85);root=writeAnswer(root,'baxter/correction/2','Any answer');expect(homeworkSixSummary(root).done).toBe(2);root=writeAnswer(root,'baxter/tf/2','True');expect(homeworkSixSummary(root).total).toBe(84);expect(homeworkSixSummary(root).done).toBe(1);
 });
});
