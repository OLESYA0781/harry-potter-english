import { bags, characters } from './data';
import { Section, Select, Sprite, Toggle } from './Controls';
export default function Warmup(){return <>
 <p className="f2-story">Four students. Four bags. Look closely: some things are in more than one bag.</p>
 <Section id="warmup-a" title="Part A. Meet the characters"><div className="f2-character-grid">{characters.map(person=><article className="f2-character" key={person.name}><Sprite sheet="students" cell={person.cell} label={`${person.name}, ${person.age}`}/><h3>{person.name}, {person.age}</h3><p>{person.text}</p></article>)}</div></Section>
 <Section id="warmup-b" title="Part B. Find the owner"><p>Look at the four bags. Match each bag with a student. Explain your answers.</p><div className="f2-bag-grid">{bags.map((bag,i)=><article className="f2-bag" key={bag.id}><h3>{bag.label}</h3><Sprite sheet="bags" cell={i} label={`${bag.label}: ${bag.items.join(', ')}`}/><ul>{bag.items.map(item=><li key={item}>{item}</li>)}</ul><Select id={`warmup/${bag.id}`} label={`${bag.label} — owner`} options={characters.map(p=>p.name)}/></article>)}</div></Section>
 <Section id="warmup-c" title="Part C. Explain your choice"><p>Explain your choice in two or three full sentences. If possible, explain why the bag is not for another student.</p><p lang="ru">Объясни выбор двумя-тремя полными предложениями. По возможности расскажи, почему сумка не подходит другому персонажу.</p><Toggle id="warmup/spoken" label="I have explained my choices"/></Section>
 </>;}
