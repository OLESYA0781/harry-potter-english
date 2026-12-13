import {describe,it,expect} from 'vitest';
import {fitImage,boundView,zoomView} from './imageView';
describe('speaking picture geometry',()=>{
 it('fits the whole original aspect ratio on narrow screens',()=>{
  const image=fitImage({width:1280,height:853},{width:320,height:600});
  expect(image.width).toBe(320);expect(image.height).toBeCloseTo(213.25);
 });
 it('keeps the point under the cursor when zooming',()=>{
  const next=zoomView({scale:2,x:30,y:-20},4,{x:100,y:50});
  expect((100-next.x)/next.scale).toBe((100-30)/2);
  expect((50-next.y)/next.scale).toBe((50+20)/2);
 });
 it('bounds zoom and pan and resets to the whole picture',()=>{
  expect(boundView({scale:100,x:99999,y:-99999},{width:320,height:213.25},{width:320,height:600})).toEqual({scale:8,x:1120,y:-553});
  expect(boundView({scale:1,x:400,y:-200},{width:320,height:213.25},{width:320,height:600})).toEqual({scale:1,x:0,y:0});
 });
});
