import {lesson7Terms} from './lesson7';
import {lesson6Terms} from './lesson6';
import { lesson2bTerms } from './lesson2b';
import entries from './entries.json';
import { lesson3Terms } from './lesson3';
import { sharedLessonTerms } from './sharedLessonTerms';
import { lesson4Terms } from './lesson4';

export const vocabulary = entries;
export const groups = [
  {id:'furniture',title:'Furniture and Rooms',russian:'Мебель и комнаты'},
  {id:'colours',title:'Colours',russian:'Цвета'},
  {id:'prepositions',title:'Prepositions of Place',russian:'Предлоги места'},
  { id: 'competition', title: 'Competition', russian: 'Конкурс' },
  { id: 'new-year', title: "New Year's Vocabulary", russian: 'Новый год' },
  { id: 'family', title: 'Family and People', russian: 'Семья и люди' },
  { id: 'adjectives', title: 'Common Adjectives', russian: 'Прилагательные' },
  { id: 'general', title: 'General Words', russian: 'Общие слова' },
  { id: 'places', title: 'Places in Town', russian: 'Места в городе' },
  { id: 'transport', title: 'Transport', russian: 'Транспорт' },
  { id: 'everyday', title: 'Everyday Life', russian: 'Повседневная жизнь' },
  { id: 'jobs', title: 'Jobs', russian: 'Профессии' },
  { id: 'objects', title: 'Common Objects', russian: 'Предметы' },
  { id: 'interviews', title: 'Interviews and Speaking', russian: 'Интервью и устная речь' },
  { id: 'writing', title: 'Lost & Found and Writing', russian: 'Бюро находок и переписка' },
  { id: 'grammar', title: 'Grammar Terms', russian: 'Лексика грамматических заданий' },
  { id: 'personal', title: 'Personal Information', russian: 'Личная информация' },
  { id: 'village', title: 'The Mixed-Up Village', russian: 'Перепутанная деревня' },
] as const;

export const vocabularyLessons = [
  {id:'lesson-7',title:'Lesson 7',russian:'The Mystery of the Messy Room'},
  { id: 'lesson-6', title: 'Lesson 6', russian: "The Great New Year's Competition" },
  { id: 'lesson-2b', title: 'Lesson 5', russian: 'Family and Friends' },
  { id: 'lesson-4', title: 'Lesson 4', russian: 'Прилагательные' },
  { id: 'lesson-3', title: 'Lesson 3', russian: 'Что у тебя в сумке?' },
  { id: 'lesson-2', title: 'Lesson 2', russian: 'Вопросы и артикли' },
  { id: 'lesson-1', title: 'Lesson 1', russian: 'Present Simple' },
  { id: 'lesson-0', title: 'Lesson 0', russian: 'To be' },
  { id: 'trial', title: 'Trial Lesson', russian: 'Пробное занятие' },
] as const;

export type Lesson = typeof vocabularyLessons[number]['id'];
type DictionaryEntry = {
  id: string; english: string; russian: string; group: string;
  lessons: readonly Lesson[]; expansion?: string; example?: string;
};

const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’‘]/g, "'").toLocaleLowerCase().trim();

