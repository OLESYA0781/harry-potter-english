import { lazy,Suspense,useState } from 'react';
import type { LessonProps } from '../types';
import { FamilyContext } from '../family/Controls';
import MagicalFamily from './MagicalFamily';
import {assetUrl} from '../../assetUrl';
import { FamilyRiddles,FamilyBlog,FamilyChat } from './Extensions';
import { homeworkFiveSummary,readAnswer,writeAnswers } from './model';
import '../family/family.css';
import './homeworkFive.css';
const ExtensionTeacherAnswers=lazy(()=>import('./ExtensionTeacherAnswers'));
// Listening now lives in Homework 6; existing written-answer IDs stay unchanged.
export default function HomeworkFive({state,setState,canTeach=false}:LessonProps){
 const [requested,setRequested]=useState(false),teacher=canTeach&&requested;
 const read=(id:string)=>readAnswer(state,id);
 const write=(patch:Record<string,string|number|boolean>)=>setState(root=>writeAnswers(root,patch));
 const summary=homeworkFiveSummary(state);
 return <FamilyContext.Provider value={{read,write,teacher}}><div className="f2-course hw5-course"><main className="f2-main">
 <h1>Homework 5 — Family and Friends</h1>
 <div className="hw5-actions"><a className="f2-link" href="#/lessons/lesson-2b">← Lesson 5</a>{canTeach&&<button type="button" className="teacher-toggle" aria-pressed={teacher} onClick={()=>setRequested(value=>!value)}>{teacher?'Exit teacher mode':'Teacher mode'}</button>}</div>
 <p aria-label="Homework 5 progress">{summary.done} / {summary.total} responses and activities recorded · {summary.percent}%</p>
 <nav className="hw5-parts" aria-label="Homework 5 new tasks">{[['2','Family Riddles'],['3','The Family Blog'],['4','The Secret Interview — Family Chat'],['5','My Magical Family — Speaking Challenge']].map(([number,title])=><a key={number} href={`#f2-hw5-task-${number}`} onClick={e=>{e.preventDefault();document.getElementById(`f2-hw5-task-${number}`)?.scrollIntoView({block:'start',behavior:'smooth'});}}>Task {Number(number)-1} · {title}</a>)}</nav>
 <FamilyRiddles/><FamilyBlog/><FamilyChat/>
 {teacher&&<Suspense fallback={<p>Loading teacher notes…</p>}><ExtensionTeacherAnswers/></Suspense>}
 <MagicalFamily src={assetUrl('/art/homework-lesson-5/magical-family.png')}/>
 </main></div></FamilyContext.Provider>;
}
