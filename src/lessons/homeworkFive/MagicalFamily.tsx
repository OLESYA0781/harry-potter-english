import {Section} from '../family/Controls';
import ImageViewer from './ImageViewer';
export const magicalInstructions=[
 'Подготовь рассказ по картинке на английском языке из 15–20 предложений. Используй лексику предыдущих уроков и изученную грамматику.',
 "Главных героев зовут Emma и Jack. Новые имена придумывать нельзя, но можно придумать возраст, увлечения и другие подробности о персонажах. Используй притяжательные конструкции: Emma's mother, his sister, their grandparents и т. д.",
 'Можешь записать рассказ в тетради для подготовки.',
 'На следующем уроке расскажи историю устно по памяти, опираясь только на картинку.',
] as const;
export default function MagicalFamily({src}:{src:string}){return <Section id="hw5-task-5" title="Task 5. My Magical Family — Speaking Challenge"><div className="hw5-speaking-instructions" lang="ru">{magicalInstructions.map(text=><p key={text}>{text}</p>)}</div><ImageViewer src={src} alt="My Magical Family — Emma и Jack с семьёй"/></Section>;}
