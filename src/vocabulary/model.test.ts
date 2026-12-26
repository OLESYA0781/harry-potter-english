import { describe, expect, it } from 'vitest';
import { lesson3Groups } from './lesson3';
import { dictionary, findWords, groups, vocabulary, vocabularyLessons } from './model';

describe('My Vocabulary content', () => {
  it('keeps existing entries and uses unique IDs and lesson memberships', () => {
    expect(vocabulary).toHaveLength(73);
    expect(new Set(dictionary.map(word => word.english.toLowerCase())).size).toBe(dictionary.length);
    expect(new Set(dictionary.map(word => word.id)).size).toBe(dictionary.length);
    expect(new Set(dictionary.map(word => word.group))).toEqual(new Set(groups.map(group => group.id)));
    for (const word of dictionary) {
      expect(word.russian.trim()).not.toBe('');
      expect(word.lessons.length).toBeGreaterThan(0);
      if(word.introducedIn!=='lesson-2b'&&word.introducedIn!=='lesson-6'&&word.introducedIn!=='lesson-7')expect(word).not.toHaveProperty('example');
      else expect(word.example).toMatch(/[.!?]$/);
    }
    for (const { id } of vocabularyLessons) expect(findWords('', 'all', id).length).toBeGreaterThan(0);
  });

  it('matches the approved 38 words, translations, order and existing IDs',()=>{
    const words=findWords('', 'all', 'lesson-3');
    expect(words).toHaveLength(38);
    expect(dictionary.filter(word=>word.lessons.includes('lesson-3'))).toHaveLength(38);
    expect(words.map(word=>[word.english,word.russian])).toEqual([
      ["bottle of water", "бутылка воды"],
      ["laptop", "ноутбук"],
      ["make-up", "косметика"],
      ["purse", "женский кошелёк"],
      ["wallet", "бумажник"],
      ["umbrella", "зонт"],
      ["a set of keys", "связка ключей"],
      ["bank card", "банковская карта"],
      ["pocket", "карман"],
      ["case", "чехол"],
      ["photo", "фотография"],
      ["box", "коробка"],
      ["watch", "наручные часы"],
      ["glass", "стакан"],
      ["dish", "тарелка, блюдо"],
      ["same", "одинаковый"],
      ["different", "разный"],
      ["only", "только"],
      ["inside", "внутри"],
      ["money", "деньги"],
      ["today", "сегодня"],
      ["owner", "владелец"],
      ["lost and found", "бюро находок"],
      ["to lose", "терять"],
      ["to find", "находить"],
      ["to leave", "оставлять"],
      ["message", "сообщение"],
      ["to contact", "связываться"],
      ["to send a message", "отправлять сообщение"],
      ["passport", "паспорт"],
      ["nationality", "национальность"],
      ["phone number", "номер телефона"],
      ["address", "адрес"],
      ["country", "страна"],
      ["city", "город"],
      ["university", "университет"],
      ["taxi driver", "таксист"],
      ["village", "деревня"],
    ]);
    expect(words.map(word=>word.id)).toEqual([
  "lesson-3/objects/3",
  "lesson-3/objects/5",
  "lesson-3/objects/6",
  "lesson-3/objects/9",
  "lesson-3/objects/12",
  "lesson-3/objects/11",
  "lesson-3/objects/18",
  "lesson-3/objects/19",
  "lesson-3/objects/20",
  "lesson-3/objects/21",
  "lesson-3/objects/23",
  "lesson-3/objects/24",
  "lesson-3/objects/25",
  "lesson-3/objects/26",
  "lesson-3/objects/27",
  "lesson-3/interviews/8",
  "lesson-3/interviews/9",
  "lesson-3/interviews/12",
  "lesson-3/interviews/13",
  "lesson-3/writing/21",
  "lesson-3/writing/33",
  "lesson-3/interviews/0",
  "lesson-3/writing/0",
  "lesson-3/writing/3",
  "lesson-3/writing/4",
  "lesson-3/writing/5",
  "lesson-3/writing/8",
  "lesson-3/writing/11",
  "lesson-3/writing/15",
  "lesson-3/grammar/4",
  "lesson-3/grammar/7",
  "lesson-3/grammar/8",
  "lesson-3/grammar/9",
  "lesson-3/grammar/12",
  "lesson-3/grammar/13",
  "lesson-3/grammar/2",
  "lesson-3/grammar/11",
  "lesson-3/village/1"
]);
    expect(lesson3Groups.map(group=>[group.id,group.title])).toEqual([['objects','Common Objects'],['general','General Words'],['writing','Lost & Found'],['personal','Personal Information']]);
    expect(lesson3Groups.map(group=>findWords('',group.id,'lesson-3').length)).toEqual([15,7,7,9]);
    for(const word of words){expect(word.lessons).toContain('lesson-3');expect(dictionary.filter(entry=>entry.english===word.english)).toHaveLength(1);}
  });

  it('searches the approved lesson without leaking removed words or other lessons',()=>{
    expect(findWords('  КОШЕЛЁК  ','all','lesson-3').map(word=>word.english)).toEqual(['purse']);
    expect(findWords('национальность','personal','lesson-3').map(word=>word.english)).toEqual(['nationality']);
    expect(findWords('contact','writing','lesson-3').map(word=>word.russian)).toEqual(['связываться']);
    for(const word of ['PM','whose','item','key ring','book','teacher','hospital'])expect(findWords(word,'all','lesson-3')).toEqual([]);
    expect(findWords('book','all','trial').map(word=>word.english)).toContain('book');
    expect(findWords('PM')).toEqual([]);
  });

  it('searches English and Russian with case, whitespace and accent normalization', () => {
    expect(findWords('  CAFE  ').map(word => word.english)).toEqual(['café']);
    expect(findWords('БОЛЬНИЦА').map(word => word.english)).toEqual(['hospital']);
    expect(findWords('train', 'places')).toEqual([]);
    expect(findWords('train', 'transport').map(word => word.english)).toEqual(['train']);
    expect(findWords('библиотека', 'places').map(word => word.english)).toEqual(['library']);
    expect(findWords("it's mine")).toEqual([]);
    expect(findWords('несуществующее')).toEqual([]);
  });
});

