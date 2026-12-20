import {bankAnswers,listeningMatches,listeningScript,listeningTicks,videoChoices,videoMatches,videoWinners} from './sourceKeys';
import WarmupNotes from '../newYear/TeacherNotes';
import {MediaInfo} from './Controls';
import {bankQuestions,keyPhrases,listeningNames,newWords,participantNames,pictureOrder,riddles,grammarGaps,presenterNotes} from './data';
import type {BlockId} from './data';
export const gapAnswers=['What','Who','How','How','Where','Where'] as const;
export const notesAnswers=["Where does Emma's aunt work?","How old is Jack's brother?","What is his mother's favourite drink?",'How do their children go to school?','Where are your grandparents from?',"What does Emma's cousin usually do at weekends?",'Who is the judge in the competition?','How many children does her uncle have?',"When is your sister's birthday?",'Whose black laptop is it?',"Why does Jack's father like bikes?",'What are their favourite subjects?'] as const;
export const somethingWrongNotes=[
 ['Пекарь носит торт вместо шляпы.','The baker has a cake on his head.'],
 ['Ведущая использует банан вместо микрофона.',"The presenter's microphone is a banana."],
 ['Судья сидит под открытым зонтом в помещении.','The judge has an umbrella.'],
 ['На торте стоят сапоги.','There are boots on the cake.'],
 ['Кот стал победителем конкурса.','The cat is the winner of the competition.'],
 ['Собака работает за ноутбуком.','The dog has a laptop.'],
 ['Бабушка ездит на велосипеде по комнате.','Grandma rides a bike in the room.'],
 ['Снеговик участвует в конкурсе.','The snowman is in the competition.'],
 ['Мужчина сидит в подарочной коробке.','The man is in a big present box.'],
 ['Мальчик носит наушники на ногах.','The boy has headphones on his feet.'],
 ['Сова на полу носит поварской колпак.',"The owl has a baker's hat."],
 ['Сова на полке держит письмо.','The owl has a letter.'],
 ['Пекарь использует волшебную палочку.','The baker has a magic wand.'],
] as const;
export default function TeacherContent({block}:{block:BlockId}){
 if(block==='warmup')return <WarmupNotes/>;
 return <aside className="f2-teacher comp-teacher" aria-label="Lesson 6 teacher notes"><h2>Teacher’s Mode</h2>
 {block==='vocabulary'&&<><h3>Part B. Picture matches</h3><ol>{pictureOrder.map((index,i)=><li key={i}>Picture {'ABCDEFG'[i]} — {newWords[index][0]}</li>)}</ol><h3>Part C. Read aloud</h3>{riddles.map((text,i)=><article key={text}><p>{i+1}. {text}</p><strong>{['A baker.','A presenter.','A judge.','A winner.','A manager.','A birthday cake.'][i]}</strong></article>)}</>}
 {block==='reading'&&<><p>Speakout Third Edition A1 · page 24 · Exercise 1B</p><ol><li>True.</li><li>False.</li><li>False.</li></ol><p>В эту неделю участвуют семь пекарей. Текст сообщает задание, но не называет победителей. Источник: page 24, Exercise 1B.</p></>}
 {block==='cakes'&&<p>Попросите описать каждый торт, сравнить цвета и размер, объяснить предпочтения. Ответы открытые; не оценивайте выбор любимого торта.</p>}
 {block==='video'&&<><MediaInfo kind="video"/><p>Источник ключей: Videoscripts, Unit 2, 2D: BBC Food, page 172, в предоставленном PDF.</p><h3>2B — Winners</h3><p>{videoWinners.join(', ')} — в любом порядке.</p><h3>2C — Participants</h3><ol>{participantNames.map((name,i)=><li key={name}>{name}: {videoMatches[i]}</li>)}</ol><h3>2D — Words and phrases</h3><ol>{videoChoices.map((choice,i)=><li key={i}>{choice}</li>)}</ol></>}
 {block==='grammar'&&<><h3>Page 25 · Exercise 3A</h3><ol>{grammarGaps.map((text,i)=><li key={i}><strong>{gapAnswers[i]}</strong> {text}</li>)}</ol><h3>The Presenter's Notes</h3><ol>{presenterNotes.map((text,i)=><li key={text}><p>{text}</p><strong>{notesAnswers[i]}</strong></li>)}</ol><p>Принимайте грамматически корректные альтернативы. Grammar Bank 2D, page 99, Exercise 1: первый вопрос — готовый пример из учебника.</p><h3>Grammar Bank — Exercise 1</h3><ol>{bankQuestions.map(([question,answer],i)=><li key={i}><strong>{bankAnswers[i]}</strong> {question}<p>{answer}</p></li>)}</ol></>}
 {block==='people'&&<p>Попросите рассказать по три-четыре факта о родственнике, друге и знакомом из школы, затем подобрать каждому новогодний подарок. Это устное задание с открытыми ответами.</p>}
 {block==='listening'&&<><MediaInfo kind="audio"/><p>Источник: предоставленный PDF, Audioscripts, Audio 2.09.</p><h3>4C — Matches</h3><ol>{listeningNames.map((name,i)=><li key={name}>{name}: {listeningMatches[i]}</li>)}</ol><h3>4D — Phrases heard</h3><p>Отметить: {listeningTicks.join(', ')}.</p><ol>{keyPhrases.map((phrase,i)=><li key={phrase}>{phrase} — {listeningTicks.some(number=>number===i+1)?'Yes':'No'}</li>)}</ol><p>В записи: “How old is she?”, “Where’s he from?” и “a wife and a daughter”. Не подменяйте их вариантами из списка.</p><details><summary>Original Audio 2.09 transcript — teacher only</summary>{listeningScript.map(([speaker,text],i)=><p key={i}><strong>{speaker}:</strong> {text}</p>)}</details></>}
 {block==='party'&&<><h3>Something Is Wrong!</h3><ol className="comp-strangeness-notes">{somethingWrongNotes.map(([russian,english])=><li key={english}><p lang="ru">{russian}</p><p lang="en"><strong>{english}</strong></p></li>)}</ol><p lang="ru">Принимайте и другие странности, которые заметит ученица.</p></>}

 </aside>;
}
