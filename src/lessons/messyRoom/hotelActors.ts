import {characters} from './hotelData';
import type {Item,Position} from './model';

// Actors share the existing per-item save path, with separate stable IDs.
export const hotelActors:Item[]=characters.map(([id,name,,portrait])=>({
 id:`hotel-actor-${id}`,name,owner:name,art:0,character:portrait,
 start:{room:'Inventory',x:50,y:85,container:null,relation:'in',target:'carry bag',version:2,depth:'front'}
}));
export const actorItemId=(id:string)=>`hotel-actor-${id}`;
export function actorPosition(position:Position):Position{
 return {...position,x:Math.max(11,Math.min(89,position.x)),y:Math.max(32,Math.min(95,position.y)),container:null,version:2,carried:position.room==='Inventory',...(position.container?{relation:'near'}:{})};
}
