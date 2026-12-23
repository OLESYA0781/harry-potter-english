import {lazy,Suspense,useState} from 'react';
import type {LessonProps} from '../types';
import Warmup from '../newYear/NewYearLesson';
import {blocks} from './data';
import type {BlockId} from './data';
import {Cakes,Glossary,Grammar,Listening,SomethingWrong,People,Video,Vocabulary} from './Activities';
import {CompetitionContext} from './Controls';
import {competitionKey,competitionSummary,writeCompetition} from './model';
import '../family/family.css';
import '../newYear/newYear.css';
import './competition.css';
const TeacherContent=lazy(()=>import('./TeacherContent'));
const activities={vocabulary:Vocabulary,cakes:Cakes,video:Video,grammar:Grammar,people:People,listening:Listening,party:SomethingWrong};
export default function CompetitionLesson(props:LessonProps){
 const {state,setState,canTeach=false}=props,[active,setActive]=useState<BlockId>('warmup'),[requested,setRequested]=useState(false),teacher=canTeach&&requested;
 const index=blocks.findIndex(([id])=>id===active),summary=competitionSummary(state);
 const go=(id:BlockId)=>{setActive(id);window.scrollTo({top:0,behavior:'instant'});};
 const read=(id:string)=>state.answers[competitionKey(id)],write=(id:string,value:string|boolean)=>setState(previous=>writeCompetition(previous,id,value));
 const Activity=active==='warmup'?null:activities[active];
 return <CompetitionContext.Provider value={{read,write}}><div className="f2-course ny-course comp-course"><aside className="f2-sidebar comp-sidebar"><a href="#/" className="f2-back">← Main Menu</a><p className="f2-eyebrow">A New Year's competition</p><h1>Lesson 6 <span>The Great New Year's Competition</span></h1><p className="f2-source">Speakout Third Edition A1 · Unit 2D · pages 24–25</p><p className="f2-progress">{summary.detail}</p><progress value={summary.percent} max={100} aria-label="Lesson 6 recorded progress"/><label className="comp-mobile-nav">Выбрать блок<select aria-label="Lesson 6 block" value={active} onChange={event=>go(event.target.value as BlockId)}>{blocks.map(([id,title],i)=><option key={id} value={id}>{i+1}. {title}</option>)}</select></label><nav aria-label="Lesson 6 blocks">{blocks.map(([id,title],i)=><button type="button" key={id} data-block={id} aria-current={active===id?'step':undefined} onClick={()=>go(id)}><span>{i+1}.</span>{title}</button>)}</nav><a href="#/vocabulary/lesson-6" className="f2-link">My Vocabulary →</a></aside>
 <main className="f2-main"><header className="f2-heading comp-heading"><div><p>Block {index+1} / {blocks.length}</p><h2>{index+1}. {blocks[index][1]}</h2></div>{canTeach&&<button type="button" className="teacher-toggle" aria-pressed={teacher} onClick={()=>setRequested(!requested)}>{teacher?'Exit teacher mode':'Teacher mode'}</button>}</header><div className="comp-block" data-active-block={active} key={active}>{active==='warmup'?<Warmup {...props}/>:Activity&&<Activity/>}</div>{teacher&&<Suspense fallback={<p>Loading teacher notes…</p>}><TeacherContent block={active}/></Suspense>}<nav className="f2-bottom-nav" aria-label="Lesson 6 block navigation">{index>0&&<button type="button" onClick={()=>go(blocks[index-1][0])}>← {blocks[index-1][1]}</button>}{index<blocks.length-1&&<button type="button" onClick={()=>go(blocks[index+1][0])}>{blocks[index+1][1]} →</button>}</nav><Glossary/></main>
 </div></CompetitionContext.Provider>;
}
