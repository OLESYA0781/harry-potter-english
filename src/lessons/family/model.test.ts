import { firstListeningKeys,listeningTableKeys,listeningTrueFalseKeys,finalListeningKeys } from './listeningKeys';
import { describe,it,expect } from 'vitest';
import { initial } from '../../data';
import { bind,edit,flatten,newJournal,reconcile } from '../../progress';
import { familyLesson,lessons,lostBagLesson,presentSimpleLesson,trialLesson } from '../registry';
import { readLesson,updateLesson } from '../progress';
import { dictionary,findWords } from '../../vocabulary/model';
import { lesson2bTerms } from '../../vocabulary/lesson2b';
import { answerIds,challengeCorrect,familySummary,key,oralIds,validBlock } from './model';
import { bags,blocks,characters,detectiveQuestions,missingPeople,possessiveChoices,stressWords } from './data';
describe('Lesson 5 Family and Friends',()=>{
 it('adds the lesson first and keeps every prior lesson in its existing order',()=>{
  expect(lessons.map(l=>l.id)).toEqual(['lesson-7','lesson-6','lesson-2b','lesson-4','lesson-3','lesson-2','lesson-1','lesson-0','trial']);
  expect(familyLesson.title).toBe('Lesson 5 — Family and Friends');
  expect(blocks).toHaveLength(10);expect(blocks[2][0]).toBe('plurals');expect(blocks[3][0]).toBe('possessive');
  expect(validBlock('unknown')).toBe('warmup');expect(validBlock('listening')).toBe('missing');
  expect(characters).toHaveLength(4);expect(bags).toHaveLength(4);expect(detectiveQuestions).toHaveLength(8);
  expect(possessiveChoices.flatMap(parts=>parts.slice(1))).toHaveLength(10);
  expect(firstListeningKeys).toHaveLength(3);expect(listeningTableKeys).toHaveLength(5);expect(listeningTrueFalseKeys).toHaveLength(8);expect(finalListeningKeys).toHaveLength(5);
  expect(stressWords).toHaveLength(15);expect(missingPeople.flatMap(p=>p.hidden.map(([field])=>field))).toHaveLength(6);
 });
 it('adds 30 unique family words with translations and full examples without duplicates',()=>{
  expect(lesson2bTerms).toHaveLength(30);expect(findWords('','all','lesson-2b').map(w=>[w.english,w.russian,w.example])).toEqual(lesson2bTerms);
  expect(new Set(dictionary.map(w=>w.english.toLowerCase())).size).toBe(dictionary.length);
  expect(new Set(dictionary.map(w=>w.id)).size).toBe(dictionary.length);
  expect(findWords('cousin','all','lesson-2b')[0].russian).toBe('двоюродный брат или двоюродная сестра');
  expect(findWords('проводить время','all','lesson-2b')[0].english).toBe('to spend time together');
  expect(lesson2bTerms.every(([,ru,example])=>ru&&/[.!?]$/.test(example))).toBe(true);
 });
 it('uses only existing dictionary content objects in the warm-up with no helmet',()=>{
  const old=dictionary.filter(w=>w.introducedIn!=='lesson-2b').map(w=>w.english.toLowerCase());
  for(const word of ['laptop','phone','bottle of water','book','umbrella','purse','notebook','pen','a cup of tea','bank card','literature','to enjoy','to paint','by bus','by bike','by tram'])expect(old).toContain(word);
  expect(bags.flatMap(b=>b.items).join(' ')).not.toMatch(/headphones|helmet|football|T-shirt|pencil|bus ticket/i);
 });
 it('tracks saved responses and learner correct flags without evaluating content, and allows missing audio facts',()=>{
  expect(familySummary(initial)).toMatchObject({percent:0,status:'not-started'});
  const answers:Record<string,unknown>={};for(const id of answerIds)if(!id.startsWith('listening/table/'))answers[key(id)]='My own answer.';
  for(const id of oralIds)answers[key(id)]=true;
  delete answers[key('challenge/write/1')];answers[key(challengeCorrect(1))]=true;
  expect(familySummary({...initial,answers})).toMatchObject({percent:100,status:'completed'});
  delete answers[key('warmup/a')];expect(familySummary({...initial,answers}).percent).toBeLessThan(100);
  expect(new Set(answerIds).size).toBe(answerIds.length);
 });
 it('produces independent per-answer revisions and leaves prior lesson data untouched',()=>{
  let root=structuredClone(initial);root=updateLesson(root,lostBagLesson,s=>({...s,answers:{oldWarmup:'keep'}}));
  root=updateLesson(root,presentSimpleLesson,s=>({...s,answers:{old:'keep'}}));
  root.answers.oldHomework='keep';root.name='Vika';root=updateLesson(root,familyLesson,s=>s);const previous=structuredClone(root);
  const base='answers:@vika/lesson/lesson-2b/~sync/answers/';
  const fields=Object.fromEntries(Object.entries(flatten(root)).map(([id,value])=>[id,{value,revision:7,mutation:'old'}]));
  const journal=reconcile(bind(newJournal(root),'existing-user'),fields,{});
  const after=updateLesson(root,familyLesson,s=>({...s,answers:{...s.answers,[key('warmup/a')]:'Daniel',[key('plural/write/1')]:'My own full answer.'}}));
  expect(Object.keys(edit(journal,after).pending).sort()).toEqual([base+key('warmup/a'),base+key('plural/write/1')].sort());
  expect(readLesson(after,lostBagLesson)).toEqual(readLesson(previous,lostBagLesson));
  expect(readLesson(after,presentSimpleLesson)).toEqual(readLesson(previous,presentSimpleLesson));
  expect(readLesson(after,trialLesson)).toEqual(readLesson(previous,trialLesson));
  expect(after.answers.oldHomework).toBe('keep');expect(root).toEqual(previous);
 });
});
