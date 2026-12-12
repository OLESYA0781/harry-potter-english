import recording205 from '../../../033_SO3_A1_SB_2B_Audio_2_05.mp3?url';
import { firstListening, listeningColumns, listeningPeople, listeningQuestions, listeningStatements } from './data';
import { Field, Recording, Section, Select, SentenceList, Toggle } from './Controls';
export default function Listening(){return <>
 <div className="f2-listening-player"><Recording track="2.05" src={recording205}/></div>
 <Section id="listening-a" title="Part A. First Listening"><SentenceList id="listening/first" items={firstListening} instruction="Listen to Mark. Answer the questions in full sentences."/></Section>
 <Section id="listening-b" title="Part B. Second Listening"><p>Listen again. Complete the table. If the recording does not give a fact, leave that field blank.</p><div className="f2-table-wrap f2-listening-table" tabIndex={0} role="region" aria-label="International family listening table"><table><thead><tr><th>Name</th>{listeningColumns.map(col=><th key={col}>{col}</th>)}</tr></thead><tbody>{listeningPeople.map(name=><tr key={name}><th scope="row">{name}</th>{listeningColumns.map((col,i)=><td key={col} data-label={col}><Field id={`listening/table/${name.toLowerCase()}/${i}`} label={`${name} — ${col}`}/></td>)}</tr>)}</tbody></table></div><Toggle id="listening/table/reviewed" label="I have finished the table; facts not mentioned are left blank"/></Section>
 <Section id="listening-c" title="Part C. True or False"><p>Listen again if you need to. Choose True or False.</p><ol className="f2-sentences">{listeningStatements.map((text,i)=><li key={text}><p>{text}</p><Select id={`listening/tf/${i+1}`} label={`Listening statement ${i+1}`} options={['True','False']}/></li>)}</ol></Section>
 <Section id="listening-d" title="Part D. Answer the questions"><SentenceList id="listening/answers" items={listeningQuestions} instruction="Answer in full sentences. You can listen again and use the player to go back."/></Section>
 </>;}