it('preserves the fifteen jobs in the existing Lesson 1 dictionary', () => {
  expect(vocabulary.filter(word => word.group === 'jobs').map(word => word.english)).toEqual([
    'artist','builder','bus driver','chef','doctor','farmer','footballer','nurse','office worker','pilot',
    'police officer','shop assistant','singer','teacher','vet',
  ]);
});

it('preserves the complete ordered views of Trial, Lessons 0–2 and Lesson 4',async()=>{
 const baseline={
  "lesson-4": {
    "count": 15,
    "sha256": "8138e499f1b007bcae50cd6f06ee5e515367335a32ed7f6806330eb59c0cb0ad"
  },
  "lesson-2": {
    "count": 9,
    "sha256": "46d26dd3447493eb9edb4fe2e3dc776d8ab662c5bfd6c355d0dc5a9aca72e93c"
  },
  "lesson-1": {
    "count": 25,
    "sha256": "89f8f527185c5e061deecdaa384a06119efa7e167142fa84e13c19573a769458"
  },
  "lesson-0": {
    "count": 25,
    "sha256": "63d8667a48d89fbad4fe67e63327aa44d6c3d06c092286625ec17ea3e8a45c2b"
  },
  "trial": {
    "count": 53,
    "sha256": "386d3beecd0ee377933078ad3a44351cd0f4d6da512b93edbc1561f342b625e6"
  }
} as const;
 for(const [lesson,expected] of Object.entries(baseline)){
  const words=findWords('', 'all',lesson as typeof vocabularyLessons[number]['id']);
  expect(words).toHaveLength(expected.count);
  const content=words.map(({id,english,russian,group,expansion,introducedIn})=>[id,english,russian,group,expansion??null,introducedIn]);
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(content)));
  const hash=Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
  expect(hash,lesson).toBe(expected.sha256);
 }
});
