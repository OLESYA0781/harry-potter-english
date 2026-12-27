import {useRef} from 'react';
import type {MouseEvent,PointerEvent} from 'react';

// A touch fallback is needed after captured drags on mobile Chromium. Prevent
// the subsequent browser click, including when a rerender moves a different
// control under the finger before that compatibility click arrives.
export function useTouchActivation(){
 const pending=useRef<{button:HTMLButtonElement;until:number}|null>(null);
 return {
  onPointerDownCapture(e:PointerEvent<HTMLDivElement>){if(e.pointerType!=='touch')pending.current=null;},
  onPointerUpCapture(e:PointerEvent<HTMLDivElement>){
   if(e.pointerType!=='touch'||(e.target as Element).closest('.scene-item'))return;
   const button=(e.target as Element).closest<HTMLButtonElement>('button');
   if(!button||button.disabled)return;
   pending.current={button,until:performance.now()+700};
   e.preventDefault();e.stopPropagation();button.click();
  },
  onClickCapture(e:MouseEvent<HTMLDivElement>){
   const last=pending.current;
   if(last&&e.nativeEvent.isTrusted&&e.detail>0&&performance.now()<last.until){
    pending.current=null;e.preventDefault();e.stopPropagation();
   }
  }
 };
}
