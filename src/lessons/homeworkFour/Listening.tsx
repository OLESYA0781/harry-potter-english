import {useState} from 'react';
import audio108 from '../../../SO3_A1_WB_1C_Audio_1_08.mp3?url';
import audio109 from '../../../SO3_A1_WB_1C_Audio_1_09.mp3?url';
import {assetUrl} from '../../assetUrl';
import {Exercise,Field,Written,useBook} from '../countries/Controls';
import {questionAnswers} from './data';
function Audio({track}:{track:'1.08'|'1.09'}){
 const [failed,setFailed]=useState(false);
 return <div className="hw4-audio"><p lang="ru">Для выполнения задания включи аудио <strong>{track}</strong> — Speakout A1 Workbook (рабочая тетрадь).</p>{failed?<p role="status">The recording could not be loaded. <button type="button" onClick={()=>setFailed(false)}>Retry</button></p>:<audio controls preload="metadata" aria-label={`Workbook ${track}`} src={track==='1.08'?audio108:audio109} onError={()=>setFailed(true)}/>}</div>;
}
function SourcePhoto({file,alt}:{file:string;alt:string}){
 const [missing,setMissing]=useState(false);
 return missing?<p className="hw4-source-missing">The photograph could not be loaded.</p>:<img src={assetUrl(`/art/homework-lesson-4/${file}.webp`)} alt={alt} loading="lazy" onError={()=>setMissing(true)}/>;
}
export default function WorkbookListening(){const {read,write}=useBook();return <>
  <section id="hw4-part-3" className="hw4-part"><h2>Part 3 — Listening — Ask and Answer Simple Questions</h2><p>Workbook · Lesson 1C · page 8</p>
   <Exercise id="hw4-3a" number="3A" instruction="Listen to the conversation. Where are the speakers?"><p className="hw4-instruction-ru" lang="ru">Прослушай аудиозапись 1.08. Определи, где находятся собеседники, и нажми на подходящую фотографию — A или B.</p><Audio track="1.08"/><div className="hw4-photo-choices" role="group" aria-label="Exercise 3A, choose photo">{['A','B'].map(letter=><button type="button" key={letter} aria-label={`Photo ${letter}`} aria-pressed={read('wb8/3a/photo')===letter} onClick={()=>write({'wb8/3a/photo':read('wb8/3a/photo')===letter?'':letter})}><span>{letter}</span><SourcePhoto file={`wb8-${letter.toLowerCase()}`} alt={`Original Workbook photo ${letter}`}/></button>)}</div></Exercise>
   <Exercise id="hw4-3b" number="3B" instruction="Listen again and complete the information."><p className="hw4-instruction-ru" lang="ru">Прослушай ещё раз ту же аудиозапись 1.08 из задания 3A. Заполни карточку ученика: имя, национальность, адрес и номер телефона.</p><p className="hw4-audio" lang="ru">Включи аудио <strong>1.08 — Speakout A1 Workbook</strong>: тот же плеер в задании 3A выше.</p><div className="hw4-student-card"><h3>Student Card</h3>{(['Name','Nationality','Address','Phone'] as const).map((label,i)=><label key={label}><span>{label}:</span><span className="hw4-card-field"><sup>{i+1}</sup><Field wide id={`wb8/3b/${label.toLowerCase()}`} label={`Student Card, ${label}`}/></span></label>)}</div></Exercise>
   <Exercise id="hw4-3c" number="3C" instruction="Write the questions for the answers below. Then listen and check."><p className="hw4-instruction-ru" lang="ru">К каждому ответу напиши полный вопрос на английском языке в поле перед ним. Затем прослушай аудиозапись 1.09 под заданием и проверь свои вопросы на слух.</p><ol className="ct-numbered hw4-questions">{questionAnswers.map((answer,i)=><li key={i}><span>{i+1}.</span><div><Written rows={2} id={`wb8/3c/${i+1}`} label={`Exercise 3C, question ${i+1}`}/><p>{answer}</p></div></li>)}</ol><Audio track="1.09"/></Exercise>
  </section>
 </>;}
