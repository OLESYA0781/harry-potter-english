import type {LessonState} from '../../data';
import {notesAnswers} from '../competition/TeacherContent';
import {bankAnswers} from '../competition/sourceKeys';
import {ListeningTeacherAnswers} from '../homeworkFour/TeacherAnswers';
import FamilyTeacher from '../family/TeacherAnswers';
import {readAnswer as readFour,listeningFields} from '../homeworkFour/model';
import {baxterAnswers,baxterCorrections,baxterTfKeys,familyKeys,mistakeAnswers,mistakeRules,questionExamples} from './keys';
export default function TeacherAnswers({state}:{state:LessonState}){return <aside className="f2-teacher hw6-teacher" aria-label="Homework 6 teacher notes"><h2>Teacher’s Mode — Homework 6</h2>
 <h3>Task 1. Reading</h3><ol><li>True.</li><li>False. Seven bakers are in the competition this week.</li><li>False. The programme information does not give the winners’ names.</li></ol><p>Проверяйте исправления по оригинальному тексту. Принимайте корректные переформулировки.</p>
 <h3>Task 2. The Presenter's Notes</h3><ol>{notesAnswers.map(answer=><li key={answer}>{answer}</li>)}</ol><h3>Task 3. Grammar Bank</h3><ol>{bankAnswers.map((answer,i)=><li key={i}>{answer}{i===0?' (given)':''}</li>)}</ol>
 <h3>Task 4. Possible questions</h3><p>Это примеры, а не единственные допустимые ответы. Принимайте другие грамматически правильные вопросы, соответствующие репликам собеседника.</p><ol>{questionExamples.map(answer=><li key={answer}>{answer}</li>)}</ol>
 <h3>Task 5. The Presenter's Mistakes</h3><ol>{mistakeAnswers.map((answer,i)=><li key={i}><p>{answer}</p><small>{mistakeRules[i]}</small></li>)}</ol>
 <h3>Task 6. Part A</h3><ol>{baxterAnswers.map(answer=><li key={answer}>{answer}</li>)}</ol><h3>Task 6. Part B</h3><ol>{baxterTfKeys.map((answer,i)=><li key={i}>{answer}. {baxterCorrections[i]}</li>)}</ol><h3>Task 6. Part C</h3><ol>{familyKeys.map((answer,i)=><li key={i}>{answer}</li>)}</ol>
 <h3>Task 7. Original Homework 4 listening</h3><ListeningTeacherAnswers/><details><summary>Saved listening responses</summary><dl>{listeningFields.map(id=><div key={id}><dt>{id}</dt><dd>{String(readFour(state,id)??'—')}</dd></div>)}</dl></details>
 <h3>Task 8. An International Family</h3><FamilyTeacher block="listening"/>
 </aside>;}
