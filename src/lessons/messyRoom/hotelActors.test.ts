import {describe,it,expect} from 'vitest';
import {hotelActors,actorItemId,actorPosition} from './hotelActors';
import {items,patch,read,move} from './model';
import {sceneItemWidth,sceneItemAspect} from './GameArt';
import {initial} from '../../data';

describe('movable hotel characters',()=>{
 it('gives every character a unique independent save ID and proportional art',()=>{
  expect(hotelActors).toHaveLength(6);expect(new Set([...items,...hotelActors].map(i=>i.id)).size).toBe(items.length+6);
  expect(hotelActors.map(i=>i.character)).toEqual([0,1,2,3,4,5]);expect(hotelActors[0].id).toBe(actorItemId('santa'));
  for(const actor of hotelActors){expect(actor.container).toBeUndefined();expect(actor.start.container).toBeNull();expect(sceneItemWidth(actor)).toBe(22);expect(sceneItemAspect(actor)).toBe(600/840);}
 });
 it('keeps actors out of containers and bounds their room placement',()=>{
  const p=actorPosition({...hotelActors[0].start,room:'Blue Room',x:-100,y:1000,container:'snowman-bag'});
  expect(p).toMatchObject({room:'Blue Room',x:11,y:95,container:null,carried:false,version:2});
  expect(actorPosition({...p,room:'Inventory'}).carried).toBe(true);
 });
 it('saves one character without changing other characters or existing answers',()=>{
  const actor=hotelActors[0],before={...initial,answers:{old:'keep'}},values=Object.fromEntries([...items,...hotelActors].map(i=>[i.id,i.start]));
  const next=move(values,actor.id,actorPosition({...actor.start,room:'Reception',x:34,y:87}));
  const state=patch(before,{['hotel/item/'+actor.id]:next[actor.id]});
  expect(read(state,'hotel/item/'+actor.id)).toMatchObject({room:'Reception',x:34,y:87});expect(state.answers.old).toBe('keep');expect(values[hotelActors[1].id]).toEqual(next[hotelActors[1].id]);expect(values['santa-wallet']).toEqual(next['santa-wallet']);expect(before.answers).toEqual({old:'keep'});
 });
});
