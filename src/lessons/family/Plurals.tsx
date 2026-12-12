import { pluralMistakes, pluralSentences } from './data';
import { Section, SentenceList } from './Controls';
export default function Plurals(){return <>
 <Section id="plural-regular" title="3.1. Regular Plurals"><p lang="ru">Чтобы сказать о нескольких людях или предметах, обычно добавляем <strong>-s</strong>. После -s, -ss, -sh, -ch, -x и -z добавляем <strong>-es</strong>. Если слово оканчивается на согласную + y, меняем y на <strong>-ies</strong>.</p><div className="f2-rule-cards">{[['brother','brother','s'],['sister','sister','s'],['friend','friend','s'],['bus','bus','es'],['baby','bab','ies'],['family','famil','ies']].map(([singular,stem,ending])=><p key={singular}>{singular} <span>→</span> {stem}<mark>{ending}</mark></p>)}</div></Section>
 <Section id="plural-irregular" title="3.2. Irregular Plurals"><p lang="ru">Эти четыре формы нужно запомнить: окончание -s здесь не добавляем.</p><div className="f2-rule-cards">{[['man','men','мужчина → мужчины'],['woman','women','женщина → женщины'],['child','children','ребёнок → дети'],['person','people','человек → люди']].map(([one,many,ru])=><article key={one}><strong>{one} → <mark>{many}</mark></strong><p lang="ru">{ru}</p></article>)}</div></Section>
 <Section id="plural-changes" title="3.3. Grammar Changes"><p lang="ru">Меняется не только существительное. Во множественном числе: is → are, has → have; у обычного глагола убираем -s; doesn’t → don’t и Does → Do.</p><div className="f2-table-wrap"><table><thead><tr><th>Singular</th><th>Plural</th></tr></thead><tbody>
 <tr><td>The <em>man</em> <mark>is</mark> tired.</td><td>The <em>men</em> <mark>are</mark> tired.</td></tr>
 <tr><td>The <em>woman</em> <mark>works</mark> at a bank.</td><td>The <em>women</em> <mark>work</mark> at a bank.</td></tr>
 <tr><td>The <em>child</em> <mark>has</mark> a laptop.</td><td>The <em>children</em> <mark>have</mark> laptops.</td></tr>
 <tr><td>The <em>person</em> <mark>doesn’t</mark> speak English.</td><td>The <em>people</em> <mark>don’t</mark> speak English.</td></tr>
 <tr><td><mark>Does</mark> the <em>child</em> like milk?</td><td><mark>Do</mark> the <em>children</em> like milk?</td></tr>
 </tbody></table></div></Section>
 <Section id="plural-write" title="3.4. Change the sentences into the plural"><SentenceList id="plural/write" items={pluralSentences} instruction="Change the sentences into the plural. Pay attention to nouns and verbs."/></Section>
 <Section id="plural-fix" title="3.5. Find and correct the mistakes"><SentenceList id="plural/fix" items={pluralMistakes} instruction="Find and correct the mistakes. Some sentences are correct. Write each sentence in full."/></Section>
 </>;}
