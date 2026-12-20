import {assetUrl} from '../../assetUrl';
import {presents} from './data';
export function PresentArt({id,small=false}:{id:number;small?:boolean}){
 const present=presents.find(item=>item.id===id);if(!present)return null;
 const cell=present.id-1;
 return <span role="img" aria-label={present.label} className={`ny-art ny-present-art${small?' ny-small-art':''}`} style={{backgroundImage:`url("${assetUrl('/art/lesson-6/presents.png')}")`,backgroundPosition:`${cell%4/3*100}% ${Math.floor(cell/4)/2*100}%`}}/>;
}
export function RelativeArt({index,label}:{index:number;label:string}){
 return <div role="img" aria-label={`Portrait of ${label}`} className="ny-art ny-relative-art" style={{backgroundImage:`url("${assetUrl('/art/lesson-6/relatives.png')}")`,backgroundPosition:`${index%4/3*100}% ${Math.floor(index/4)*100}%`}}/>;
}
