import {describe,it,expect} from 'vitest';
import {initial} from '../../data';
import {readLesson,updateLesson} from '../progress';
import {joinFields} from '../../progressFields';
import {flatten} from '../../progress';
import {newYearLesson,lessons} from '../registry';
import {chosenPresent,choosePresent,giftKey,newYearSummary,prefix} from './model';
import {relatives,presents} from './data';
import {presentAnswers} from './TeacherNotes';
describe('New Year selections',()=>{
 it('registers the new lesson first without reusing an existing storage ID',()=>{
  expect(lessons[0]).toBe(newYearLesson);expect(newYearLesson.id).toBe('lesson-6');expect(new Set(lessons.map(lesson=>lesson.id)).size).toBe(lessons.length);
 });
 it('stores one independent scalar per relative and preserves unrelated answers',()=>{
  const old={...initial,answers:{oldLesson:'keep',oldHomework:'keep'}};
  const next=choosePresent(old,'emma-mother',2);expect(next.answers).toEqual({...old.answers,[giftKey('emma-mother')]:2});expect(old.answers).not.toHaveProperty(giftKey('emma-mother'));
  expect(chosenPresent(next,'emma-mother')).toBe(2);expect(newYearSummary(next).percent).toBe(13);
 });
 it('allows any present, duplicate presents, changes and explicit clearing without grading',()=>{
  let state=choosePresent(initial,'emma-mother',1);state=choosePresent(state,'jack-father',1);
  expect(newYearSummary(state).detail).toContain('2 / 8');state=choosePresent(state,'emma-mother',12);state=choosePresent(state,'jack-father','');
  expect(state.answers[giftKey('jack-father')]).toBe('');expect(chosenPresent(state,'jack-father')).toBeUndefined();expect(chosenPresent(state,'emma-mother')).toBe(12);
  expect(choosePresent(state,'emma-mother',13)).toBe(state);
 });
 it('counts completed choices rather than correct answers; ignores UI and invalid values',()=>{
  let state={...initial,answers:{[prefix+'ui/open']:'emma-mother',[giftKey('emma-mother')]:99}};
  expect(newYearSummary(state).status).toBe('not-started');
  for(const person of relatives)state=choosePresent(state,person.id,2) as typeof state;
  expect(newYearSummary(state)).toMatchObject({percent:100,status:'completed'});
 });
 it('round-trips through existing per-answer codec without changing old lesson data',()=>{
  const root={...initial,answers:{oldHomework:'keep','@vika/lesson/lesson-2b':{version:1,data:{...initial,answers:{'family-2b/v1/plural/write/1':'Keep grammar'}}}}};
  const next=updateLesson(root,newYearLesson,state=>choosePresent(state,'emma-mother',7));
  const fields=flatten(next);
  expect(fields['answers:@vika/lesson/lesson-6/~sync/answers/'+giftKey('emma-mother')]).toBe(7);
  const restored=joinFields(fields);expect(restored['answers:@vika/lesson/lesson-2b']).toEqual(root.answers['@vika/lesson/lesson-2b']);
  expect(chosenPresent(readLesson(next,newYearLesson),'emma-mother')).toBe(7);
 });
 it('has twelve unique gifts, eight unique characters and a complete teacher key',()=>{
  expect(presents).toHaveLength(12);expect(relatives).toHaveLength(8);expect(new Set(relatives.map(person=>person.id)).size).toBe(8);
  expect(presentAnswers).toEqual([7,6,3,12,11,5,9,1]);expect(presents.filter(present=>!presentAnswers.some(id=>id===present.id)).map(present=>present.id)).toEqual([2,4,8,10]);
 });
});
