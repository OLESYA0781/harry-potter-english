import {lazy,Suspense,useState} from 'react';
import {Gift,Snowflake,Sparkles} from 'lucide-react';
import type {LessonProps} from '../types';
import {Section} from '../family/Controls';
import {parts,presents,questions,relatives} from './data';
import {chosenPresent,choosePresent,newYearSummary} from './model';
import {PresentArt,RelativeArt} from './Art';
import '../family/family.css';
import './newYear.css';
const TeacherNotes=lazy(()=>import('./TeacherNotes'));
export default function NewYearLesson({state,setState,canTeach=false}:LessonProps){
 const [revealed,setRevealed]=useState<string|null>(null),[extraQuestions,setExtraQuestions]=useState(false),[requested,setRequested]=useState(false);
 const teacher=canTeach&&requested,summary=newYearSummary(state);
 const scrollTo=(id:string)=>document.getElementById(`f2-ny-${id}`)?.scrollIntoView({block:'start',behavior:'smooth'});
 return <div className="f2-course ny-course"><aside className="f2-sidebar ny-sidebar"><a href="#/" className="f2-back">← Main Menu</a><p className="f2-eyebrow">A new chapter</p><h1>Lesson 6 <span>The Perfect New Year’s Present</span></h1><p className="f2-source">Warm-up · Speaking & listening</p><p className="f2-progress">{summary.detail}</p><progress value={summary.percent} max={100} aria-label="Lesson 6 selected presents"/><nav aria-label="Lesson 6 parts">{parts.map(([id,title])=><button type="button" key={id} onClick={()=>scrollTo(id)}>{title}</button>)}</nav></aside>
 <main className="f2-main"><header className="f2-heading ny-heading"><div><p>Lesson 6 · Block 1 · Warm-up</p><h2>The Perfect New Year’s Present</h2></div>{canTeach&&<button type="button" className="teacher-toggle" aria-pressed={teacher} onClick={()=>setRequested(value=>!value)}>{teacher?'Exit teacher mode':'Teacher mode'}</button>}</header>
 <div className="ny-welcome"><span className="ny-welcome-icons" aria-hidden="true"><Snowflake/><Gift/><Sparkles/></span><p>Помоги Эмме и Джеку выбрать новогодние подарки для родственников.</p><span className="ny-oral">Все задания выполняются устно</span></div>
 <details className="f2-mobile-topics ny-mobile-parts"><summary>Части разминки</summary>{parts.map(([id,title])=><a href={`#f2-ny-${id}`} key={id} onClick={event=>{event.preventDefault();scrollTo(id);}}>{title}</a>)}</details>
 <Section id="ny-shop" title="Part 1. New Year's Shop"><div className="ny-shop"><span aria-hidden="true" className="ny-shop-trim"/><div className="ny-gifts">{presents.map(present=>{
 const selectedFor=relatives.filter(person=>chosenPresent(state,person.id)===present.id);
 return <article className={`ny-gift${selectedFor.length?' ny-gift-chosen':''}`} key={present.id} data-present={present.id}><span className="ny-number">{present.id}</span><PresentArt id={present.id}/><h3>{present.label}</h3>{selectedFor.length>0&&<p className="ny-assigned" aria-label={`Present ${present.id} selected for`}>Выбрано для: {selectedFor.map(person=>person.label).join(', ')}</p>}</article>;
 })}</div></div></Section>
 <Section id="ny-listen" title="Part 2. Listen, translate and choose"><p className="ny-instruction">Послушай описание родственника, переведи его на слух, а затем открой текст, прочитай его и выбери подходящий подарок. Объясни свой выбор на английском языке.</p><div className="ny-relatives">{relatives.map((person,index)=>{
 const isOpen=revealed===person.id,selected=chosenPresent(state,person.id);
 return <article className="ny-relative" key={person.id} aria-labelledby={`ny-${person.id}-name`}><RelativeArt index={index} label={person.label}/><div className="ny-relative-body"><h3 id={`ny-${person.id}-name`}>{person.label}</h3><button type="button" className="ny-reveal" aria-expanded={isOpen} aria-controls={`ny-${person.id}-description`} onClick={()=>setRevealed(previous=>previous===person.id?null:person.id)}>{isOpen?'Скрыть описание':'Показать описание'}</button>{isOpen&&<p id={`ny-${person.id}-description`} className="ny-description" lang="en">{person.text}</p>}
 {isOpen&&<label className="ny-choose"><span>Подарок для {person.label}</span><select aria-label={`Present for ${person.label}`} value={selected??''} onChange={event=>setState(previous=>choosePresent(previous,person.id,event.target.value?Number(event.target.value):''))}><option value="">Выбрать подарок…</option>{presents.map(present=><option key={present.id} value={present.id}>{present.id} — {present.label}</option>)}</select></label>}
 {selected!==undefined&&<div className="ny-selection"><PresentArt id={selected} small/><div><p>Present {selected}</p><p>{presents[selected-1].label}</p><button type="button" className="ny-clear" aria-label={`Отменить подарок для ${person.label}`} onClick={()=>setState(previous=>choosePresent(previous,person.id,''))}>Отменить выбор</button></div></div>}
 </div></article>;
 })}</div></Section>
 <Section id="ny-explain" title="Part 3. Explain your choice"><p className="ny-instruction">Объясни свой выбор минимум двумя предложениями. Используй притяжательные конструкции и информацию о персонаже.</p><blockquote className="ny-example" lang="en">Present number 7 is for Emma's mother. Her favourite colour is green, and she likes coffee.</blockquote><p className="ny-instruction">Дополнительно объясни, почему другой подарок не подходит персонажу.</p><blockquote className="ny-example" lang="en">The small white headphones aren't for Jack's brother. He doesn't like small headphones.</blockquote></Section>
 <Section id="ny-questions" title="Part 4. Answer the questions"><button type="button" className="ny-questions-toggle" aria-expanded={extraQuestions} aria-controls="ny-extra-questions" onClick={()=>setExtraQuestions(value=>!value)}>{extraQuestions?'Скрыть дополнительные вопросы':'Дополнительные вопросы'}</button>{extraQuestions&&<ol id="ny-extra-questions" className="ny-questions">{questions.map(question=><li key={question}>{question}</li>)}</ol>}</Section>
 <Section id="ny-my-present" title="Part 5. A present for me"><p className="ny-instruction">Выбери один из оставшихся подарков для себя и объясни свой выбор. Затем задай преподавателю три вопроса на английском языке, чтобы подобрать новогодний подарок и для него.</p><button type="button" onClick={()=>scrollTo('shop')}>Вернуться к витрине ↑</button></Section>
 {teacher&&<Suspense fallback={<p>Loading teacher notes…</p>}><TeacherNotes/></Suspense>}
 </main></div>;
}