const priorLessonWords: Record<Lesson, readonly string[]> = {
  'lesson-7': [],
  'lesson-6': [],
  'lesson-2b': [],
  'lesson-4': [],
  trial: ['pupil','rich','clean','tired','to-paint','wall','to-sleep','to-write-a-letter','usually','sometimes',
    'after-school','porridge','language','literature','to-rest','to-spend-time-with-my-family','to-clean-my-room',
    'to-drink','a-cup-of-tea','on-the-floor','to-sit','to-wash','to-enjoy','to-write','after','training',
    'to-eat','breakfast','lesson','to-hate','to-have-lunch','to-have-dinner','to-train'],
  'lesson-0': ['pupil','rich','clean','tired','wall','library','swimming-pool','to-sit','on-the-floor',
    'job-teacher','job-doctor'],
  'lesson-1': ['pupil','tired','to-paint','usually','sometimes','after-school','to-clean-my-room','to-drink',
    'a-cup-of-tea','to-wash','to-enjoy','to-work','to-write','to-write-a-letter','to-travel','to-eat',
    'breakfast','lesson','to-have-lunch','to-have-dinner','to-go-to-work'],
  'lesson-2': ['pupil','tired','library','swimming-pool','bank','café','cinema','hospital','hotel','museum',
    'park','restaurant','stadium','theatre','bike-bicycle','boat','motorbike','taxi','train','tram','underground',
    'after-school','usually','sometimes','to-clean-my-room','to-write-a-letter','to-work','to-travel',
    'literature','to-enjoy','to-have-lunch','to-go-to-work'],
  'lesson-3': [],
};
const sharedGroups: Partial<Record<Lesson, readonly string[]>> = {
  'lesson-0': ['places','transport'],
  'lesson-1': ['places','transport','jobs'],
  'lesson-2': ['jobs'],
};

const storyTerms: DictionaryEntry[] = [
 {id:'lesson-2/guardian',english:'guardian',russian:'стражник',group:'general',lessons:['lesson-2']},
 {id:'lesson-2/golden-key',english:'golden key',russian:'золотой ключ',group:'general',lessons:['lesson-2']},
 {id:'lesson-2/secret-room',english:'secret room',russian:'секретная комната',group:'general',lessons:['lesson-2']},
];

const lesson3ByWord=new Map<string,(typeof lesson3Terms)[number]>(lesson3Terms.map(term=>[normalize(term.english),term]));
const lesson3Order=new Map(lesson3Terms.map((term,index)=>[normalize(term.english),index]));
const baseEntries:readonly DictionaryEntry[]=[
 ...storyTerms,
 ...entries.map(({id,english,russian,group})=>({id,english,russian,group,
  lessons:vocabularyLessons.map(lesson=>lesson.id).filter(lesson=>priorLessonWords[lesson].includes(id)||sharedGroups[lesson]?.includes(group)),
 })),
 ...sharedLessonTerms,
];
const baseWords=new Set(baseEntries.map(entry=>normalize(entry.english)));
const previousEntries:readonly DictionaryEntry[]=[
 ...baseEntries.map(entry=>lesson3ByWord.has(normalize(entry.english))?{...entry,lessons:[...entry.lessons,'lesson-3' as const]}:entry),
 ...lesson3Terms.filter(term=>!baseWords.has(normalize(term.english))).map(term=>({...term,lessons:['lesson-3' as const]})),
];

// Lesson 4 explicitly revises the requested adjectives. Reuse earlier entries,
// preserving their first-lesson dictionaries and unique global search results.
const lesson4Translations=new Map<string,string>(lesson4Terms);
const preFamilyEntries:readonly DictionaryEntry[]=[
 ...previousEntries.map(entry=>lesson4Translations.has(normalize(entry.english))?{...entry,lessons:[...entry.lessons,'lesson-4' as const]}:entry),
 ...lesson4Terms.filter(([english])=>!previousEntries.some(entry=>normalize(entry.english)===english)).map(([english,russian])=>({id:`lesson-4/${english}`,english,russian,group:'adjectives',lessons:['lesson-4' as const]})),
];

