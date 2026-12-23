import { lazy, Suspense, useEffect, useState } from 'react';
import type { LessonProps } from '../types';
import { assetUrl } from '../../assetUrl';
import { BookContext, Exercise, Field, GapLines, StrongText, useBook, Written } from '../countries/Controls';
import { blogIntro, blogMonths, blogPictures, bank96conversation, readingAdjectives } from '../countries/data';
import { homeworkFourSummary, readAnswer, writeAnswers } from './model';
import { messages, tableRows } from './data';
import EmmaLetter from './EmmaLetter';
import '../countries/countries.css';
import './homeworkFour.css';
const TeacherAnswers=lazy(()=>import('./TeacherAnswers'));
function Chat({editable=false}:{editable?:boolean}){
 const {read,write}=useBook();
 return <div className="hw4-chat" aria-label={editable?'Editable New students chat':'Original New students chat'}><h3>New students</h3>{messages.map((message,i)=><div className={`hw4-bubble hw4-speaker-${message.name.toLowerCase()}`} key={i}><strong>{message.name}:</strong>{editable?<textarea aria-label={`Exercise 8B, message ${i+1}, ${message.name}`} data-answer-id={`wb5/8b/${i+1}`} rows={3} autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} value={typeof read(`wb5/8b/${i+1}`)==='string'?String(read(`wb5/8b/${i+1}`)):message.text} onChange={e=>write({[`wb5/8b/${i+1}`]:e.target.value})}/>:<p>{message.text}</p>}</div>)}</div>;
}
export default function HomeworkFour({state,setState,canTeach=false}:LessonProps){
 const [requested,setRequested]=useState(false);const teacher=canTeach&&requested;
 useEffect(()=>{if(!canTeach)setRequested(false);},[canTeach]);
 const summary=homeworkFourSummary(state);
 const read=(id:string)=>readAnswer(state,id);
 const write=(patch:Record<string,string|number|boolean>)=>setState(root=>writeAnswers(root,patch));
 return <BookContext.Provider value={{read,write,teacher,go:()=>{}}}><main className="ct-main hw4-homework">
  <h1>Homework — Lesson 4</h1><p className="hw4-subtitle">Countries, Nationalities and People</p>
  <div className="hw4-actions"><a href="#/lessons/lesson-4">← Lesson 4</a>{canTeach&&<button type="button" className="teacher-toggle" aria-pressed={teacher} onClick={()=>setRequested(value=>!value)}>{teacher?'Exit teacher mode':'Teacher mode'}</button>}</div>
  <p aria-label="Homework progress">{summary.done} / {summary.total} responses completed · {summary.percent}%</p>
  <nav className="hw4-parts" aria-label="Homework Lesson 4 parts">{[['1','Reading and Vocabulary'],['2','Grammar'],['4','Writing'],['5',"You've Got a Letter!"]].map(([id,title],i)=><a key={id} href={`#hw4-part-${id}`} onClick={e=>{e.preventDefault();document.getElementById(`hw4-part-${id}`)?.scrollIntoView({behavior:'smooth',block:'start'});}}>Part {i+1} · {title}</a>)}</nav>
  <section id="hw4-part-1" className="hw4-part"><h2>Part 1 — Reading and Vocabulary</h2><p>Student’s Book · page 19</p>
   <div className="ct-blog-pictures">{blogPictures.map(([letter,caption])=><figure key={letter}><img src={assetUrl(`/art/lesson-4/textbook/p19-${letter.toLowerCase()}.webp`)} alt={`Photo ${letter}`} loading="lazy"/><figcaption>{caption}</figcaption></figure>)}</div>
   <article className="ct-blog"><div><h3>Hi and welcome!</h3><h4>Who are we?</h4>{blogIntro.map(text=><p key={text}><StrongText text={text}/></p>)}</div><div className="ct-blog-months"><h3>2OnABikeUK</h3>{blogMonths.map(([month,text])=><p key={month}><span>{month}: </span><StrongText text={text}/></p>)}</div></article>
   <Exercise id="hw4-5d" number="5D" instruction="Complete the sentences with the words in bold in the blog."><p className="hw4-instruction-ru" lang="ru">Прочитай блог о Francisca и Finn. Найди выделенные жирным шрифтом прилагательные и впиши подходящее слово в каждый пропуск.</p><ol className="ct-numbered">{readingAdjectives.map((sentence,i)=><li key={sentence}><span>{i+1}.</span><GapLines id="p19/5d" lines={[sentence]} label="Page 19, Exercise 5D"/></li>)}</ol></Exercise>
  </section>
  <section id="hw4-part-2" className="hw4-part"><h2>Part 2 — Grammar — To be: we, you, they</h2><p>Grammar Bank · page 96</p>
   <Exercise id="hw4-p96-3" number="3" instruction="Complete the conversation with the words in the box."><p className="hw4-instruction-ru" lang="ru">Заполни пропуски в диалоге Alex и Bridget словами из рамки. Впиши ответы прямо в предложения. Первый пропуск уже заполнен как пример.</p><p className="ct-word-bank">are (x2) · <s>’s</s> · I · it’s · ’m · n’t · ’re · what · where · we · we’re · you</p><GapLines id="p96/3" lines={bank96conversation} label="Page 96, Exercise 3"/></Exercise>
  </section>
  <section id="hw4-part-4" className="hw4-part"><h2>Part 3 — Writing</h2><p>Workbook · Lesson 1A · page 5</p>
   <Exercise id="hw4-8a" number="8A" instruction="Read the chat messages. Complete the table."><p className="hw4-instruction-ru" lang="ru">Прочитай переписку New students и заполни пропуски в таблице: имя, город и страна. Данные для ответов найди в сообщениях.</p><Chat/><div className="hw4-table"><table><thead><tr>{['name','city','country'].map(title=><th key={title} scope="col">{title}</th>)}</tr></thead><tbody>{tableRows.map((row,i)=><tr key={i}>{row.map((cell,j)=>{const gap=cell.match(/\{\{(\d+)\}\}/);return <td key={j} data-label={['name','city','country'][j]}>{gap?<span className="ct-numbered-gap"><sup>{gap[1]}</sup><Field wide id={`wb5/8a/${gap[1]}`} label={`Exercise 8A, gap ${gap[1]}`}/></span>:cell}</td>;})}</tr>)}</tbody></table></div></Exercise>
   <Exercise id="hw4-8b" number="8B" instruction="Read the chat messages again. Add 7 capital letters, 4 full stops and 4 question marks."><p className="hw4-instruction-ru" lang="ru">Отредактируй копию переписки ниже: замени 7 букв на заглавные, добавь 4 точки и 4 вопросительных знака. Исправляй сообщения прямо в полях, сохраняя их содержание.</p><Chat editable/></Exercise>
  </section>
  <EmmaLetter/>
  {teacher&&<Suspense fallback={<p>Loading teacher notes…</p>}><TeacherAnswers/></Suspense>}
 </main></BookContext.Provider>;
}
