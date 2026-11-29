import { useBook } from '../countries/Controls';
import { movedFields, ownFields } from './model';
export default function TeacherAnswers(){
 const {read}=useBook();
 return <aside className="ct-teacher" aria-label="Teacher’s Mode"><h2>Teacher’s Mode</h2>
  <h3>Part 1 · 5D</h3><p>1 old; 2 cold; 3 tired; 4 friendly; 5 small.</p>
  <h3>Part 2 · Grammar Bank 96, Exercise 3</h3><p>1 ’s (given); 2 What; 3 I; 4 ’m; 5 Where; 6 We’re; 7 you; 8 ’re; 9 Are; 10 n’t; 11 We; 12 it’s; 13 are.</p>
  <h3>Part 3 · Workbook 3A–C</h3><p>3A: B. 3B: 1 Isabel Fernandez; 2 Spanish; 3 5 Lennox Street, Bristol; 4 713 9205. These facts match the original Workbook transcript (Audio 1.08, page 68) and answer key (page 79).</p>
  <h3>3C · Questions</h3><p>1 What’s your surname? 2 How do you spell your surname? 3 What’s your first name? 4 What’s your address? 5 What’s your phone number? 6 Can you repeat that please?</p><p>Accept grammatically correct alternative questions when they fit the printed answers. Review manually.</p>
  <h3>Part 4 · 8A</h3><p>1 Warsaw; 2 Peter; 3 Switzerland; 4 Zurich; 5 Wang; 6 Shanghai.</p>
  <h3>8B · Corrected messages</h3><ol>
   <li>Ewa: Hello everyone. I’m Ewa. I’m from Warsaw in Poland. Where are you from?</li>
   <li>Peter: Hi Ewa, I’m Peter. I’m from Geneva in Switzerland.</li>
   <li>Noemi: Hello everyone, I’m Noemi. I’m also Swiss.</li>
   <li>Peter: Really? Where are you from? Are you from Geneva?</li>
   <li>Noemi: No, I’m not. I’m from Zurich.</li>
   <li>Wang: Hi, I’m Wang. I’m Chinese. I’m from Shanghai.</li>
   <li>Ewa: Hi Wang. Are you in China now?</li>
   <li>Wang: No, I’m not. I’m in the UK.</li>
  </ol><p>Seven capitals: Warsaw, Switzerland, Noemi, Really, Geneva, Chinese and the final lower-case i. Four full stops and four question marks. Review manually; accept equivalent punctuation conventions.</p>
  <h3>9 · Manual review</h3><p>Check that the original names, home cities/countries and current locations match the three profiles. Review capital letters, full stops, question marks and natural exchanges. Do not require a fixed model dialogue.</p>
  <h3>Saved responses</h3><dl>{[...movedFields,...ownFields].filter(id=>typeof read(id)==='string'&&String(read(id)).trim()).map(id=><div key={id}><dt>{id}</dt><dd>{String(read(id))}</dd></div>)}</dl>
 </aside>;
}
