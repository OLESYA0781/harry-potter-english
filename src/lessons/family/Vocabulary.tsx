import { familyGroups, familyPairs, otherFamilyWords } from '../../vocabulary/lesson2b';
import { Section } from './Controls';
function Word({term}:{term:readonly [string,string,string]}){return <article className="f2-word"><strong lang="en">{term[0].startsWith('grand')?<>grand<wbr/>{term[0].slice(5)}</>:term[0]}</strong><span lang="ru">{term[1]}</span><p>{term[2]}</p></article>;}
export default function Vocabulary(){return <>
 <Section id="vocab-pairs" title="2.1. Vocabulary pairs"><p>Read the words and examples. Compare each pair.</p><div className="f2-vocab-pairs">{familyPairs.map(pair=><div className="f2-word-pair" key={pair[0][0]}><Word term={pair[0]}/><span className="f2-pair-arrow" aria-hidden="true">↔</span><Word term={pair[1]}/></div>)}</div></Section>
 <Section id="vocab-groups" title="2.2. Family groups"><div className="f2-group-words">{familyGroups.map(([sum,word,translation,example])=><article key={word}><strong>{sum}</strong><span aria-hidden="true">↓</span><strong>{word}</strong><p lang="ru">{translation}</p><p>{example}</p></article>)}</div></Section>
 <Section id="vocab-other" title="2.3. Other family words"><div className="f2-word-grid">{otherFamilyWords.map(term=><Word key={term[0]} term={term}/>)}</div></Section>
 <Section id="vocab-dictionary" title="2.4. My Vocabulary"><p>English · Перевод · Example</p><a className="f2-link" href="#/vocabulary/lesson-2b">Open Lesson 2B vocabulary →</a></Section>
 </>;}
