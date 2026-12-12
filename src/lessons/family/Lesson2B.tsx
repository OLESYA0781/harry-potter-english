import { lazy, Suspense, useState } from 'react';
import type { LessonProps } from '../types';
import { blocks, challengeSentences } from './data';
import type { BlockId } from './data';
import { familySummary, key, validBlock } from './model';
import { FamilyContext, Section, SentenceList } from './Controls';
import Warmup from './Warmup';
import Vocabulary from './Vocabulary';
import Plurals from './Plurals';
import Possessive from './Possessive';
import Detective from './Detective';
import Pronunciation from './Pronunciation';
import Adjectives from './Adjectives';
import Listening from './Listening';
import { Interview, Missing } from './Speaking';
import './family.css';
const TeacherAnswers=lazy(()=>import('./TeacherAnswers'));
const subtopics:Record<BlockId,readonly [string,string][]>= {
 warmup:[['warmup-a','Meet the characters'],['warmup-b','Find the owner'],['warmup-c','Explain your choice']],
 vocabulary:[['vocab-pairs','Vocabulary pairs'],['vocab-groups','Family groups'],['vocab-other','Other family words'],['vocab-dictionary','My Vocabulary']],
 plurals:[['plural-regular','Regular plurals'],['plural-irregular','Irregular plurals'],['plural-changes','Grammar changes'],['plural-write','Change the sentences'],['plural-fix','Correct the mistakes']],
 possessive:[['poss-theory','Theory'],['poss-rules','Rules'],['poss-is','Possessive or is?'],['poss-phrases','Make phrases'],['poss-meaning','Choose the meaning'],['poss-fix','Correct the mistakes']],
 detective:[['detective-a','Answer the questions'],['detective-b','Who is speaking?'],['detective-c','Your own riddles']],
 pronunciation:[['pronunciation','Syllables and stress']],adjectives:[['adj-theory','Personal and possessive'],['adj-contrast','Short forms']],challenge:[['challenge','Find and correct']],listening:[['listening-a','First listening'],['listening-b','Second listening'],['listening-c','True or False'],['listening-d','Answer the questions']],missing:[['missing','Student’s card']],interview:[['interview','Interview topics']],
};
function Challenge(){return <Section id="challenge" title="8. Grammar Challenge — Find and Correct"><SentenceList id="challenge/write" items={challengeSentences} instruction="Find and correct the mistakes. Some sentences are correct. Write corrected sentences in full, or mark a sentence as already correct." correct/></Section>;}
const components={warmup:Warmup,vocabulary:Vocabulary,plurals:Plurals,possessive:Possessive,detective:Detective,pronunciation:Pronunciation,adjectives:Adjectives,challenge:Challenge,listening:Listening,missing:Missing,interview:Interview};
export default function Lesson2B({state,setState,canTeach=false}:LessonProps){
 const [requested,setRequested]=useState(false),teacher=canTeach&&requested;
 const read=(id:string)=>state.answers[key(id)];
 const write=(patch:Record<string,string|number|boolean>)=>setState(previous=>({...previous,answers:{...previous.answers,...Object.fromEntries(Object.entries(patch).map(([id,value])=>[key(id),value]))}}));
 const active=validBlock(read('ui/block')),index=blocks.findIndex(([id])=>id===active),summary=familySummary(state),Activity=components[active];
 const go=(block:BlockId)=>{write({'ui/block':block});window.scrollTo({top:0,behavior:'instant'});};
 return <FamilyContext.Provider value={{read,write,teacher}}><div className="f2-course">
 <aside className="f2-sidebar"><a href="#/" className="f2-back">← Main Menu</a><p className="f2-eyebrow">A new chapter</p><h1>Lesson 2B <span>Family and Friends</span></h1><p className="f2-source">Speakout Third Edition A1 · Lesson 2B · pages 20–21</p><p className="f2-progress">{summary.detail}</p><progress value={summary.percent} max={100} aria-label="Lesson 2B recorded progress"/>
 <label className="f2-mobile-menu">Choose a block<select aria-label="Choose Lesson 2B block" value={active} onChange={e=>go(e.target.value as BlockId)}>{blocks.map(([id,title],i)=><option value={id} key={id}>{i+1}. {title}</option>)}</select></label>
 <nav aria-label="Lesson 2B blocks">{blocks.map(([id,title],i)=><div key={id} className={id===active?'f2-active-block':''}><button type="button" data-block={id} aria-current={id===active?'step':undefined} onClick={()=>go(id)}><span>{String(i+1).padStart(2,'0')}</span>{title}</button>{id===active&&<details className="f2-subtopics" open key={active}><summary>Topics and exercises</summary>{subtopics[id].map(([anchor,label])=><a key={anchor} href={`#f2-${anchor}`} onClick={e=>{e.preventDefault();document.getElementById(`f2-${anchor}`)?.scrollIntoView({block:'start',behavior:'smooth'});}}>{label}</a>)}</details>}</div>)}</nav>
 <a className="f2-link" href="#/vocabulary/lesson-2b">My Vocabulary →</a></aside>
 <main className="f2-main"><header className="f2-heading"><div><p>Block {index+1} / {blocks.length}</p><h2>{blocks[index][1]}</h2></div>{canTeach&&<button type="button" className="teacher-toggle" aria-pressed={teacher} onClick={()=>setRequested(!requested)}>{teacher?'Exit teacher mode':'Teacher mode'}</button>}</header>
 <details className="f2-mobile-topics" key={active}><summary>Topics and exercises</summary>{subtopics[active].map(([anchor,label])=><a key={anchor} href={`#f2-${anchor}`} onClick={e=>{e.preventDefault();document.getElementById(`f2-${anchor}`)?.scrollIntoView({block:'start',behavior:'smooth'});}}>{label}</a>)}</details>
 <Activity/>
 {teacher&&<Suspense fallback={<p>Loading teacher notes…</p>}><TeacherAnswers block={active}/></Suspense>}
 <nav className="f2-bottom-nav" aria-label="Move between Lesson 2B blocks">{index>0&&<button type="button" onClick={()=>go(blocks[index-1][0])}>← {blocks[index-1][1]}</button>}{index<blocks.length-1&&<button type="button" onClick={()=>go(blocks[index+1][0])}>{blocks[index+1][1]} →</button>}</nav>
 </main></div></FamilyContext.Provider>;
}
