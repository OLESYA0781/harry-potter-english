import {useRef} from 'react';
import type {MouseEvent,PointerEvent} from 'react';

// A touch fallback is needed after captured drags on mobile Chromium. Prevent
// the subsequent browser click from activating the same control a second time.
export function useTouchActivation(){
 const pending=useRef<{button:HTMLButtonElement;until:number}|null>(null);
 return {
  onPointerUpCapture(e:PointerEvent<HTMLDivElement>){
   if(e.pointerType!=='touch'||(e.target as Element).closest('.scene-item'))return;
   const button=(e.target as Element).closest<HTMLButtonElement>('button');
   if(!button||button.disabled)return;
   pending.current={button,until:performance.now()+700};
   e.preventDefault();e.stopPropagation();button.click();
  },
  onClickCapture(e:MouseEvent<HTMLDivElement>){
   const last=pending.current;
   if(last&&e.nativeEvent.isTrusted&&e.detail>0&&performance.now()<last.until&&(e.target as Element).closest('button')===last.button){
    pending.current=null;e.preventDefault();e.stopPropagation();
   }
  }
 };
}
