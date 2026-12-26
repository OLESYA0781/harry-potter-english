export type RandomizerEntry={id:string;english:string;russian:string;group:string;lessons:readonly string[];introducedIn?:string};
export type Session={queue:string[];history:string[];cursor:number;cycle:number;scope:string;categories:string[]};
export const emptySession=():Session=>({queue:[],history:[],cursor:-1,cycle:0,scope:'all',categories:[]});
export function shuffled<T>(values:readonly T[],random=()=>Math.random()):T[]{const result=[...values];for(let i=result.length-1;i>0;i--){const j=Math.min(i,Math.floor(random()*(i+1)));[result[i],result[j]]=[result[j],result[i]];}return result;}
export function eligible(entries:readonly RandomizerEntry[],state:Session,currentLesson:string){return entries.filter(e=>(state.scope==='all'||(state.scope==='previous'?!e.lessons.includes(currentLesson):e.lessons.includes(currentLesson)))&&(!state.categories.length||state.categories.includes(e.group)));}
export function draw(state:Session,entries:readonly RandomizerEntry[],currentLesson:string,random=()=>Math.random()):Session{
 const pool=eligible(entries,state,currentLesson).map(e=>e.id);if(!pool.length)return state;const all=new Set(entries.map(e=>e.id));let queue=state.queue.filter(id=>all.has(id)),cycle=state.cycle;
 if(!cycle){queue=shuffled(entries.map(e=>e.id),random);cycle=1;}else{const known=new Set([...state.queue,...state.history]);queue.push(...shuffled(entries.filter(e=>!known.has(e.id)).map(e=>e.id),random));}
 let index=queue.findIndex(id=>pool.includes(id));if(index<0){queue.push(...shuffled(pool,random));cycle++;index=queue.findIndex(id=>pool.includes(id));}const id=queue[index];queue.splice(index,1);const history=[...state.history,id];return {...state,queue,history,cursor:history.length-1,cycle};
}
