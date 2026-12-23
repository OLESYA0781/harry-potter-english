import {lazy,Suspense,useState} from 'react';
import {Gift,Snowflake} from 'lucide-react';
import type {LessonProps} from '../types';
import {CompetitionContext} from '../competition/Controls';
import {BookContext} from '../countries/Controls';
import {FamilyContext} from '../family/Controls';
import {Reading,PresenterNotes,GrammarBank} from '../competition/Activities';
import WorkbookListening from '../homeworkFour/Listening';
import FamilyListening from '../family/Listening';
import {readAnswer as readFour,writeAnswers as writeFour} from '../homeworkFour/model';
import {readAnswer as readFive,writeAnswers as writeFive} from '../homeworkFive/model';
import {MissingQuestions,PresentersMistakes,BaxterFamily} from './Activities';
import {taskTitles} from './data';
import {homeworkSixSummary,readAnswer,writeAnswer} from './model';
import '../family/family.css';
import '../newYear/newYear.css';
import '../competition/competition.css';
import '../countries/countries.css';
import '../homeworkFour/homeworkFour.css';
import './homeworkSix.css';
const TeacherAnswers=lazy(()=>import('./TeacherAnswers'));
export default function HomeworkSix({state,setState,canTeach=false}:LessonProps){
 const [requested,setRequested]=useState(false),teacher=canTeach&&requested,summary=homeworkSixSummary(state);
 const read=(id:string)=>readAnswer(state,id),write=(id:string,value:string|boolean)=>setState(root=>writeAnswer(root,id,value));
 const bookRead=(id:string)=>readFour(state,id),bookWrite=(patch:Record<string,string|number|boolean>)=>setState(root=>writeFour(root,patch));
 const familyRead=(id:string)=>readFive(state,id),familyWrite=(patch:Record<string,string|number|boolean>)=>setState(root=>writeFive(root,patch));
 const go=(index:number)=>document.getElementById(`hw6-task-${index+1}`)?.scrollIntoView({block:'start',behavior:'smooth'});
 return <CompetitionContext.Provider value={{read,write}}><BookContext.Provider value={{read:bookRead,write:bookWrite,teacher,go:()=>{}}}><FamilyContext.Provider value={{read:familyRead,write:familyWrite,teacher}}><div className="f2-course comp-course hw6-course"><aside className="f2-sidebar"><a href="#/" className="f2-back">← Main Menu</a><h1>Homework 6 <span>The Great New Year's Competition</span></h1><p>{summary.done} / {summary.total} responses recorded · {summary.percent}%</p><nav aria-label="Homework 6 tasks">{taskTitles.map((title,i)=><button type="button" key={title} onClick={()=>go(i)}>{i+1}. {title}</button>)}</nav></aside><main className="f2-main hw6-main"><header className="f2-heading comp-heading"><div><p className="hw6-festive" aria-hidden="true"><Snowflake/><Gift/></p><h2>Homework 6 — The Great New Year's Competition</h2></div>{canTeach&&<button type="button" className="teacher-toggle" aria-pressed={teacher} onClick={()=>setRequested(!requested)}>{teacher?'Exit teacher mode':'Teacher mode'}</button>}</header><a className="f2-link" href="#/lessons/lesson-6">← Lesson 6</a><details className="hw6-mobile-tasks"><summary>Задания домашней работы</summary>{taskTitles.map((title,i)=><button type="button" key={title} onClick={()=>go(i)}>{i+1}. {title}</button>)}</details>
 {taskTitles.map((title,i)=><section className="hw6-task" id={`hw6-task-${i+1}`} data-task={i+1} key={title}><h2>Task {i+1}. {title}</h2>{i===0?<Reading/>:i===1?<PresenterNotes/>:i===2?<GrammarBank/>:i===3?<div className="f2-section"><MissingQuestions/></div>:i===4?<div className="f2-section"><PresentersMistakes/></div>:i===5?<div className="f2-section"><BaxterFamily/></div>:i===6?<div className="ct-main hw4-homework hw6-source"><WorkbookListening/></div>:<FamilyListening/>}</section>)}
 {teacher&&<Suspense fallback={<p>Loading teacher notes…</p>}><TeacherAnswers state={state}/></Suspense>}
 </main></div></FamilyContext.Provider></BookContext.Provider></CompetitionContext.Provider>;
}
