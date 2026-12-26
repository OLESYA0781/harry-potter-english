import {createContext,useContext,useState} from 'react';
import type {ReactNode} from 'react';
import audio301 from '../../../048_SO3_A1_SB_3A_Audio_3_01.mp3?url';
import audio302 from '../../../049_SO3_A1_SB_3A_Audio_3_02.mp3?url';
import audio303 from '../../../050_SO3_A1_SB_3B_Audio_3_03.mp3?url';
import audio304 from '../../../051_SO3_A1_SB_3B_Audio_3_04.mp3?url';
import audio305 from '../../../052_SO3_A1_SB_3B_Audio_3_05.mp3?url';
import vb301 from '../../../056_SO3_A1_SB_3A_Audio_VB3_01.mp3?url';
import vb302 from '../../../057_SO3_A1_SB_3A_Audio_VB3_02.mp3?url';
export const recordings={'3.01':audio301,'3.02':audio302,'3.03':audio303,'3.04':audio304,'3.05':audio305,'VB3.01':vb301,'VB3.02':vb302};
export const LessonContext=createContext<{read:(id:string)=>unknown;write:(values:Record<string,unknown>)=>void;teacher:boolean}|null>(null);
export function useLesson(){const c=useContext(LessonContext);if(!c)throw new Error('Missing Lesson 7');return c;}
export function Part({name,children}:{name:string;children:ReactNode}){return <section className="l7-part"><h3>{name}</h3>{children}</section>;}
export function Field({id,label,short=false,options}:{id:string;label:string;short?:boolean;options?:readonly string[]}){const {read,write}=useLesson(),value=String(read('answer/'+id)??'');return <label className="l7-field"><span>{label}</span>{options?<select value={value} aria-label={label} onChange={e=>write({['answer/'+id]:e.target.value})}><option value="">Choose…</option>{options.map(o=><option key={o}>{o}</option>)}</select>:short?<input aria-label={label} value={value} onChange={e=>write({['answer/'+id]:e.target.value})} autoCorrect="off" autoCapitalize="off" spellCheck={false}/>:<textarea aria-label={label} rows={2} value={value} onChange={e=>write({['answer/'+id]:e.target.value})} autoCorrect="off" autoCapitalize="off" spellCheck={false}/>}</label>;}
export function WrittenList({id,texts}:{id:string;texts:readonly string[]}){return <ol className="l7-written-list">{texts.map((text,i)=><li key={i}><p>{text}</p><Field id={`${id}/${i+1}`} label={`Answer ${i+1} — ${text}`}/></li>)}</ol>;}
export function Recording({track,page,exercise}:{track:keyof typeof recordings;page:number;exercise:string}){const [failed,setFailed]=useState(false);return <div className="l7-audio"><p>Speakout Third Edition A1 Student’s Book · page {page} · Exercise {exercise} · Audio <strong>{track}</strong></p>{failed?<p role="status">Audio unavailable. <button onClick={()=>setFailed(false)}>Reload {track}</button></p>:<audio src={recordings[track]} aria-label={`Speakout ${track}`} controls preload="metadata" onError={()=>setFailed(true)}/>}</div>;}
