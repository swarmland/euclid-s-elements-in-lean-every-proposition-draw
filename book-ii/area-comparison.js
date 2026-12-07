import {clear,report,sliders,values} from "../book-i/drawing.js";
import {element,rectangle,label} from "./rectangles.js";

// Each side is a list of [width,height] pairs in the units of the given line.
export function compare(specs,geometry){
  sliders(specs,()=>{
    const {marks,left,right,readout}=geometry(...values());
    const gap=5,margin=12,markY=8;
    const span=row=>row.reduce((n,[w])=>n+w+gap,-gap);
    const height=row=>Math.max(...row.map(([,h])=>h));
    const width=Math.max(span(left),span(right),...marks.map(([,x])=>x));
    const top=30,second=top+height(left)+16;
    clear([-margin,-8,width+2*margin,second+height(right)+24].join(" "));
    element("line",{x1:0,y1:markY,x2:marks.at(-1)[1],y2:markY,stroke:"#365b50"});
    for(const [name,x] of marks){
      element("line",{x1:x,y1:markY-2,x2:x,y2:markY+2,stroke:"#365b50"});
      label(x,markY-4,name);
    }
    function draw(row,y,side,color){
      let offset=0;
      for(const [w,h] of row){
        const rect=rectangle(offset,y,w,h,color);
        rect.setAttribute("data-side",side);
        offset+=w+gap;
      }
    }
    draw(left,top,"left","#a9cbb7");draw(right,second,"right","#edcfb5");
    const terms=row=>row.map(([w,h])=>w+" × "+h).join(" + ");
    const total=left.reduce((n,[w,h])=>n+w*h,0);
    report(readout ?? terms(left)+" = "+terms(right)+" = "+total);
  });
}
