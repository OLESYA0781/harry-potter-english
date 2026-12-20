import {presents,questions,relatives} from './data';
export const presentAnswers=[7,6,3,12,11,5,9,1] as const;
export const discussionAnswers=[
 "Jack's sister's favourite colour is purple.",
 "Emma's grandfather likes old books.",
 'She works at a hospital.',
 'He usually goes to work on foot.',
 "No, she doesn't.",
 'Her favourite subjects are English and literature.',
 'Because his computer is very old.',
 'He is sixty-five years old.',
 "Jack's sister's schoolbag is old and small.",
 'Presents number 2, 4, 8 and 10.',
] as const;
export default function TeacherNotes(){return <aside className="f2-teacher ny-teacher" aria-label="Lesson 6 teacher notes"><h2>Teacher’s Mode — The Perfect New Year’s Present</h2><p lang="ru">Сначала прочитайте описание вслух. После устного перевода Вика открывает текст и объясняет свой выбор. Эти заметки не открывают карточки ученицы.</p><div className="ny-teacher-descriptions">{relatives.map((person,index)=><article key={person.id}><h3>{index+1}. {person.label}</h3><p>{person.text}</p><p><strong>Present {presentAnswers[index]} — {presents[presentAnswers[index]-1].label}</strong></p></article>)}</div><p><strong>Remaining presents: 2, 4, 8, 10.</strong></p><h3>Part 4 — Possible answers</h3><ol>{questions.map((question,index)=><li key={question}><p>{question}</p><p><strong>{discussionAnswers[index]}</strong></p></li>)}</ol><p lang="ru">В устном обсуждении принимайте другие грамматически правильные ответы с тем же смыслом. Предложите задать общие и специальные вопросы о подарках.</p></aside>;}
