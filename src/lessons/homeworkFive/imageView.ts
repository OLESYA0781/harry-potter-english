export type Point={x:number;y:number};
export type View=Point&{scale:number};
export type Size={width:number;height:number};
export const initialView:View={scale:1,x:0,y:0};
export const clampScale=(scale:number)=>Math.max(1,Math.min(8,scale));
export function fitImage(image:Size,frame:Size):Size{
 if(!image.width||!image.height||!frame.width||!frame.height)return {width:0,height:0};
 const ratio=Math.min(frame.width/image.width,frame.height/image.height);
 return {width:image.width*ratio,height:image.height*ratio};
}
export function boundView(view:View,image:Size,frame:Size):View{
 const scale=clampScale(view.scale),x=Math.max(0,(image.width*scale-frame.width)/2),y=Math.max(0,(image.height*scale-frame.height)/2);
 return {scale,x:x?Math.max(-x,Math.min(x,view.x)):0,y:y?Math.max(-y,Math.min(y,view.y)):0};
}
// Keep the same picture point beneath the mouse or pinch centre while zooming.
export function zoomView(view:View,scale:number,anchor:Point):View{
 const next=clampScale(scale),ratio=next/view.scale;
 return {scale:next,x:anchor.x-(anchor.x-view.x)*ratio,y:anchor.y-(anchor.y-view.y)*ratio};
}