const familyByWord=new Map(lesson2bTerms.map(([english,russian,example])=>[normalize(english),{english,russian,example}]));
const familyEntries:readonly DictionaryEntry[]=[
 ...preFamilyEntries.map(entry=>familyByWord.has(normalize(entry.english))?{...entry,lessons:[...entry.lessons,'lesson-2b' as const]}:entry),
 ...lesson2bTerms.filter(([english])=>!preFamilyEntries.some(entry=>normalize(entry.english)===normalize(english))).map(([english,russian,example])=>({id:`lesson-2b/${english.replaceAll(' ','-')}`,english,russian,example,group:'family',lessons:['lesson-2b' as const]})),
];
// Match new article-prefixed terms to earlier records without changing their IDs or displays.
const canonical6=(word:string)=>normalize(word).replace(/^(?:a|an) /,'');
const lesson6ByWord=new Map(lesson6Terms.map(([english,russian,example,group])=>[canonical6(english),{english,russian,example,group}]));
const throughSix:readonly DictionaryEntry[]=[
 ...familyEntries.map(entry=>lesson6ByWord.has(canonical6(entry.english))?{...entry,lessons:[...entry.lessons,'lesson-6' as const]}:entry),
 ...lesson6Terms.filter(([english])=>!familyEntries.some(entry=>canonical6(entry.english)===canonical6(english))).map(([english,russian,example,group])=>({id:`lesson-6/${canonical6(english).replaceAll(' ','-')}`,english,russian,example,group,lessons:['lesson-6' as const]})),
];
const lesson7ByWord=new Map(lesson7Terms.map(([english,russian,example,group])=>[canonical6(english),{english,russian,example,group}]));
const allEntries:readonly DictionaryEntry[]=[...throughSix.map(entry=>lesson7ByWord.has(canonical6(entry.english))?{...entry,lessons:[...entry.lessons,'lesson-7' as const]}:entry),...lesson7Terms.filter(([english])=>!throughSix.some(entry=>canonical6(entry.english)===canonical6(english))).map(([english,russian,example,group])=>({id:`lesson-7/${canonical6(english).replaceAll(' ','-')}`,english,russian,example,group,lessons:['lesson-7' as const]}))];
// Lesson membership records use/revision; introducedIn records first teaching.
const teachingOrder:readonly Lesson[]=['trial','lesson-0','lesson-1','lesson-2','lesson-3','lesson-4','lesson-2b','lesson-6','lesson-7'];
export const dictionary=allEntries.map(entry=>({...entry,introducedIn:teachingOrder.find(id=>entry.lessons.includes(id))!}));

export function findWords(query: string, group = 'all', lesson: Lesson | 'all' = 'all') {
  const term = normalize(query);
  const results=dictionary
    .filter(entry=>lesson==='all'||(lesson==='lesson-7'||lesson==='lesson-3'||lesson==='lesson-4'||lesson==='lesson-2b'||lesson==='lesson-6'?entry.lessons.includes(lesson):entry.introducedIn===lesson))
    .map(entry=>{
      if(lesson==='lesson-7'){return {...entry,...lesson7ByWord.get(canonical6(entry.english))!};}
      if(lesson==='lesson-6'){const approved=lesson6ByWord.get(canonical6(entry.english))!;return {...entry,...approved};}
      if(lesson==='lesson-2b'){const approved=familyByWord.get(normalize(entry.english))!;return {...entry,...approved,group:'family'};}
      const approved=lesson==='lesson-3'?lesson3ByWord.get(normalize(entry.english)):undefined;
      return approved?{...entry,group:approved.group,russian:approved.russian}:lesson==='lesson-4'?{...entry,group:'adjectives',russian:lesson4Translations.get(normalize(entry.english))!}:entry;
    })
    .filter(entry=>(group==='all'||entry.group===group)&&
      (!term||[entry.english,entry.russian,entry.expansion??''].some(value=>normalize(value).includes(term))));
  if(lesson==='lesson-6')return results.sort((a,b)=>lesson6Terms.findIndex(([word])=>word===a.english)-lesson6Terms.findIndex(([word])=>word===b.english));
  if(lesson==='lesson-2b')return results.sort((a,b)=>lesson2bTerms.findIndex(([word])=>word===a.english)-lesson2bTerms.findIndex(([word])=>word===b.english));
  if(lesson==='lesson-3')return results.sort((a,b)=>lesson3Order.get(normalize(a.english))!-lesson3Order.get(normalize(b.english))!);
  return lesson==='lesson-4'?results.sort((a,b)=>lesson4Terms.findIndex(([word])=>word===a.english)-lesson4Terms.findIndex(([word])=>word===b.english)):results;
}
