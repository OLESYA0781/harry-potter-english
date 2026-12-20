import ArtViewer,{cellCrop} from '../competition/ArtViewer';
import {assetUrl} from '../../assetUrl';
import {presents} from './data';
export function PresentArt({id,small=false}:{id:number;small?:boolean}){
 const present=presents.find(item=>item.id===id);if(!present)return null;
 const cell=present.id-1;
 if(!small)return <ArtViewer file="presents" label={present.label} crop={cellCrop(cell,4,3)}/>;
 return <span role="img" aria-label={present.label} className={`ny-art ny-present-art${small?' ny-small-art':''}`} style={{backgroundImage:`url("${assetUrl('/art/lesson-6/presents.png')}")`,backgroundPosition:`${cell%4/3*100}% ${Math.floor(cell/4)/2*100}%`}}/>;
}
export function RelativeArt({index,label}:{index:number;label:string}){
 return <ArtViewer file="relatives" label={`Portrait of ${label}`} crop={cellCrop(index,4,2)}/>;
}
