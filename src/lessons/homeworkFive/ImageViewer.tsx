import {useCallback,useEffect,useLayoutEffect,useRef,useState} from 'react';
import type {PointerEvent as ReactPointerEvent} from 'react';
import {Minus,Plus,RotateCcw,Search,X} from 'lucide-react';
import {boundView,clampScale,fitImage,initialView,zoomView} from './imageView';
import type {Point,Size,View} from './imageView';
import './imageViewer.css';
type Gesture={view:View;point:Point;distance?:number};
export default function ImageViewer({src,alt}:{src:string;alt:string}){
 const [open,setOpen]=useState(false),[natural,setNatural]=useState<Size>({width:0,height:0}),[frame,setFrame]=useState<Size>({width:0,height:0}),[view,setView]=useState<View>(initialView),[failed,setFailed]=useState(false);
 const trigger=useRef<HTMLButtonElement>(null),dialog=useRef<HTMLDialogElement>(null),stage=useRef<HTMLDivElement>(null),current=useRef<View>(initialView),pointers=useRef(new Map<number,Point>()),gesture=useRef<Gesture|null>(null);
 const fitted=fitImage(natural,frame),geometry=useRef({image:fitted,frame});geometry.current={image:fitted,frame};
 const commit=useCallback((next:View)=>{const value=boundView(next,geometry.current.image,geometry.current.frame);current.current=value;setView(previous=>previous.scale===value.scale&&previous.x===value.x&&previous.y===value.y?previous:value);},[]);
 const point=(client:Point):Point=>{const rect=stage.current!.getBoundingClientRect();return {x:client.x-rect.left-rect.width/2,y:client.y-rect.top-rect.height/2};};
 const zoom=useCallback((scale:number,anchor:Point={x:0,y:0})=>commit(zoomView(current.current,scale,anchor)),[commit]);
 const reset=useCallback(()=>commit({...initialView}),[commit]);
 const close=()=>{dialog.current?.close();setOpen(false);pointers.current.clear();gesture.current=null;trigger.current?.focus({preventScroll:true});};
 useLayoutEffect(()=>{if(!open)return;dialog.current?.showModal();const rect=stage.current!.getBoundingClientRect();setFrame({width:rect.width,height:rect.height});},[open]);
 useLayoutEffect(()=>{commit(current.current);},[fitted.width,fitted.height,frame.width,frame.height,commit]);
 useEffect(()=>{
  if(!open)return;
  const previous=document.body.style.overflow;document.body.style.overflow='hidden';
  const area=stage.current!,observer=new ResizeObserver(()=>{setFrame(previous=>previous.width===area.clientWidth&&previous.height===area.clientHeight?previous:{width:area.clientWidth,height:area.clientHeight});});observer.observe(area);
  const wheel=(event:WheelEvent)=>{event.preventDefault();zoom(current.current.scale*Math.exp(-event.deltaY*.002),point({x:event.clientX,y:event.clientY}));};area.addEventListener('wheel',wheel,{passive:false});
  return()=>{document.body.style.overflow=previous;observer.disconnect();area.removeEventListener('wheel',wheel);};
 },[open,zoom]);
 const begin=()=>{
  const points=[...pointers.current.values()];
  if(points.length>=2){const a=points[0],b=points[1];gesture.current={view:{...current.current},point:point({x:(a.x+b.x)/2,y:(a.y+b.y)/2}),distance:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y))};}
  else gesture.current=points.length?{view:{...current.current},point:points[0]}:null;
 };
 const down=(event:ReactPointerEvent<HTMLDivElement>)=>{
  if(event.pointerType==='mouse'&&event.button!==0)return;event.preventDefault();event.currentTarget.setPointerCapture(event.pointerId);pointers.current.set(event.pointerId,{x:event.clientX,y:event.clientY});begin();
 };
 const move=(event:ReactPointerEvent<HTMLDivElement>)=>{
  if(!pointers.current.has(event.pointerId)||!gesture.current)return;
  pointers.current.set(event.pointerId,{x:event.clientX,y:event.clientY});const points=[...pointers.current.values()],start=gesture.current;
  if(points.length>=2&&start.distance){const a=points[0],b=points[1],mid=point({x:(a.x+b.x)/2,y:(a.y+b.y)/2}),scale=clampScale(start.view.scale*Math.hypot(b.x-a.x,b.y-a.y)/start.distance),ratio=scale/start.view.scale;commit({scale,x:mid.x-(start.point.x-start.view.x)*ratio,y:mid.y-(start.point.y-start.view.y)*ratio});}
  else if(points.length===1)commit({...start.view,x:start.view.x+event.clientX-start.point.x,y:start.view.y+event.clientY-start.point.y});
 };
 const end=(event:ReactPointerEvent<HTMLDivElement>)=>{if(pointers.current.delete(event.pointerId))begin();};
 return <div className="hw5-speaking-picture">
 <button ref={trigger} type="button" className="hw5-speaking-image-button" aria-label="Увеличить картинку My Magical Family" onClick={()=>{reset();setOpen(true);}}><img src={src} alt={alt} loading="lazy" onLoad={event=>setNatural({width:event.currentTarget.naturalWidth,height:event.currentTarget.naturalHeight})} onError={()=>setFailed(true)}/><span><Search size={25} aria-hidden="true"/>Нажми, чтобы увеличить</span></button>
 {failed&&<p role="alert" lang="ru">Не удалось загрузить исходное изображение. Обнови страницу.</p>}
 <dialog ref={dialog} className="hw5-image-dialog" aria-label="My Magical Family — полноэкранное изображение" onCancel={event=>{event.preventDefault();close();}} onClose={()=>{setOpen(false);pointers.current.clear();gesture.current=null;trigger.current?.focus({preventScroll:true});}} onKeyDown={event=>{if(event.key==='+'||event.key==='='){event.preventDefault();zoom(current.current.scale*1.5);}else if(event.key==='-'){event.preventDefault();zoom(current.current.scale/1.5);}else if(event.key==='0'){event.preventDefault();reset();}else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)){event.preventDefault();commit({...current.current,x:current.current.x+(event.key==='ArrowLeft'?50:event.key==='ArrowRight'?-50:0),y:current.current.y+(event.key==='ArrowUp'?50:event.key==='ArrowDown'?-50:0)});}}}>
 <div className="hw5-image-tools"><button type="button" aria-label="Уменьшить изображение" title="Уменьшить" disabled={view.scale<=1} onClick={()=>zoom(current.current.scale/1.5)}><Minus aria-hidden="true"/></button><output aria-label="Масштаб изображения">{Math.round(view.scale*100)}%</output><button type="button" aria-label="Увеличить изображение" title="Увеличить" disabled={view.scale>=8} onClick={()=>zoom(current.current.scale*1.5)}><Plus aria-hidden="true"/></button><button type="button" aria-label="Показать изображение целиком" title="Показать целиком" onClick={reset}><RotateCcw aria-hidden="true"/></button><button type="button" className="hw5-image-close" aria-label="Закрыть изображение" title="Закрыть" onClick={close}><X aria-hidden="true"/></button></div>
 <div ref={stage} className="hw5-image-stage" tabIndex={0} role="region" aria-label="Изображение: увеличивай двумя пальцами или перемещай перетаскиванием" onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end} data-scale={view.scale} data-pan-x={view.x} data-pan-y={view.y}><img src={src} alt={alt} draggable={false} style={{width:fitted.width,height:fitted.height,transform:`translate(-50%,-50%) translate(${view.x}px,${view.y}px) scale(${view.scale})`}}/></div>
 </dialog></div>;
}
