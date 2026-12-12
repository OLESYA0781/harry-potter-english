import type { LessonState } from '../../data';
import { bags, blocks, challengeSentences, detectiveQuestions, firstListening, listeningColumns, listeningPeople, listeningQuestions, listeningStatements, missingPeople, phrasePrompts, pluralMistakes, pluralSentences, possessiveChoices, possessiveMistakes, speakers, stressWords } from './data';
export const prefix='family-2b/v1/';
export const key=(id:string)=>prefix+id;
const numbered=(id:string,items:readonly unknown[])=>items.map((_,i)=>`${id}/${i+1}`);
export const answerIds=[...bags.map(b=>`warmup/${b.id}`),...numbered('plural/write',pluralSentences),...numbered('plural/fix',pluralMistakes),...numbered('possessive/phrases',phrasePrompts),...possessiveChoices.flatMap((parts,i)=>parts.slice(1).map((_,j)=>`possessive/meaning/${i+1}/${j+1}`)),...numbered('possessive/fix',possessiveMistakes),...numbered('detective/answers',detectiveQuestions),...numbered('detective/speakers',speakers),...stressWords.flatMap(([word])=>[`stress/${word}/count`,`stress/${word}/syllable`]),...numbered('challenge/write',challengeSentences),...numbered('listening/first',firstListening),...listeningPeople.flatMap(name=>listeningColumns.map((_,i)=>`listening/table/${name.toLowerCase()}/${i}`)),...numbered('listening/tf',listeningStatements),...numbered('listening/answers',listeningQuestions),...missingPeople.flatMap(person=>person.hidden.map(([field])=>`missing/${person.name.toLowerCase()}/${field.toLowerCase().replaceAll(' ','-')}`))];
export const oralIds=['warmup/spoken','detective/riddles','listening/table/reviewed','missing/spoken','interview/spoken'] as const;
export const challengeCorrect=(i:number)=>`challenge/correct/${i}`;
export function familySummary(state:LessonState){
 // Listening allows genuinely unmentioned facts to stay blank. A manual review flag
 // covers that table without inventing required audio facts or grading its answers.
 const required=answerIds.filter(id=>!id.startsWith('listening/table/'));
 const filled=required.filter(id=>{const value=state.answers[key(id)];return typeof value==='string'&&value.trim()||typeof value==='number'&&Number.isFinite(value)&&value>0||id.startsWith('challenge/write/')&&state.answers[key(challengeCorrect(Number(id.split('/').at(-1))))]===true;}).length;
 const done=filled+oralIds.filter(id=>state.answers[key(id)]===true).length,total=required.length+oralIds.length;
 const started=Object.keys(state.answers).some(id=>id.startsWith(prefix)&&id!==key('ui/block'));
 return {percent:Math.round(done/total*100),status:done===total?'completed' as const:started?'in-progress' as const:'not-started' as const,detail:`${done} / ${total} responses and activities recorded`};
}
export function validBlock(value:unknown){return blocks.find(([id])=>id===value)?.[0]??blocks[0][0];}
