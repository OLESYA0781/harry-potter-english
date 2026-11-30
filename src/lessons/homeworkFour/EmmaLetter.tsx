import { NotebookPen } from 'lucide-react';
import { assetUrl } from '../../assetUrl';
import { emmaLetter } from './letter';
import './emmaLetter.css';

export default function EmmaLetter(){
 return <section id="hw4-part-5" className="hw4-part hw4-emma-task" aria-labelledby="hw4-emma-title">
  <h2 id="hw4-emma-title">Part 5. You've Got a Letter!</h2>
  <div className="hw4-emma-delivery">
   <div className="hw4-emma-address"><span>To Vika</span><strong>From Emma</strong></div>
   <img src={assetUrl('/art/homework-lesson-4/emma-owl.webp')} alt="A friendly owl delivering a parchment envelope with a red wax seal" width="1536" height="1024" loading="lazy"/>
  </div>
  <article className="hw4-emma-parchment" aria-label="Letter from Emma" lang="en">
   <p className="hw4-emma-greeting">{emmaLetter.greeting}</p>
   {emmaLetter.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
   <ol className="hw4-emma-questions">{emmaLetter.questions.map(question=><li key={question}>{question.split(/(?<=\?)\s+/).map((line,i)=><span className="hw4-emma-question" key={i}>{i>0?' ':''}{line}</span>)}</li>)}</ol>
   <p>{emmaLetter.invitation}</p>
   <p>{emmaLetter.farewell}</p>
   <p>{emmaLetter.closing}</p>
   <p className="hw4-emma-signature">{emmaLetter.signature}</p>
  </article>
  <section className="hw4-emma-mission" aria-labelledby="hw4-emma-mission-title">
   <div className="hw4-emma-mission-heading"><span className="hw4-emma-notebook" aria-hidden="true"><NotebookPen size={42}/></span><h3 id="hw4-emma-mission-title">Your Mission</h3></div>
   <p className="hw4-emma-notebook-instruction">Write in your notebook.</p>
   <p lang="ru">Выполни задание письменно в тетради. Напиши Эмме ответное письмо на английском языке. Ответь полными предложениями на все семь вопросов из её письма. Затем задай Эмме пять своих вопросов: об Австралии, еде, семье, выходных и любимых вещах — по одному вопросу на каждую тему.</p>
   <p>Write a letter to Emma. Answer all seven questions in full sentences.</p>
   <p>Ask Emma five questions about:</p>
   <ul><li>Australia;</li><li>food;</li><li>family;</li><li>weekends;</li><li>favourite things.</li></ul>
  </section>
 </section>;
}
