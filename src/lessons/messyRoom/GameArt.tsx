import type {Item} from './model';
import sizes from './gameObjectSizes.json';
import type {CSSProperties} from 'react';
import {assetUrl} from '../../assetUrl';
export const gameArt='/art/lesson-7/game/';
const widths:Record<number,number>={0:14,1:7.5,2:9,3:5,4:3.6,5:5.5,6:6,7:8.5,8:7.5,9:8,10:6,11:5,12:6,13:5.5,14:12,15:7,16:11,17:9,18:4.5,19:7,20:6,21:4.7,22:6.5,23:5.7,24:4.2,25:4.8,26:5.2,27:10,28:14,29:10,30:9.5,37:6.5,38:10.5,39:8,40:10.5,41:10.5,62:6.5};
// Container contents use a reading scale, independent of their room scale.
export const containerItemWidth=(art:number)=>Math.min(32,Math.max(23,(widths[art]??6)*2.5));
export const objectAspect=(art:number)=>{const entry=(sizes as Record<string,{width:number;height:number}>)[String(art)];return entry?entry.width/entry.height:1;};
export const itemWidth=(art:number)=>widths[art]??5;
export const objectImage=(art:number)=>assetUrl(`${gameArt}objects/${art}.png`);
export function ObjectArt({art,className='',style}:{art:number;className?:string;style?:CSSProperties}){return <img className={`game-object-art ${className}`} src={objectImage(art)} alt="" draggable={false} style={style}/>;}
export type Emotion='idle'|'wave'|'talk'|'surprised'|'joy'|'celebrate';
export function GameCharacter({index,name,emotion='idle',small=false}:{index:number;name:string;emotion?:Emotion;small?:boolean}){const image=assetUrl(`${gameArt}characters/${index}.png`);return <div role="img" aria-label={name} data-emotion={emotion} className={`game-character character-${index} ${small?'character-small':''}`}><img className="character-body" src={image} alt="" draggable={false}/></div>;}

export const sceneItemWidth=(item:Item)=>item.character!==undefined?22:itemWidth(item.art);
export const sceneItemAspect=(item:Item)=>item.character!==undefined?600/840:objectAspect(item.art);
export function ItemArt({item}:{item:Item}){return item.character!==undefined?<GameCharacter index={item.character} name={item.name}/>:<ObjectArt art={item.art}/>;}
