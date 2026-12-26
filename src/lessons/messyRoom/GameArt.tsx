import sizes from './gameObjectSizes.json';
import type {CSSProperties} from 'react';
import {assetUrl} from '../../assetUrl';
export const gameArt='/art/lesson-7/game/';
const widths:Record<number,number>={0:12,1:5.2,2:7,3:3.3,4:2.9,5:4,6:4.5,7:6.5,8:5.5,9:6,10:4.2,11:3.4,12:4.2,13:3.8,14:10,15:5.5,16:8,17:7,18:3,19:5.5,20:4.4,21:3.3,22:4.8,23:4.1,24:2.8,25:3.3,26:3.5,27:8,28:12,29:8,30:7,37:5,38:8,39:6,40:8,41:8,62:5};
export const objectAspect=(art:number)=>{const entry=(sizes as Record<string,{width:number;height:number}>)[String(art)];return entry?entry.width/entry.height:1;};
export const itemWidth=(art:number)=>widths[art]??5;
export const objectImage=(art:number)=>assetUrl(`${gameArt}objects/${art}.png`);
export function ObjectArt({art,className='',style}:{art:number;className?:string;style?:CSSProperties}){return <img className={`game-object-art ${className}`} src={objectImage(art)} alt="" draggable={false} style={style}/>;}
export type Emotion='idle'|'wave'|'talk'|'surprised'|'joy'|'celebrate';
export function GameCharacter({index,name,emotion='idle',small=false}:{index:number;name:string;emotion?:Emotion;small?:boolean}){const image=assetUrl(`${gameArt}characters/${index}.png`);return <div role="img" aria-label={name} data-emotion={emotion} className={`game-character character-${index} ${small?'character-small':''}`}><img className="character-body" src={image} alt="" draggable={false}/><img className="character-arm character-arm-left" src={image} alt="" draggable={false}/><img className="character-arm character-arm-right" src={image} alt="" draggable={false}/><div className="character-head"><img src={image} alt="" draggable={false}/><span className="character-eyes"/><svg className="character-mouth" viewBox="0 0 30 18" aria-hidden="true"><ellipse cx="15" cy="9" rx="8" ry="6" fill="#704034"/><path d="M8 5H22" stroke="#fff6e3" strokeWidth="3"/></svg></div></div>;}
